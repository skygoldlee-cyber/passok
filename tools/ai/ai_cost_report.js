#!/usr/bin/env node
/**
 * ai_cost_report.js — author-time LLM 사용량·원가 리포트 (AI-49)
 * @spec AI-49
 *
 * 사용법: node tools/ai/ai_cost_report.js [--month 2026-10]
 *
 * tmp/ai_drafts/_llm_usage.jsonl을 월별·모델별로 집계한다.
 * 과거 행은 정규화 필드가 없어도 원시 usage로 소급 계산한다 — 가격표는
 * llm_prices.json의 effectiveFrom~To 버전을 적용해 당시 가격으로 평가한다.
 * 추정치는 관리용 근사치이며, 월 단위로 공급자 청구서와 대조해 드리프트를 본다
 * (DOC-DSN-64 §7.2).
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { DRAFT_DIR } = require('./lib/ai_common.js');
const { costOf } = require('./lib/cost_calc.js');

function loadRows() {
    const file = path.join(DRAFT_DIR, '_llm_usage.jsonl');
    if (!fs.existsSync(file)) return [];
    return fs.readFileSync(file, 'utf8').split('\n').filter(Boolean)
        .map(l => { try { return JSON.parse(l); } catch { return null; } })
        .filter(Boolean);
}

function main() {
    const monthArg = process.argv.find((a, i) => process.argv[i - 1] === '--month');
    const rows = loadRows().filter(r => !r.dryRun && r.usage);
    if (!rows.length) { console.log('실호출 로그 없음 — tmp/ai_drafts/_llm_usage.jsonl'); return; }

    const byKey = new Map(); // month|provider|model → agg
    let unpriced = 0;
    for (const r of rows) {
        const month = (r.ts || '').slice(0, 7);
        if (monthArg && month !== monthArg) continue;
        const key = `${month}|${r.provider}|${r.model}`;
        if (!byKey.has(key)) {
            byKey.set(key, { month, provider: r.provider, model: r.model, calls: 0, input: 0, output: 0, thinking: 0, cost: 0, costNow: 0 });
        }
        const agg = byKey.get(key);
        // 당시 유효가격(과거 소급 정확)과 현재가격(동일 사용의 현재 원가) 양쪽 계산
        const then = costOf(r.provider, r.model, r.usage, r.ts);
        const now = costOf(r.provider, r.model, r.usage);
        agg.calls++;
        agg.input += then.inputTokens;
        agg.output += then.outputTokens;
        agg.thinking += then.thinkingTokens;
        if (then.costUsd != null) agg.cost += then.costUsd; else unpriced++;
        if (now.costUsd != null) agg.costNow += now.costUsd;
    }

    const rows2 = [...byKey.values()].sort((a, b) => a.month.localeCompare(b.month) || b.cost - a.cost);
    console.log('월 | provider | model | 호출 | 입력tok | 출력tok | thinking | 당시가 $ | 현재가 $');
    console.log('---|---|---|---|---|---|---|---|---');
    let tc = 0, tn = 0, tcalls = 0;
    for (const a of rows2) {
        console.log(`${a.month} | ${a.provider} | ${a.model} | ${a.calls.toLocaleString()} | ${a.input.toLocaleString()} | ${a.output.toLocaleString()} | ${a.thinking.toLocaleString()} | ${a.cost.toFixed(2)} | ${a.costNow.toFixed(2)}`);
        tc += a.cost; tn += a.costNow; tcalls += a.calls;
    }
    console.log(`\n합계: 호출 ${tcalls.toLocaleString()} · 당시가 $${tc.toFixed(2)} · 현재가 환산 $${tn.toFixed(2)}`);
    if (unpriced) console.log(`⚠ 미등록 가격 ${unpriced}건 — llm_prices.json에 모델 행 추가 필요 (0원 아님)`);
    console.log('※ 당시가 = 호출 시점 effectiveFrom~To 가격 / 현재가 = 동일 사용량을 오늘 가격으로 환산 (2027 인상 영향 비교용)');
    console.log('※ 추정치 — 월 청구서와 대조해 큰 차이면 토큰 카테고리(캐시·배치 할인) 누락 점검');
}

main();
