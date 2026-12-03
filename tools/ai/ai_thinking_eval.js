#!/usr/bin/env node
/**
 * ai_thinking_eval.js — thinkingBudget 3개 arm(default/low/off) 비교 실험 하네스
 * @spec AI-51 (모델 평가 하네스 — DOC-DSN-64 §9의 첫 인스턴스)
 *
 * 배경: DOC-DSN-64 §10.1 — author-time 과금 출력의 38.9%가 thinking 토큰.
 * thinkingBudget 단계별(미설정/512/0) 품질·비용 트레이드오프를 동일 입력 양팔로 실측.
 *
 * 사용법:
 *   node tools/ai/ai_thinking_eval.js [--exam carework] [--n-trap 10] [--n-explain 6] [--n-draft 2]
 *
 * Task A(분류형): trap 태깅 — ai_trap.js의 실제 배치 프롬프트 재사용
 * Task B(생성형): 해설 생성 — ai_explain.js의 실제 프롬프트 재사용
 * Task C(복잡 생성): 문항 초안 — ai_draft_questions.js의 실제 프롬프트 재사용,
 *                    품질은 문제은행 파서 적합성·인용 라인 유효율·발문 규칙 위반으로 기계 채점
 *
 * 상세 출력은 tmp/ai_drafts/thinking_eval/<ts>.json — 사람 스팟 리뷰용.
 * 요약은 tools/ai/model_eval_log.jsonl에 append (AI-51 평가 로그).
 */

'use strict';

const fs = require('fs');
const path = require('path');
const os = require('os');
const { parseArgs, getTargets, listQbanks, loadEnv, DRAFT_DIR } = require('./lib/ai_common.js');
const { parseQuestionBank } = require('./lib/qbank.js');
const { inferTrapCandidates } = require('./lib/traps.js');
const { citationValid } = require('./lib/citations.js');
const { listTextbooks, chunkTextbook } = require('./lib/textbook.js');
const { qBrief, SYSTEM: TRAP_SYSTEM } = require('./ai_trap.js');
const { buildPrompt: buildExplainPrompt, evidenceFor, SYSTEM: EXPLAIN_SYSTEM } = require('./ai_explain.js');
const { systemPrompt: draftSystemPrompt } = require('./ai_draft_questions.js');
const { TRAP_TAGS } = require('../../src/content/questions.js');
const llm = require('./llm_client.js');

// 가격 스냅샷 (2026-12 프로모션 / 2027 표준 — gemini-3.8-flash, DOC-DSN-64 §3)
const PRICE = {
    promo: { input: 0.75, output: 3.75 },
    std2027: { input: 1.5, output: 7.5 },
};
const costOf = (u, p) => ((u?.promptTokenCount || 0) / 1e6) * p.input
    + (((u?.candidatesTokenCount || 0) + (u?.thoughtsTokenCount || 0)) / 1e6) * p.output;

const ARMS = [
    { key: 'default', label: 'thinking 기본(미설정)', budget: undefined },
    { key: 'low', label: 'thinkingBudget=512', budget: 512 },
    { key: 'off', label: 'thinkingBudget=0', budget: 0 },
];

/* ── Task A: trap 태깅 (배치 분류) ── */
async function evalTrap(choiceQs, answers) {
    const batch = choiceQs.map(q => {
        const rules = inferTrapCandidates(q, answers.get(q.num)?.answerNum);
        return qBrief(q, answers.get(q.num)?.answerNum)
            + (rules.length ? `\n  규칙 후보: ${rules.map(r => r.tag).join(', ')}` : '');
    }).join('\n\n');
    const prompt = `${batch}\n\n각 문항의 함정 유형을 분류해 {"Q1": ["유형"], "Q2": []} 형식 JSON으로 출력.`;

    const out = {};
    for (const arm of ARMS) {
        const res = await llm.completeJson(prompt, { system: TRAP_SYSTEM, maxTokens: 3000, thinkingBudget: arm.budget });
        const perQ = new Map();
        let vocabViol = 0, parseOk = false;
        if (res.data) {
            parseOk = true;
            for (const [k, v] of Object.entries(res.data)) {
                const num = Number(String(k).replace(/\D/g, ''));
                const raw = Array.isArray(v) ? v : [];
                vocabViol += raw.filter(t => !TRAP_TAGS.includes(t)).length;
                const tags = raw.filter(t => TRAP_TAGS.includes(t)).slice(0, 2);
                if (num) perQ.set(num, tags);
            }
        }
        out[arm.key] = { usage: res.usage, parseOk, vocabViol, perQ, raw: res.raw || null };
    }
    // arm 쌍별 태그 일치율(Jaccard 평균)
    const pairs = {};
    for (let i = 0; i < ARMS.length; i++) for (let j = i + 1; j < ARMS.length; j++) {
        const A = out[ARMS[i].key].perQ, B = out[ARMS[j].key].perQ;
        const js = [];
        for (const q of choiceQs) {
            const a = new Set(A.get(q.num) || []), b = new Set(B.get(q.num) || []);
            const union = new Set([...a, ...b]);
            if (!union.size) continue;
            js.push([...a].filter(x => b.has(x)).length / union.size);
        }
        pairs[`${ARMS[i].key}~${ARMS[j].key}`] = js.length ? +(js.reduce((s, x) => s + x, 0) / js.length).toFixed(2) : null;
    }
    return { promptChars: prompt.length, questions: choiceQs.length, arms: out, agreement: pairs };
}

