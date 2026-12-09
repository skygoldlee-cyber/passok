#!/usr/bin/env node
/**
 * check_textbook_debris.js — 교재 제작 잔재(스캐폴드·프로세스 메모) 게이트
 *
 * AI 초안 편입 과정에서 미검수 상태로 커밋되는 잔재 패턴을 차단:
 *   - "## 편입용 블록" 빈 스캐폴드 헤딩 (scaffold:chapter 템플릿 미편입 잔재)
 *   - "<!-- 확인 -->" 미기입 플레이스홀더
 *   - 인용 헤더(📌·**출처**) 내 "제N조" 플레이스홀더
 *     ※ 본문의 답안 요령 예시("~법 제N조에 따라")는 정상 콘텐츠 — 인용 헤더 한정 탐지
 *   - 프로세스 메모 잔재: 글자수 계산·문장 수 확인·원문 사실 검토·보강안: 등
 *
 * 복구: 해당 블록/플레이스홀더를 제거하거나 실제 내용으로 편입 후 재실행.
 * 사용: node tools/check/check_textbook_debris.js   (위반 시 exit 1)
 */

// @spec none (교재 제작 잔재 게이트)
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const EXAMS = path.join(ROOT, 'content', 'exams');

const RULES = [
  { id: 'scaffold', re: /^##+ .*편입용 블록/m, desc: '빈 편입용 블록 스캐폴드 헤딩' },
  { id: 'placeholder', re: /<!-- 확인 -->/, desc: '미기입 <!-- 확인 --> 플레이스홀더' },
  { id: 'memo', re: /공백 포함 글자수|글자수 계산|문장 수 확인|문장수 확인|원문 사실 검토|^보강안:|날조 없음/m, desc: 'AI 생성 프로세스 메모 잔재' },
];
// 인용 헤더 내 제N조 — 줄 단위 검사 (본문 답안 요령 예시는 허용)
const CITE_RE = /(📌|\*\*출처\*\*)/;
const NJO_RE = /제N조/;

function walk(dir, out) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.name.endsWith('.md')) out.push(p);
  }
  return out;
}

const hits = [];
for (const exam of fs.readdirSync(EXAMS)) {
  const tb = path.join(EXAMS, exam, '교재');
  if (!fs.existsSync(tb)) continue;
  for (const f of walk(tb, [])) {
    const text = fs.readFileSync(f, 'utf8');
    const rel = path.relative(ROOT, f).split(path.sep).join('/');
    for (const rule of RULES) {
      if (rule.re.test(text)) hits.push({ rel, id: rule.id, desc: rule.desc });
    }
    text.split(/\r?\n/).forEach((line, i) => {
      if (NJO_RE.test(line) && CITE_RE.test(line)) {
        hits.push({ rel, id: 'njo', desc: `인용 헤더 미기입 조호 (L${i + 1})` });
      }
    });
  }
}

if (hits.length) {
  console.error(`❌ 교재 제작 잔재 ${hits.length}건 탐지:`);
  const seen = new Set();
  for (const h of hits) {
    const k = h.rel + h.id;
    if (seen.has(k)) continue;
    seen.add(k);
    console.error(`  ${h.rel} — [${h.id}] ${h.desc}`);
  }
  console.error('');
  console.error('조치: 스캐폴드 블록·플레이스홀더를 제거하거나 실제 내용으로 편입하세요.');
  process.exit(1);
}
console.log('✅ 교재 제작 잔재 게이트 통과 — 잔재 0건');
