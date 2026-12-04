/**
 * cost_calc.js — LLM 사용량 → 추정 원가 계산 (AI-49)
 * @spec AI-49
 *
 * 정본 가격표는 tools/ai/llm_prices.json — effectiveFrom~To 버전으로 관리해
 * 과거 로그 재계산 시에도 당시 가격을 적용한다. 추정치는 회계상 청구액이 아니라
 * 관리용 근사치다 (DOC-DSN-64 §7.2).
 *
 * 공급자별 usage 응답 형태를 정규화한다:
 *   gemini    usageMetadata { promptTokenCount, candidatesTokenCount, thoughtsTokenCount }
 *   openai    usage { prompt_tokens, completion_tokens } — deepseek도 동일 계약 (OpenAI-compatible)
 *   anthropic usage { input_tokens, output_tokens }
 * thinking 토큰은 출력에 합산 과금(Gemini 계약) — billed output = output + thinking.
 */
'use strict';

const fs = require('fs');
const path = require('path');

const PRICE_FILE = path.join(__dirname, '..', 'llm_prices.json');

let _cache = null;
function priceTable() {
    if (!_cache) _cache = JSON.parse(fs.readFileSync(PRICE_FILE, 'utf8')).prices;
    return _cache;
}

/** 공급자별 usage 원형 → 정규화 { inputTokens, outputTokens, thinkingTokens } */
function normalizeUsage(provider, usage) {
    if (!usage) return { inputTokens: 0, outputTokens: 0, thinkingTokens: 0 };
    if (provider === 'gemini') {
        return {
            inputTokens: usage.promptTokenCount || 0,
            outputTokens: usage.candidatesTokenCount || 0,
            thinkingTokens: usage.thoughtsTokenCount || 0,
        };
    }
    if (provider === 'openai' || provider === 'deepseek') {
        // deepseek는 OpenAI-compatible usage 계약 — prompt_cache_hit/miss_tokens 부속은
        // 캐시 할인 추정에 쓸 수 있으나 가격표가 시간대·캐시 구분을 못 하므로 상한 단가 적용 (llm_prices.json 주석)
        return {
            inputTokens: usage.prompt_tokens || 0,
            outputTokens: usage.completion_tokens || 0,
            thinkingTokens: usage.completion_tokens_details?.reasoning_tokens || 0,
        };
    }
    // anthropic
    return {
        inputTokens: usage.input_tokens || 0,
        outputTokens: usage.output_tokens || 0,
        thinkingTokens: 0,
    };
}

/**
 * 모델·시각에 유효한 가격 행 조회 — effectiveTo null은 무기한.
 * @param {string} provider
 * @param {string} model
 * @param {string|Date} [at] ISO 시각 (기본 현재)
 * @returns {object|null} 가격 행
 */
function priceFor(provider, model, at = new Date()) {
    const day = (at instanceof Date ? at : new Date(at)).toISOString().slice(0, 10);
    const rows = priceTable().filter(r => r.provider === provider && r.model === model
        && r.effectiveFrom <= day && (!r.effectiveTo || day < r.effectiveTo));
    return rows[0] || null;
}

/**
 * usage → 추정 원가.
 * @returns {{inputTokens:number,outputTokens:number,thinkingTokens:number,costUsd:number|null,unpriced?:boolean}}
 *   가격 행이 없으면 costUsd null + unpriced (미등록 모델을 0원으로 오인하지 않도록)
 */
function costOf(provider, model, usage, at) {
    const norm = normalizeUsage(provider, usage);
    const price = priceFor(provider, model, at);
    if (!price) return { ...norm, costUsd: null, unpriced: true };
    const billed = (norm.inputTokens / 1e6) * price.inputPerMtok
        + ((norm.outputTokens + norm.thinkingTokens) / 1e6) * price.outputPerMtok;
    return { ...norm, costUsd: billed };
}

module.exports = { costOf, priceFor, normalizeUsage };