/* ── Task B: 해설 생성 (건별 생성) ── */
function sentenceCount(text) {
    return (text.match(/[.!?。다요함음임]\s|다\.|요\.|함\./g) || []).length || 1;
}
/** 해설에 등장하는 숫자 중 입력(발문·선지·정답·근거)에 없는 것 — 환각 프록시 */
function foreignNumbers(output, inputText) {
    const nums = s => new Set((s.match(/\d+(?:\.\d+)?/g) || []).filter(x => x.length >= 2));
    const inp = nums(inputText);
    return [...nums(output)].filter(x => !inp.has(x));
}

async function evalExplain(picked) {
    const rows = [];
    for (const { q, evidence, prompt, inputText } of picked) {
        const row = { qnum: q.num, arms: {} };
        for (const arm of ARMS) {
            const res = await llm.complete(prompt, { system: EXPLAIN_SYSTEM, maxTokens: 400, thinkingBudget: arm.budget });
            const text = (res.text || '').trim();
            row.arms[arm.key] = {
                usage: res.usage, text,
                empty: !text,
                sentences: sentenceCount(text),
                foreignNums: evidence ? foreignNumbers(text, inputText) : [],
            };
        }
        rows.push(row);
    }
    return rows;
}

/* ── Task C: 문항 초안 생성 (복잡 생성 — 기계 채점) ── */
const FORBIDDEN_STEM = ['제시된', '청크', '본문', '아래', '제시문'];
const NEG_STEM = /옳지 않은|옳지않은|아닌 것은|틀린 것은/;

