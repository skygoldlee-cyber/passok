#!/usr/bin/env node
'use strict';
/**
 * check_docs_misc.js — 저빈도 문서 게이트 6종 통합 래퍼 (GT-06)
 *
 * featflags·seedkeys·notes·ciparity·runbooks·webp는 개별 체커와 npm 스크립트를
 * 유지하되, check:docs 실행 단계에서는 하나로 묶어 단계 수를 줄인다. 한 체커가
 * 실패해도 나머지를 계속 실행해 진단에 필요한 결과를 모두 보고한다.
 *
 * // @spec GT-06
 */
const path = require('path');
const { spawnSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..', '..');
const CHECKS = [
    { id: 'featflags', script: 'tools/check/check_feature_flags.js', desc: 'exams.json features ↔ 코드 사용' },
    { id: 'seedkeys', script: 'tools/check/check_seed_keys.js', desc: '테스트 시드 키 ↔ GLOBAL_KEYS' },
    { id: 'notes', script: 'tools/check/check_release_notes.js', desc: '릴리스 노트·버전 해시' },
    { id: 'ciparity', script: 'tools/check/check_ci_parity.js', desc: 'ci.yml ↔ check:ci 프리셋' },
    { id: 'runbooks', script: 'tools/check/check_runbook_links.js', desc: '런북 링크·앵커' },
    { id: 'webp', script: 'tools/check/check_webp_only.js', desc: '배포 이미지 webp 강제' },
];

function runAll({ cwd = ROOT, spawnSyncFn = spawnSync } = {}) {
    const parts = [];
    const failed = [];
    for (const c of CHECKS) {
        const r = spawnSyncFn(process.execPath, [c.script], {
            cwd,
            encoding: 'utf8',
            maxBuffer: 32 * 1024 * 1024,
        });
        const status = r.status ?? 1;
        const out = `${r.stdout || ''}${r.stderr || ''}`.trim();
        if (status !== 0) failed.push(c.id);
        parts.push(`${status === 0 ? '✅' : '❌'} ${c.id} — ${c.desc}`);
        if (out) parts.push(out.split('\n').slice(-25).join('\n'));
    }
    const header = failed.length
        ? `❌ docs:misc 실패 — 실패 체커: ${failed.join(', ')}`
        : `✅ docs:misc — ${CHECKS.length}개 통합 체커 통과`;
    return {
        status: failed.length ? 1 : 0,
        failed,
        output: `${header}\n${parts.join('\n')}`,
    };
}

if (require.main === module) {
    const r = runAll();
    console.log(r.output);
    process.exit(r.status);
}

module.exports = { CHECKS, runAll };
