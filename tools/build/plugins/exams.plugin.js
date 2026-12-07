// @spec BP-01,CS-02,AI-39
const fs = require('fs');
const path = require('path');

// 함정 유형 어휘 (AI-39, DOC-DSN-52 Phase 3) — 정본은 src/content/questions.js의 TRAP_TAGS.
// Node 24는 CJS의 require(ESM)를 지원 — 어휘 이원화 없이 정본을 직접 참조한다.
const { TRAP_TAGS } = require(path.join(__dirname, '..', '..', '..', 'src', 'content', 'questions.js'));

// 마크다운 링크 → 라벨만 추출.
// ](<url>) 형태는 URL 내부 괄호가 허용되므로 일반 ](…) 보다 먼저 처리해야
// 잘린 경로 조각이 결과 텍스트에 남지 않는다 (링크 린트 LL-05 이력).
const stripMdLinks = (s) => s
  .replace(/\[([^\]]*)\]\(<[^>]*>\)/g, '$1')
  .replace(/\[([^\]]*)\]\((?:[^()]|\([^()]*\))*\)/g, '$1');

// 해설 텍스트 정리 — 마커·링크·내부 좌표 라벨 제거.
// '#L' 앵커 인용 링크([교재: L63](<…>))는 기계 판독용 메타이므로 라벨째 제거하고,
// '교재: L237' 같이 이미 텍스트로 남은 내부 좌표도 지운다 — 사용자 정보가 아니며
// 렌더 출력 링크 린트(좌표 라벨) 위반의 원인이 된다. '(교재: L237)' → '(교재)'.
const cleanExplanationText = (s) => stripMdLinks(
    s.replace(/\[[^\]]*\bL\d+\]\(<[^>]*>\)/g, '')
  )
  .replace(/\*\*/g, '')
  .replace(/:\s*L\d+(?:\s*[,~\-]\s*L?\d+)*/g, '')
  .replace(/\s*\(교재\)/g, '')
  .replace(/\s{2,}/g, ' ')
  .trim();

