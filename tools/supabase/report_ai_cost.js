#!/usr/bin/env node
/**
 * report_ai_cost.js — runtime ai_usage_logs 사용량·원가 리포트 (AI-49)
 * @spec AI-49
 *
 * 사용법: node tools/supabase/report_ai_cost.js [--days 30]
 *
 * service-role로 ai_usage_logs를 읽어 kind·모델별 토큰을 집계하고
 * llm_prices.json effectiveFrom~To 버전으로 추정 원가를 계산한다.
 * 원가는 테이블에 저장하지 않고 분석 시점에 계산한다 — 가격 정정 소급 적용
 * (DOC-DSN-64 §7.1 개정). 프롬프트·응답 본문은 테이블에 없고 읽지도 않는다.
 */
'use strict';

const { requireSecret, restGetAll } = require('../lib/supabase_ops.js');
const { costOf } = require('../ai/lib/cost_calc.js');

async function main() {
    const secret = requireSecret('tools/supabase/report_ai_cost.js');
    if (!secret) process.exit(1);
    const daysIdx = process.argv.indexOf('--days');
    const days = daysIdx >= 0 ? Number(process.argv[daysIdx + 1]) || 30 : 30;
    const since = new Date(Date.now() - days * 86400e3).toISOString();

    const rows = await restGetAll(secret, 'ai_usage_logs',
        `select=kind,provider,model,input_tokens,output_tokens,thinking_tokens,cache_read_tokens,latency_ms,status,created_at&created_at=gte.${since}`);
    if (!rows.length) {
        console.log(`최근 ${days}일 ai_usage_logs 행 없음 — 런타임 AI 미사용 또는 함수 미배포`);
        return;
    }

    const byKey = new Map();
    let cost = 0, unpriced = 0, errRows = 0;
    const lat = [];
    for (const r of rows) {
        const key = `${r.kind}|${r.model}`;
        if (!byKey.has(key)) byKey.set(key, { kind: r.kind, model: r.model, calls: 0, input: 0, output: 0, thinking: 0, cost: 0 });
        const a = byKey.get(key);
        const c = costOf(r.provider, r.model, {
            promptTokenCount: r.input_tokens, candidatesTokenCount: r.output_tokens, thoughtsTokenCount: r.thinking_tokens,
        }, r.created_at);
        a.calls++; a.input += r.input_tokens; a.output += r.output_tokens; a.thinking += r.thinking_tokens;
        if (c.costUsd != null) { a.cost += c.costUsd; cost += c.costUsd; } else unpriced++;
        if (r.status !== 'success') errRows++;
        if (r.latency_ms != null) lat.push(r.latency_ms);
    }

    console.log(`최근 ${days}일 — 총 ${rows.length}호출 · 추정 원가 $${cost.toFixed(4)} · 오류 ${errRows}건`);
    console.log('kind | model | 호출 | 입력tok | 출력tok | thinking | 추정 $');
    console.log('---|---|---|---|---|---|---');
    for (const a of [...byKey.values()].sort((x, y) => y.cost - x.cost)) {
        console.log(`${a.kind} | ${a.model} | ${a.calls} | ${a.input.toLocaleString()} | ${a.output.toLocaleString()} | ${a.thinking.toLocaleString()} | ${a.cost.toFixed(4)}`);
    }
    if (lat.length) {
        lat.sort((x, y) => x - y);
        console.log(`\n지연 — p50 ${lat[Math.floor(lat.length * 0.5)]}ms · p95 ${lat[Math.floor(lat.length * 0.95)]}ms`);
    }
    if (unpriced) console.log(`⚠ 미등록 가격 ${unpriced}건 — llm_prices.json 행 추가 필요`);
    console.log('※ 추정치 — 월 청구서 대조용. 캐시 할인·배치 할인은 미반영');
}

main().catch(e => { console.error(e.message); process.exit(1); });
