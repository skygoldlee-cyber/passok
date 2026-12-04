#!/usr/bin/env node
/**
 * eval_tasks.js — 모델 평가 태스크 실행기·채점기 공용 모듈
 * @spec AI-51 (모델 평가 하네스 — DOC-DSN-64 §9)
 *
 * ai_thinking_eval.js(thinking arm 비교)와 ai_modeleval.js(골든셋 단일 설정 실행)가
 * 공유하는 평가 루프. 프롬프트는 각 제작 도구(ai_trap/ai_explain/ai_draft_questions)의
 * 실제 배치 프롬프트 빌더를 재사용해 "평가용 별도 프롬프트" 분기를 막는다.
 *
 * arms 파라미터 — [{key, label, budget}] 각 arm은 동일 입력으로 전부 실행.
 * llm은 주입 가능(테스트에서 가짜 클라이언트) — 지연(latencyMs)은 호출부에서 측정.
 */

'use strict';

const fs = require('fs');
const path = require('path');
const os = require('os');
const { parseQuestionBank } = require('./qbank.js');
const { inferTrapCandidates } = require('./traps.js');
const { citationValid } = require('./citations.js');
const { qBrief, SYSTEM: TRAP_SYSTEM } = require('../ai_trap.js');
const { SYSTEM: EXPLAIN_SYSTEM } = require('../ai_explain.js');
const { systemPrompt: draftSystemPrompt } = require('../ai_draft_questions.js');
const { TRAP_TAGS } = require('../../../src/content/questions.js');

/* ── 순수 채점기 (생성 품질 기계 프록시) ── */

function sentenceCount(text) {
    return (text.match(/[.!?。다요함음임]\s|다\.|요\.|함\./g) || []).length || 1;
}

/** 해설에 등장하는 숫자 중 입력(발문·선지·정답·근거)에 없는 것 — 환각 프록시 */
function foreignNumbers(output, inputText) {
    const nums = s => new Set((s.match(/\d+(?:\.\d+)?/g) || []).filter(x => x.length >= 2));
    const inp = nums(inputText);
    return [...nums(output)].filter(x => !inp.has(x));
}

/** 참조 해설의 2자리+ 숫자 중 출력에도 등장하는 비율 — 수치 충실도 약신호 (0~1) */
function refNumRecall(output, refText) {
    const nums = s => new Set((s.match(/\d+(?:\.\d+)?/g) || []).filter(x => x.length >= 2));
    const ref = nums(refText || '');
    if (!ref.size) return null;   // 참조에 숫자가 없으면 측정 불가 — 무작위 일치 오인 방지
    const out = nums(output || '');
    return +([...ref].filter(x => out.has(x)).length / ref.size).toFixed(2);
}

const FORBIDDEN_STEM = ['제시된', '청크', '본문', '아래', '제시문'];
const NEG_STEM = /옳지 않은|옳지않은|아닌 것은|틀린 것은/;

/** 생성 텍스트 → 임시 파일로 파서 적합성·인용 유효율 채점.
 *  lineCount를 넘기면 파일 접근 없이 동결 스냅샷 기준으로 인용 유효성 판정(골든셋 재현성) */