const parseExamFile = (filePath, examId, examTitle) => {
  if (!fs.existsSync(filePath)) {
    throw new Error(`File not found: ${filePath}`);
  }

  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split(/\r?\n/);

  const questionsMap = {};
  const answersMap = {};

  let currentQuestion = null;
  let isParsingAnswers = false;
  // currentQuestion이 answersMap 엔트리인지 — 인라인 교배 형식(broker 기출 등
  // 정답 섹션 없이 각 문항 아래 `**Qn.**` 블록이 붙는 형식)에서 발문 파싱과
  // 정답 파싱을 오가기 위한 플래그.
  let currentIsAnswer = false;

  const qHeaderRegex = /^###\s+Q(\d+)\.\s*(.*)/i;
  const qHeaderAltRegex = /^###\s+Q(\d+)[:：]?\s*(.*)/i;
  const optionStartRegex = /^[①②③④⑤]/;

  // 한 줄에 `① … ② …`처럼 여러 선지가 붙은 PDF 변환본을 분리한다.
  // 원문자는 선지 마커로만 쓰이는 입력 형식을 전제로 한다.
  const parseOptionLine = (line) => {
    if (!optionStartRegex.test(line)) return null;
    const out = [];
    // 실제 선지 마커는 원문자 뒤에 공백이 있다. `⑤ 위 ①, ②, ③ 모두`처럼
    // 선지 안에서 조합을 가리키는 원문자는 쉼표·조사가 바로 붙으므로 분리하지 않는다.
    const hasCommaSeparatedRef = /[①②③④⑤],/.test(line);
    let parts = hasCommaSeparatedRef ? [line] : line.replace(/\s([①②③④⑤])\s/g, '\n$1 ').split('\n');
    if (!hasCommaSeparatedRef && parts.length < 2) {
      // PDF 추출 띄어쓰기 소실본(broker·appraisal 기출): `②개별성으로`처럼
      // 원문자 뒤 공백이 없어 1차 분리가 실패한다. ①부터 오름차순으로 등장하는
      // 마커 열이면 선지 경계로 간주해 분리한다 — 조합 참조(①, ② 쉼표형)는
      // 위 쉼표 가드가 이미 걸러낸다.
      const order = '①②③④⑤';
      const marks = [];
      const seqRe = /(^|\s)([①②③④⑤])/g;
      let sm;
      while ((sm = seqRe.exec(line))) marks.push({ pos: sm.index + sm[1].length, ch: sm[2] });
      let ascending = marks.length >= 2 && marks[0].pos === 0 && marks[0].ch === '①';
      for (let i = 1; ascending && i < marks.length; i++) {
        if (order.indexOf(marks[i].ch) !== order.indexOf(marks[i - 1].ch) + 1) ascending = false;
      }
      if (ascending) {
        parts = marks.map((mk, i) => {
          const end = i + 1 < marks.length ? marks[i + 1].pos - 1 : line.length;
          return line.slice(mk.pos, end);
        });
      }
    }
    for (const part of parts.map(v => v.trim()).filter(Boolean)) {
      const m = part.match(/^([①②③④⑤])\s*(.*)$/);
      if (!m) return null;
      out.push(m[2].trim());
    }
    return out.length ? out : null;
  };

  // PDF 시각 줄바꿈은 단어 중간에서 끊기기도 한다. 대부분은 문장 사이에
  // 띄어쓰기가 필요하지만, 조사·어미·합성어 조각은 그대로 붙여야 한다.
  const joinWrappedOptionText = (prev, next) => {
    if (/^(만\s|된\s|배제)/.test(next)) return prev + next;
    return prev + ' ' + next;
  };
  const isContinuationNoise = line => !/[가-힣A-Za-z]/.test(line);
  // 문제 바로 아래 정답을 두는 인라인 해설 형식의 메타 행은 선지가 아니다.
  const isAnswerArtifact = line => line.startsWith('**Q') || line.startsWith('>');
  
  const ansRegex1 = /^\*\s+\*\*Q(\d+)\.\s*정답\s*:\s*([^\*]+)\*\*/i;
  const ansRegex2 = /^\*\s+\*\*Q(\d+)\*\*\s*:\s*([^\*]+)/i;
  const ansRegex3 = /^\*\s+\*\*Q(\d+)\.\s*정답\s*:\s*([^\s\*]+)/i;
  const ansRegex4 = /^\*\s+\*\*Q(\d+)\*\*\s*정답\s*:\s*([^\s\*]+)/i;
  const ansRegexAlt = /^\*\s+\*\*Q(\d+)\*\*[:：]?\s*(.*)/i;
  const explanationRegex = /^\s*\*\s+\*해설\*[:：]?\s*(.*)/i;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    // 신형식 정답 엔트리 `**Qn.**` 단독 라인 — 파일 말미 정답 섹션(carework)과
    // 문항 아래 인라인 교배(broker·appraisal 기출) 모두에서 엔트리 시작.
    const qEntryInline = line.match(/^\*\*Q(\d+)[.:：]?\s*\*\*\s*$/i);
    if (qEntryInline) {
      const qNum = parseInt(qEntryInline[1]);
      answersMap[qNum] = { answer: '', explanation: '' };
      currentQuestion = answersMap[qNum];
      currentIsAnswer = true;
      continue;
    }

    if (/^##\s.*정답.*(?:해설|근거)/.test(line) || /^##\s*모범답안/.test(line)) {
      isParsingAnswers = true;
      currentQuestion = null;
      currentIsAnswer = false;
      continue;
    }

    // 문항 헤더는 모드 무관하게 최우선 — 인라인 교배 형식에서 정답 블록 직후
    // 다음 문항이 이어지므로, 정답 모드의 `##` 종료 처리에 삼켜지면 안 된다.
    const qHeadMatch = line.match(qHeaderRegex) || line.match(qHeaderAltRegex);
    if (qHeadMatch) {
      const qNum = parseInt(qHeadMatch[1]);
      const qText = qHeadMatch[2].trim();

      let type = 'blank';
      if (line.includes('[객관식]') || qText.includes('가장 옳은 것') || qText.includes('가장 옳지 않은 것') || qText.includes('해당하지 않는 것') || qText.includes('해당하는 것')) {
        type = 'choice';
      } else if (line.includes('[단답형]') || qText.includes('빈칸') || qText.includes('알맞은')) {
        type = 'blank';
      } else if (qText.includes('(O / X)') || line.includes('OX 퀴즈')) {
        type = 'ox';
      }

      currentQuestion = {
        id: `${examId}_q${qNum}`,
        num: qNum,
        type: type,
        question: qText.replace(/^\[객관식\]\s*/i, '').replace(/^\[단답형\]\s*/i, ''),
        options: [],
        answer: '',
        explanation: ''
      };
      questionsMap[qNum] = currentQuestion;
      currentIsAnswer = false;
      continue;
    }

    if (!isParsingAnswers && !currentIsAnswer) {
      if (currentQuestion) {
        const optionParts = parseOptionLine(line);
        if (optionParts) {
          currentQuestion.options.push(...optionParts);
          currentQuestion.type = 'choice';
        } else if (line.length > 0 && !line.startsWith('---') && !line.startsWith('##') && !line.startsWith('*   **답안 작성란**')) {
          // 선지가 시작된 뒤의 비구조 행은 발문이 아니라 앞 선지의 시각적 줄바꿈이다.
          // PDF 추출 노이즈(한글·영문이 없는 기호 행)는 선지 오염을 막기 위해 붙이지 않는다.
          if (currentQuestion.options.length && !isContinuationNoise(line) && !isAnswerArtifact(line)) {
            const last = currentQuestion.options.length - 1;
            currentQuestion.options[last] = joinWrappedOptionText(currentQuestion.options[last], line);
          } else if (!isAnswerArtifact(line) && !currentQuestion.question.includes(line)) {
            currentQuestion.question += '\n' + line;
          }
        }
      }
    } else {
      // 섹션 헤더(### 정답 등) → 이전 정답 엔트리 종료
      if (line.startsWith('##')) {
        currentQuestion = null;
        currentIsAnswer = false;
        continue;
      }

      // 블록 경계 구분선은 해설에 섞지 않는다
      if (line.startsWith('---')) {
        continue;
      }

      // 컴팩트 불릿: `- **Q11** ③ — 해설` (appraisal 과목 은행) 또는
      // `- **Q21** 장문 모범답안` (서술형 — 원문자로 시작하지 않으면 전체가 답안)
      const compactMatch = line.match(/^[-*]\s+\*\*Q(\d+)\*\*[:：]?\s+(\S.*)$/);
      if (compactMatch) {
        const qNum = parseInt(compactMatch[1]);
        const rest = compactMatch[2].trim();
        const circled = rest.match(/^([①②③④⑤⑥⑦⑧⑨⑩])\s*(?:[—–\-]\s*)?([\s\S]*)$/);
        const entry = { answer: '', explanation: '' };
        if (circled) {
          entry.answer = circled[1];
          entry.explanation = cleanExplanationText(circled[2] || '');
        } else {
          entry.answer = cleanExplanationText(rest);
        }
        answersMap[qNum] = entry;
        currentQuestion = entry;
        currentIsAnswer = true;
        continue;
      }

      // 신형식: > **정답: X** [교재:...]
      const newAnsMatch = line.match(/^>\s*\*\*정답\s*[:：]\s*(.+?)\*\*/);
      if (newAnsMatch) {
        if (currentQuestion) {
          currentQuestion.answer = stripMdLinks(newAnsMatch[1]).replace(/\*\*/g, '').trim();
        }
        continue;
      }

      // 신형식: > **허용 정답:** a, b → 단답형 허용 답안 병합 (쉼표 구분)
      const acceptMatch = line.match(/^>\s*\*\*허용\s*정답[:：]?\s*\*\*\s*[:：]?\s*(.+)$/);
      if (acceptMatch) {
        if (currentQuestion) {
          const extra = acceptMatch[1].replace(/\*\*/g, '').trim();
          if (extra) {
            currentQuestion.answer = currentQuestion.answer ? currentQuestion.answer + ', ' + extra : extra;
          }
        }
        continue;
      }

      // 신형식: > **함정:** 유형1, 유형2 → trap 배열 (AI-39 — TRAP_TAGS 화이트리스트,
      // 어휘 위반은 빌드 실패로 게이트). currentQuestion은 answersMap 엔트리.
      const trapMatch = line.match(/^>\s*\*\*함정\s*[:：]?\s*\*\*\s*[:：]?\s*(.+)$/);
      if (trapMatch) {
        if (currentQuestion) {
          const traps = trapMatch[1].replace(/\*\*/g, '').split(/[,，·]/).map(s => s.trim()).filter(Boolean);
          const bad = traps.filter(t => !TRAP_TAGS.includes(t));
          if (bad.length) {
            throw new Error(`${path.basename(filePath)}: 알 수 없는 함정 유형 "${bad.join(', ')}" — 허용 어휘: ${TRAP_TAGS.join('/')}`);
          }
          currentQuestion.trap = [...new Set([...(currentQuestion.trap || []), ...traps])];
        }
        continue;
      }

      const ansMatch = line.match(ansRegex1) || line.match(ansRegex2) || line.match(ansRegex3) || line.match(ansRegex4) || line.match(ansRegexAlt);
      if (ansMatch) {
        const qNum = parseInt(ansMatch[1]);
        const rawAnswer = ansMatch[2].trim().replace(/\*\*/g, '').replace(/[:：]/g, '').trim();
        
        answersMap[qNum] = {
          answer: rawAnswer,
          explanation: ''
        };
        currentQuestion = answersMap[qNum];
        continue;
      }

      if (currentQuestion) {
        // > **인용**: 는 기계 판독용 출처 메타 — 사용자 해설에 섞지 않는다
        // (원본 md의 링크 자체는 sync_citation_lines 등 별도 도구가 수집)
        if (/^>\s*\*\*인용/.test(line)) {
          continue;
        }
        // 신형식: > 교재 근거 블록 인용 → 해설로 수집 (마커·링크·좌표 라벨 정리)
        // '교재: L237' 같은 내부 좌표는 사용자 정보가 아니므로 '(교재: L237)' → '(교재)'
        if (line.startsWith('>')) {
          const cleaned = stripMdLinks(line.replace(/^>\s*/, '')).replace(/\*\*/g, '')
            .replace(/:\s*L\d+(?:\s*[,~\-]\s*L?\d+)*/g, '').replace(/\s*\(교재\)/g, '').trim();
          if (cleaned) {
            currentQuestion.explanation = currentQuestion.explanation ? currentQuestion.explanation + '\n' + cleaned : cleaned;
          }
          continue;
        }
        const expMatch = line.match(explanationRegex);
        if (expMatch) {
          currentQuestion.explanation = expMatch[1].trim();
        } else if (line.startsWith('*') || line.startsWith('-') || (line.length > 0 && !line.includes('Q') && !line.startsWith('##') && !line.startsWith('---'))) {
          const cleanedLine = line.replace(/^\*+\s*/, '').replace(/^-+\s*/, '').replace(/^\s*\*해설\*[:：]?\s*/i, '').trim();
          if (currentQuestion.explanation) {
            currentQuestion.explanation += '\n' + cleanedLine;
          } else {
            currentQuestion.explanation = cleanedLine;
          }
        }
      }
    }
  }

  const questionsList = [];
  Object.keys(questionsMap).forEach(numStr => {
    const num = parseInt(numStr);
    const q = questionsMap[num];
    const ansData = answersMap[num];

    if (ansData) {
      q.answer = ansData.answer;
      q.explanation = ansData.explanation || '별도의 상세 해설이 제공되지 않습니다.';
      if (ansData.trap && ansData.trap.length) q.trap = ansData.trap;
    }
    
    if (q.type === 'ox' && q.options.length === 0) {
      q.options = ['O', 'X'];
    }

    if (q.type === 'blank') {
      q.answerRaw = q.answer;
    }

    questionsList.push(q);
  });

  return {
    id: examId,
    title: examTitle,
    questions: questionsList.sort((a, b) => a.num - b.num)
  };
};

module.exports = {
  name: 'exams',
  parseExamFile,
  build(exam, ctx) {
    const filePath = path.join(ctx.workspaceDir, ctx.contentRoot || 'content', '문제은행', exam.file);
    return parseExamFile(filePath, exam.key, exam.title);
  }
};
