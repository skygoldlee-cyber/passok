#!/usr/bin/env node
/**
 * llm_client.js — LLM 공급자 추상화
 * @spec AI-02, AI-47, AI-48, AI-52
 *
 * AI_PROVIDER=openai|anthropic|gemini|deepseek (기본 openai), 키는 AI_API_KEY 또는
 * 공급자별 키(OPENAI_API_KEY·ANTHROPIC_API_KEY·GEMINI_API_KEY·DEEPSEEK_API_KEY).
 * 모델은 AI_MODEL → 공급자별 모델 env(OPENAI_MODEL·ANTHROPIC_MODEL·GEMINI_MODEL·DEEPSEEK_MODEL)
 * → defaultModel 순으로 해석 — GEMINI_MODEL은 ai-proxy Edge Function의
 * 시크릿명과 같은 규약 (외부 주입으로 코드 수정 없이 모델 교체).
 * 키는 .env/환경변수 로컬 전용 — 저장소·번들 포함 금지 (설계 §2-4).
 *
 * --dry-run / 키 부재 시 complete()가 {dryRun:true} 를 반환하고 호출하지 않는다 —
 * 키 없이도 도구 동작(스캔·초안 골격·프롬프트 기록)을 검증 가능.
 */

'use strict';

const fs = require('fs');
const path = require('path');
const { DRAFT_DIR } = require('./lib/ai_common.js');
const { costOf } = require('./lib/cost_calc.js');