/** 생성 텍스트 → 임시 파일로 파서 적합성·인용 유효율 채점 */
function gradeDraft(text, bookAbs) {
    const tmp = path.join(os.tmpdir(), `thinkeval_${Date.now()}_${Math.random().toString(36).slice(2)}.md`);
    fs.writeFileSync(tmp, text);
    let parsed = { questions: [], answers: new Map() };
    try { parsed = parseQuestionBank(tmp); } catch { /* 파싱 자체 실패도 지표 */ }
    fs.unlinkSync(tmp);

    const citations = [...text.matchAll(/근거 라인:\s*L(\d+)/g)].map(m => Number(m[1]));
    const citValid = citations.filter(n => citationValid(bookAbs, n)).length;
    const stems = [...text.matchAll(/^###\s*Q\d+\.\s*(.+)$/gm)].map(m => m[1]);
    const answersOk = [...parsed.answers.values()].filter(a => a && a.answer).length;
    return {
        generated: stems.length,
        parserOk: parsed.questions.length,
        answersOk,
        citationTotal: citations.length,
        citationValid: citValid,
        forbiddenStems: stems.filter(s => FORBIDDEN_STEM.some(w => s.includes(w))).length,
        negativeStems: stems.filter(s => NEG_STEM.test(s)).length,
    };
}

async function evalDraft(chunks, count, choices) {
    const SYSTEM = draftSystemPrompt(choices);
    const rows = [];
    for (const { book, chunk } of chunks) {
        const numbered = chunk.text.split('\n')
            .map((l, i) => `L${chunk.startLine + i} | ${l}`).join('\n');
        const prompt = `교재 청크 (라인 L번호 포함):\n\n${numbered}\n\n위 청크에서 ${count}문 초안을 만들어라. 유형: 선다형(choice).`;
        const row = { book: book.file, chunkRange: `L${chunk.startLine}~L${chunk.endLine}`, promptChars: prompt.length, arms: {} };
        for (const arm of ARMS) {
            const res = await llm.complete(prompt, { system: SYSTEM, maxTokens: 4000, thinkingBudget: arm.budget });
            const text = (res.text || '').trim();
            row.arms[arm.key] = { usage: res.usage, text, ...gradeDraft(text, book.absPath) };
        }
        rows.push(row);
    }
    return rows;
}

function sumUsage(calls) {
    const t = { input: 0, output: 0, thinking: 0, costPromo: 0, cost2027: 0 };
    for (const u of calls) {
        if (!u) continue;
        t.input += u.promptTokenCount || 0;
        t.output += u.candidatesTokenCount || 0;
        t.thinking += u.thoughtsTokenCount || 0;
        t.costPromo += costOf(u, PRICE.promo);
        t.cost2027 += costOf(u, PRICE.std2027);
    }
    return t;
}

async function main() {
    loadEnv();
    const { flags, opts } = parseArgs();
    if (flags.has('dry-run') || !llm.isAvailable()) { console.error('API 키 필요 — 실험 자체가 실호출 비교'); process.exit(1); }
    if ((process.env.AI_PROVIDER || 'openai') !== 'gemini') {
        console.error('AI_PROVIDER=gemini 필요 — thinking은 Gemini 계열 실험'); process.exit(1);
    }

    const nTrap = Number(opts['n-trap'] || 10);
    const nExplain = Number(opts['n-explain'] || 6);
    const nDraft = Number(opts['n-draft'] || 2);
    const draftCount = Number(opts['draft-count'] || 3);
    const targets = getTargets(opts);
    if (!targets.length) { console.error('대상 시험 없음 — --exam 확인'); process.exit(1); }
    const target = targets[0];
    const bank = listQbanks(target)[0];
    if (!bank) { console.error('문제은행 없음'); process.exit(1); }
    console.log(`대상: ${target.id}/${bank.exam.file} · arms: ${ARMS.map(a => a.key).join('/')}`);

    const { questions, answers } = parseQuestionBank(bank.absPath);
    const choiceQs = questions.filter(q => q.type === 'choice').slice(0, nTrap);

    // ── Task A ──
    console.log(`\n[A] trap 태깅 — 배치 ${choiceQs.length}문 × ${ARMS.length} arms`);
    const trap = await evalTrap(choiceQs, answers);
    for (const arm of ARMS) {
        const a = trap.arms[arm.key];
        const u = a.usage || {};
        const tagged = [...a.perQ.values()].filter(t => t.length).length;
        console.log(`  ${arm.key}: 출력 ${u.candidatesTokenCount}+think ${u.thoughtsTokenCount ?? 0}`
            + ` · 파싱 ${a.parseOk ? 'OK' : 'FAIL'} · 어휘위반 ${a.vocabViol} · 태그 ${tagged}/${choiceQs.length}`);
    }
    console.log(`  arm 쌍별 태그 일치율: ${Object.entries(trap.agreement).map(([k, v]) => `${k} ${v == null ? 'n/a' : (v * 100).toFixed(0) + '%'}`).join(' · ')}`);

    // ── Task B ──
    const picked = [];
    for (const q of questions) {
        if (picked.length >= nExplain) break;
        const ans = answers.get(q.num);
        if (!ans) continue;
        const evidence = evidenceFor(bank.absPath, ans);
        if (!evidence) continue;
        const prompt = buildExplainPrompt(q, ans, evidence);
        picked.push({ q, ans, evidence, prompt, inputText: prompt });
    }
    console.log(`\n[B] 해설 생성 — ${picked.length}문 × ${ARMS.length} arms`);
    const explainRows = await evalExplain(picked);
    for (const row of explainRows) {
        console.log(`  Q${row.qnum} — ` + ARMS.map(arm => {
            const a = row.arms[arm.key];
            const u = a.usage || {};
            return `${arm.key}: out ${u.candidatesTokenCount}+th ${u.thoughtsTokenCount ?? 0} · 문장${a.sentences} · 미입력숫자${a.foreignNums.length}${a.empty ? ' · 빈응답!' : ''}`;
        }).join(' | '));
    }

    // ── Task C — 교재 청크 문항 초안 ──
    const books = listTextbooks(target);
    const draftRows = [];
    if (books.length) {
        const book = books[0];
        const chunks = chunkTextbook(book.absPath)
            .filter(c => c.text.length >= 800)  // 너무 작은 청크(서두 등)는 count문 생성 불가 — 대표성 없음
            .slice(0, nDraft)
            .map(chunk => ({ book, chunk }));
        console.log(`\n[C] 문항 초안 — ${book.file} 청크 ${chunks.length}개 × ${ARMS.length} arms (청크당 ${draftCount}문 지시)`);
        for (const row of await evalDraft(chunks, draftCount, 5)) {
            draftRows.push(row);
            console.log(`  ${row.chunkRange} — ` + ARMS.map(arm => {
                const a = row.arms[arm.key];
                const u = a.usage || {};
                return `${arm.key}: out ${u.candidatesTokenCount}+th ${u.thoughtsTokenCount ?? 0}`
                    + ` · 생성${a.generated} · 파서적합${a.parserOk} · 인용${a.citationValid}/${a.citationTotal}`
                    + ` · 금지발문${a.forbiddenStems} · 부정${a.negativeStems}`;
            }).join('\n    vs '));
        }
    } else {
        console.log('\n[C] 교재 없음 — 스킵');
    }

    // ── 비용 집계 ──
    console.log('\n── 비용 비교 (동일 입력, 출력측만 차이) ──');
    const sums = {};
    for (const arm of ARMS) {
        const calls = [trap.arms[arm.key].usage,
            ...explainRows.map(r => r.arms[arm.key].usage),
            ...draftRows.flatMap(r => [r.arms[arm.key].usage])];
        sums[arm.key] = sumUsage(calls);
        const s = sums[arm.key];
        console.log(`  ${arm.key} (${arm.label}): 입력 ${s.input.toLocaleString()} · 출력 ${s.output.toLocaleString()} · thinking ${s.thinking.toLocaleString()}`
            + ` · 프로모션 $${s.costPromo.toFixed(4)} · 2027 $${s.cost2027.toFixed(4)}`);
    }
    for (const key of ['low', 'off']) {
        const saved = sums.default.costPromo - sums[key].costPromo;
        const pct = sums.default.costPromo ? saved / sums.default.costPromo * 100 : 0;
        console.log(`  절감(${key}): $${saved.toFixed(4)} (${pct.toFixed(0)}%)`);
    }

    // ── 기록 ──
    const ts = new Date().toISOString();
    const detailDir = path.join(DRAFT_DIR, 'thinking_eval');
    fs.mkdirSync(detailDir, { recursive: true });
    const detailPath = path.join(detailDir, `${ts.replace(/[:.]/g, '-')}.json`);
    const trapDetail = Object.fromEntries(ARMS.map(a => [a.key, {
        usage: trap.arms[a.key].usage, parseOk: trap.arms[a.key].parseOk,
        vocabViol: trap.arms[a.key].vocabViol, perQ: Object.fromEntries(trap.arms[a.key].perQ),
    }]));
    fs.writeFileSync(detailPath, JSON.stringify({
        ts, exam: target.id, bank: bank.exam.file, model: llm.modelName(), arms: ARMS.map(a => a.key),
        trap: { questions: trap.questions, agreement: trap.agreement, arms: trapDetail },
        explain: explainRows, draft: draftRows,
        cost: { ...sums, priceSnapshot: PRICE },
    }, null, 2));
    fs.appendFileSync(path.join(__dirname, 'model_eval_log.jsonl'), JSON.stringify({
        ts, experiment: 'thinking_budget_3arm', model: llm.modelName(), exam: target.id,
        arms: Object.fromEntries(ARMS.map(a => [a.key, {
            usage: sums[a.key], trapParseOk: trap.arms[a.key].parseOk, trapVocabViol: trap.arms[a.key].vocabViol,
            draft: draftRows.map(r => (({ generated, parserOk, citationValid, citationTotal, forbiddenStems, negativeStems }) =>
                ({ generated, parserOk, citationValid, citationTotal, forbiddenStems, negativeStems }))(r.arms[a.key])),
        }])),
        trapAgreement: trap.agreement,
        savedPct: Object.fromEntries(['low', 'off'].map(k => [k, sums.default.costPromo ? +((sums.default.costPromo - sums[k].costPromo) / sums.default.costPromo * 100).toFixed(1) : null])),
    }) + '\n');
    console.log(`\n상세: ${detailPath}\n요약 로그: tools/ai/model_eval_log.jsonl`);
    console.log('※ 품질 최종 판단은 상세 JSON의 생성물 스팟 리뷰로 — 자동 지표는 1차 신호');
}

if (require.main === module) main().catch(e => { console.error(e); process.exit(1); });

module.exports = { gradeDraft, sentenceCount, foreignNumbers, costOf, sumUsage };
