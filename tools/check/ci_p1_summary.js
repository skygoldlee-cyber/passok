#!/usr/bin/env node
'use strict';
/**
 * ci_p1_summary.js — GitHub Actions P1/P2 continue-on-error 결과 누적 표시 (GT-02)
 * STEPS_JSON에는 workflow의 toJSON(steps)가 주어진다. outcome이 failure인
 * 비차단 단계를 모아 workflow annotation warning으로 남긴다.
 *
 * // @spec GT-02
 */

const IDS = [
    'supabase', 'rls', 'posind', 'contentind', 'domainmap', 'uitext', 'contrast',
    'zlayer', 'filenames', 'docsync', 'testfirst', 'specrefs', 'trace', 'htmlfresh',
    'studyq', 'impact',
];

function summarize(steps) {
    return IDS.filter((id) => steps[id] && steps[id].outcome === 'failure');
}

if (require.main === module) {
    let steps = {};
    try { steps = JSON.parse(process.env.STEPS_JSON || '{}'); } catch { steps = {}; }
    const failed = summarize(steps);
    if (failed.length) {
        console.log(`::warning title=GT-02 P1/P2 warnings::비차단 게이트 실패 ${failed.length}건 — ${failed.join(', ')}. 로그를 확인해 후속 커밋에서 정정하세요.`);
    } else {
        console.log('✓ P1/P2 비차단 게이트 경고 없음');
    }
}

module.exports = { summarize, IDS };
