// tests/unit/ai/llm-cost.test.js — LLM 원가 계산·평가 하네스 순수부 (AI-49, AI-51)
// @spec AI-47 — 작업 라우팅 해석 (정책 primary·폴백 체인·환경변수 오버라이드)
// @spec AI-48 — deepseek 어댑터 계약 (환경변수·모델 해석·요청 본문·응답 추출)
// @spec AI-52 — 데이터 등급 강제 (등급 위반 전송 차단·공급자별 허용 등급 정합)
// @spec AI-49 — 가격표 effectiveFrom~To 버전·공급자 usage 정규화·thinking 출력 합산 과금·미등록 모델 unpriced
// @spec AI-51 — 평가 하네스 기계 채점 순수부 (환각 숫자 프록시·문장 수·초안 파서 적합성 채점)

import { test, describe, after } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const _tmpDirs = [];
after(() => { for (const d of _tmpDirs) fs.rmSync(d, { recursive: true, force: true }); });
function tmpDir() { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'llmcost-')); _tmpDirs.push(d); return d; }

const require = createRequire(import.meta.url);
const { costOf, priceFor, normalizeUsage } = require('../../../tools/ai/lib/cost_calc.js');
const { gradeDraft, sentenceCount, foreignNumbers } = require('../../../tools/ai/ai_thinking_eval.js');

const GEMINI_USAGE = { promptTokenCount: 1000, candidatesTokenCount: 200, thoughtsTokenCount: 300 };

describe('normalizeUsage — 공급자별 usage 정규화 (AI-49)', () => {
    test('gemini — promptTokenCount/candidatesTokenCount/thoughtsTokenCount', () => {
        const n = normalizeUsage('gemini', GEMINI_USAGE);
        assert.deepEqual(n, { inputTokens: 1000, outputTokens: 200, thinkingTokens: 300 });
    });
    test('openai — prompt_tokens/completion_tokens + reasoning_details', () => {
        const n = normalizeUsage('openai', { prompt_tokens: 500, completion_tokens: 100, completion_tokens_details: { reasoning_tokens: 50 } });
        assert.deepEqual(n, { inputTokens: 500, outputTokens: 100, thinkingTokens: 50 });
    });
    test('anthropic — input_tokens/output_tokens', () => {
        const n = normalizeUsage('anthropic', { input_tokens: 700, output_tokens: 150 });
        assert.deepEqual(n, { inputTokens: 700, outputTokens: 150, thinkingTokens: 0 });
    });
    test('deepseek — OpenAI-compatible 계약 (prompt_tokens/completion_tokens + reasoning)', () => {
        const n = normalizeUsage('deepseek', {
            prompt_tokens: 800, completion_tokens: 120,
            prompt_cache_hit_tokens: 300, prompt_cache_miss_tokens: 500,
            completion_tokens_details: { reasoning_tokens: 40 },
        });
        assert.deepEqual(n, { inputTokens: 800, outputTokens: 120, thinkingTokens: 40 });
    });
    test('usage 부재 — 0으로 정규화 (throw 없음)', () => {
        assert.deepEqual(normalizeUsage('gemini', undefined), { inputTokens: 0, outputTokens: 0, thinkingTokens: 0 });
    });
});

describe('priceFor — effectiveFrom~To 버전 해석 (AI-49)', () => {
    test('프로모션 기간 — 2026-12-30은 $0.75/$3.75', () => {
        const p = priceFor('gemini', 'gemini-3.8-flash', '2026-12-30T00:00:00Z');
        assert.equal(p.inputPerMtok, 0.75);
        assert.equal(p.outputPerMtok, 3.75);
    });
    test('표준가 — 2027-01-01부터 $1.5/$7.5 (effectiveTo 경계 배타)', () => {
        const p = priceFor('gemini', 'gemini-3.8-flash', '2027-01-01T00:00:00Z');
        assert.equal(p.inputPerMtok, 1.5);
        assert.equal(p.outputPerMtok, 7.5);
    });
    test('미등록 모델 — null (0원 오인 방지)', () => {
        assert.equal(priceFor('gemini', 'no-such-model', '2026-12-01'), null);
    });
    test('deepseek-flash/v4-pro — 피크 상한 단가 등록 (AI-48)', () => {
        const f = priceFor('deepseek', 'deepseek-flash', '2026-12-04T00:00:00Z');
        assert.equal(f.inputPerMtok, 0.3);
        assert.equal(f.outputPerMtok, 1.2);
        const p = priceFor('deepseek', 'deepseek-v4-pro', '2026-12-04T00:00:00Z');
        assert.equal(p.inputPerMtok, 1.32);
        assert.equal(p.outputPerMtok, 3.96);
    });
});

