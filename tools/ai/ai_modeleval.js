#!/usr/bin/env node
/**
 * ai_modeleval.js — AI-51 골든셋 모델 평가 실행기 (DOC-DSN-64 §9)
 * @spec AI-51
 *
 * golden_set.json의 동결 입력을 단일 모델 설정으로 실행해 §9.2 지표를 기록한다.
 * thinking 실험(ai_thinking_eval)이 "같은 모델의 설정 축" 비교였다면, 이 하네스는
 * "동결 입력 × 임의 설정"의 재현 가능한 벤치마크 — 모델 간 비교는 같은 골든셋에 대한
 * 여러 실행 로그를 model_eval_log.jsonl에서 대조하는 방식.
 *
 * 사용법:
 *   node tools/ai/ai_modeleval.js [--tag baseline] [--thinking-budget 0]
 *     [--limit-trap N] [--limit-explain N] [--limit-draft N]   # 스모크 축소
 *   모델/공급자 선택은 기존 env 계약 (AI_PROVIDER·AI_MODEL·GEMINI_THINKING_BUDGET)
 *
 * 지표 (§9.2): JSON 파싱율·어휘위반(분류) / 빈응답·미입력숫자·참조수치재현(해설)
 *   / 파서적합·인용유효·금지발문(초안) / 호출당 비용(cost_calc — 가격표 정본) / p50/p95 지연
 *   + 골든 진리: trap refTags Jaccard (보유 문항 한정)
 *
 * 상세 출력은 tmp/ai_drafts/model_eval/<ts>.json — 사람 스팟 리뷰용.
 * 요약은 tools/ai/model_eval_log.jsonl에 append.
 */

'use strict';

const fs = require('fs');
const path = require('path');
const { parseArgs, loadEnv, DRAFT_DIR } = require('./lib/ai_common.js');
const { evalTrap, evalExplain, evalDraft, refAgreement } = require('./lib/eval_tasks.js');
const { costOf, normalizeUsage } = require('./lib/cost_calc.js');
const { buildPrompt: buildExplainPrompt } = require('./ai_explain.js');
const llm = require('./llm_client.js');

const GOLDEN_PATH = path.join(__dirname, 'golden_set.json');

function percentile(sortedNums, p) {
    if (!sortedNums.length) return null;
    const i = Math.max(0, Math.ceil(sortedNums.length * p) - 1);   // nearest-rank
    return sortedNums[i];
}

/** usage 배열 → 비용·토큰 합계 (cost_calc 가격표 정본 기준) */
function sumCost(usages, provider, model) {
    const t = { input: 0, output: 0, thinking: 0, costUsd: 0, unpriced: 0 };
    for (const u of usages) {
        if (!u) continue;
        const n = normalizeUsage(provider, u);
        t.input += n.inputTokens; t.output += n.outputTokens; t.thinking += n.thinkingTokens;
        const c = costOf(provider, model, u);
        if (c.costUsd == null) t.unpriced++; else t.costUsd += c.costUsd;
    }
    return t;
}

