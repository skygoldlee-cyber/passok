// tests/unit/gates/gate-utility.test.js — 게이트 효용 감사 판정 로직 고정
// @spec GT-05, GT-08
// collectStepStats의 dormant/silent/noisy/ok 분류를 고정한다 — audit_gate_utility는
// advisory 도구지만 판정 회귀는 리뷰 판단을 오도하므로 테스트로 고정.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import auditMod from '../../../tools/audit/audit_gate_utility.js';

const { collectStepStats, collectBypassStats, parseCommitLog, classifyFailureOutcomes, canonicalRunId, collectTracePolicyStats } = auditMod;
const NOW = Date.parse('2026-10-26T00:00:00Z');
const step = (id) => ({ id, desc: `desc ${id}`, prio: 'p2' });
const run = (id, ok, ts = '2026-10-20T00:00:00Z', ms = 100) =>
    JSON.stringify({ ts, id, ok, ms });

test('collectStepStats — dormant/silent/noisy/ok 분류', () => {
    const steps = [step('a'), step('b'), step('c'), step('d')];
    const lines = [
        run('b', true), run('b', true),           // 실행됨·실패 0 → silent
        run('c', false), run('c', false), run('c', true), // 실패율 67% → noisy
        run('d', true), run('d', false), run('d', true),  // 실패율 33% → noisy
        // 'a' — 실행 기록 없음 → dormant
        run('e', true),                            // 비대상 단계 — 무시
        run('b', true, '2020-01-01T00:00:00Z'),    // 윈도우 밖 — 무시
        '{"bad json',
    ];
    const out = collectStepStats({ steps, runLines: lines, now: NOW, days: 90 });
    const byId = Object.fromEntries(out.map((r) => [r.id, r]));
    assert.equal(byId.a.verdict, 'dormant');
    assert.equal(byId.b.verdict, 'silent');
    assert.equal(byId.c.verdict, 'noisy');
    assert.equal(byId.d.verdict, 'noisy');
    assert.equal(byId.b.runs, 2);
    assert.equal(byId.b.lastRunTs, Date.parse('2026-10-20T00:00:00Z'));
    assert.equal(byId.b.avgMs, 100);
});

test('collectStepStats — 기준선 갱신 이력이 있으면 silent 아님', () => {
    const steps = [step('x')];
    const lines = [run('x', true)];
    const out = collectStepStats({
        steps, runLines: lines, now: NOW, days: 90,
        stateFilesByStep: { x: ['tools/state/foo_baseline.json'] },
        baselineInfo: { 'tools/state/foo_baseline.json': { lastTs: NOW - 86400e3, updates: 2 } },
    });
    assert.equal(out[0].verdict, 'ok'); // 실패 0이지만 기준선 갱신 흔적 = 발화 증거
    assert.equal(out[0].baselineUpdates, 2);
    assert.equal(out[0].lastBaselineTs, NOW - 86400e3);
});

test('collectStepStats — 기준선 잦은 갱신(≥6)은 noisy', () => {
    const steps = [step('y')];
    const out = collectStepStats({
        steps, runLines: [run('y', true)], now: NOW, days: 90,
        stateFilesByStep: { y: ['tools/state/b.json'] },
        baselineInfo: { 'tools/state/b.json': { lastTs: NOW, updates: 8 } },
    });
    assert.equal(out[0].verdict, 'noisy');
});


test('GT-05: parseCommitLog — git log --name-only 출력을 커밋 단위로 해석', () => {
    const parsed = parseCommitLog([
        '@@aaa111|2026-10-20T10:05:00Z|fix(core): 저장 오류 수정',
        'src/core/storage.js',
        'tests/unit/x.test.js',
        '',
        '@@bbb222|2026-10-20T10:20:00Z|chore: TRACE_MATRIX 재생성',
        'docs/dev/TRACE_MATRIX.md',
    ].join('\n'));
    assert.equal(parsed.length, 2);
    assert.equal(parsed[0].sha, 'aaa111');
    assert.equal(parsed[0].subject, 'fix(core): 저장 오류 수정');
    assert.deepEqual(parsed[0].files, ['src/core/storage.js', 'tests/unit/x.test.js']);
    assert.equal(parsed[1].files[0], 'docs/dev/TRACE_MATRIX.md');
});

test('GT-05: classifyFailureOutcomes — 검출·신선도 복구·미분류를 구분', () => {
    const runLines = [
        JSON.stringify({ ts: '2026-10-20T10:00:00Z', id: 'rerun-pass', ok: false, ms: 10 }),
        JSON.stringify({ ts: '2026-10-20T10:04:00Z', id: 'rerun-pass', ok: true, ms: 10 }),
        JSON.stringify({ ts: '2026-10-20T10:00:00Z', id: 'detected', ok: false, ms: 10 }),
        JSON.stringify({ ts: '2026-10-20T10:05:30.000Z', id: 'regenerated', ok: false, ms: 10 }),
        JSON.stringify({ ts: '2026-10-20T10:07:00.000Z', id: 'open', ok: false, ms: 10 }),
    ];
    const commits = [
        { sha: 'fix1', ts: Date.parse('2026-10-20T10:05:00Z'), subject: 'fix(core): 저장 오류 수정', files: ['src/core/storage.js'] },
        { sha: 'gen1', ts: Date.parse('2026-10-20T10:06:00Z'), subject: 'chore: TRACE_MATRIX 재생성', files: ['docs/dev/TRACE_MATRIX.md'] },
    ];
    const out = classifyFailureOutcomes({ runLines, commits, now: NOW, days: 90 });
    assert.equal(out['rerun-pass'].freshness, 1);
    assert.equal(out['rerun-pass'].detected, 0);
    assert.equal(out.detected.detected, 1);
    assert.equal(out.regenerated.freshness, 1);
    assert.equal(out.open.unknown, 1);
});