describe('PROVIDERS.deepseek — 어댑터 계약 (AI-48)', () => {
    const { PROVIDERS } = require('../../../tools/ai/llm_client.js');
    test('env·modelEnv·기본모델·URL 계약', () => {
        const d = PROVIDERS.deepseek;
        assert.equal(d.env, 'DEEPSEEK_API_KEY');
        assert.equal(d.modelEnv, 'DEEPSEEK_MODEL');
        assert.equal(d.defaultModel, 'deepseek-flash');
        assert.equal(d.url, 'https://api.deepseek.com/chat/completions');
    });
    test('buildBody — OpenAI-compatible messages 계약', () => {
        const body = PROVIDERS.deepseek.buildBody('deepseek-flash', 'SYS', 'PROMPT', 1234);
        assert.equal(body.model, 'deepseek-flash');
        assert.equal(body.max_tokens, 1234);
        assert.deepEqual(body.messages, [
            { role: 'system', content: 'SYS' },
            { role: 'user', content: 'PROMPT' },
        ]);
    });
    test('extract — choices[0].message.content + usage', () => {
        const out = PROVIDERS.deepseek.extract({
            choices: [{ message: { content: '텍스트' } }],
            usage: { prompt_tokens: 10, completion_tokens: 5 },
        });
        assert.equal(out.text, '텍스트');
        assert.equal(out.usage.prompt_tokens, 10);
    });
    test('extract — 응답 누락 시 throw 없이 빈 문자열', () => {
        assert.equal(PROVIDERS.deepseek.extract({}).text, '');
    });
    test('thinkingBudget 0 — thinking disabled 매핑 (기본은 enabled라 명시 필요)', () => {
        const off = PROVIDERS.deepseek.buildBody('deepseek-flash', null, 'P', 100, 0);
        assert.deepEqual(off.thinking, { type: 'disabled' });
    });
    test('thinkingBudget 미설정·양수 — thinking 파라미터 생략 (공급자 기본값 위임)', () => {
        assert.equal(PROVIDERS.deepseek.buildBody('deepseek-flash', null, 'P', 100).thinking, undefined);
        assert.equal(PROVIDERS.deepseek.buildBody('deepseek-flash', null, 'P', 100, 500).thinking, undefined);
    });
});

describe('costOf — 추정 원가 (AI-49)', () => {
    test('thinking은 출력에 합산 과금 — billed = input×단가 + (output+thinking)×단가', () => {
        // 입력 1000×0.75/1M + 출력 (200+300)×3.75/1M = 0.00075 + 0.001875
        const c = costOf('gemini', 'gemini-3.8-flash', GEMINI_USAGE, '2026-12-01T00:00:00Z');
        assert.ok(Math.abs(c.costUsd - (0.00075 + 0.001875)) < 1e-9, `cost=${c.costUsd}`);
    });
    test('2027 표준가는 동일 사용량의 정확히 2배', () => {
        const a = costOf('gemini', 'gemini-3.8-flash', GEMINI_USAGE, '2026-12-01T00:00:00Z');
        const b = costOf('gemini', 'gemini-3.8-flash', GEMINI_USAGE, '2027-01-15T00:00:00Z');
        assert.ok(Math.abs(b.costUsd - a.costUsd * 2) < 1e-9);
    });
    test('미등록 모델 — costUsd null + unpriced 플래그', () => {
        const c = costOf('gemini', 'future-model-x', GEMINI_USAGE);
        assert.equal(c.costUsd, null);
        assert.equal(c.unpriced, true);
    });
});

describe('foreignNumbers — 미입력 숫자 환각 프록시 (AI-51)', () => {
    test('입력에 없는 2자리+ 숫자만 검출', () => {
        const out = foreignNumbers('정답은 42이고 기간은 30일입니다', '문항에 42가 나옴');
        assert.deepEqual(out, ['30']);
    });
    test('입력에 있는 숫자·1자리 숫자는 미검출', () => {
        assert.deepEqual(foreignNumbers('7%에서 14%로', '7%와 14%가 근거'), []);
    });
});

describe('sentenceCount — 문장 수 프록시 (AI-51)', () => {
    test('종결어미+마침표 기준 카운트', () => {
        assert.ok(sentenceCount('정답입니다. 오답은 틀렸습니다.') >= 2);
    });
    test('빈 문자열도 throw 없이 1 반환', () => {
        assert.equal(sentenceCount(''), 1);
    });
});

