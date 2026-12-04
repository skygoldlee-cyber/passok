// tests/unit/ai/golden-eval.test.js — 골든셋 추출·평가 지표 (AI-51)
// @spec AI-51 — 골든셋 deterministic 층화 표본·동결 스냅샷 무결성·평가 지표 순수부

import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const require = createRequire(import.meta.url);
const { mulberry32, shuffled } = require('../../../tools/ai/ai_golden_build.js');
const { refAgreement, refNumRecall, gradeDraft } = require('../../../tools/ai/lib/eval_tasks.js');
const { percentile, sumCost } = require('../../../tools/ai/ai_modeleval.js');

describe('mulberry32/shuffled — deterministic 표본 (AI-51)', () => {
    test('같은 시드는 같은 난수열', () => {
        const a = mulberry32(42), b = mulberry32(42);
        for (let i = 0; i < 10; i++) assert.equal(a(), b());
    });
    test('다른 시드는 다른 열', () => {
        const a = mulberry32(1), b = mulberry32(2);
        assert.notEqual(a(), b());
    });
    test('shuffled는 순열을 보존하고 deterministic', () => {
        const arr = Array.from({ length: 30 }, (_, i) => i);
        const s1 = shuffled(arr, mulberry32(7));
        const s2 = shuffled(arr, mulberry32(7));
        assert.deepEqual(s1, s2);
        assert.deepEqual([...s1].sort((x, y) => x - y), arr, '원소 집합 보존');
        assert.deepEqual(arr, Array.from({ length: 30 }, (_, i) => i), '원본 불변');
    });
});

describe('refNumRecall — 참조 수치 재현 (AI-51)', () => {
    test('참조의 2자리+ 숫자 중 출력 포함 비율', () => {
        assert.equal(refNumRecall('14% 이상이면 고령사회이고 20% 이상이면 초고령사회이다', '7%, 14%, 20% 기준'), 1);
    });
    test('참조에 숫자 없으면 null (측정 불가 — 무작위 일치 오인 방지)', () => {
        assert.equal(refNumRecall('아무 텍스트', '숫자 없는 참조'), null);
    });
    test('1자리 숫자는 무시', () => {
        assert.equal(refNumRecall('7 기준', '7 기준'), null);
    });
});

describe('refAgreement — 골든 진리 태그 Jaccard (AI-51)', () => {
    test('refTags 보유 문항만 채점, 평균 Jaccard', () => {
        const perQ = new Map([[1, ['유형A', '유형B']], [2, ['유형A']]]);
        const golden = [
            { qnum: 1, refTags: ['유형A'] },          // J = 1/2
            { qnum: 2, refTags: ['유형A', '유형C'] },  // J = 1/2
            { qnum: 3, refTags: [] },                  // 제외
        ];
        const r = refAgreement(perQ, golden);
        assert.equal(r.n, 2);
        assert.equal(r.meanJaccard, 0.5);
    });
    test('refTags 보유 문항이 없으면 null', () => {
        assert.equal(refAgreement(new Map(), [{ qnum: 1, refTags: [] }]), null);
    });
});

describe('gradeDraft — 동결 lineCount 기준 인용 판정 (AI-51 골든 재현성)', () => {
    test('lineCount 전달 시 파일 접근 없이 범위 판정', () => {
        const text = '### Q1. 테스트 문항?\n① a ② b ③ c ④ d ⑤ e\n\n**Q1답**\n> **정답: ①**\n> **근거 라인: L50**\n> **해설**: 근거.\n';
        const ok = gradeDraft(text, null, 100);   // L50 ≤ 100 → 유효
        assert.equal(ok.citationValid, 1);
        const bad = gradeDraft(text, null, 40);   // L50 > 40 → 무효 (파일 부재인데도 throw 없음)
        assert.equal(bad.citationValid, 0);
    });
});

describe('percentile/sumCost — 지연·비용 집계 (AI-51)', () => {
    test('percentile 기본 동작', () => {
        assert.equal(percentile([10, 20, 30, 40], 0.5), 20);
        assert.equal(percentile([10, 20, 30, 40], 0.95), 40);
        assert.equal(percentile([], 0.5), null);
    });
    test('sumCost — 정규화 토큰 합산·미등록 가격 카운트', () => {
        const u = { promptTokenCount: 1000, candidatesTokenCount: 100, thoughtsTokenCount: 50 };
        const priced = sumCost([u], 'gemini', 'gemini-3.8-flash');
        assert.equal(priced.input, 1000);
        assert.equal(priced.thinking, 50);
        assert.ok(priced.costUsd > 0);
        const unpriced = sumCost([u], 'gemini', 'no-such-model');
        assert.equal(unpriced.unpriced, 1);
    });
});

describe('golden_set.json — 동결 아티팩트 무결성 (AI-51)', () => {
    const goldenPath = path.join(ROOT, 'tools', 'ai', 'golden_set.json');
    const g = JSON.parse(fs.readFileSync(goldenPath, 'utf-8'));

    test('층화 구조 — 3개 태스크·시드·버전 존재, 설계 범위(100~200건) 내', () => {
        assert.ok(Array.isArray(g.trap) && Array.isArray(g.explain) && Array.isArray(g.draft));
        assert.equal(typeof g.seed, 'number');
        const total = g.trap.length + g.explain.length + g.draft.length;
        assert.ok(total >= 100 && total <= 200, `총 ${total}건 — 설계 초기 범위 100~200`);
    });
    test('trap 항목 — 동결 입력 전문(발문·선지·정답) 존재', () => {
        for (const t of g.trap) {
            assert.ok(t.stem && t.options.length >= 2 && t.answerNum >= 1, `${t.id} 입력 불완전`);
            assert.ok(Array.isArray(t.refTags));
        }
    });
    test('explain 항목 — 근거·참조 해설 동결 (수치 충실도 지표의 기준)', () => {
        for (const e of g.explain) {
            assert.ok(e.evidence && e.evidence.text.length > 0, `${e.id} 근거 구절 없음`);
            assert.ok(e.refExplain && e.refExplain.length > 0, `${e.id} 참조 해설 없음`);
            assert.ok(e.answer, `${e.id} 정답 표기 없음`);
        }
    });
    test('draft 항목 — 청크 텍스트·lineCount 동결, 라인 범위 일치', () => {
        for (const d of g.draft) {
            assert.ok(d.text.length >= 800, `${d.id} 청크 너무 작음 — 대표성 없음`);
            assert.ok(d.endLine <= d.lineCount, `${d.id} 범위 초과`);
            assert.equal(d.text.split('\n').length, d.endLine - d.startLine + 1, `${d.id} 청크 라인수 불일치`);
        }
    });
    test('시험 층화 — 2개 이상 시험 포함', () => {
        const exams = new Set([...g.trap, ...g.explain].map(x => x.exam));
        assert.ok(exams.size >= 2, `시험 ${exams.size}개뿐`);
    });
});
