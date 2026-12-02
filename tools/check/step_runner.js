'use strict';
/**
 * step_runner.js — 검증 단계 병렬 실행기 (run.js·push_gate.js 공용)
 *
 * steps.js 선언 순서를 유지하면서 연속된 비-serial 단계를 워커 풀로 병렬
 * 실행한다. serial:true 단계(워크트리를 쓰는 단계 — datafresh·build)는
 * 배치 사이에서 단독 실행돼 다른 단계와 겹치지 않는다.
 *
 *   const results = await runSteps(steps, { jobs: 3, failFast: false,
 *     onResult: (r) => console.log(r.ok ? '✅' : '❌', r.step.desc) });
 *
 * 반환: 선언 순서대로의 결과 배열 [{step, ok, status, output, ms}].
 * failFast 시 미실행 단계는 결과에서 빠진다. failFast:"p0"이면 P1 실패는 경고로 누적하고 P0 실패에서만 중단한다.
 *
 * // @spec none (검증 실행기)
 */
const { spawn } = require('child_process');
const path = require('path');

/** shell 단계의 인자를 cmd.exe 명령행용으로 인용 — 공백·따옴표 포함 인자만 따옴표 처리 */
function quoteArg(a) {
    const s = String(a);
    return /[\s"]/.test(s) ? `"${s.replace(/"/g, '\\"')}"` : s;
}

function runOne(step, cwd) {
    return new Promise((resolve) => {
        const started = Date.now();
        const done = (status, output) =>
            resolve({ step, ok: status === 0, status, output, ms: Date.now() - started });
        // 인프로세스 단계 — 모듈이 run({args,cwd}) → {status,output} 계약을
        // export하면 spawn을 건너뛰고 직접 호출한다 (노드 기동 비용 제거).
        // 계약: 출력·종료코드를 반환값으로 돌려주고 process.exit을 호출하지 않는 것.
        if (step.inProcess) {
            (async () => {
                try {
                    const mod = require(path.resolve(cwd, step.inProcess));
                    const r = await mod.run({ args: step.args.slice(1), cwd });
                    done(r.status ?? (r.ok === false ? 1 : 0), r.output || '');
                } catch (err) {
                    done(-1, String(err && err.stack || err));
                }
            })();
            return;
        }
        let child;
        try {
            // DEP0190 — shell:true + 인자 배열은 이스케이프 없이 concat되어 경고·인젝션
            // 위험. 인자는 내부 생성 상수이므로 직접 인용한 단일 명령 문자열로 전달한다.
            // (win32의 npm.cmd 계열은 shell 경유 필수 — shell:false로는 EINVAL)
            child = step.shell
                ? spawn([step.bin, ...step.args].map(quoteArg).join(' '), { cwd, shell: true })
                : spawn(step.bin, step.args, { cwd });
        } catch (err) {
            return done(-1, String(err));
        }
        let output = '';
        child.stdout.on('data', (d) => { output += d; });
        child.stderr.on('data', (d) => { output += d; });
        child.on('error', (err) => done(-1, String(err)));
        child.on('close', (status) => done(status ?? -1, output));
    });
}

function blocksFast(step, failFast) {
    if (failFast === true) return true;
    return failFast === 'p0' && (step.prio || 'p1') === 'p0';
}

async function runBatch(batch, jobs, cwd, failFast, onResult, results) {
    let next = 0;
    let failed = false;
    let blocking = false;
    async function worker() {
        while (next < batch.length) {
            if (blocking) return;
            const { step, idx } = batch[next++];
            const r = await runOne(step, cwd);
            results[idx] = r;
            if (!r.ok) {
                failed = true;
                if (blocksFast(step, failFast)) blocking = true;
            }
            if (onResult) onResult(r);
        }
    }
    const n = Math.max(1, Math.min(jobs, batch.length));
    await Promise.all(Array.from({ length: n }, worker));
    return { failed, blocking };
}

/**
 * @param {Array} steps — {bin,args,shell,serial?,...}
 * @param {{jobs?:number, failFast?:boolean, cwd?:string, onResult?:Function}} opts
 */
async function runSteps(steps, { jobs = 3, failFast = false, cwd = process.cwd(), onResult } = {}) {
    const results = new Array(steps.length);
    let blocking = false;
    let i = 0;
    while (i < steps.length) {
        if (blocking) break;
        if (steps[i].serial) {
            const r = await runOne(steps[i], cwd);
            results[i] = r;
            if (!r.ok && blocksFast(steps[i], failFast)) blocking = true;
            if (onResult) onResult(r);
            i++;
            continue;
        }
        const batch = [];
        while (i < steps.length && !steps[i].serial) {
            batch.push({ step: steps[i], idx: i });
            i++;
        }
        if ((await runBatch(batch, jobs, cwd, failFast, onResult, results)).blocking) blocking = true;
    }
    return results.filter(Boolean);
}

module.exports = { runSteps };