async function main() {
    loadEnv();
    const { flags, opts } = parseArgs();
    if (flags.has('dry-run') || !llm.isAvailable()) { console.error('API 키 필요 — 평가는 실호출'); process.exit(1); }
    if (!fs.existsSync(GOLDEN_PATH)) { console.error('golden_set.json 없음 — npm run ai:golden 먼저'); process.exit(1); }

    const golden = JSON.parse(fs.readFileSync(GOLDEN_PATH, 'utf-8'));
    const provider = llm.providerName();
    const model = llm.modelName();
    const tag = opts.tag || 'untagged';
    const budget = opts['thinking-budget'] != null ? Number(opts['thinking-budget']) : undefined;
    const arm = { key: 'run', label: `${provider}/${model}`, budget };
    const arms = [arm];

    const nTrap = Number(opts['limit-trap'] || Infinity);
    const nExplain = Number(opts['limit-explain'] || Infinity);
    const nDraft = Number(opts['limit-draft'] || Infinity);

    console.log(`골든셋 v${golden.version} (seed ${golden.seed}) × ${provider}/${model} · tag=${tag}`
        + ` · thinkingBudget=${budget ?? 'env/미설정'}`);

    // ── Task A: trap ──
    const trapItems = golden.trap.slice(0, nTrap);
    // 배치는 시험·은행 혼합도 무방 — 입력 재현성이 핵심. 단 배치 크기는 프로덕션(수십 건)에 맞춰 전량 1배치
    const choiceQs = trapItems.map(g => ({ num: g.qnum, stem: g.stem, options: g.options, type: 'choice' }));
    const answers = new Map(trapItems.map(g => [g.qnum, { answerNum: g.answerNum }]));
    console.log(`\n[A] trap 태깅 — ${choiceQs.length}문 × 1 arm`);
    const trap = await evalTrap(choiceQs, answers, arms, llm);
    const ta = trap.arms.run;
    const tagged = [...ta.perQ.values()].filter(t => t.length).length;
    const refAgree = refAgreement(ta.perQ, trapItems);
    console.log(`  파싱 ${ta.parseOk ? 'OK' : 'FAIL'} · 어휘위반 ${ta.vocabViol} · 태그 ${tagged}/${choiceQs.length}`
        + ` · 지연 ${(ta.latencyMs / 1000).toFixed(1)}s`
        + (refAgree ? ` · 참조태그 Jaccard ${(refAgree.meanJaccard * 100).toFixed(0)}% (n=${refAgree.n})` : ' · 참조태그 없음'));

    // ── Task B: explain ──
    const picked = golden.explain.slice(0, nExplain).map(g => {
        const q = { num: g.qnum, stem: g.stem, options: g.options };
        const ans = { answer: g.answer, accepts: g.accepts || [] };
        const prompt = buildExplainPrompt(q, ans, g.evidence);
        return { q, evidence: g.evidence, prompt, inputText: prompt, refExplain: g.refExplain };
    });
    console.log(`\n[B] 해설 생성 — ${picked.length}문`);
    const explainRows = await evalExplain(picked, arms, llm);
    const exStats = { empty: 0, foreign: 0, recalls: [], latencies: [] };
    for (const row of explainRows) {
        const a = row.arms.run;
        if (a.empty) exStats.empty++;
        exStats.foreign += a.foreignNums.length;
        if (a.refNumRecall != null) exStats.recalls.push(a.refNumRecall);
        exStats.latencies.push(a.latencyMs);
    }
    exStats.latencies.sort((x, y) => x - y);
    const meanRecall = exStats.recalls.length
        ? +(exStats.recalls.reduce((s, x) => s + x, 0) / exStats.recalls.length).toFixed(2) : null;
    console.log(`  빈응답 ${exStats.empty}/${explainRows.length} · 미입력숫자 ${exStats.foreign}건`
        + ` · 참조수치재현 ${meanRecall != null ? (meanRecall * 100).toFixed(0) + '%' : 'n/a'}`
        + ` · p50 ${percentile(exStats.latencies, 0.5)}ms · p95 ${percentile(exStats.latencies, 0.95)}ms`);

    // ── Task C: draft ──
    const draftChunks = golden.draft.slice(0, nDraft).map(g => ({
        book: { file: g.book, absPath: null },   // 골든셋은 lineCount 기준 — 파일 접근 안 함
        chunk: { text: g.text, startLine: g.startLine, endLine: g.endLine },
        lineCount: g.lineCount,
    }));
    console.log(`\n[C] 문항 초안 — ${draftChunks.length}청크`);
    const draftRows = await evalDraft(draftChunks, 3, 5, arms, llm);
    const drStats = { generated: 0, parserOk: 0, citV: 0, citT: 0, forbidden: 0, negative: 0, latencies: [] };
    for (const row of draftRows) {
        const a = row.arms.run;
        drStats.generated += a.generated; drStats.parserOk += a.parserOk;
        drStats.citV += a.citationValid; drStats.citT += a.citationTotal;
        drStats.forbidden += a.forbiddenStems; drStats.negative += a.negativeStems;
        drStats.latencies.push(a.latencyMs);
        console.log(`  ${row.chunkRange} — 생성${a.generated} · 파서적합${a.parserOk} · 인용${a.citationValid}/${a.citationTotal}`
            + ` · 금지발문${a.forbiddenStems} · 부정${a.negativeStems} · ${(a.latencyMs / 1000).toFixed(1)}s`);
    }

    // ── 비용 집계 — cost_calc 가격표 정본 (AI-49) ──
    const allUsages = [ta.usage, ...explainRows.map(r => r.arms.run.usage), ...draftRows.map(r => r.arms.run.usage)];
    const cost = sumCost(allUsages, provider, model);
    const calls = allUsages.filter(Boolean).length;
    console.log(`\n── 비용 — 입력 ${cost.input.toLocaleString()} · 출력 ${cost.output.toLocaleString()} · thinking ${cost.thinking.toLocaleString()}`
        + ` · 합계 $${cost.costUsd.toFixed(4)} · 호출당 $${calls ? (cost.costUsd / calls).toFixed(4) : '-'} (${calls}건)`
        + (cost.unpriced ? ` · ⚠ 미등록 가격 ${cost.unpriced}건` : ''));

    // ── 기록 ──
    const ts = new Date().toISOString();
    const detailDir = path.join(DRAFT_DIR, 'model_eval');
    fs.mkdirSync(detailDir, { recursive: true });
    const detailPath = path.join(detailDir, `${ts.replace(/[:.]/g, '-')}_${tag}.json`);
    fs.writeFileSync(detailPath, JSON.stringify({
        ts, tag, provider, model, thinkingBudget: budget ?? null, goldenVersion: golden.version, goldenSeed: golden.seed,
        trap: { questions: trap.questions, parseOk: ta.parseOk, vocabViol: ta.vocabViol, perQ: Object.fromEntries(ta.perQ), refAgreement: refAgree },
        explain: explainRows, draft: draftRows, cost,
    }, null, 2));

    const summary = {
        ts, experiment: 'golden_eval', tag, provider, model,
        thinkingBudget: budget ?? null, goldenVersion: golden.version, goldenSeed: golden.seed,
        metrics: {
            trap: { n: trap.questions, parseOk: ta.parseOk, vocabViol: ta.vocabViol, taggedPct: +(tagged / Math.max(1, trap.questions)).toFixed(2), refAgreement: refAgree, latencyMs: ta.latencyMs },
            explain: {
                n: explainRows.length, empty: exStats.empty, foreignNums: exStats.foreign, refNumRecallMean: meanRecall,
                p50Ms: percentile(exStats.latencies, 0.5), p95Ms: percentile(exStats.latencies, 0.95),
            },
            draft: { chunks: draftRows.length, ...drStats, latencies: undefined },
            cost: { ...cost, calls, perCallUsd: calls ? +(cost.costUsd / calls).toFixed(6) : null },
        },
    };
    delete summary.metrics.draft.latencies;
    fs.appendFileSync(path.join(__dirname, 'model_eval_log.jsonl'), JSON.stringify(summary) + '\n');
    console.log(`\n상세: ${detailPath}\n요약 로그: tools/ai/model_eval_log.jsonl (tag=${tag})`);
    console.log('※ 모델 간 비교: 같은 골든셋으로 여러 tag 실행 후 로그 대조 — 최종 품질 판단은 상세 JSON 스팟 리뷰');
}

if (require.main === module) main().catch(e => { console.error(e); process.exit(1); });

module.exports = { percentile, sumCost };
