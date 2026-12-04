#!/usr/bin/env node
/**
 * ai_golden_build.js — AI-51 골든셋 추출기 (DOC-DSN-64 §9.1)
 * @spec AI-51
 *
 * 층화(시험×과목×작업) 표본을 deterministic(seed 고정)하게 뽑아 입력 전문을 동결한다.
 * 동결 스냅샷 방식이므로 이후 콘텐츠가 바뀌어도 벤치마크 입력은 재현 가능 —
 * 모델 버전 간 비교의 전제.
 *
 * 층화 구조 (기본): 활성 티어 시험별 trap 10 + explain 6 + draft 청크 1
 *   · trap — 사람 채택 태그(refTags) 보유 문항을 정원의 절반까지 우선 표본 (골든 진리 확보)
 *   · explain — 참조 해설(refExplain) 보유 문항만 (수치 충실도 지표의 기준)
 *   · draft — 800자 이상 교재 청크 (너무 작은 청크는 대표성 없음 — thinkeval 실험의 교훈)
 *
 * 사용법:
 *   node tools/ai/ai_golden_build.js [--seed 42] [--exams cosmetic,carework] [--out tools/ai/golden_set.json]
 *   node tools/ai/ai_golden_build.js --stats   # 기존 골든셋 구성 요약만 출력
 */

'use strict';

const fs = require('fs');
const path = require('path');
const { parseArgs, getTargets, listQbanks, loadEnv } = require('./lib/ai_common.js');
const { parseQuestionBank } = require('./lib/qbank.js');
const { listTextbooks, chunkTextbook } = require('./lib/textbook.js');
const { evidenceFor } = require('./ai_explain.js');

const GOLDEN_PATH = path.join(__dirname, 'golden_set.json');