describe('gradeDraft — 초안 기계 채점 (AI-51)', () => {
    function fixtureBook() {
        // 40라인 교재 — 인용 L30은 유효, L99는 범위 초과
        const f = path.join(tmpDir(), 'book.md');
        fs.writeFileSync(f, Array.from({ length: 40 }, (_, i) => `라인 ${i + 1}`).join('\n'));
        return f;
    }
    const DRAFT = `### Q1. 고령사회 기준으로 옳은 것은?
① 3% ② 5% ③ 7% ④ 14% ⑤ 30%

**Q1답**
> **정답: ④**
> **근거 라인: L30**
> **해설**: 14% 이상이면 고령사회이다.
`;
    test('정상 초안 — 파서 적합·인용 유효·규칙 위반 0', () => {
        const g = gradeDraft(DRAFT, fixtureBook());
        assert.equal(g.generated, 1);
        assert.equal(g.parserOk, 1);
        assert.equal(g.citationValid, 1);
        assert.equal(g.citationTotal, 1);
        assert.equal(g.forbiddenStems, 0);
        assert.equal(g.negativeStems, 0);
    });
    test('인용 범위 초과·금지 발문·부정 발문 검출', () => {
        const bad = DRAFT.replace('L30', 'L99')
            .replace('고령사회 기준으로 옳은 것은?', '아래 본문에서 옳지 않은 것은?');
        const g = gradeDraft(bad, fixtureBook());
        assert.equal(g.citationValid, 0, 'L99는 40라인 파일에서 무효');
        assert.equal(g.forbiddenStems, 1, '본문·아래 금지 표현');
        assert.equal(g.negativeStems, 1, '옳지 않은 부정 발문');
    });
    test('파싱 불가 텍스트도 throw 없이 0 집계', () => {
        const g = gradeDraft('이것은 문제 형식이 아닌 텍스트', fixtureBook());
        assert.equal(g.generated, 0);
        assert.equal(g.parserOk, 0);
    });
});

describe('resolveRoute — 작업 라우팅·등급 강제 (AI-47/AI-52)', () => {
    const { resolveRoute, policy } = require('../../../tools/ai/llm_client.js');
    const saved = {};
    function setEnv(patch) {
        for (const k of ['AI_PROVIDER', 'AI_API_KEY', 'AI_MODEL', 'DEEPSEEK_API_KEY', 'GEMINI_API_KEY', 'OPENAI_API_KEY']) {
            if (!(k in saved)) saved[k] = process.env[k];
            if (patch[k] === undefined) delete process.env[k]; else process.env[k] = patch[k];
        }
    }
    after(() => { for (const [k, v] of Object.entries(saved)) { if (v === undefined) delete process.env[k]; else process.env[k] = v; } });

    test('AI_PROVIDER env 명시 — 라우팅보다 우선 (평가 오버라이드)', () => {
        setEnv({ AI_PROVIDER: 'gemini', DEEPSEEK_API_KEY: 'x', GEMINI_API_KEY: 'x' });
        const r = resolveRoute('trap');
        assert.equal(r.provider, 'gemini');
        assert.equal(r.routed, false);
    });
    test('env 없음 + trap — 정책 primary deepseek로 라우팅', () => {
        setEnv({ DEEPSEEK_API_KEY: 'x', GEMINI_API_KEY: 'x' });
        delete process.env.AI_PROVIDER;
        const r = resolveRoute('trap');
        assert.equal(r.provider, 'deepseek');
        assert.equal(r.model, 'deepseek-flash');
        assert.equal(r.routed, true);
    });
    test('primary 키 부재 — fallback 체인(gemini)으로 해석', () => {
        setEnv({ GEMINI_API_KEY: 'x' });
        delete process.env.DEEPSEEK_API_KEY; delete process.env.AI_PROVIDER;
        const r = resolveRoute('trap');
        assert.equal(r.provider, 'gemini');
    });
    test('task 미전달·미선언 — defaultProvider(gemini)', () => {
        setEnv({ GEMINI_API_KEY: 'x' });
        delete process.env.AI_PROVIDER;
        assert.equal(resolveRoute().provider, 'gemini');
        assert.equal(resolveRoute('dupcheck').provider, 'gemini');
    });
    test('등급 위반 — deepseek으로 personal-data 작업 강제 시 throw (전송 전 차단)', () => {
        setEnv({ AI_PROVIDER: 'deepseek', DEEPSEEK_API_KEY: 'x' });
        assert.throws(() => resolveRoute('form_extract'), /데이터 정책 위반/);
    });
    test('learning-metadata 작업 — deepseek 강제도 throw, gemini는 허용', () => {
        setEnv({ AI_PROVIDER: 'deepseek', DEEPSEEK_API_KEY: 'x' });
        assert.throws(() => resolveRoute('wrong_feedback'), /데이터 정책 위반/);
        setEnv({ AI_PROVIDER: 'gemini', GEMINI_API_KEY: 'x' });
        assert.equal(resolveRoute('wrong_feedback').provider, 'gemini');
    });
    test('정책 자체 정합 — 모든 작업의 primary·fallback·defaultProvider가 해당 등급 허용', () => {
        const pol = policy();
        for (const [name, t] of Object.entries(pol.tasks)) {
            const chain = [t.primary, ...(t.fallback || []), pol.defaultProvider].filter(Boolean);
            for (const prov of chain) {
                const allowed = pol.providers[prov]?.allowedGrades || [];
                assert.ok(allowed.includes(t.grade),
                    `${name}(${t.grade})의 라우팅 ${prov}가 등급 미허용 — 정책 수정 필요`);
            }
        }
    });
    test('정책 — deepseek는 public-content만·runtime 비활성 (설계 §8.2)', () => {
        const pol = policy();
        assert.deepEqual(pol.providers.deepseek.allowedGrades, ['public-content']);
        assert.equal(pol.providers.deepseek.runtime, false);
    });
});