const PROVIDERS = {
    openai: {
        env: 'OPENAI_API_KEY',
        modelEnv: 'OPENAI_MODEL',
        defaultModel: 'gpt-4o-mini',
        url: 'https://api.openai.com/v1/chat/completions',
        buildBody: (model, system, prompt, maxTokens) => ({
            model, max_tokens: maxTokens,
            messages: [
                ...(system ? [{ role: 'system', content: system }] : []),
                { role: 'user', content: prompt },
            ],
        }),
        headers: key => ({ 'Authorization': `Bearer ${key}` }),
        extract: j => ({ text: j.choices?.[0]?.message?.content || '', usage: j.usage }),
    },
    anthropic: {
        env: 'ANTHROPIC_API_KEY',
        modelEnv: 'ANTHROPIC_MODEL',
        defaultModel: 'claude-haiku-4-5-20251001',
        url: 'https://api.anthropic.com/v1/messages',
        buildBody: (model, system, prompt, maxTokens) => ({
            model, max_tokens: maxTokens,
            ...(system ? { system } : {}),
            messages: [{ role: 'user', content: prompt }],
        }),
        headers: key => ({ 'x-api-key': key, 'anthropic-version': '2023-06-01' }),
        extract: j => ({
            text: (j.content || []).map(b => b.text || '').join(''),
            usage: j.usage,
        }),
    },
    deepseek: {
        // OpenAI-compatible chat/completions 계약 (AI-48 — DOC-DSN-64 §5).
        // 저비용 대량 분류·초안 후보 — 데이터 정책상 공개 콘텐츠 author-time 실험 전용 (§8)
        // thinkingBudget 매핑: 0이면 thinking 비활성(api-docs.deepseek.com — 기본은 enabled/high).
        // 토큰 예산 개념이 없어 0 외 값은 미설정과 동일하게 공급자 기본값에 위임
        env: 'DEEPSEEK_API_KEY',
        modelEnv: 'DEEPSEEK_MODEL',
        defaultModel: 'deepseek-flash',
        url: 'https://api.deepseek.com/chat/completions',
        buildBody: (model, system, prompt, maxTokens, thinkingBudget) => ({
            model, max_tokens: maxTokens,
            messages: [
                ...(system ? [{ role: 'system', content: system }] : []),
                { role: 'user', content: prompt },
            ],
            ...(thinkingBudget === 0 ? { thinking: { type: 'disabled' } } : {}),
        }),
        headers: key => ({ 'Authorization': `Bearer ${key}` }),
        extract: j => ({ text: j.choices?.[0]?.message?.content || '', usage: j.usage }),
    },
    gemini: {
        env: 'GEMINI_API_KEY',
        modelEnv: 'GEMINI_MODEL',
        defaultModel: 'gemini-3.8-flash',
        // key는 쿼리 파라미터 — buildUrl에서 처리
        // thinkingBudget: 미설정 시 generationConfig 자체를 넣지 않아 기존 동작 동일.
        // GEMINI_THINKING_BUDGET env 또는 complete() opts.thinkingBudget으로 제어
        // (0=thinking 끔 — DOC-DSN-64 §10.1: 과금 출력의 38.9%가 thinking인 실측에서 온 절감 레버)
        buildBody: (model, system, prompt, maxTokens, thinkingBudget) => ({
            contents: [{ parts: [{ text: prompt }] }],
            ...(system ? { systemInstruction: { parts: [{ text: system }] } } : {}),
            ...(thinkingBudget != null ? { generationConfig: { thinkingConfig: { thinkingBudget } } } : {}),
        }),
        headers: () => ({}),
        extract: j => ({
            text: (j.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join(''),
            usage: j.usageMetadata,
        }),
        buildUrl: (model, key) =>
            `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`,
    },
};

function providerName() {
    return (process.env.AI_PROVIDER || 'openai').toLowerCase();
}
function apiKey() {
    const p = PROVIDERS[providerName()];
    return process.env.AI_API_KEY || (p ? process.env[p.env] : undefined);
}
function modelName() {
    const p = PROVIDERS[providerName()];
    return process.env.AI_MODEL || (p && process.env[p.modelEnv]) || (p ? p.defaultModel : undefined);
}
function isAvailable() {
    return !!PROVIDERS[providerName()] && !!apiKey();
}

/* ── 작업 라우팅·데이터 등급 정책 (llm_policy.json — AI-47 초기 인스턴스/AI-52) ── */
let _policy = null;
function policy() {
    if (!_policy) {
        try { _policy = JSON.parse(fs.readFileSync(path.join(__dirname, 'llm_policy.json'), 'utf8')); }
        catch { _policy = { providers: {}, tasks: {} }; }
    }
    return _policy;
}

function keyOf(prov) {
    const p = PROVIDERS[prov];
    return p ? (process.env.AI_API_KEY || process.env[p.env]) : undefined;
}

/**
 * task 라우팅 해석 — AI-47 초기 인스턴스 + AI-52 등급 강제.
 * 우선순위: ① AI_PROVIDER env 명시(평가·검증용 오버라이드) → ② 정책 task.primary
 *   (키 부재 시 fallback 순회) → ③ 정책 defaultProvider → ④ 'openai' 레거시 기본.
 * 정책상 해당 작업 등급을 허용하지 않는 공급자로 해석되면 throw — 전송 전 차단.
 * @param {string} [task] llm_policy.json tasks 키 (trap·explain·draft 등)
 * @returns {{provider:string, model:string|undefined, key:string|undefined, grade:string|null, routed:boolean}}
 */
function resolveRoute(task) {
    const pol = policy();
    const t = task && pol.tasks ? pol.tasks[task] : null;
    const grade = t?.grade || null;
    let provider;
    let routed = false;
    if (process.env.AI_PROVIDER) {
        provider = providerName();
    } else if (t?.primary) {
        routed = true;
        const chain = [t.primary, ...(t.fallback || []), pol.defaultProvider].filter(Boolean);
        provider = chain.find(p => PROVIDERS[p] && keyOf(p)) || chain[0];
    } else {
        provider = pol.defaultProvider && PROVIDERS[pol.defaultProvider] ? pol.defaultProvider : providerName();
    }
    if (!PROVIDERS[provider]) throw new Error(`지원하지 않는 AI_PROVIDER: ${provider}`);
    // AI-52 — 등급 강제: 정책상 허용되지 않는 공급자로의 전송은 호출 전 차단
    if (grade) {
        const allowed = pol.providers?.[provider]?.allowedGrades || [];
        if (!allowed.includes(grade)) {
            throw new Error(`데이터 정책 위반: ${task}(${grade})은 ${provider}에 전송 불가 (llm_policy.json — 허용: ${allowed.join(', ') || '없음'})`);
        }
    }
    const p = PROVIDERS[provider];
    const model = process.env.AI_MODEL || process.env[p.modelEnv] || p.defaultModel;
    return { provider, model, key: keyOf(provider), grade, routed };
}

function logUsage(rec) {
    fs.mkdirSync(DRAFT_DIR, { recursive: true });
    fs.appendFileSync(path.join(DRAFT_DIR, '_llm_usage.jsonl'),
        JSON.stringify({ ts: new Date().toISOString(), ...rec }) + '\n');
}

/**
 * 텍스트 완성. dryRun/키 부재 시 API를 호출하지 않고 {dryRun:true} 반환.
 * @returns {Promise<{text,usage}|{dryRun:true,prompt:string}>}
 */
/** thinkingBudget 해석 — opts 우선, 없으면 GEMINI_THINKING_BUDGET env. 둘 다 없으면 null(미설정=기존 동작) */
function resolveThinkingBudget(opt) {
    if (opt != null) return opt;
    const env = process.env.GEMINI_THINKING_BUDGET;
    if (env == null || env === '') return null;
    const n = parseInt(env, 10);
    return Number.isFinite(n) ? n : null;
}

async function complete(prompt, { system, maxTokens = 2000, dryRun = false, retries = 3, thinkingBudget, task } = {}) {
    const route = resolveRoute(task);
    const prov = PROVIDERS[route.provider];
    if (dryRun || !route.key) {
        logUsage({ provider: route.provider, model: route.model, dryRun: true, promptChars: prompt.length,
            ...(task ? { task } : {}) });
        return { dryRun: true, prompt };
    }
    const model = route.model;
    const budget = resolveThinkingBudget(thinkingBudget);
    const url = prov.buildUrl ? prov.buildUrl(model, route.key) : prov.url;
    const body = prov.buildBody(model, system, prompt, maxTokens, budget);
    const headers = { 'Content-Type': 'application/json', ...prov.headers(route.key) };

    let lastErr;
    for (let attempt = 0; attempt < retries; attempt++) {
        try {
            const res = await fetch(url, { method: 'POST', headers, body: JSON.stringify(body) });
            if (res.status === 429 || res.status >= 500) {
                lastErr = new Error(`HTTP ${res.status}: ${(await res.text()).slice(0, 300)}`);
                await new Promise(r => setTimeout(r, 1000 * 2 ** attempt));
                continue;
            }
            if (!res.ok) throw new Error(`HTTP ${res.status}: ${(await res.text()).slice(0, 300)}`);
            const json = await res.json();
            const out = prov.extract(json);
            // AI-49 — 정규화 토큰·추정 원가를 로그에 동봉 (원시 usage도 유지 — 재계산 대비)
            const cost = costOf(route.provider, model, out.usage);
            logUsage({
                provider: route.provider, model, usage: out.usage, promptChars: prompt.length,
                ...(task ? { task } : {}), ...(route.routed ? { routed: true } : {}),
                inputTokens: cost.inputTokens, outputTokens: cost.outputTokens, thinkingTokens: cost.thinkingTokens,
                ...(cost.costUsd != null ? { costUsd: +cost.costUsd.toFixed(8) } : { unpriced: true }),
                ...(budget != null ? { thinkingBudget: budget } : {}),
            });
            return { text: out.text, usage: out.usage };
        } catch (e) {
            lastErr = e;
            if (attempt < retries - 1) await new Promise(r => setTimeout(r, 1000 * 2 ** attempt));
        }
    }
    throw lastErr;
}

/** JSON 출력 요구 + 코드펜스 제거 + 파싱. 실패 시 null 반환(호출측에서 폐기 표시). */
async function completeJson(prompt, opts = {}) {
    const res = await complete(prompt + '\n\n응답은 반드시 유효한 JSON만 출력하라. 코드펜스·설명문 금지.', opts);
    if (res.dryRun) return res;
    const text = res.text.replace(/```(?:json)?/g, '').trim();
    try {
        return { data: JSON.parse(text), usage: res.usage };
    } catch {
        return { data: null, raw: text, usage: res.usage };
    }
}

module.exports = { complete, completeJson, providerName, modelName, isAvailable, resolveRoute, policy, PROVIDERS };