test('GT-04: collectBypassStats — 커밋 마크 우회를 타입별로 집계', () => {
    const lines = [
        JSON.stringify({ ts: '2026-10-20T10:00:00Z', gate: 'test-first', mechanism: 'commit-mark', sha: 'aaa111' }),
        JSON.stringify({ ts: '2026-10-20T11:00:00Z', gate: 'test-first', mechanism: 'commit-mark', sha: 'bbb222' }),
        JSON.stringify({ ts: '2026-10-20T12:00:00Z', gate: 'doc-sync', mechanism: 'env' }),
    ];
    const out = collectBypassStats({
        lines, now: NOW, days: 90,
        subjectBySha: { aaa111: 'fix(quiz): 오답 수정', bbb222: 'docs: 문서 갱신' },
    });
    const tf = out.find((r) => r.gate === 'test-first');
    assert.equal(tf.window, 2);
    assert.equal(tf.types.fix, 1);
    assert.equal(tf.types.docs, 1);
    const ds = out.find((r) => r.gate === 'doc-sync');
    assert.equal(ds.mech.env, 1);
});

test('GT-05: canonicalRunId — 레지스트리 미등록 시절의 synthetic id를 사용자 쿼리로 환산', () => {
    assert.equal(canonicalRunId({ id: 'step:check:cplx', via: 'step:cplx' }), 'cplx');
    assert.equal(canonicalRunId({ id: 'step:check:any', via: 'step:check:any' }), 'any');
    assert.equal(canonicalRunId({ id: 'content:unit', via: 'preset:ci' }), 'content:unit');
});

test('GT-08: collectTracePolicyStats — 동승·재생성 전용 커밋과 trace 실패·우회를 rollout 이후만 집계', () => {
    const rolloutTs = Date.parse('2026-12-02T02:11:34Z');
    const now = Date.parse('2026-12-20T00:00:00Z');
    const commits = [
        { sha: 'before', ts: rolloutTs - 1000, subject: 'chore: 이전', files: ['docs/dev/TRACE_MATRIX.md'] },
        { sha: 'rollout', ts: rolloutTs, subject: 'feat(gates): Phase 1', files: ['tools/check/autoderive.js', 'docs/dev/TRACE_MATRIX.md'] },
        { sha: 'feature', ts: Date.parse('2026-12-03T00:00:00Z'), subject: 'feat: 기능', files: ['src/a.js', 'docs/dev/TRACE_MATRIX.md'] },
        { sha: 'regen', ts: Date.parse('2026-12-04T00:00:00Z'), subject: 'chore: TRACE_MATRIX 재생성', files: ['docs/dev/TRACE_MATRIX.md'] },
        { sha: 'plain', ts: Date.parse('2026-12-05T00:00:00Z'), subject: 'docs: 문서', files: ['docs/dev/SPEC.md'] },
    ];
    const runLines = [
        JSON.stringify({ ts: '2026-12-03T00:00:00Z', id: 'ci:trace', ok: true, ms: 100 }),
        JSON.stringify({ ts: '2026-12-04T00:00:00Z', id: 'content:trace', ok: false, ms: 100 }),
        JSON.stringify({ ts: '2026-12-04T01:00:00Z', id: 'content:unit', ok: false, ms: 100 }),
        JSON.stringify({ ts: '2026-12-01T00:00:00Z', id: 'ci:trace', ok: false, ms: 100 }),
    ];
    const bypassLines = [
        JSON.stringify({ ts: '2026-12-03T00:00:00Z', gate: 'autoderive', mechanism: 'env' }),
        JSON.stringify({ ts: '2026-12-03T00:00:00Z', gate: 'test-first', mechanism: 'env' }),
        JSON.stringify({ ts: '2026-12-01T00:00:00Z', gate: 'autoderive', mechanism: 'env' }),
    ];
    const out = collectTracePolicyStats({ commits, runLines, bypassLines, rolloutTs, now, requiredDays: 30 });
    assert.equal(out.observed, true);
    assert.equal(out.commits, 3); // rollout 커밋 자체는 운영 관측에서 제외
    assert.equal(out.traceCommits, 2);
    assert.equal(out.traceCoCommits, 1);
    assert.equal(out.traceOnlyCommits, 1);
    assert.equal(out.traceOnlyRate, 1 / 3);
    assert.equal(out.traceStepRuns, 2);
    assert.equal(out.traceStepFails, 1);
    assert.equal(out.autoderiveBypasses, 1);
    assert.equal(out.decisionReady, false);
    assert.equal(out.dueTs, rolloutTs + 30 * 86400e3);
});

test('GT-08: collectTracePolicyStats — 30일 경과 시 판정 입력 충족, rollout 부재 시 미관측', () => {
    const rolloutTs = Date.parse('2026-12-02T02:11:34Z');
    const ready = collectTracePolicyStats({
        commits: [], runLines: [], bypassLines: [], rolloutTs,
        now: rolloutTs + 30 * 86400e3, requiredDays: 30,
    });
    assert.equal(ready.decisionReady, true);
    assert.equal(ready.elapsedDays, 30);
    const missing = collectTracePolicyStats({ commits: [], runLines: [], bypassLines: [], rolloutTs: null });
    assert.equal(missing.observed, false);
    assert.equal(missing.decisionReady, false);
});
