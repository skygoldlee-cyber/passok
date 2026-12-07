#!/usr/bin/env node
/**
 * check_answer_integrity.js — 문제은행 정답 무결성 게이트 (빈 정답 차단)
 *
 * 빌드 파서(tools/build/plugins/exams.plugin.js — 생성 데이터와 동일 파서)로
 * manifest 등록 문제은행(exams + written + pastExams)을 파싱해
 * 정답이 비어 있는 문항 수를 팩별로 계수한다.
 *
 * 게이트 규칙 (래칫):
 *   - 기준선은 팩별 잔여 허용치(모범답안 미작성 등 실제 콘텐츠 공백만).
 *   - 실측이 기준선을 초과하면 실패 (신규 유입 차단).
 *   - 실측이 기준선보다 줄면 기준선 하향 갱신 안내 (복구 진척 고정).
 *   - 기준선 없는 팩은 0건이어야 한다.
 *
 * 사용: node tools/check/check_answer_integrity.js [--verbose]
 * 종료코드: 기준선 초과 1건 이상이면 1
 */

// @spec CQ-06
const fs = require('fs');
const path = require('path');
const { getExamTargets } = require('../build/exam_targets.js');
const { parseExamFile } = require('../build/plugins/exams.plugin.js');

const ROOT = path.resolve(__dirname, '..', '..');
const VERBOSE = process.argv.includes('--verbose');

// 팩별 빈 정답 잔여 기준선 — 원본에 모범답안 자체가 없는 콘텐츠 공백만 허용.
// (파서가 해석 못 하는 형식은 허용 사유가 아니다 — 파서를 확장할 것)
// 복구 시 반드시 하향 갱신. 신규 팩·신규 파일의 빈 정답 유입은 0건 원칙.
const EMPTY_ANSWER_BASELINE = {
    // admagent 2차 기출 — `## 모범답안 요지`에 `(기출 원문)` 표기만 있고 답안 미작성
    admagent: 112,
    // insadj 2차 기출 — 512→11 (2026-12-08 LLM 모범답안 저작). 잔여 11건은
    // 미작성이 아니라 추출 손상 유령 문항(날짜 2018.10.11 등이 ### Q2018로 오인,
    // 제3보험·책임근재·자동차대인 4개 파일) — 기출 선지 손상 재추출 백로그로 해소 예정
    insadj: 11,
};

const failures = [];
const improvements = [];
const rows = [];

for (const target of getExamTargets(ROOT)) {
    if (!target.manifest) continue;
    const m = target.manifest;
    const files = new Set(
        (m.exams || []).map(e => e.file)
            .concat((m.written || []).map(w => w.file))
            .concat((m.pastExams || []).map(w => w.file))
    );
    if (!files.size) continue;
    const bankDir = path.join(ROOT, target.contentRoot, '문제은행');
    if (!fs.existsSync(bankDir)) continue;

    let total = 0;
    const emptySamples = [];
    let empty = 0;
    for (const file of files) {
        const fp = path.join(bankDir, file);
        if (!fs.existsSync(fp)) continue;
        let parsed;
        try {
            parsed = parseExamFile(fp, file, file);
        } catch (e) {
            failures.push(`[${target.id}] ${file}: 파싱 예외 — ${e.message}`);
            continue;
        }
        total += parsed.questions.length;
        for (const q of parsed.questions) {
            if (!q.answer || !String(q.answer).trim()) {
                empty++;
                if (emptySamples.length < 5) emptySamples.push(`${file} Q${q.num}`);
            }
        }
    }

    const baseline = EMPTY_ANSWER_BASELINE[target.id] ?? 0;
    rows.push({ id: target.id, total, empty, baseline });
    if (empty > baseline) {
        failures.push(`[${target.id}] 빈 정답 ${empty}건 — 기준선 ${baseline}건 초과 (+${empty - baseline}). 예: ${emptySamples.join(', ')}`);
    } else if (empty < baseline) {
        improvements.push(`[${target.id}] 빈 정답 ${baseline}→${empty}건 감소 — EMPTY_ANSWER_BASELINE 하향 갱신 권장`);
    }
}

console.log('정답 무결성 게이트 — 팩별 빈 정답 계수\n');
for (const r of rows) {
    const mark = r.empty > r.baseline ? '❌' : r.empty === 0 ? '✓' : '⚠';
    console.log(`  ${mark} ${r.id.padEnd(12)} 빈 정답 ${r.empty}/${r.total} (기준선 ${r.baseline})`);
}
if (VERBOSE) {
    // 상세는 실패 메시지의 예시로 충분 — 필요 시 후속 확장
}
console.log('');
for (const msg of improvements) console.log(`  ○ ${msg}`);
if (failures.length) {
    console.error('\n❌ 정답 무결성 게이트 실패:');
    for (const msg of failures) console.error(`  - ${msg}`);
    console.error('\n빈 정답은 학습자에게 정답 없는 문항으로 노출된다. 원본 형식 정규화 또는 모범답안 작성 후 복구.');
    process.exit(1);
}
console.log('✅ 정답 무결성 게이트 통과');
