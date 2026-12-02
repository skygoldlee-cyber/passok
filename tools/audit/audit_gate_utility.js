#!/usr/bin/env node
/**
 * audit_gate_utility.js — 전 우선순위 게이트 효용 감사 (advisory 전용, 종료 0)
 *
 * "게이트도 코드 — 발화하지 않는 감시는 유지비만 발생" 원칙으로, P0/P1/P2
 * 전 단계의 실측 신호를 모아 사장() 후보와 노이즈 후보를 구분해 보고한다.
 *
 * 신호:
 *   1) tools/state/step_runs.jsonl — 단계별 실행·실패 횟수 (run.js 텔레메트리,
 *      로컬 전용 — CI 실행은 기록되지 않아 로컬 관측치로만 해석)
 *   2) 단계 스크립트가 참조하는 tools/state/*.json 기준선 파일의 git 이력 —
 *      마지막 갱신일·윈도우 내 갱신 커밋 수 (발화→기준선 재스탬프의 흔적)
 *   3) git 커밋 로그 — 실패 후 첫 커밋의 유형·파일로 실패를 검출/신선도 복구/
 *      미분류로 추정 분류 (게이트별 검출 가치 계량 — 정확한 인과가 아닌 휴리스틱)
 *   4) tools/state/gate_bypasses.jsonl — 게이트 우회 이력 (SKIP_* env·[no-*]
 *      커밋 마크 사용 기록, 게이트별·커밋 타입별 집계 — 우회가 잦으면 정밀도 검토 신호)
 *
 * 판정 (verdict — 참고용 휴리스틱, 차단 없음):
 *   dormant   — 윈도우 내 실행 0회 (로그 부재 시 전원 해당 가능 — 해석 주의)
 *   silent    — 실행은 되나 실패 0회 + 기준선 갱신 0회 → 발화 관측 없음, 검토 후보
 *   noisy     — 실패율 높음 또는 기준선 갱신 빈번 → 신호 대비 비용 검토 후보
 *   ok        — 그 외
 *
 * 사용: node tools/audit/audit_gate_utility.js [--days N] [--until ISO] [--json]   (npm run audit:gates)
 */

// @spec GT-05, GT-08 — 전 단계 게이트 효용·실패 유형 분류 및 TRACE 정책 관측 감사
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..', '..');
const LOG = path.join(ROOT, 'tools', 'state', 'step_runs.jsonl');
const BYPASS_LOG = path.join(ROOT, 'tools', 'state', 'gate_bypasses.jsonl');
const DAYS = (() => {
    const i = process.argv.indexOf('--days');
    const n = i >= 0 ? parseInt(process.argv[i + 1], 10) : 90;
    return Number.isFinite(n) && n > 0 ? n : 90;
})();
const JSON_OUT = process.argv.includes('--json');
const UNTIL = (() => {
    const i = process.argv.indexOf('--until');
    const ts = i >= 0 ? new Date(process.argv[i + 1]).getTime() : NaN;
    return Number.isFinite(ts) ? ts : null;
})();

const STATE_REF_RE = /tools\/state\/([\w.-]+\.(?:json|jsonl|md))/g;
// GT-01 autoderive가 처음 커밋된 시각 (4bfee9ebed, 2026-12-02T11:11:34+09:00).
// GT-08은 이 시점 이후 30일의 운영 지표로 TRACE_MATRIX 추적 정책을 재평가한다.
const GT01_ROLLOUT_TS = Date.parse('2026-12-02T02:11:34Z');
const TRACE_FILE = 'docs/dev/TRACE_MATRIX.md';
const TRACE_STEP_IDS = new Set(['ci:trace', 'content:trace', 'trace']);

/** 레지스트리 미등록 시절의 단계 id를 canonical 쿼리로 환산 — 순수 함수. */
function canonicalRunId(r) {
    if (typeof r.id === 'string' && r.id.startsWith('step:') && typeof r.via === 'string' && r.via.startsWith('step:')) {
        return r.via.slice(5).replace(/^check:/, '');
    }
    return r.id;
}