/** mulberry32 — 시드 deterministic PRNG (암호학적 아님, 표본 재현용) */
function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
        a |= 0; a = (a + 0x6D2B79F5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

/** 시드 셔플 — 원본 불변, Fisher-Yates */
function shuffled(arr, rnd) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(rnd() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

/** 활성 티어 시험 id 집합 — content/exams.json 기준 */
function activeExamIds() {
    const p = path.join(__dirname, '..', '..', 'content', 'exams.json');
    if (!fs.existsSync(p)) return null;
    const data = JSON.parse(fs.readFileSync(p, 'utf-8'));
    const items = Array.isArray(data) ? data : (data.exams || []);
    return new Set(items.filter(e => e.tier === 'active').map(e => e.id));
}

function main() {
    loadEnv();
    const { flags, opts } = parseArgs();

    if (flags.has('stats')) {
        const g = JSON.parse(fs.readFileSync(GOLDEN_PATH, 'utf-8'));
        const exams = [...new Set([...g.trap, ...g.explain, ...g.draft].map(x => x.exam))];
        console.log(`golden_set v${g.version} — seed ${g.seed} · 생성 ${g.builtAt}`);
        console.log(`시험 ${exams.length}개 (${exams.join(', ')})`);
        console.log(`trap ${g.trap.length}건 (refTags 보유 ${g.trap.filter(x => x.refTags.length).length})`
            + ` · explain ${g.explain.length}건 · draft ${g.draft.length}건`
            + ` — 합계 ${g.trap.length + g.explain.length + g.draft.length}건`);
        return;
    }

    const seed = Number(opts.seed || 42);
    const perTrap = Number(opts['trap-per-exam'] || 10);
    const perExplain = Number(opts['explain-per-exam'] || 6);
    const perDraft = Number(opts['draft-per-exam'] || 1);
    const outPath = opts.out ? path.resolve(opts.out) : GOLDEN_PATH;

    const active = activeExamIds();
    const examFilter = opts.exams ? new Set(String(opts.exams).split(',')) : null;
    const targets = getTargets({}).filter(t =>
        (!active || active.has(t.id)) && (!examFilter || examFilter.has(t.id)));
    if (!targets.length) { console.error('대상 시험 없음 — exams.json tier 확인'); process.exit(1); }

    const rnd = mulberry32(seed);
    const trap = [], explain = [], draft = [];
    const warnings = [];

    for (const target of targets) {
        const banks = listQbanks(target);
        if (!banks.length) { warnings.push(`${target.id}: 문제은행 없음 — 스킵`); continue; }

        // 시험 내 은행 간 층화 — 은행별로 quota를 나눠 과목 편중 방지
        for (const [bi, bank] of banks.entries()) {
            const { questions, answers } = parseQuestionBank(bank.absPath);
            const choiceQs = questions.filter(q => q.type === 'choice' && answers.get(q.num)?.answerNum);
            if (!choiceQs.length) continue;

            // trap — tagged-first: 골든 진리(refTags) 밀도가 태그 유무 균형보다 중요.
            // 태그 보유 풀이 깊은 시험(carework)은 정원까지 전부 태그 문항으로 채움
            const tagged = choiceQs.filter(q => (answers.get(q.num).trap || []).length);
            const untagged = choiceQs.filter(q => !(answers.get(q.num).trap || []).length);
            const quota = Math.max(1, Math.ceil(perTrap / banks.length));
            const pickedTrap = [
                ...shuffled(tagged, rnd).slice(0, quota),
                ...shuffled(untagged, rnd).slice(0, Math.max(0, quota - tagged.length)),
            ];
            for (const q of pickedTrap) {
                const ans = answers.get(q.num);
                trap.push({
                    id: `t${trap.length + 1}`, exam: target.id, bank: bank.exam.file, qnum: q.num,
                    stem: q.stem, options: q.options.map(o => ({ n: o.n, text: o.text })),
                    answerNum: ans.answerNum, refTags: (ans.trap || []).slice(),
                });
            }

            // explain — refExplain 보유 문항만
            const explicable = choiceQs.filter(q => {
                const a = answers.get(q.num);
                return a && a.explain && evidenceFor(bank.absPath, a);
            });
            const pickedEx = shuffled(explicable, rnd).slice(0, Math.max(1, Math.ceil(perExplain / banks.length)));
            for (const q of pickedEx) {
                const ans = answers.get(q.num);
                explain.push({
                    id: `e${explain.length + 1}`, exam: target.id, bank: bank.exam.file, qnum: q.num,
                    stem: q.stem, options: q.options.map(o => ({ n: o.n, text: o.text })),
                    answerNum: ans.answerNum, answer: ans.answer, accepts: (ans.accepts || []).slice(),
                    evidence: evidenceFor(bank.absPath, ans),
                    refExplain: ans.explain,
                });
            }
            void bi;
        }

        // draft — 교재 청크 동결
        const books = listTextbooks(target);
        if (books.length) {
            const allChunks = [];
            for (const book of books) {
                for (const chunk of chunkTextbook(book.absPath)) {
                    if (chunk.text.length >= 800) {
                        const lineCount = fs.readFileSync(book.absPath, 'utf-8').split('\n').length;
                        allChunks.push({
                            exam: target.id, book: book.file,
                            startLine: chunk.startLine, endLine: chunk.endLine,
                            text: chunk.text, lineCount,
                        });
                    }
                }
            }
            for (const c of shuffled(allChunks, rnd).slice(0, perDraft)) {
                draft.push({ id: `d${draft.length + 1}`, ...c });
            }
        } else {
            warnings.push(`${target.id}: 교재 없음 — draft 스킵`);
        }
    }

    const golden = {
        version: 1, seed, builtAt: new Date().toISOString(),
        note: 'AI-51 골든셋 — 입력 동결 스냅샷. 재생성: npm run ai:golden (같은 seed면 동일 표본)',
        strata: { exams: targets.map(t => t.id), perExam: { trap: perTrap, explain: perExplain, draft: perDraft } },
        trap, explain, draft,
    };
    fs.writeFileSync(outPath, JSON.stringify(golden, null, 1) + '\n');
    for (const w of warnings) console.warn(`⚠ ${w}`);
    console.log(`골든셋 생성: ${outPath}`);
    console.log(`trap ${trap.length} (refTags ${trap.filter(x => x.refTags.length).length}) · explain ${explain.length} · draft ${draft.length} — 합계 ${trap.length + explain.length + draft.length}건 · seed ${seed}`);
}

if (require.main === module) main();
module.exports = { mulberry32, shuffled, activeExamIds };