function gradeDraft(text, bookAbs, lineCount) {
    const tmp = path.join(os.tmpdir(), `evdraft_${Date.now()}_${Math.random().toString(36).slice(2)}.md`);
    fs.writeFileSync(tmp, text);
    let parsed = { questions: [], answers: new Map() };
    try { parsed = parseQuestionBank(tmp); } catch { /* 파싱 자체 실패도 지표 */ }
    fs.unlinkSync(tmp);

    const citations = [...text.matchAll(/근거 라인:\s*L(\d+)/g)].map(m => Number(m[1]));
    const valid = lineCount != null
        ? citations.filter(n => n >= 1 && n <= lineCount).length
        : citations.filter(n => citationValid(bookAbs, n)).length;
    const stems = [...text.matchAll(/^###\s*Q\d+\.\s*(.+)$/gm)].map(m => m[1]);
    const answersOk = [...parsed.answers.values()].filter(a => a && a.answer).length;
    return {
        generated: stems.length,
        parserOk: parsed.questions.length,
        answersOk,
        citationTotal: citations.length,
        citationValid: valid,
        forbiddenStems: stems.filter(s => FORBIDDEN_STEM.some(w => s.includes(w))).length,
        negativeStems: stems.filter(s => NEG_STEM.test(s)).length,
    };
}

/* ── 지연 측정 래퍼 ── */
async function timed(fn) {
    const t0 = Date.now();
    const res = await fn();
    return { res, latencyMs: Date.now() - t0 };
}

/* ── Task A: trap 태깅 (배치 분류) ──
 * choiceQs: 파서 문항 배열, answers: Map(num→ans)
 * 반환 {promptChars, questions, arms: {key: {usage,latencyMs,parseOk,vocabViol,perQ,raw}}, agreement} */
async function evalTrap(choiceQs, answers, arms, llm) {
    const batch = choiceQs.map(q => {
        const rules = inferTrapCandidates(q, answers.get(q.num)?.answerNum);
        return qBrief(q, answers.get(q.num)?.answerNum)
            + (rules.length ? `\n  규칙 후보: ${rules.map(r => r.tag).join(', ')}` : '');
    }).join('\n\n');
    const prompt = `${batch}\n\n각 문항의 함정 유형을 분류해 {"Q1": ["유형"], "Q2": []} 형식 JSON으로 출력.`;

    const out = {};
    for (const arm of arms) {
        const { res, latencyMs } = await timed(() =>
            llm.completeJson(prompt, { system: TRAP_SYSTEM, maxTokens: 3000, thinkingBudget: arm.budget }));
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
        out[arm.key] = { usage: res.usage, latencyMs, parseOk, vocabViol, perQ, raw: res.raw || null };
    }
    return { promptChars: prompt.length, questions: choiceQs.length, arms: out, agreement: armAgreement(choiceQs, arms, out) };
}

/** arm 쌍별 태그 일치율(Jaccard 평균) — arm이 1개면 빈 객체 */
function armAgreement(choiceQs, arms, out) {
    const pairs = {};
    for (let i = 0; i < arms.length; i++) for (let j = i + 1; j < arms.length; j++) {
        const A = out[arms[i].key].perQ, B = out[arms[j].key].perQ;
        const js = [];
        for (const q of choiceQs) {
            const a = new Set(A.get(q.num) || []), b = new Set(B.get(q.num) || []);
            const union = new Set([...a, ...b]);
            if (!union.size) continue;
            js.push([...a].filter(x => b.has(x)).length / union.size);
        }
        pairs[`${arms[i].key}~${arms[j].key}`] = js.length ? +(js.reduce((s, x) => s + x, 0) / js.length).toFixed(2) : null;
    }
    return pairs;
}

/** 모델 태그 ↔ 참조 태그 Jaccard — 골든셋 refTags 보유 문항만 (AI-51 골든 진리 지표) */
function refAgreement(perQ, goldenItems) {
    const js = [];
    for (const g of goldenItems) {
        if (!g.refTags || !g.refTags.length) continue;
        const a = new Set(perQ.get(g.qnum) || []), b = new Set(g.refTags);
        const union = new Set([...a, ...b]);
        if (union.size) js.push([...a].filter(x => b.has(x)).length / union.size);
    }
    return js.length ? { n: js.length, meanJaccard: +(js.reduce((s, x) => s + x, 0) / js.length).toFixed(2) } : null;
}

/* ── Task B: 해설 생성 (건별 생성) ──
 * picked: [{q, evidence, prompt, inputText, refExplain?}] */
async function evalExplain(picked, arms, llm) {
    const rows = [];
    for (const { q, evidence, prompt, inputText, refExplain } of picked) {
        const row = { qnum: q.num, arms: {} };
        for (const arm of arms) {
            const { res, latencyMs } = await timed(() =>
                llm.complete(prompt, { system: EXPLAIN_SYSTEM, maxTokens: 400, thinkingBudget: arm.budget }));
            const text = (res.text || '').trim();
            row.arms[arm.key] = {
                usage: res.usage, latencyMs, text,
                empty: !text,
                sentences: sentenceCount(text),
                foreignNums: evidence ? foreignNumbers(text, inputText) : [],
                refNumRecall: refExplain ? refNumRecall(text, refExplain) : null,
            };
        }
        rows.push(row);
    }
    return rows;
}

/* ── Task C: 문항 초안 생성 (복잡 생성 — 기계 채점) ──
 * chunks: [{book:{file,absPath}, chunk:{text,startLine,endLine}, lineCount?}] */
async function evalDraft(chunks, count, choices, arms, llm) {
    const SYSTEM = draftSystemPrompt(choices);
    const rows = [];
    for (const { book, chunk, lineCount } of chunks) {
        const numbered = chunk.text.split('\n')
            .map((l, i) => `L${chunk.startLine + i} | ${l}`).join('\n');
        const prompt = `교재 청크 (라인 L번호 포함):\n\n${numbered}\n\n위 청크에서 ${count}문 초안을 만들어라. 유형: 선다형(choice).`;
        const row = { book: book.file, chunkRange: `L${chunk.startLine}~L${chunk.endLine}`, promptChars: prompt.length, arms: {} };
        for (const arm of arms) {
            const { res, latencyMs } = await timed(() =>
                llm.complete(prompt, { system: SYSTEM, maxTokens: 4000, thinkingBudget: arm.budget }));
            const text = (res.text || '').trim();
            row.arms[arm.key] = { usage: res.usage, latencyMs, text, ...gradeDraft(text, book.absPath, lineCount) };
        }
        rows.push(row);
    }
    return rows;
}

module.exports = {
    evalTrap, evalExplain, evalDraft,
    gradeDraft, sentenceCount, foreignNumbers, refNumRecall, refAgreement, armAgreement,
    FORBIDDEN_STEM, NEG_STEM,
};