/** 단계별 관측치 수집 — 순수 함수(테스트용) */
function collectStepStats({ steps, runLines, now = Date.now(), days = DAYS,
    stateFilesByStep = {}, baselineInfo = {} }) {
    const cutoff = now - days * 86400e3;
    const runs = new Map();
    for (const l of runLines) {
        if (!l.trim()) continue;
        let r;
        try { r = JSON.parse(l); } catch { continue; }
        const t = new Date(r.ts).getTime();
        if (!Number.isFinite(t) || t < cutoff) continue;
        const id = canonicalRunId(r);
        const s = runs.get(id) || { runs: 0, fails: 0, lastTs: 0, msSum: 0 };
        s.runs++;
        if (!r.ok) s.fails++;
        s.msSum += r.ms || 0;
        if (t > s.lastTs) s.lastTs = t;
        runs.set(id, s);
    }
    return steps.map((step) => {
        const st = runs.get(step.id) || { runs: 0, fails: 0, lastTs: 0, msSum: 0 };
        const files = stateFilesByStep[step.id] || [];
        let lastBaseline = 0, baselineUpdates = 0;
        for (const f of files) {
            const bi = baselineInfo[f];
            if (bi) {
                if (bi.lastTs > lastBaseline) lastBaseline = bi.lastTs;
                baselineUpdates += bi.updates || 0;
            }
        }
        const failRate = st.runs ? st.fails / st.runs : 0;
        let verdict = 'ok';
        if (st.runs === 0) verdict = 'dormant';
        else if (failRate >= 0.3 || baselineUpdates >= 6) verdict = 'noisy';
        else if (st.fails === 0 && baselineUpdates === 0) verdict = 'silent';
        return {
            id: step.id, desc: step.desc, prio: step.prio || 'p1', runs: st.runs, fails: st.fails,
            failRate, lastRunTs: st.lastTs, avgMs: st.runs ? Math.round(st.msSum / st.runs) : 0,
            stateFiles: files, lastBaselineTs: lastBaseline, baselineUpdates, verdict,
        };
    });
}

/** 게이트 우회 이벤트 집계 — 순수 함수(테스트용). {gate, mechanism, ts} 레코드를
 * 게이트별 윈도우 내 수·수단별 분해·누적으로 환산한다. */
function collectBypassStats({ lines, now = Date.now(), days = DAYS, subjectBySha = {} }) {
    const cutoff = now - days * 86400e3;
    const stats = new Map();
    for (const l of lines) {
        if (!l.trim()) continue;
        let r;
        try { r = JSON.parse(l); } catch { continue; }
        if (!r.gate) continue;
        const s = stats.get(r.gate) || { total: 0, window: 0, mech: {}, types: {} };
        s.total++;
        const t = new Date(r.ts).getTime();
        if (Number.isFinite(t) && t >= cutoff) {
            s.window++;
            const m = r.mechanism || '?';
            s.mech[m] = (s.mech[m] || 0) + 1;
            const subject = r.subject || subjectBySha[r.sha] || '';
            const type = commitType(subject);
            if (m === 'commit-mark' && type) s.types[type] = (s.types[type] || 0) + 1;
        }
        stats.set(r.gate, s);
    }
    return [...stats.entries()].map(([gate, s]) => ({ gate, ...s }));
}

/** 커밋 제목의 conventional type — 타입을 알 수 없으면 빈 문자열. */
function commitType(subject) {
    const m = String(subject || '').match(/^([a-z]+)(?:\([^)]*\))?!?:/);
    return m ? m[1] : '';
}

/** `git log --format=@@%H|%cI|%s --name-only` 출력 파서 — 순수 함수(테스트용). */
function parseCommitLog(text) {
    const commits = [];
    let cur = null;
    for (const line of String(text || '').split(/\r?\n/)) {
        if (line.startsWith('@@')) {
            if (cur) commits.push(cur);
            const m = line.match(/^@@([^|]+)\|([^|]+)\|(.*)$/);
            cur = m ? { sha: m[1], ts: new Date(m[2]).getTime(), subject: m[3], files: [] } : null;
        } else if (cur && line.trim()) {
            cur.files.push(line.trim());
        }
    }
    if (cur) commits.push(cur);
    return commits.filter((c) => Number.isFinite(c.ts));
}

function classifyCommit(commit) {
    const type = commitType(commit.subject);
    if (type === 'fix') return 'detected';
    if (['chore', 'docs', 'build', 'ci', 'style'].includes(type)) return 'freshness';
    if (['feat', 'refactor', 'perf', 'test'].includes(type)) return 'detected';
    const files = commit.files || [];
    if (files.some((f) => /^(src|tools|tests|html|css|ref-pipeline)\//.test(f))) return 'detected';
    if (files.length && files.every((f) => /^docs\//.test(f) || /(?:^|\/)(?:TRACE_MATRIX\.md|COMMANDS\.md)$/.test(f))) return 'freshness';
    return 'unknown';
}

/** 실패 이벤트를 검출/신선도 복구/미분류로 분류 — 순수 함수(테스트용).
 *  실패 후 커밋 없이 같은 단계가 다시 통과하면 freshness, 첫 커밋이 fix·코드 변경이면
 *  detected, 재생성·문서 정합 커밋이면 freshness로 본다. 휴리스틱이므로 advisory 전용. */
function classifyFailureOutcomes({ runLines, commits = [], now = Date.now(), days = DAYS }) {
    const cutoff = now - days * 86400e3;
    const events = [];
    for (const line of runLines) {
        if (!line.trim()) continue;
        let r;
        try { r = JSON.parse(line); } catch { continue; }
        const ts = new Date(r.ts).getTime();
        if (!r.id || !Number.isFinite(ts) || ts < cutoff) continue;
        events.push({ id: canonicalRunId(r), ok: !!r.ok, ts });
    }
    events.sort((a, b) => a.ts - b.ts);
    const sortedCommits = commits.slice().sort((a, b) => a.ts - b.ts);
    const out = {};
    const bucket = (id) => out[id] || (out[id] = { detected: 0, freshness: 0, unknown: 0, total: 0, reasons: {} });
    for (const ev of events.filter((e) => !e.ok)) {
        const nextSuccess = events.find((e) => e.id === ev.id && e.ok && e.ts > ev.ts);
        const firstCommit = sortedCommits.find((c) => c.ts > ev.ts);
        let kind = 'unknown';
        let reason = 'open-or-unresolved';
        if (nextSuccess && (!firstCommit || nextSuccess.ts < firstCommit.ts)) {
            kind = 'freshness';
            reason = 'rerun-pass';
        } else if (firstCommit) {
            kind = classifyCommit(firstCommit);
            reason = kind === 'detected' ? `commit:${firstCommit.sha.slice(0, 7)}` : `commit-kind:${classifyCommit(firstCommit)}`;
        }
        const b = bucket(ev.id);
        b.total++;
        b[kind]++;
        b.reasons[reason] = (b.reasons[reason] || 0) + 1;
    }
    return out;
}

/** GT-08 TRACE_MATRIX 추적 정책 재평가 입력 — GT-01 rollout 이후 운영 지표만 집계한다.
 *  재생성 전용 커밋(traceOnly)은 TRACE_MATRIX만 바꾼 커밋, 동승(traceCo)은 원천 변경과
 *  같은 커밋에 들어간 경우다. 30일이 지나기 전에는 판정이 아니라 관측값 축적만 한다. */
function collectTracePolicyStats({ commits = [], runLines = [], bypassLines = [], rolloutTs = null, now = Date.now(), requiredDays = 30 }) {
    const days = Number.isFinite(requiredDays) && requiredDays > 0 ? requiredDays : 30;
    if (!Number.isFinite(rolloutTs)) {
        return {
            observed: false, decisionReady: false, rolloutTs: null, dueTs: null, elapsedDays: 0,
            requiredDays: days, commits: 0, traceCommits: 0, traceCoCommits: 0, traceOnlyCommits: 0,
            traceOnlyRate: 0, traceStepRuns: 0, traceStepFails: 0, autoderiveBypasses: 0,
        };
    }
    const dueTs = rolloutTs + days * 86400e3;
    const inOperatingWindow = (ts) => Number.isFinite(ts) && ts > rolloutTs && ts <= now;
    const post = commits.filter((c) => inOperatingWindow(c.ts));
    const traceCommits = post.filter((c) => (c.files || []).includes(TRACE_FILE));
    const traceOnly = traceCommits.filter((c) => c.files.length > 0 && c.files.every((f) => f === TRACE_FILE));

    let traceStepRuns = 0, traceStepFails = 0;
    for (const line of runLines) {
        if (!String(line).trim()) continue;
        let r;
        try { r = JSON.parse(line); } catch { continue; }
        const ts = new Date(r.ts).getTime();
        if (!inOperatingWindow(ts) || !TRACE_STEP_IDS.has(canonicalRunId(r))) continue;
        traceStepRuns++;
        if (!r.ok) traceStepFails++;
    }

    let autoderiveBypasses = 0;
    for (const line of bypassLines) {
        if (!String(line).trim()) continue;
        let r;
        try { r = JSON.parse(line); } catch { continue; }
        const ts = new Date(r.ts).getTime();
        if (r.gate === 'autoderive' && inOperatingWindow(ts)) autoderiveBypasses++;
    }

    return {
        observed: true,
        decisionReady: now >= dueTs,
        rolloutTs,
        dueTs,
        elapsedDays: Math.max(0, (now - rolloutTs) / 86400e3),
        requiredDays: days,
        commits: post.length,
        traceCommits: traceCommits.length,
        traceCoCommits: traceCommits.length - traceOnly.length,
        traceOnlyCommits: traceOnly.length,
        traceOnlyRate: post.length ? traceOnly.length / post.length : 0,
        traceStepRuns,
        traceStepFails,
        autoderiveBypasses,
    };
}

function fmtDate(ts) {
    return ts ? new Date(ts).toISOString().slice(0, 10) : '—';
}

function cliMain() {
    let stepsMod;
    try { stepsMod = require('../check/steps.js'); } catch (e) {
        console.log(`⚠ steps.js 로드 실패 — ${e.message}`);
        process.exit(0);
    }
    const allSteps = stepsMod.allSteps();
    const now = UNTIL ?? Date.now();
    const untilArgs = UNTIL ? [`--until=${new Date(now).toISOString()}`] : [];

    const runLines = fs.existsSync(LOG) ? fs.readFileSync(LOG, 'utf8').split('\n') : [];
    const cutoff = now - DAYS * 86400e3;

    // 단계 스크립트 → tools/state 참조 파일 매핑 (기준선 갱신 이력 추적용)
    const stateFilesByStep = {};
    for (const s of allSteps) {
        const script = (s.args || []).find((a) => /^tools\/.+\.js$/.test(a));
        if (!script) continue;
        try {
            const src = fs.readFileSync(path.join(ROOT, script), 'utf8');
            const files = new Set();
            for (const m of src.matchAll(STATE_REF_RE)) files.add(`tools/state/${m[1]}`);
            if (files.size) stateFilesByStep[s.id] = [...files];
        } catch { /* 읽기 실패 시 매핑 없음 */ }
    }

    // 기준선 파일 git 이력 — 추적 파일만 (step_runs.jsonl 등 미추적 로컬 산출물 제외)
    const baselineInfo = {};
    const allFiles = [...new Set(Object.values(stateFilesByStep).flat())];
    for (const rel of allFiles) {
        try {
            const iso = execFileSync('git', ['log', '-1', ...untilArgs, '--format=%cI', '--', rel],
                { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
            if (!iso) continue;
            const cnt = execFileSync('git', ['log', `--since=${new Date(cutoff).toISOString()}`, ...untilArgs,
                '--format=%H', '--', rel],
                { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
                .split('\n').filter(Boolean).length;
            baselineInfo[rel] = { lastTs: new Date(iso).getTime(), updates: cnt };
        } catch { /* git 없는 환경 — 이력 신호 생략 */ }
    }

    const rows = collectStepStats({ steps: allSteps, runLines, now, days: DAYS, stateFilesByStep, baselineInfo });

    // 실패 유형 분류 입력 — 윈도우 내 커밋의 시각·제목·파일을 한 번만 수집한다.
    let commits = [];
    try {
        const since = new Date(cutoff).toISOString();
        const raw = execFileSync('git', ['log', `--since=${since}`, ...untilArgs, '--reverse', '--format=@@%H|%cI|%s', '--name-only'],
            { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 * 1024 * 1024 });
        commits = parseCommitLog(raw);
    } catch { /* git 없는 환경 — 실패 분류 신호 생략 */ }
    const failureOutcomes = classifyFailureOutcomes({ runLines, commits, now, days: DAYS });
    const subjectBySha = Object.fromEntries(commits.map((c) => [c.sha, c.subject]));
    const bypassLines = fs.existsSync(BYPASS_LOG) ? fs.readFileSync(BYPASS_LOG, 'utf8').split('\n') : [];
    const bypass = collectBypassStats({ lines: bypassLines, now, days: DAYS, subjectBySha });

    // GT-08은 30일 판정이므로 사용자가 --days를 짧게 줘도 rollout까지 별도 소급한다.
    // 실패 유형 분류용 commits는 기존 윈도우 의미를 유지하고, 정책 관측만 별도 커밋 목록을 사용한다.
    let policyCommits = commits;
    if (cutoff > GT01_ROLLOUT_TS) {
        try {
            const rawPolicy = execFileSync('git', ['log', `--since=${new Date(GT01_ROLLOUT_TS).toISOString()}`, ...untilArgs,
                '--reverse', '--format=@@%H|%cI|%s', '--name-only'],
                { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 * 1024 * 1024 });
            policyCommits = parseCommitLog(rawPolicy);
        } catch { /* git 없는 환경 — 기존 윈도우 커밋으로 폴백 */ }
    }
    const tracePolicy = collectTracePolicyStats({
        commits: policyCommits, runLines, bypassLines, rolloutTs: GT01_ROLLOUT_TS, now, requiredDays: 30,
    });

    if (JSON_OUT) {
        console.log(JSON.stringify({
            generated_at: new Date().toISOString(),
            window_end: new Date(now).toISOString(),
            window_days: DAYS,
            steps: rows,
            failure_outcomes: failureOutcomes,
            bypass,
            trace_policy: tracePolicy,
        }, null, 2));
        process.exit(0);
    }

    console.log(`전 단계 효용 감사 — 최근 ${DAYS}일 윈도우 · 단계 ${rows.length}개 (P0/P1/P2)`
        + (UNTIL ? ` · 기준 시각 ${new Date(now).toISOString()}` : ''));
    if (!fs.existsSync(LOG)) {
        console.log('ℹ️  step_runs.jsonl 없음 — 실행 텔레메트리는 run.js 경유 실행부터 누적됨\n');
    } else {
        console.log(`ℹ️  텔레메트리는 로컬 실행 기록 — CI 실행은 미포함\n`);
    }

    const order = { dormant: 0, silent: 1, noisy: 2, ok: 3 };
    const groups = { dormant: [], silent: [], noisy: [], ok: [] };
    for (const r of rows) groups[r.verdict].push(r);

    const prioSummary = ['p0', 'p1', 'p2'].map((p) => {
        const rs = rows.filter((r) => r.prio === p);
        const runs = rs.reduce((a, r) => a + r.runs, 0);
        const fails = rs.reduce((a, r) => a + r.fails, 0);
        return `${p.toUpperCase()} ${rs.length}단계/실행 ${runs}/실패 ${fails}`;
    }).join(' · ');
    console.log(`■ 커버리지 — ${prioSummary}`);

    const printRow = (r) => {
        const base = r.stateFiles.length
            ? `기준선 ${r.baselineUpdates}회 갱신·최종 ${fmtDate(r.lastBaselineTs)}` : '기준선 없음';
        console.log(`   ${r.id.padEnd(26)} 실행 ${String(r.runs).padStart(3)}회 · 실패 ${String(r.fails).padStart(2)}회`
            + ` · 최종실행 ${fmtDate(r.lastRunTs)} · ${base}`);
        console.log(`      ${' '.repeat(0)}↳ ${r.desc}`);
    };

    const LABEL = {
        dormant: '■ 미실행 (dormant) — 윈도우 내 1회도 안 돈 단계, 프리셋 편입·문서 경로 확인 후보',
        silent: '■ 미발화 (silent) — 실행됐으나 실패·기준선 갱신 0회, 신호 가치 검토 후보',
        noisy: '■ 고빈도 (noisy) — 실패율≥30% 또는 기준선 잦은 갱신, 신호 대비 비용 검토 후보',
        ok: '■ 정상 (ok)',
    };
    for (const k of ['dormant', 'silent', 'noisy', 'ok']) {
        console.log(`\n${LABEL[k]} — ${groups[k].length}개`);
        for (const r of groups[k].sort((a, b) => (order[a.verdict] - order[b.verdict]) || a.id.localeCompare(b.id))) printRow(r);
    }

    console.log('\n■ 실패 유형 분류 — 검출(실버그 추정) vs 신선도/재실행 복구 vs 미분류');
    const failureRows = Object.entries(failureOutcomes)
        .map(([id, r]) => ({ id, ...r }))
        .sort((a, b) => b.total - a.total || a.id.localeCompare(b.id));
    if (!failureRows.length) {
        console.log('   윈도우 내 실패 이벤트 없음');
    }
    for (const r of failureRows.slice(0, 30)) {
        console.log(`   ${r.id.padEnd(26)} 실패 ${String(r.total).padStart(2)}회 · 검출 ${r.detected} · 신선도/복구 ${r.freshness} · 미분류 ${r.unknown}`);
    }
    if (failureRows.length > 30) console.log(`   … 외 ${failureRows.length - 30}개 단계`);
    console.log('   ℹ 분류는 실패 후 첫 커밋·재실행 통과 기준 휴리스틱 — 정확한 인과가 아니라 게이트 가치 추정치');

    // 게이트 우회 이력 — SKIP_*·[no-*] 사용 빈도 (우회 잦음 = 게이트 정밀도 검토 신호)
    console.log('\n■ 게이트 우회 이력 — gate_bypasses.jsonl (SKIP_* env·[no-*] 커밋 마크)');
    if (!bypass.length) {
        console.log('   기록 없음 — 우회 사용 시 게이트 스크립트가 누적 기록');
    }
    for (const b of bypass) {
        const mechs = Object.entries(b.mech).map(([m, c]) => `${m} ${c}회`).join(' · ') || '—';
        const types = Object.entries(b.types || {}).sort((a, b2) => b2[1] - a[1]).map(([t, c]) => `${t} ${c}회`).join(' · ');
        console.log(`   ${b.gate.padEnd(16)} 최근 ${DAYS}일 ${b.window}회 (${mechs}) · 누적 ${b.total}회${types ? ` · 커밋 타입: ${types}` : ''}`);
    }

    console.log('\n■ GT-08 TRACE 정책 재평가 관측 — GT-01 운영 지표 (판정 윈도우 30일)');
    if (!tracePolicy.observed) {
        console.log('   rollout 시각 미확인 — 관측 불가');
    } else {
        const rate = `${Math.round(tracePolicy.traceOnlyRate * 1000) / 10}%`;
        console.log(`   관측 ${tracePolicy.elapsedDays.toFixed(1)}/${tracePolicy.requiredDays}일 · 판정 가능일 ${fmtDate(tracePolicy.dueTs)}`
            + ` · 상태: ${tracePolicy.decisionReady ? '판정 입력 충족' : '데이터 축적 중'}`);
        console.log(`   rollout 이후 커밋 ${tracePolicy.commits}건 · TRACE 동승 ${tracePolicy.traceCoCommits}건`
            + ` · 재생성 전용 ${tracePolicy.traceOnlyCommits}건(${rate}) · autoderive 우회 ${tracePolicy.autoderiveBypasses}회`);
        console.log(`   trace 단계 실행 ${tracePolicy.traceStepRuns}회 · 실패 ${tracePolicy.traceStepFails}회`
            + ' — 추적 해제 전환 판정은 30일 데이터 확보 후 수행');
    }
    console.log('\nℹ️ advisory 리포트 — 차단 없음 (종료 0). 판정 휴리스틱은 참고용.');
    process.exit(0);
}

module.exports = { collectStepStats, collectBypassStats, parseCommitLog, classifyFailureOutcomes, commitType, canonicalRunId, collectTracePolicyStats };

if (require.main === module) cliMain();
