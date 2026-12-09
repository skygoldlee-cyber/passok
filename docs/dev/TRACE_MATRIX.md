# 🔗 TRACE MATRIX — 요구사양 추적 매트릭스

> **문서 ID**: DOC-DEV-04
> **범위**: platform · 판본: none
> **관련 SPEC ID**: 해당 없음 (본 문서가 추적 산출물)
> ⚠️ 자동 생성 파일 — `npm run build:trace`로 재생성. 직접 편집 금지.
> 입력 해시: cd36b3644b100d8f
> 생성: 2026-12-09 · 원천: SPEC.md(810개 ID) + @spec 태그 + 문서 헤더

| 열 | 의미 | 원천 |
|----|------|------|
| 상태 | SPEC의 구현 상태 (✅·🟡·미구현 등) | SPEC.md 표 마지막 셀 |
| 검증 수단 | 파생 분류 — E2E 테스트(tests/e2e 참조)/테스트/도구 검증/구현(테스트 갭)/문서 검토 | 연결된 산출물 유형 |
| 문서 | 해당 요구사항을 다루는 문서 (DOC-ID) | 각 문서 헤더 "관련 SPEC ID" |
| 소스 | 구현 코드 파일 | `// @spec` 태그 |
| 테스트 | 검증 테스트 파일 | `// @spec` 태그 (tests/) |
| 보고서 | 분석·결과 보고서 | report_archive 헤더 |
| 출처 | 요구사항의 기원 (법령·시험 규정·사업 문서) | SPEC 부록 "요구사항 출처" 표 |

**커버리지 요약**: 요구사항 810개 — 문서 연결 595 · 소스 연결 662 · 테스트 연결 704 · 보고서 연결 109

---

## 3.1 대시보드

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| D-01 | ✅ | 테스트 | — | html/views/dashboard.html<br>index.html<br>src/views/dashboard.js<br>src/views/subject-stats.js | tests/dom/study/study-dashboard.dom.test.js | DOC-ARC-05<br>DOC-ARC-10 | — |
| D-02 | ✅ | 테스트 | — | src/shell/app-dashboard.js<br>src/views/dashboard.js<br>src/views/subject-stats.js | tests/dom/study/study-dashboard.dom.test.js | DOC-ARC-05<br>DOC-ARC-10 | — |
| D-03 | ✅ | 테스트 | — | src/views/dashboard.js<br>src/views/subject-stats.js | tests/dom/study/study-dashboard.dom.test.js | DOC-ARC-05<br>DOC-ARC-10 | — |
| D-04 | ✅ | 테스트 | — | src/shell/app-dashboard.js<br>src/views/dashboard.js<br>src/views/subject-stats.js | tests/dom/study/study-dashboard.dom.test.js | DOC-ARC-05<br>DOC-ARC-10 | — |
| D-05 | ✅ | 테스트 | — | src/shell/app-dashboard.js<br>src/views/dashboard.js<br>src/views/subject-stats.js | tests/dom/study/study-dashboard.dom.test.js | DOC-ARC-05<br>DOC-ARC-10 | — |
| D-06 | ✅ | 테스트 | — | src/shell/app-dashboard.js<br>src/views/dashboard.js<br>src/views/subject-stats.js | tests/dom/study/study-dashboard.dom.test.js | DOC-ARC-05<br>DOC-ARC-10 | — |
| D-07 | ✅ | 테스트 | — | src/views/daily-challenge.js<br>src/views/dashboard.js<br>src/views/subject-stats.js | tests/dom/study/study-challenge.dom.test.js<br>tests/dom/study/study-dashboard.dom.test.js | DOC-ARC-05<br>DOC-ARC-10 | — |
| D-08 | ✅ | 테스트 | DOC-DSN-21 | src/views/dashboard.js<br>src/views/subject-stats.js | tests/dom/study/study-dashboard.dom.test.js | DOC-ARC-05<br>DOC-ARC-10 | — |
| D-09 | ✅ | 테스트 | — | css/dashboard.css<br>src/views/dashboard.js<br>src/views/subject-stats.js | tests/dom/study/study-dashboard.dom.test.js | DOC-ARC-05<br>DOC-ARC-10 | — |
| D-10 | ✅ | 테스트 | — | src/views/dashboard.js<br>src/views/subject-stats.js | tests/dom/study/study-dashboard.dom.test.js | DOC-ARC-05<br>DOC-ARC-10 | — |
| D-11 | ✅ | 테스트 | — | src/study/recommendations.js<br>src/views/dashboard.js<br>src/views/subject-stats.js | tests/dom/study/study-dashboard.dom.test.js | DOC-ARC-05<br>DOC-ARC-10 | — |
| D-12 | ✅ | 테스트 | — | src/views/dashboard.js<br>src/views/subject-stats.js | tests/dom/study/study-dashboard.dom.test.js | DOC-ARC-05<br>DOC-ARC-10 | — |
| D-13 | ✅ | 테스트 | — | src/study/recommendations.js<br>src/views/dashboard.js<br>src/views/subject-stats.js | tests/dom/study/study-dashboard.dom.test.js | DOC-ARC-05<br>DOC-ARC-10 | — |
| D-14 | ✅ | 테스트 | — | src/views/dashboard.js<br>src/views/subject-stats.js | tests/dom/study/study-dashboard.dom.test.js | DOC-ARC-05<br>DOC-ARC-10 | — |
| D-15 | ✅ | 테스트 | DOC-DSN-32 | src/views/dashboard.js<br>src/views/subject-stats.js | tests/dom/study/study-dashboard.dom.test.js | DOC-ARC-05<br>DOC-ARC-10 | — |
| D-16 | ✅ | 테스트 | — | html/views/dashboard.html<br>index.html<br>src/study/analysis-engine.js<br>src/views/dashboard.js<br>…외 1개 | tests/unit/engine/analysis-engine.test.js | — | — |
| D-17 | ✅ | 테스트 | DOC-DSN-16 | src/study/study-tracker-plan.js<br>src/study/study-tracker.js<br>src/views/dashboard.js<br>src/views/study-calendar.js<br>…외 1개 | tests/dom/study/study-calendar.dom.test.js<br>tests/dom/study/study-dashboard.dom.test.js<br>tests/unit/engine/study-tracker.test.js | — | — |
| D-18 | ✅ | 테스트 | DOC-ADR-18<br>DOC-DSN-32 | src/study/spaced-repetition.js | tests/dom/study/study-spacedrep.dom.test.js<br>tests/unit/engine/fsrs.test.js | — | — |
| D-19 | ✅ | E2E 테스트 | DOC-DSN-32 | src/study/spaced-repetition.js | tests/dom/study/study-spacedrep.dom.test.js<br>tests/e2e/exam-risk.spec.js<br>tests/unit/engine/fsrs.test.js<br>tests/unit/engine/today-queue.test.js | — | — |
| D-20 | ✅ | E2E 테스트 | DOC-DSN-32 | src/study/spaced-repetition.js | tests/dom/study/study-spacedrep.dom.test.js<br>tests/e2e/exam-risk.spec.js<br>tests/unit/engine/fsrs.test.js | — | — |
| D-21 | ✅ | 테스트 | DOC-DSN-32 | src/study/analysis-engine.js | tests/unit/engine/analysis-engine.test.js | — | — |
| D-22 | ✅ | E2E 테스트 | DOC-ADR-18<br>DOC-DSN-32<br>DOC-DSN-54 | src/passloop/core/knowledge-tracing.js<br>src/study/analysis-engine.js<br>src/study/spaced-repetition.js<br>src/views/exam-sim/exam-sim-arena.js<br>…외 1개 | tests/e2e/analysis-view.spec.js<br>tests/unit/engine/analysis-engine.test.js<br>tests/unit/engine/fsrs.test.js<br>tests/unit/engine/knowledge-tracing.test.js | — | — |
| D-23 | ✅ | 테스트 | — | src/study/study-tracker-alloc.js<br>src/study/study-tracker.js<br>src/views/analysis-view.js<br>src/views/dashboard-queue.js | tests/unit/engine/study-tracker.test.js | — | — |
| TQ-01 | ✅ | 테스트 | DOC-DSN-32 | src/views/dashboard-queue.js<br>src/views/dashboard.js | tests/dom/study/study-dashboard.dom.test.js<br>tests/unit/engine/today-queue.test.js | — | — |
| TQ-02 | ✅ | 테스트 | DOC-DSN-52 | src/views/dashboard-queue.js | tests/unit/engine/today-queue.test.js | — | — |
| TQ-03 | ✅ | 테스트 | — | src/views/dashboard-queue.js | tests/dom/study/study-dashboard.dom.test.js<br>tests/unit/engine/today-queue.test.js | — | — |
| TQ-04 | ✅ | 테스트 | — | — | tests/unit/engine/today-queue.test.js | — | — |
| TQ-05 | ✅ | 테스트 | — | src/views/dashboard-queue.js | tests/dom/study/study-dashboard.dom.test.js | — | — |

## 3.1.5 학습 진단

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| AN-01 | ✅ | E2E 테스트 | DOC-DSN-07 | html/views/analysis.html<br>index.html<br>src/study/analysis-engine.js<br>src/views/analysis-view.js | tests/dom/study/study-dashboard.dom.test.js<br>tests/e2e/analysis-view.spec.js<br>tests/fixtures/analysis-seed.js<br>tests/unit/engine/analysis-engine.test.js | DOC-ARC-09 | — |
| AN-02 | ✅ | E2E 테스트 | DOC-DSN-07<br>DOC-DSN-18<br>DOC-DSN-21 | src/study/analysis-engine.js<br>src/views/analysis-view.js<br>src/views/quiz/quiz-wrong-cause.js | tests/dom/study/study-dashboard.dom.test.js<br>tests/e2e/analysis-view.spec.js<br>tests/fixtures/analysis-seed.js<br>tests/unit/engine/analysis-engine.test.js | DOC-ARC-09 | — |
| AN-03 | ✅ | E2E 테스트 | DOC-DSN-07 | src/views/analysis-view.js | tests/dom/study/study-dashboard.dom.test.js<br>tests/e2e/analysis-view.spec.js<br>tests/fixtures/analysis-seed.js | DOC-ARC-09 | — |
| AN-04 | ✅ | E2E 테스트 | — | src/views/analysis-view.js | tests/e2e/analysis-view.spec.js<br>tests/fixtures/analysis-seed.js<br>tests/unit/gates/reader-analysis-gates.test.js | — | — |
| AN-05 | ✅ | E2E 테스트 | — | src/study/recommendations.js<br>src/views/analysis-view.js<br>src/views/score-estimate.js | tests/e2e/analysis-view.spec.js<br>tests/fixtures/analysis-seed.js<br>tests/unit/engine/analysis-deepening.test.js | — | — |
| AN-06 | ✅ | 테스트 | — | src/study/recommendations.js<br>src/views/analysis-view.js | tests/unit/engine/analysis-deepening.test.js | — | — |
| AN-07 | ✅ | 테스트 | DOC-DSN-18 | src/study/analysis-engine.js<br>src/study/recommendations.js<br>src/views/analysis-view.js | tests/unit/engine/analysis-deepening.test.js | — | — |
| AN-08 | ✅ | 테스트 | — | src/study/analysis-engine.js<br>src/views/analysis-view.js | tests/fixtures/analysis-seed.js<br>tests/unit/engine/analysis-deepening.test.js | — | — |
| AN-09 | ✅ | E2E 테스트 | DOC-DSN-18 | html/views/analysis.html<br>index.html<br>src/study/analysis-engine.js<br>src/views/analysis-view.js | tests/dom/study/study-dashboard.dom.test.js<br>tests/e2e/analysis-view.spec.js<br>tests/unit/engine/analysis-deepening.test.js | — | — |
| AN-10 | ✅ | E2E 테스트 | DOC-DSN-18<br>DOC-DSN-33<br>DOC-DSN-52<br>DOC-DSN-53 | tools/build/build_question_chapters.js<br>tools/build/textbook_anchors.js | tests/e2e/analysis-view.spec.js<br>tests/unit/content/textbook-anchors.test.js | — | — |
| AN-11 | ✅ | 테스트 | — | src/content/data-loader.js<br>src/study/analysis-engine.js<br>src/views/analysis-view.js<br>tools/build/build_question_chapters.js | tests/unit/engine/analysis-engine.test.js | — | — |

## 3.2 플래시카드

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| F-01 | ✅ | 테스트 | DOC-REF-03 | css/study.css<br>html/views/flashcard.html<br>index.html<br>src/views/flashcard.js | tests/dom/study/study-flashcard.dom.test.js | DOC-ARC-05 | — |
| F-02 | ✅ | 테스트 | DOC-REF-03 | css/study.css<br>src/views/flashcard.js | tests/dom/study/study-flashcard.dom.test.js | DOC-ARC-05 | — |
| F-03 | ✅ | 테스트 | DOC-REF-03 | src/views/flashcard.js<br>src/views/listeners/listeners-flashcard.js | tests/dom/study/study-flashcard.dom.test.js | DOC-ARC-05 | — |
| F-04 | ✅ | 테스트 | DOC-REF-03 | src/views/flashcard.js<br>src/views/listeners/listeners-flashcard.js | tests/dom/study/study-flashcard.dom.test.js | DOC-ARC-05 | — |
| F-05 | ✅ | 테스트 | DOC-REF-03 | src/core/utils.js<br>src/views/flashcard.js | tests/dom/study/study-flashcard.dom.test.js | DOC-ARC-05 | — |
| F-06 | ✅ | 테스트 | DOC-REF-03 | src/views/flashcard.js | tests/dom/study/study-flashcard.dom.test.js | DOC-ARC-05 | — |
| F-07 | ✅ | 테스트 | DOC-ADR-18<br>DOC-DSN-32<br>DOC-REF-03 | src/passloop/core/fsrs.js<br>src/study/spaced-repetition.js<br>src/views/flashcard.js | tests/dom/study/study-flashcard.dom.test.js<br>tests/dom/study/study-spacedrep.dom.test.js<br>tests/unit/app/property-based.test.js<br>tests/unit/engine/fsrs.test.js | DOC-ARC-05 | — |
| F-08 | ✅ | 테스트 | DOC-ADR-18<br>DOC-DSN-32<br>DOC-REF-03 | src/passloop/core/fsrs.js<br>src/study/spaced-repetition.js<br>src/views/flashcard.js | tests/dom/study/study-flashcard.dom.test.js<br>tests/dom/study/study-spacedrep.dom.test.js<br>tests/unit/app/property-based.test.js<br>tests/unit/engine/fsrs.test.js | DOC-ARC-05 | — |
| F-09 | ✅ | 테스트 | DOC-DSN-32<br>DOC-REF-03 | src/study/spaced-repetition.js<br>src/views/flashcard.js | tests/dom/study/study-flashcard.dom.test.js<br>tests/dom/study/study-spacedrep.dom.test.js<br>tests/unit/app/property-based.test.js<br>tests/unit/engine/fsrs.test.js | DOC-ARC-05 | — |
| F-10 | ✅ | 테스트 | DOC-REF-03 | src/views/flashcard.js | tests/dom/study/study-flashcard.dom.test.js | DOC-ARC-05 | — |
| F-11 | ✅ | 테스트 | DOC-ADR-18<br>DOC-DSN-32 | src/passloop/core/fsrs.js | tests/unit/engine/fsrs.test.js | — | — |

## 3.3 퀴즈

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| Q-01 | ✅ | 테스트 | DOC-REF-01 | html/views/quiz.html<br>index.html<br>src/views/quiz/quiz.js | tests/dom/study/study-quiz.dom.test.js | DOC-ARC-05<br>DOC-ARC-09<br>DOC-ARC-11 | — |
| Q-02 | ✅ | E2E 테스트 | DOC-REF-01 | src/views/listeners/listeners-quiz.js<br>src/views/quiz/quiz.js | tests/dom/study/study-quiz.dom.test.js<br>tests/e2e/flows.spec.js | DOC-ARC-05<br>DOC-ARC-09<br>DOC-ARC-11 | — |
| Q-03 | ✅ | 테스트 | DOC-REF-01 | src/views/quiz/quiz.js | tests/dom/study/study-quiz.dom.test.js | DOC-ARC-05<br>DOC-ARC-09<br>DOC-ARC-11 | — |
| Q-04 | ✅ | 테스트 | DOC-DSN-04<br>DOC-REF-01 | src/views/listeners/listeners-quiz.js<br>src/views/quiz/quiz.js | tests/dom/study/study-quiz.dom.test.js | DOC-ARC-05<br>DOC-ARC-09<br>DOC-ARC-11 | — |
| Q-05 | ✅ | 테스트 | DOC-DSN-04<br>DOC-REF-01 | src/core/utils.js<br>src/views/quiz/quiz.js | tests/dom/study/study-quiz.dom.test.js | DOC-ARC-05<br>DOC-ARC-09<br>DOC-ARC-11 | — |
| Q-06 | ✅ | 테스트 | DOC-DSN-04<br>DOC-REF-01 | src/views/daily-challenge.js<br>src/views/quiz/quiz.js | tests/dom/study/study-challenge.dom.test.js<br>tests/dom/study/study-quiz.dom.test.js | DOC-ARC-05<br>DOC-ARC-09<br>DOC-ARC-11 | — |
| Q-07 | ✅ | E2E 테스트 | DOC-DSN-04<br>DOC-REF-01 | src/views/quiz/quiz.js | tests/dom/study/study-quiz.dom.test.js<br>tests/e2e/flows.spec.js | DOC-ARC-05<br>DOC-ARC-09<br>DOC-ARC-11 | — |
| Q-08 | ✅ | 테스트 | DOC-DSN-04<br>DOC-REF-01 | src/study/weak-items.js<br>src/views/quiz/quiz.js | tests/dom/study/study-quiz.dom.test.js<br>tests/unit/app/property-based.test.js<br>tests/unit/engine/weak-items.test.js | DOC-ARC-05<br>DOC-ARC-09<br>DOC-ARC-11 | — |
| Q-09 | ✅ | 테스트 | DOC-DSN-04<br>DOC-REF-01 | src/views/quiz/quiz.js | tests/dom/study/study-quiz.dom.test.js | DOC-ARC-05<br>DOC-ARC-09<br>DOC-ARC-11 | — |
| Q-10 | ✅ | 테스트 | DOC-DSN-04<br>DOC-REF-01 | src/views/quiz/quiz.js | tests/dom/study/study-quiz.dom.test.js | DOC-ARC-05<br>DOC-ARC-09<br>DOC-ARC-11 | — |
| Q-11 | ✅ | 테스트 | DOC-DSN-04<br>DOC-REF-01 | src/views/quiz/quiz.js | tests/dom/study/study-quiz.dom.test.js | DOC-ARC-05<br>DOC-ARC-09<br>DOC-ARC-11 | — |
| Q-12 | ✅ | 테스트 | DOC-REF-01 | src/study/study-tracker-alloc.js<br>src/study/study-tracker.js<br>src/views/quiz/quiz.js | tests/dom/study/study-quiz.dom.test.js<br>tests/unit/engine/study-tracker.test.js | — | — |

## 3.4 모의고사

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| E-01 | ✅ | 테스트 | — | css/exam.css<br>html/views/exam.html<br>index.html<br>src/views/exam-sim/exam-sim-session.js<br>…외 2개 | tests/dom/study/study-simulator.dom.test.js<br>tests/unit/engine/exam-simulator-facade.test.js | DOC-ARC-05<br>DOC-ARC-10<br>DOC-ARC-11 | 조제관리사 국가시험 형식 — 4과목 OMR·시간 제한 (한국산업인력공단 시행 규정) |
| E-02 | ✅ | 테스트 | — | src/views/exam-sim/exam-sim-session.js<br>src/views/exam-sim/exam-simulator.js | tests/dom/study/study-simulator.dom.test.js<br>tests/unit/engine/exam-simulator-facade.test.js | DOC-ARC-05<br>DOC-ARC-10<br>DOC-ARC-11 | — |
| E-03 | ✅ | 테스트 | — | src/views/exam-sim/exam-sim-arena.js<br>src/views/exam-sim/exam-sim-state.js<br>src/views/exam-sim/exam-simulator.js | tests/dom/study/study-simulator.dom.test.js<br>tests/unit/engine/exam-simulator-facade.test.js | DOC-ARC-05<br>DOC-ARC-10<br>DOC-ARC-11 | — |
| E-04 | ✅ | 테스트 | — | src/views/exam-sim/exam-sim-arena.js<br>src/views/exam-sim/exam-sim-review.js<br>src/views/exam-sim/exam-sim-weak.js<br>src/views/exam-sim/exam-simulator.js | tests/dom/exam/exam-sim-review.dom.test.js<br>tests/dom/study/study-simulator.dom.test.js<br>tests/unit/engine/exam-simulator-facade.test.js | DOC-ARC-05<br>DOC-ARC-10<br>DOC-ARC-11 | — |
| E-05 | ✅ | 테스트 | — | src/views/exam-sim/exam-sim-arena.js<br>src/views/exam-sim/exam-sim-draft.js<br>src/views/exam-sim/exam-sim-session.js<br>src/views/exam-sim/exam-simulator.js | tests/dom/study/study-simulator.dom.test.js<br>tests/unit/engine/exam-simulator-facade.test.js | DOC-ARC-05<br>DOC-ARC-10<br>DOC-ARC-11 | — |
| E-06 | ✅ | 테스트 | — | src/views/exam-sim/exam-sim-arena.js<br>src/views/exam-sim/exam-sim-review.js<br>src/views/exam-sim/exam-simulator.js | tests/dom/exam/exam-sim-review.dom.test.js<br>tests/dom/study/study-simulator.dom.test.js<br>tests/unit/engine/exam-simulator-facade.test.js | DOC-ARC-05<br>DOC-ARC-10<br>DOC-ARC-11 | — |
| E-07 | ✅ | 테스트 | — | css/exam.css<br>src/views/exam-sim/exam-sim-review.js<br>src/views/exam-sim/exam-sim-session.js<br>src/views/exam-sim/exam-simulator.js | tests/dom/exam/exam-sim-review.dom.test.js<br>tests/dom/study/study-simulator.dom.test.js<br>tests/unit/engine/exam-simulator-facade.test.js | DOC-ARC-05<br>DOC-ARC-10<br>DOC-ARC-11 | 시험 합격 기준 — 과목별 40점 미만 과락·전 과목 평균 60점 이상 |
| E-08 | ✅ | 테스트 | — | src/views/exam-sim/exam-sim-arena.js | tests/dom/study/study-simulator.dom.test.js | — | — |
| E-09 | ✅ — `#sim-timer-live` sr-only 리전 + `_warnedMarks`로 10분·1분 1회씩 보고 · 만료 자동제출(기존) · `registerViewLeaveGuard`로 뷰 이탈 가드 + `exitSimArena` 확인 모달(응답 수 표기) — submit/exit 시 가드 해제 | 테스트 | — | src/views/exam-sim/exam-sim-arena.js | tests/dom/study/study-simulator.dom.test.js | — | — |

## 3.5 교재 리더

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| TR-01 | ✅ | E2E 테스트 | DOC-DSN-11<br>DOC-RBK-07<br>DOC-REF-03<br>DOC-REF-04<br>…외 1개 | html/views/textbook-reader.html<br>index.html<br>src/reader/markdown-parser.js<br>src/reader/reader-format.js<br>…외 4개 | tests/dom/study/study-reader.dom.test.js<br>tests/e2e/reader-flow.spec.js<br>tests/unit/content/markdown-parser-general.test.js<br>tests/unit/content/reader-format-general.test.js<br>…외 1개 | — | — |
| TR-02 | ✅ | E2E 테스트 | DOC-DSN-11<br>DOC-RBK-07<br>DOC-REF-05 | src/views/reader/reader-render.js<br>src/views/textbook-reader.js | tests/dom/study/study-reader.dom.test.js<br>tests/e2e/reader-flow.spec.js | — | — |
| TR-03 | ✅ | E2E 테스트 | DOC-DSN-11<br>DOC-RBK-07<br>DOC-REF-05 | src/views/textbook-reader.js | tests/dom/study/study-reader.dom.test.js<br>tests/e2e/reader-flow.spec.js | — | — |
| TR-04 | ✅ | E2E 테스트 | DOC-DSN-11<br>DOC-RBK-07<br>DOC-REF-05 | src/views/textbook-reader.js | tests/dom/study/study-reader.dom.test.js<br>tests/e2e/reader-flow.spec.js | — | — |
| TR-05 | ✅ | E2E 테스트 | DOC-DSN-11<br>DOC-RBK-07<br>DOC-REF-05 | src/views/reader/reader-render.js<br>src/views/textbook-reader.js | tests/dom/study/study-reader.dom.test.js<br>tests/e2e/reader-markers.spec.js | — | — |
| TR-06 | ✅ | E2E 테스트 | DOC-DSN-11<br>DOC-RBK-07<br>DOC-REF-05 | css/reader-mermaid.css<br>src/reader/mermaid-render.js<br>src/reader/mermaid-utils.js<br>src/views/textbook-reader.js | tests/dom/reader/mermaid-zoom.dom.test.js<br>tests/dom/study/study-reader.dom.test.js<br>tests/e2e/reader-advanced.spec.js<br>tests/unit/mermaid/mermaid-parser.test.js<br>…외 5개 | — | — |
| TR-07 | ✅ | E2E 테스트 | DOC-DSN-11<br>DOC-RBK-07<br>DOC-REF-05 | src/reader/mermaid-render.js<br>src/reader/mermaid-utils.js<br>src/views/textbook-reader.js | tests/dom/study/study-reader.dom.test.js<br>tests/e2e/reader-markers.spec.js<br>tests/unit/mermaid/mermaid-parser.test.js<br>tests/unit/mermaid/mermaid-pipeline.test.js<br>…외 4개 | — | — |
| TR-08 | ✅ | E2E 테스트 | DOC-DSN-11<br>DOC-RBK-07<br>DOC-REF-05 | src/reader/mermaid-render.js<br>src/reader/mermaid-utils.js<br>src/views/textbook-reader.js | tests/dom/study/study-reader.dom.test.js<br>tests/e2e/reader-markers.spec.js<br>tests/unit/mermaid/mermaid-parser.test.js<br>tests/unit/mermaid/mermaid-pipeline.test.js<br>…외 4개 | — | — |
| TR-09 | ✅ | E2E 테스트 | DOC-DSN-11<br>DOC-RBK-07<br>DOC-REF-05 | src/reader/markdown-parser.js<br>src/views/textbook-reader.js | tests/dom/study/study-reader.dom.test.js<br>tests/e2e/reader-markers.spec.js<br>tests/unit/content/markdown-parser-general.test.js | — | — |
| TR-10 | ✅ | E2E 테스트 | DOC-DSN-11<br>DOC-RBK-07<br>DOC-REF-05 | src/views/reader/reader-ref-links.js<br>src/views/textbook-reader.js | tests/dom/reader/reader-ref-links.dom.test.js<br>tests/dom/study/study-reader.dom.test.js<br>tests/e2e/reader-advanced.spec.js | — | — |
| TR-11 | ✅ | E2E 테스트 | DOC-DSN-11<br>DOC-RBK-07<br>DOC-REF-05 | src/views/textbook-reader.js | tests/dom/study/study-reader.dom.test.js<br>tests/e2e/reader-flow.spec.js | — | — |
| TR-12 | ✅ | E2E 테스트 | DOC-DSN-11<br>DOC-RBK-07<br>DOC-REF-05 | src/views/reader/reader-progress.js<br>src/views/textbook-reader.js | tests/dom/study/study-reader.dom.test.js<br>tests/e2e/reader-flow.spec.js | — | — |
| TR-13 | ✅ | E2E 테스트 | DOC-DSN-11<br>DOC-RBK-07<br>DOC-REF-05 | src/views/textbook-reader.js | tests/dom/study/study-reader.dom.test.js<br>tests/e2e/reader-markers.spec.js | — | — |
| TR-14 | ✅ | E2E 테스트 | DOC-DSN-11<br>DOC-RBK-07<br>DOC-REF-05 | src/views/textbook-reader.js | tests/dom/study/study-reader.dom.test.js<br>tests/e2e/reader-flow.spec.js | — | — |
| TR-15 | ✅ | E2E 테스트 | DOC-DSN-11<br>DOC-RBK-07<br>DOC-REF-05 | css/reader-extras.css<br>css/reader.css<br>src/reader/reader-toc.js<br>src/views/reader/reader-render.js<br>…외 2개 | tests/dom/study/study-reader.dom.test.js<br>tests/e2e/reader-advanced.spec.js<br>tests/unit/content/reader-toc.test.js | — | — |
| TR-16 | ✅ | E2E 테스트 | DOC-DSN-11<br>DOC-RBK-07<br>DOC-REF-05 | css/reader-extras.css<br>css/reader.css<br>src/views/reader/reader-toolbar.js<br>src/views/textbook-reader.js | tests/dom/study/study-reader.dom.test.js<br>tests/e2e/reader-advanced.spec.js | — | — |
| TR-16a | ✅ | E2E 테스트 | DOC-RBK-07<br>DOC-REF-05 | src/views/reader/reader-toolbar.js | tests/e2e/reader-advanced.spec.js<br>tests/unit/gates/content-engineering.test.js | — | — |
| TR-17 | ✅ | E2E 테스트 | DOC-DSN-11<br>DOC-RBK-07<br>DOC-REF-05 | css/reader-extras.css<br>css/reader.css<br>src/views/textbook-reader.js | tests/dom/study/study-reader.dom.test.js<br>tests/e2e/reader-flow.spec.js | — | — |
| TR-18 | ✅ | E2E 테스트 | DOC-DSN-11<br>DOC-RBK-07<br>DOC-REF-05 | css/reader-extras.css<br>css/reader.css<br>src/views/reader/reader-toolbar.js<br>src/views/textbook-reader.js | tests/dom/study/study-reader.dom.test.js<br>tests/e2e/reader-flow.spec.js | — | — |
| TR-19 | ✅ | E2E 테스트 | DOC-DSN-11<br>DOC-RBK-07<br>DOC-REF-05 | src/views/textbook-reader.js | tests/e2e/reader-flow.spec.js<br>tests/unit/gates/reader-analysis-gates.test.js | — | — |
| TR-20 | ✅ | E2E 테스트 | DOC-DSN-11<br>DOC-RBK-07<br>DOC-REF-05 | src/reader/image-zoom.js<br>src/views/reader/reader-render.js | tests/dom/shell/onboarding-zoom.dom.test.js<br>tests/e2e/reader-advanced.spec.js | — | — |
| TR-21 | ✅ | E2E 테스트 | DOC-DSN-11<br>DOC-RBK-07<br>DOC-REF-05 | css/reader.css<br>html/views/textbook-reader.html<br>index.html<br>src/views/reader/reader-toolbar.js | tests/dom/reader/reader-progress.dom.test.js<br>tests/e2e/toc-sidebar.spec.js | — | — |
| TR-22 | ✅ | E2E 테스트 | DOC-DSN-11<br>DOC-RBK-07<br>DOC-REF-05 | css/reader.css<br>html/views/textbook-reader.html<br>index.html<br>src/views/reader/reader-toolbar.js | tests/dom/reader/reader-progress.dom.test.js<br>tests/e2e/toc-sidebar.spec.js | — | — |
| TR-23 | ✅ | E2E 테스트 | DOC-DSN-11<br>DOC-RBK-07<br>DOC-REF-05 | css/reader.css<br>html/views/textbook-reader.html<br>index.html<br>src/views/reader/reader-toolbar.js | tests/dom/reader/reader-progress.dom.test.js<br>tests/e2e/scroll-occlusion.spec.js<br>tests/e2e/toc-sidebar.spec.js | — | — |
| TR-24 | ✅ | 테스트 | DOC-RBK-07<br>DOC-REF-05 | — | tests/dom/reader/reader-keyboard.dom.test.js | — | — |
| TR-25 | ✅ | 테스트 | DOC-RBK-07<br>DOC-REF-05 | — | tests/dom/reader/reader-keyboard.dom.test.js | — | — |
| TR-26 | ✅ | E2E 테스트 | DOC-RBK-07<br>DOC-REF-05 | src/reader/zoom-gestures.js | tests/dom/reader/zoom-gestures.dom.test.js<br>tests/e2e/reader-advanced.spec.js | — | — |
| TR-27 | ✅ | E2E 테스트 | DOC-ADR-08<br>DOC-DSN-61<br>DOC-RBK-07<br>DOC-REF-05 | src/views/reader/reader-render.js<br>src/views/reader/reader-toolbar.js | tests/dom/study/study-reader.dom.test.js<br>tests/e2e/reader-advanced.spec.js | — | — |
| TR-28 | ✅ | E2E 테스트 | DOC-RBK-07<br>DOC-REF-05 | src/views/reader/reader-progress.js | tests/dom/study/study-reader.dom.test.js<br>tests/e2e/reader-flow.spec.js | — | — |
| TR-30 | ID-05 준수 — 위치 좌표 미사용. 본문 구간 드래그 하이라이트는 판본 갱신 시 드리프트 불가피로 범위 제외(섹션 단위로 수렴) | E2E 테스트 | DOC-DSN-56<br>DOC-RBK-07<br>DOC-REF-05 | src/study/reader-notes.js | tests/dom/reader/reader-notes.dom.test.js<br>tests/e2e/ux-surfaces.spec.js<br>tests/unit/app/reader-notes.test.js | — | — |
| TR-31 | ✅ | E2E 테스트 | DOC-RBK-07<br>DOC-REF-05 | src/reader/reader-toc.js<br>src/views/reader/reader-render.js | tests/e2e/reader-advanced.spec.js<br>tests/unit/content/reader-toc.test.js | — | — |
| TR-32 | ✅ | 테스트 | DOC-RBK-07<br>DOC-REF-05 | src/reader/markdown-parser.js | tests/unit/content/markdown-parser-general.test.js | — | — |

## 3.6 교재 리더 — 학습 보조 도구

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| SA-01 | 폐기 | — | — | — | — | — | — |
| SA-02 | ✅ | 테스트 | — | src/study/study-aids.js<br>src/views/reader/reader-render.js<br>src/views/textbook-reader.js | tests/unit/engine/study-aids.test.js | — | — |
| SA-03 | ✅ | 테스트 | — | src/study/study-aids.js<br>src/views/reader/reader-render.js<br>src/views/textbook-reader.js | tests/unit/engine/study-aids.test.js | — | — |
| SA-04 | ✅ | 테스트 | — | src/study/study-aids.js<br>src/views/textbook-reader.js | tests/unit/engine/study-aids.test.js | — | — |
| SA-05 | ✅ | 테스트 | — | src/study/study-aids.js<br>src/views/textbook-reader.js | tests/unit/engine/study-aids.test.js | — | — |

## 3.7 교재 리더 — 용어집

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| G-01 | ✅ | 테스트 | — | src/views/glossary-renderer.js<br>src/views/textbook-reader.js | tests/dom/common/common-glossary.dom.test.js | — | — |
| G-02 | ✅ | 테스트 | — | src/views/glossary-renderer.js<br>src/views/textbook-reader.js | tests/dom/common/common-glossary.dom.test.js | — | — |
| G-03 | ✅ | 테스트 | — | src/views/glossary-renderer.js<br>src/views/reader/reader-ref-links.js<br>src/views/textbook-reader.js | tests/dom/common/common-glossary.dom.test.js<br>tests/dom/reader/reader-ref-links.dom.test.js | — | — |
| G-04 | ✅ | 테스트 | — | src/views/glossary-renderer.js<br>src/views/textbook-reader.js | tests/dom/common/common-glossary.dom.test.js | — | — |
| G-05 | ✅ | 테스트 | — | src/views/glossary-renderer.js<br>src/views/textbook-reader.js | tests/dom/common/common-glossary.dom.test.js | — | — |
| G-06 | ✅ | 테스트 | — | src/views/glossary-renderer.js<br>src/views/textbook-reader.js | tests/dom/common/common-glossary.dom.test.js | — | — |
| G-07 | ✅ | 테스트 | — | src/views/glossary-renderer.js<br>src/views/textbook-reader.js | tests/dom/common/common-glossary.dom.test.js | — | — |
| G-08 | ✅ | 테스트 | — | src/reader/glossary-query.js<br>src/views/textbook-reader.js | tests/dom/common/common-glossary.dom.test.js<br>tests/unit/content/glossary-query.test.js | — | — |
| G-09 | ✅ | 테스트 | — | src/views/glossary-renderer.js<br>src/views/textbook-reader.js | tests/dom/common/common-glossary.dom.test.js | — | — |

## 3.8 교재 리더 — 참조자료 연결

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| RR-01 | ✅ | 테스트 | DOC-DSN-91<br>DOC-REF-04<br>DOC-REF-07<br>DOC-REF-21<br>…외 2개 | src/reader/html-viewer.js<br>tools/build/build_ref_mapping.js | tests/dom/common/common-htmlviewer.dom.test.js | — | — |
| RR-02 | ✅ | 테스트 | DOC-DSN-91<br>DOC-REF-04<br>DOC-REF-07<br>DOC-REF-21<br>…외 2개 | src/views/reader/reader-ref-links.js | tests/dom/common/common-htmlviewer.dom.test.js<br>tests/dom/reader/reader-ref-links.dom.test.js | — | — |
| RR-03 | ✅ | 테스트 | DOC-DSN-91<br>DOC-REF-04<br>DOC-REF-07<br>DOC-REF-21<br>…외 2개 | src/views/reader/reader-ref-links.js | tests/dom/common/common-htmlviewer.dom.test.js<br>tests/dom/reader/reader-ref-links.dom.test.js | — | — |
| RR-04 | ✅ | 테스트 | DOC-DSN-91<br>DOC-REF-04<br>DOC-REF-07<br>DOC-REF-21<br>…외 2개 | src/keyword-index.js<br>src/views/reader/reader-ref-links.js<br>tools/build/build_keyword_index.js | tests/dom/common/common-htmlviewer.dom.test.js<br>tests/dom/reader/reader-ref-links.dom.test.js | — | — |
| RR-05 | ✅ | 테스트 | DOC-DSN-91<br>DOC-REF-04<br>DOC-REF-07<br>DOC-REF-21<br>…외 2개 | src/reader/html-viewer.js<br>src/views/reader/reader-ref-links.js | tests/dom/common/common-htmlviewer.dom.test.js<br>tests/dom/reader/reader-ref-links.dom.test.js | — | — |
| RR-06 | ✅ | 테스트 | DOC-DSN-91<br>DOC-REF-04<br>DOC-REF-07<br>DOC-REF-21<br>…외 2개 | src/reader/html-viewer.js<br>src/views/reader/reader-ref-links.js | tests/dom/common/common-htmlviewer.dom.test.js<br>tests/dom/reader/reader-ref-links.dom.test.js | — | — |
| RR-07 | 폐기 | 문서 검토 | DOC-DSN-91<br>DOC-REF-04<br>DOC-REF-07<br>DOC-REF-21<br>…외 2개 | — | — | — | — |
| RR-08 | ✅ | 테스트 | DOC-DSN-91<br>DOC-REF-04<br>DOC-REF-07<br>DOC-REF-21<br>…외 2개 | src/reader/html-viewer.js | tests/dom/common/common-htmlviewer.dom.test.js | — | — |
| RR-09 | ✅ | 테스트 | DOC-DSN-91<br>DOC-REF-04<br>DOC-REF-07<br>DOC-REF-21<br>…외 2개 | src/reader/html-viewer.js | tests/dom/common/common-htmlviewer.dom.test.js | — | — |
| RR-10 | ✅ | 테스트 | DOC-DSN-91<br>DOC-REF-04<br>DOC-REF-07<br>DOC-REF-21<br>…외 2개 | src/reader/html-viewer.js | tests/dom/common/common-htmlviewer.dom.test.js | — | — |
| RR-11 | ✅ | 테스트 | DOC-DSN-91<br>DOC-REF-04<br>DOC-REF-07<br>DOC-REF-21<br>…외 2개 | src/reader/html-viewer.js | tests/dom/common/common-htmlviewer.dom.test.js | — | — |
| RR-12 | ✅ | 테스트 | DOC-DSN-91<br>DOC-REF-04<br>DOC-REF-07<br>DOC-REF-21<br>…외 2개 | src/reader/html-viewer.js | tests/dom/common/common-htmlviewer.dom.test.js | — | — |
| RR-13 | ✅ | 테스트 | DOC-DSN-10<br>DOC-DSN-91<br>DOC-RBK-12<br>DOC-RBK-25<br>…외 5개 | src/pdf-registry.js<br>src/reader/html-viewer.js<br>tools/build/build_pdf_registry.js<br>tools/check/check_link_lint.js | tests/dom/common/common-htmlviewer.dom.test.js<br>tests/unit/content/ref-link-labels.test.js<br>tests/unit/gates/link-lint.test.js<br>tests/unit/gates/markdown-links.test.js<br>…외 1개 | — | — |
| RR-14 | ✅ | 테스트 | DOC-DSN-91<br>DOC-REF-04<br>DOC-REF-07<br>DOC-REF-21<br>…외 2개 | css/print.css<br>src/reader/html-viewer.js | tests/dom/common/common-htmlviewer.dom.test.js | — | — |
| RR-15 | ✅ | 테스트 | DOC-DSN-91<br>DOC-REF-04<br>DOC-REF-07<br>DOC-REF-21<br>…외 2개 | css/html-viewer.css<br>src/reader/html-viewer.js | tests/dom/common/common-htmlviewer.dom.test.js | — | — |
| RR-16 | ✅ | 테스트 | DOC-DSN-91<br>DOC-REF-04<br>DOC-REF-07<br>DOC-REF-21<br>…외 2개 | src/reader/html-viewer.js | tests/dom/common/common-htmlviewer.dom.test.js | — | — |
| RR-17 | ✅ | 테스트 | DOC-DSN-10 | src/law-links.js<br>src/views/reader/reader-ref-links.js<br>tools/build/build_pdf_registry.js<br>tools/check/check_law_urls.js | tests/dom/reader/reader-ref-links.dom.test.js<br>tests/unit/gates/law-links.test.js | — | 국가법령정보센터(law.go.kr) 한글주소 — 공식 최신 통합본 링크 규약 |
| RR-18 | ✅ | 테스트 | — | src/reader/reader-format.js | tests/unit/content/reader-format-general.test.js | — | — |
| RR-19 | ✅ | 테스트 | DOC-DEV-05<br>DOC-DSN-10 | src/shell/notice-check.js<br>src/views/reader/reader-ref-links.js | tests/dom/reader/reader-ref-links.dom.test.js<br>tests/unit/gates/notice-check.test.js | — | 식약처 고시 개정 감지 — 시행 예정본(현행 아님) 구분, `notice_status.json` |
| RR-20 | ✅ | 테스트 | — | index.html<br>src/shell/notice-check.js | tests/unit/gates/notice-check.test.js | — | — |

## 3.9 교재 검색

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| TS-01 | ✅ | 테스트 | — | html/views/textbook.html<br>index.html<br>src/views/textbook-search.js | tests/dom/study/study-search.dom.test.js | — | — |
| TS-02 | ✅ | 테스트 | — | src/views/textbook-search.js | tests/dom/study/study-search.dom.test.js | — | — |
| TS-03 | ✅ | 테스트 | — | src/views/textbook-search.js | tests/dom/study/study-search.dom.test.js | — | — |
| TS-04 | ✅ | 테스트 | — | src/views/textbook-search.js | tests/dom/study/study-search.dom.test.js | — | — |
| TS-05 | ✅ | 테스트 | — | src/views/textbook-search.js | tests/dom/study/study-search.dom.test.js | — | — |
| TS-06 | ✅ | 테스트 | — | src/views/textbook-search.js | tests/dom/study/study-search.dom.test.js | — | — |
| TS-07 | ✅ | 테스트 | — | src/reader/mermaid-render.js<br>src/views/textbook-search.js | tests/dom/study/study-search.dom.test.js | — | — |
| TS-08 | ✅ | 테스트 | DOC-DSN-18 | src/search/search-index.js<br>src/views/textbook-search.js | tests/dom/study/study-search.dom.test.js | — | — |
| TS-09 | ✅ | 테스트 | DOC-DSN-18 | src/search/search-index.js<br>src/views/textbook-search.js | tests/dom/study/study-search.dom.test.js | — | — |
| TS-10 | ✅ | 테스트 | DOC-DSN-18<br>DOC-RBK-13 | src/search/search-sources.js<br>src/views/textbook-search.js | tests/dom/reader/story-search.dom.test.js | — | — |
| TS-11 | ✅ | 테스트 | DOC-DSN-18 | src/search/search-sources.js<br>src/views/textbook-search.js | tests/unit/content/textbook-search-ref.test.js | — | — |
| TS-12 | ✅ | 테스트 | — | src/search/search-sources.js<br>src/views/textbook-search.js | tests/dom/exam/exam-search.dom.test.js<br>tests/unit/app/search-index.test.js<br>tests/unit/content/textbook-search-exam.test.js | — | — |
| TS-13 | ✅ | 테스트 | — | src/search/search-index.js<br>src/search/search-morpheme.js<br>src/views/textbook-search.js | tests/dom/search/morph-search.dom.test.js<br>tests/unit/app/search-index.test.js<br>tests/unit/app/search-morpheme.test.js | — | — |
| TS-14 | ✅ | 테스트 | — | src/search/search-index.js<br>src/search/search-morpheme.js<br>src/views/textbook-search.js | tests/dom/search/morph-search.dom.test.js<br>tests/unit/app/search-index.test.js<br>tests/unit/app/search-morpheme.test.js | — | — |
| TS-15 | ✅ | 테스트 | DOC-RBK-08 | src/search/search-index.js<br>src/search/search-sources.js<br>src/views/textbook-search.js | tests/dom/search/glossary-search.dom.test.js | — | — |
| TS-16 | ✅ | 테스트 | DOC-RBK-08 | src/search/search-index.js<br>src/search/search-sources.js<br>src/views/textbook-search.js | tests/dom/search/glossary-search.dom.test.js<br>tests/unit/app/search-morpheme.test.js | — | — |
| TS-17 | ✅ | 테스트 | DOC-RBK-08 | src/search/search-index.js<br>tools/check/check_meta_sections.js | tests/dom/exam/exam-index-scope.dom.test.js<br>tests/unit/gates/check-meta-sections.test.js<br>tests/unit/reader-toc-meta.test.js | — | — |
| TS-18 | ✅ | 테스트 | DOC-RBK-08 | src/search/search-index.js<br>src/search/search-sources.js<br>src/views/textbook-search.js | tests/dom/study/study-search.dom.test.js<br>tests/unit/app/search-index.test.js | — | — |

## 3.10 성분 사전

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| DI-01 | ✅ | 테스트 | — | html/views/dictionary.html<br>index.html<br>src/views/dictionary.js<br>tools/build/plugins/knowledge.plugin.js | tests/dom/study/dictionary-schema.dom.test.js<br>tests/dom/study/study-dictionary.dom.test.js | — | — |
| DI-02 | ✅ | 테스트 | — | src/views/dictionary.js<br>src/views/listeners/listeners-dictionary.js | tests/dom/study/dictionary-schema.dom.test.js<br>tests/dom/study/study-dictionary.dom.test.js | — | — |
| DI-03 | ✅ | 테스트 | — | src/views/dictionary.js | tests/dom/study/dictionary-schema.dom.test.js<br>tests/dom/study/study-dictionary.dom.test.js | — | — |
| DI-04 | ✅ | 테스트 | — | html/views/dictionary.html<br>index.html<br>src/views/dictionary.js | tests/dom/exams/cosmetic/review-drills-formula.dom.test.js | — | — |
| DI-05 | ✅ | 테스트 | DOC-DEV-05 | html/views/dictionary.html<br>index.html<br>src/views/dictionary.js | tests/dom/exams/cosmetic/review-drills-formula.dom.test.js | — | — |
| DI-06 | ✅ | 테스트 | — | src/exams/cosmetic/custom-ingredient-store.js<br>src/exams/cosmetic/views/formula-calc.js<br>src/exams/cosmetic/views/formula-ing-modal.js<br>src/exams/cosmetic/views/formula.js<br>…외 1개 | tests/dom/study/dictionary-custom.dom.test.js<br>tests/unit/exams/cosmetic/custom-ingredient-store.test.js | — | — |
| DI-07 | ✅ | 테스트 | — | src/exams/cosmetic/custom-ingredient-store.js<br>src/exams/cosmetic/formula-check.js<br>src/exams/cosmetic/views/formula-calc.js<br>src/exams/cosmetic/views/formula-ing-modal.js<br>…외 1개 | tests/dom/exams/cosmetic/formula-calc.dom.test.js<br>tests/unit/exams/cosmetic/custom-ingredient-store.test.js | — | — |
| DI-08 | ✅ | 테스트 | — | src/exams/cosmetic/custom-ingredient-store.js<br>src/exams/cosmetic/views/formula-core.js<br>src/exams/cosmetic/views/formula-ing-modal.js<br>src/exams/cosmetic/views/formula.js<br>…외 1개 | tests/dom/study/dictionary-custom.dom.test.js<br>tests/unit/exams/cosmetic/custom-ingredient-store.test.js | — | — |
| DI-09 | ✅ | 테스트 | — | src/exams/cosmetic/custom-ingredient-store.js<br>src/exams/cosmetic/views/formula-core.js<br>src/exams/cosmetic/views/formula-ing-modal.js<br>src/exams/cosmetic/views/formula.js | tests/dom/exams/cosmetic/formula-calc.dom.test.js | — | — |
| DI-10 | ✅ | 테스트 | — | src/views/dictionary.js | tests/dom/study/study-dictionary.dom.test.js | — | — |
| DI-11 | ✅ | 테스트 | — | src/shell/notice-check.js<br>src/views/dictionary.js | tests/dom/study/study-dictionary.dom.test.js<br>tests/unit/gates/notice-check.test.js | — | — |

## 3.11 훈련소

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| T-01 | ✅ | 테스트 | DOC-DSN-21 | html/views/trainer.html<br>index.html<br>src/study/trainer-calc.js<br>src/views/trainer-calc-practice.js<br>…외 1개 | tests/dom/study/study-trainer.dom.test.js<br>tests/unit/engine/trainer-calc.test.js | DOC-ARC-05 | — |
| T-02 | ✅ | 테스트 | DOC-DSN-21 | src/core/utils.js<br>src/exams/cosmetic/views/trainer-ingredients.js<br>src/views/trainer.js | tests/dom/study/study-trainer.dom.test.js | DOC-ARC-05 | — |
| T-03 | ✅ | 테스트 | DOC-DSN-21 | src/views/pomodoro.js<br>src/views/trainer.js | tests/dom/study/study-pomodoro.dom.test.js<br>tests/dom/study/study-trainer.dom.test.js<br>tests/unit/app/utils.test.js | DOC-ARC-05 | — |
| T-04 | ✅ | 테스트 | DOC-DSN-21 | css/trainer.css<br>src/study/scratchpad.js<br>src/views/trainer.js | tests/dom/common/common-scratchpad.dom.test.js<br>tests/dom/study/study-trainer.dom.test.js | DOC-ARC-05 | — |
| T-05 | ✅ | 테스트 | DOC-DSN-21 | css/trainer.css<br>src/views/trainer-calc-practice.js<br>src/views/trainer.js | tests/dom/study/study-trainer.dom.test.js | DOC-ARC-05 | — |

## 3.12 오디오북

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| AO-01 | ✅ | 테스트 | DOC-DSN-59<br>DOC-DSN-60<br>DOC-PPL-01<br>DOC-PPL-02<br>…외 2개 | ref-pipeline/audiobook/generate_all_mp3.py<br>ref-pipeline/audiobook/run_pipeline.py<br>ref-pipeline/audiobook/tts_elevenlabs.py<br>ref-pipeline/audiobook/tts_google_direct.py<br>…외 1개 | tests/dom/reader/reader-audio.dom.test.js | — | — |
| AO-02 | ✅ | 테스트 | DOC-DSN-59<br>DOC-DSN-60<br>DOC-PPL-01<br>DOC-PPL-02<br>…외 2개 | src/views/reader/reader-audio.js | tests/dom/reader/reader-audio.dom.test.js | — | — |
| AO-03 | ✅ | 테스트 | DOC-DSN-59<br>DOC-DSN-60<br>DOC-PPL-01<br>DOC-PPL-02<br>…외 2개 | src/views/reader/reader-audio.js | tests/dom/reader/reader-audio.dom.test.js | — | — |
| AO-04 | ✅ | 테스트 | DOC-DSN-59<br>DOC-DSN-60<br>DOC-PPL-01<br>DOC-PPL-02<br>…외 2개 | src/views/reader/reader-audio.js | tests/dom/reader/reader-audio.dom.test.js | — | — |
| AO-05 | ✅ | 테스트 | DOC-DSN-59<br>DOC-DSN-60<br>DOC-PPL-01<br>DOC-PPL-02<br>…외 2개 | src/views/reader/reader-audio.js | tests/dom/reader/reader-audio.dom.test.js | — | — |
| AO-06 | ✅ | 테스트 | DOC-DSN-59<br>DOC-DSN-60 | tools/build/build_audio_manifest.js | tests/unit/content/audio-manifest.test.js | — | — |

## 3.13 데이터 백업/복원

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| B-01 | ✅ | 테스트 | — | src/views/backup.js | tests/dom/common/backup.dom.test.js | — | — |
| B-02 | ✅ | 테스트 | — | src/views/backup.js | tests/dom/common/backup.dom.test.js | — | — |
| B-03 | ✅ | 테스트 | — | src/views/backup.js | tests/dom/common/backup.dom.test.js | — | — |
| B-04 | ✅ | 테스트 | DOC-ADR-07 | src/views/backup.js | tests/dom/common/backup.dom.test.js | — | — |

## 3.14 문제집 뷰어

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| EV-01 | ✅ | 테스트 | DOC-REF-04 | src/content/combo-doc.js<br>src/reader/exam-viewer.js<br>src/shell/doc-overlay.js | tests/dom/reader/doc-overlay.dom.test.js<br>tests/dom/study/study-examviewer.dom.test.js<br>tests/unit/content/combo-doc.test.js | — | — |
| EV-02 | ✅ | 테스트 | DOC-REF-04 | src/reader/exam-viewer.js<br>src/shell/doc-overlay.js | tests/dom/reader/doc-overlay.dom.test.js<br>tests/dom/study/study-examviewer.dom.test.js | — | — |
| EV-03 | ✅ | 테스트 | DOC-REF-04 | src/reader/exam-viewer.js<br>src/shell/doc-overlay.js | tests/dom/reader/doc-overlay.dom.test.js<br>tests/dom/study/study-examviewer.dom.test.js | — | — |
| EV-04 | ✅ | 테스트 | DOC-REF-04 | src/reader/exam-viewer.js<br>src/shell/doc-overlay.js | tests/dom/reader/doc-overlay.dom.test.js<br>tests/dom/study/study-examviewer.dom.test.js | — | — |
| EV-05 | ✅ | 테스트 | DOC-REF-04 | src/reader/exam-viewer.js<br>src/shell/doc-overlay.js | tests/dom/reader/doc-overlay.dom.test.js<br>tests/dom/study/study-examviewer.dom.test.js | — | — |
| EV-06 | ✅ | 테스트 | DOC-REF-04 | src/reader/exam-viewer.js<br>src/shell/doc-overlay.js | tests/dom/reader/doc-overlay.dom.test.js<br>tests/dom/study/study-examviewer.dom.test.js | — | — |
| EV-07 | ✅ | 테스트 | DOC-REF-04 | src/reader/exam-viewer.js<br>src/shell/doc-overlay.js | tests/dom/reader/doc-overlay.dom.test.js<br>tests/dom/study/study-examviewer.dom.test.js | — | — |
| EV-08 | ✅ | 테스트 | DOC-REF-04 | src/reader/exam-viewer.js<br>src/shell/doc-overlay.js | tests/dom/reader/doc-overlay.dom.test.js<br>tests/dom/study/study-examviewer.dom.test.js | — | — |

## 3.15 학습안내서/사용자매뉴얼 뷰어

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| MV-01 | ✅ | E2E 테스트 | DOC-REF-04<br>DOC-USR-07 | src/reader/manual-viewer.js<br>src/shell/doc-overlay.js | tests/dom/reader/doc-overlay.dom.test.js<br>tests/dom/study/study-manual.dom.test.js<br>tests/e2e/flows.spec.js | — | — |
| MV-02 | ✅ | E2E 테스트 | DOC-REF-04<br>DOC-USR-07 | src/reader/manual-viewer.js<br>src/reader/mermaid-render.js<br>src/shell/doc-overlay.js | tests/dom/reader/doc-overlay.dom.test.js<br>tests/dom/study/study-manual.dom.test.js<br>tests/e2e/flows.spec.js | — | — |
| MV-03 | ✅ | 테스트 | DOC-REF-04<br>DOC-USR-07 | src/reader/manual-viewer.js<br>src/shell/doc-overlay.js | tests/dom/reader/doc-overlay.dom.test.js<br>tests/dom/study/study-manual.dom.test.js | — | — |
| MV-04 | ✅ | 테스트 | DOC-REF-04<br>DOC-USR-07 | src/reader/manual-viewer.js<br>src/shell/doc-overlay.js<br>tools/build/build_doc_bundles.js | tests/dom/reader/doc-overlay.dom.test.js<br>tests/dom/study/study-manual.dom.test.js | — | — |

## 3.16 차트 및 시각화

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| C-01 | ✅ | 테스트 | DOC-RBK-04 | src/charts.js | tests/dom/study/charts.dom.test.js | — | — |
| C-02 | ✅ | 테스트 | DOC-RBK-04 | src/charts.js | tests/dom/study/charts.dom.test.js | — | — |
| C-03 | ✅ | 테스트 | DOC-RBK-04 | src/charts.js | tests/dom/study/charts.dom.test.js | — | — |
| C-04 | ✅ | 테스트 | DOC-RBK-04 | src/charts.js | tests/dom/study/charts.dom.test.js | — | — |
| C-05 | ✅ | 테스트 | DOC-RBK-04 | src/charts.js | tests/dom/study/charts.dom.test.js | — | — |

## 3.17 콘텐츠 품질 감사

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| CQ-01 | ✅ | 테스트 | DOC-DSN-33 | tools/audit/audit_card_quality.js | tests/unit/gates/audit-quality.test.js | — | — |
| CQ-02 | ✅ | 테스트 | DOC-DSN-33 | tools/audit/audit_card_quality.js | tests/unit/gates/audit-quality.test.js | — | — |
| CQ-03 | ✅ | 테스트 | DOC-DSN-33 | tools/audit/audit_card_quality.js | tests/unit/gates/audit-quality.test.js | — | — |
| CQ-04 | ✅ | 테스트 | DOC-DSN-33 | tools/audit/audit_card_quality.js | tests/unit/gates/audit-quality.test.js | — | — |
| CQ-05 | ✅ | 테스트 | DOC-DSN-33 | tools/audit/audit_combo.js<br>tools/check/check_combo_pilot.js | tests/unit/gates/audit-quality.test.js | — | — |
| CQ-06 | ✅ | 테스트 | DOC-DSN-33<br>DOC-DSN-57<br>DOC-DSN-64 | tools/check/check_answer_integrity.js<br>tools/check/check_answer_overlap.js<br>tools/sync/fix_answer_quotes.js<br>tools/sync/fix_citation_targets.js | tests/unit/gates/answer-overlap.test.js | — | — |
| CQ-07 | 미구현 (로드맵 — DOC-DSN-57 설계안) | 문서 검토 | DOC-DSN-57<br>DOC-DSN-58<br>DOC-DSN-59<br>DOC-DSN-60<br>…외 3개 | — | — | — | — |
| CQ-08 | 미구현 (로드맵 — DOC-DSN-57 설계안, AI-46 의존) | 문서 검토 | DOC-DSN-57<br>DOC-DSN-58<br>DOC-DSN-64 | — | — | — | — |

## 3.18 Formula OS — 실전 배합 작업실

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| FO-01 | ✅ | 테스트 | DOC-BIZ-01<br>DOC-BIZ-05<br>DOC-DSN-02<br>DOC-DSN-11 | src/exams/cosmetic/views/formula-core.js<br>src/exams/cosmetic/views/formula-list.js<br>src/exams/cosmetic/views/formula.js | tests/dom/exams/cosmetic/formula-calc.dom.test.js | DOC-ARC-01<br>DOC-ARC-04<br>DOC-ARC-06 | — |
| FO-02 | ✅ | 테스트 | DOC-BIZ-01<br>DOC-BIZ-05<br>DOC-DSN-02<br>DOC-DSN-11 | src/exams/cosmetic/formula-check.js<br>src/exams/cosmetic/views/formula.js | tests/unit/exams/cosmetic/formula-check.test.js | DOC-ARC-01<br>DOC-ARC-04<br>DOC-ARC-06 | 화장품 안전기준 등에 관한 규정(식약처고시 제2026-19호) — 원료별 사용 한도·금지 |
| FO-03 | ✅ | 테스트 | DOC-BIZ-01<br>DOC-BIZ-05<br>DOC-DSN-02<br>DOC-DSN-11 | src/exams/cosmetic/views/formula.js | tests/unit/exams/cosmetic/formula-os.test.js | DOC-ARC-01<br>DOC-ARC-04<br>DOC-ARC-06 | — |
| FO-04 | ✅ | 테스트 | DOC-BIZ-01<br>DOC-BIZ-05<br>DOC-DSN-02<br>DOC-DSN-11 | src/exams/cosmetic/views/formula.js | tests/unit/exams/cosmetic/formula-os.test.js | DOC-ARC-01<br>DOC-ARC-04<br>DOC-ARC-06 | — |
| FO-05 | ✅ | 테스트 | DOC-BIZ-01<br>DOC-BIZ-05<br>DOC-DEV-05<br>DOC-DSN-02<br>…외 1개 | src/exams/cosmetic/formula-rules.js<br>src/exams/cosmetic/views/formula-recommend.js<br>src/exams/cosmetic/views/formula.js | tests/unit/exams/cosmetic/formula-rules.test.js | DOC-ARC-01<br>DOC-ARC-04<br>DOC-ARC-06 | — |
| FO-06 | ✅ | 테스트 | DOC-BIZ-01<br>DOC-BIZ-05<br>DOC-DSN-02<br>DOC-DSN-11 | src/exams/cosmetic/formula-rules.js<br>src/exams/cosmetic/views/formula-fields.js<br>src/exams/cosmetic/views/formula-recommend.js<br>src/exams/cosmetic/views/formula.js | tests/unit/exams/cosmetic/formula-rules.test.js | DOC-ARC-01<br>DOC-ARC-04<br>DOC-ARC-06 | — |
| FO-07 | ✅ | 테스트 | DOC-BIZ-01<br>DOC-BIZ-05<br>DOC-DSN-02<br>DOC-DSN-11 | src/exams/cosmetic/views/formula-fields.js<br>src/exams/cosmetic/views/formula.js | tests/unit/exams/cosmetic/formula-os.test.js | DOC-ARC-01<br>DOC-ARC-04<br>DOC-ARC-06 | — |
| FO-08 | ✅ | 테스트 | DOC-BIZ-01<br>DOC-BIZ-05<br>DOC-DSN-02<br>DOC-DSN-11 | src/exams/cosmetic/formula-store.js<br>src/exams/cosmetic/views/formula-fields.js<br>src/exams/cosmetic/views/formula-recommend.js<br>src/exams/cosmetic/views/formula.js | tests/unit/exams/cosmetic/formula-store.test.js | DOC-ARC-01<br>DOC-ARC-04<br>DOC-ARC-06 | — |
| FO-09 | ✅ | 테스트 | DOC-BIZ-01<br>DOC-BIZ-05<br>DOC-DSN-02<br>DOC-DSN-11 | src/exams/cosmetic/views/formula.js | tests/unit/exams/cosmetic/formula-os.test.js | DOC-ARC-01<br>DOC-ARC-04<br>DOC-ARC-06 | — |
| FO-10 | ✅ | 테스트 | DOC-BIZ-01<br>DOC-BIZ-05<br>DOC-DSN-02<br>DOC-DSN-11 | css/exams/cosmetic/formula.css<br>src/exams/cosmetic/views/formula.js | tests/dom/exams/cosmetic/review-drills-formula.dom.test.js | DOC-ARC-01<br>DOC-ARC-04<br>DOC-ARC-06 | — |
| FO-11 | ✅ | 테스트 | DOC-BIZ-01<br>DOC-BIZ-05<br>DOC-DSN-02<br>DOC-DSN-11 | src/exams/cosmetic/views/formula.js | tests/dom/exams/cosmetic/review-drills-formula.dom.test.js | DOC-ARC-01<br>DOC-ARC-04<br>DOC-ARC-06 | — |
| FO-12 | ✅ | 테스트 | DOC-BIZ-01<br>DOC-BIZ-05<br>DOC-DSN-02<br>DOC-DSN-11 | src/exams/cosmetic/formula-stability.js | tests/unit/exams/cosmetic/formula-stability.test.js | DOC-ARC-01<br>DOC-ARC-04<br>DOC-ARC-06 | — |
| FO-13 | ✅ | 테스트 | DOC-BIZ-01<br>DOC-BIZ-05<br>DOC-DSN-02<br>DOC-DSN-11 | src/exams/cosmetic/formula-stability.js | tests/unit/exams/cosmetic/formula-stability.test.js | DOC-ARC-01<br>DOC-ARC-04<br>DOC-ARC-06 | — |
| FO-14 | ✅ | 테스트 | DOC-BIZ-01<br>DOC-BIZ-05<br>DOC-DSN-02<br>DOC-DSN-11<br>…외 2개 | src/exams/cosmetic/formula-stability.js<br>src/exams/cosmetic/views/formula-print.js | tests/unit/exams/cosmetic/formula-stability.test.js | DOC-ARC-01<br>DOC-ARC-04<br>DOC-ARC-06 | 화장품법 시행규칙 — 전성분 표기 순서 (1% 초과 내림차순 → 1% 이하 → 색소 최하단) |
| FO-15 | ✅ | 테스트 | DOC-BIZ-01<br>DOC-BIZ-05<br>DOC-DSN-02<br>DOC-DSN-11 | css/exams/cosmetic/formula.css<br>css/trainer.css<br>html/exams/cosmetic/formula.html<br>src/exams/cosmetic/views/formula.js | tests/dom/exams/cosmetic/formula-nav.dom.test.js | DOC-ARC-01<br>DOC-ARC-04<br>DOC-ARC-06 | — |
| FO-16 | ✅ | 테스트 | DOC-BIZ-01<br>DOC-BIZ-05<br>DOC-DSN-02<br>DOC-DSN-11<br>…외 1개 | src/core/store-fields.js<br>src/exams/cosmetic/batch-store.js<br>src/exams/cosmetic/store-utils.js<br>src/exams/cosmetic/views/formula-batch-form.js<br>…외 1개 | tests/dom/exams/cosmetic/formula-batch.dom.test.js<br>tests/unit/exams/cosmetic/batch-store.test.js<br>tests/unit/exams/cosmetic/store-utils.test.js | DOC-ARC-01<br>DOC-ARC-04<br>DOC-ARC-06 | 화장품법·시행규칙 — 맞춤형화장품 판매업의 조제 기록 의무 |
| FO-17 | ✅ | 테스트 | DOC-BIZ-01<br>DOC-BIZ-05<br>DOC-DSN-02<br>DOC-DSN-11 | src/core/store-fields.js<br>src/exams/cosmetic/customer-store.js<br>src/exams/cosmetic/store-utils.js<br>src/exams/cosmetic/views/formula-customer.js | tests/dom/exams/cosmetic/formula-customer.dom.test.js<br>tests/unit/exams/cosmetic/customer-store.test.js<br>tests/unit/exams/cosmetic/store-utils.test.js | DOC-ARC-01<br>DOC-ARC-04<br>DOC-ARC-06 | — |
| FO-18 | ✅ | 테스트 | DOC-BIZ-01<br>DOC-BIZ-05<br>DOC-DSN-02<br>DOC-DSN-11<br>…외 1개 | src/core/store-fields.js<br>src/exams/cosmetic/material-ledger.js<br>src/exams/cosmetic/store-utils.js<br>src/exams/cosmetic/views/formula-material.js | tests/dom/exams/cosmetic/formula-material.dom.test.js<br>tests/unit/exams/cosmetic/material-ledger.test.js<br>tests/unit/exams/cosmetic/store-utils.test.js | DOC-ARC-01<br>DOC-ARC-04<br>DOC-ARC-06 | — |
| FO-19 | ✅ | 테스트 | DOC-BIZ-01<br>DOC-BIZ-05<br>DOC-DSN-02<br>DOC-DSN-11 | src/exams/cosmetic/views/formula-compliance.js | tests/dom/exams/cosmetic/formula-compliance.dom.test.js<br>tests/unit/exams/cosmetic/formula-compliance.test.js | DOC-ARC-01<br>DOC-ARC-04<br>DOC-ARC-06 | 화장품법·시행규칙 전반 — 영업·자격·표시·기록 준수 의무 |
| FO-20 | ✅ | 테스트 | DOC-BIZ-01<br>DOC-BIZ-05<br>DOC-DSN-02<br>DOC-DSN-11 | src/exams/cosmetic/usage-guide.js | tests/unit/exams/cosmetic/usage-guide.test.js | DOC-ARC-01<br>DOC-ARC-04<br>DOC-ARC-06 | — |
| FO-21 | ✅ | 테스트 | DOC-BIZ-01<br>DOC-BIZ-05<br>DOC-DSN-02<br>DOC-DSN-11 | css/print.css<br>src/exams/cosmetic/views/formula-print.js | tests/dom/exams/cosmetic/formula-print.dom.test.js | DOC-ARC-01<br>DOC-ARC-04<br>DOC-ARC-06 | 화장품법 표시 규정 — 용기 라벨 기재사항·조제 기록지 |
| FO-22 | ✅ | 테스트 | DOC-BIZ-01<br>DOC-BIZ-05<br>DOC-DSN-02<br>DOC-DSN-11 | src/content/csv-utils.js<br>src/content/xlsx-utils.js | tests/unit/exams/cosmetic/csv-import.test.js | DOC-ARC-01<br>DOC-ARC-04<br>DOC-ARC-06 | — |
| FO-23 | ✅ | 테스트 | DOC-BIZ-01<br>DOC-BIZ-05<br>DOC-DSN-02<br>DOC-DSN-11 | src/exams/cosmetic/batch-store.js<br>src/exams/cosmetic/formula-store.js | tests/unit/exams/cosmetic/batch-store.test.js<br>tests/unit/exams/cosmetic/formula-store.test.js | DOC-ARC-01<br>DOC-ARC-04<br>DOC-ARC-06 | 사업 판단 — docs/dev/design/SUBSCRIPTION_ROADMAP.md |
| FO-24 | ✅ | 테스트 | DOC-DEV-05<br>DOC-DSN-10<br>DOC-DSN-14 | html/exams/cosmetic/formula.html<br>ref-pipeline/check_mfds_notice.py<br>ref-pipeline/diff_revision.py<br>ref-pipeline/drf_render.py<br>…외 3개 | tests/dom/exams/cosmetic/formula-nav.dom.test.js<br>tests/unit/gates/notice-check.test.js<br>tests/unit/gates/notice-diff.test.js | — | 식약처 고시 개정 추적 — law.go.kr 오픈API(법제처) + `content/exams/cosmetic/참조자료/법령고시/` PDF 기준본 |
| FO-25 | ✅ | 테스트 | — | html/exams/cosmetic/formula.html | tests/dom/exams/cosmetic/formula-nav.dom.test.js | — | 화장품 안전기준 등에 관한 규정(별표1·2) — 네거티브 리스트 판정 원칙 · 색소/기능성 고시 — 지정 목록 예외 |
| FO-26 | ✅ | E2E 테스트 | — | css/exams/cosmetic/formula.css<br>html/exams/cosmetic/formula.html | tests/e2e/exams/cosmetic/formula-tablet.spec.js | — | — |
| FO-27 | ✅ | E2E 테스트 | — | html/exams/cosmetic/formula.html<br>src/exams/cosmetic/views/formula-calc.js<br>src/exams/cosmetic/views/formula.js | tests/dom/exams/cosmetic/formula-calc.dom.test.js<br>tests/e2e/exams/cosmetic/formula-tablet.spec.js | — | — |
| FO-28 | ✅ | E2E 테스트 | — | css/exams/cosmetic/formula.css<br>html/exams/cosmetic/formula.html<br>src/exams/cosmetic/views/formula-weigh.js<br>src/exams/cosmetic/views/formula.js | tests/dom/exams/cosmetic/formula-calc.dom.test.js<br>tests/e2e/exams/cosmetic/formula-tablet.spec.js | — | — |
| FO-29 | ✅ | E2E 테스트 | — | html/exams/cosmetic/formula.html<br>src/exams/cosmetic/views/formula-io.js<br>src/exams/cosmetic/views/formula-print.js<br>src/exams/cosmetic/views/formula.js | tests/dom/exams/cosmetic/formula-print.dom.test.js<br>tests/e2e/exams/cosmetic/formula-tablet.spec.js | — | — |
| FO-30 | ✅ | E2E 테스트 | — | html/exams/cosmetic/formula.html<br>src/exams/cosmetic/views/formula-calc.js<br>src/exams/cosmetic/views/formula.js | tests/dom/exams/cosmetic/formula-calc.dom.test.js<br>tests/e2e/exams/cosmetic/formula-tablet.spec.js | — | — |
| FO-31 | ✅ | E2E 테스트 | — | css/exams/cosmetic/formula.css<br>html/exams/cosmetic/formula.html<br>src/exams/cosmetic/views/formula-hub.js<br>src/exams/cosmetic/views/formula.js | tests/dom/exams/cosmetic/formula-calc.dom.test.js<br>tests/e2e/exams/cosmetic/formula-tablet.spec.js | — | — |
| FO-32 | ✅ | 테스트 | DOC-DSN-12<br>DOC-DSN-13 | src/exams/cosmetic/views/formula-calc.js<br>src/exams/cosmetic/views/formula-ing-modal.js<br>src/exams/cosmetic/views/formula.js | tests/dom/exams/cosmetic/formula-calc.dom.test.js | — | — |
| FO-33 | ✅ | 테스트 | DOC-BIZ-02<br>DOC-DSN-15 | src/exams/cosmetic/biz-profile.js<br>src/exams/cosmetic/views/formula-compliance.js<br>src/exams/cosmetic/views/formula-core.js<br>src/exams/cosmetic/views/formula-hub.js<br>…외 1개 | tests/dom/exams/cosmetic/formula-sales.dom.test.js<br>tests/unit/exams/cosmetic/formula-sales.test.js | — | — |
| FO-34 | ✅ | 테스트 | DOC-BIZ-02<br>DOC-DSN-14<br>DOC-DSN-15 | src/exams/cosmetic/biz-profile.js<br>src/exams/cosmetic/views/formula-compliance.js | tests/dom/exams/cosmetic/formula-sales.dom.test.js<br>tests/unit/exams/cosmetic/formula-sales.test.js | — | — |
| FO-35 | ✅ | 테스트 | DOC-BIZ-02<br>DOC-DSN-14 | src/exams/cosmetic/views/formula-sales.js | tests/dom/exams/cosmetic/formula-sales.dom.test.js | — | — |
| FO-36 | ✅ | 테스트 | DOC-BIZ-02<br>DOC-DSN-14 | src/exams/cosmetic/ad-lint.js<br>src/exams/cosmetic/views/formula-sales.js | tests/dom/exams/cosmetic/formula-sales.dom.test.js<br>tests/unit/exams/cosmetic/formula-sales.test.js | — | — |
| FO-37 | 구현 | 테스트 | DOC-BIZ-02<br>DOC-DSN-12 | html/exams/cosmetic/formula.html<br>src/exams/cosmetic/product-store.js<br>src/exams/cosmetic/views/formula-products.js | tests/dom/exams/cosmetic/formula-products.dom.test.js<br>tests/unit/exams/cosmetic/product-store.test.js | — | — |
| FO-38 | 구현 | 테스트 | DOC-BIZ-02<br>DOC-DSN-12 | html/exams/cosmetic/formula.html<br>src/exams/cosmetic/product-store.js<br>src/exams/cosmetic/views/formula-prod-state.js<br>src/exams/cosmetic/views/formula-products.js | tests/dom/exams/cosmetic/formula-nav.dom.test.js<br>tests/dom/exams/cosmetic/formula-products.dom.test.js<br>tests/unit/exams/cosmetic/product-store.test.js | — | — |
| FO-39 | 구현 | 테스트 | DOC-BIZ-02<br>DOC-DSN-12 | html/exams/cosmetic/formula.html<br>src/exams/cosmetic/product-store.js<br>src/exams/cosmetic/views/formula-prod-detail.js<br>src/exams/cosmetic/views/formula-products.js | tests/dom/exams/cosmetic/formula-products.dom.test.js<br>tests/unit/exams/cosmetic/product-store.test.js | — | — |
| FO-40 | 구현 | 테스트 | DOC-BIZ-02<br>DOC-DSN-12 | html/exams/cosmetic/formula.html<br>src/exams/cosmetic/product-store.js<br>src/exams/cosmetic/views/formula-customer.js<br>src/exams/cosmetic/views/formula-prod-detail.js<br>…외 2개 | tests/dom/exams/cosmetic/formula-products.dom.test.js<br>tests/unit/exams/cosmetic/product-store.test.js | — | — |
| FO-41 | 구현 | 테스트 | DOC-BIZ-02<br>DOC-DSN-13 | html/exams/cosmetic/formula.html<br>src/exams/cosmetic/product-vision.js<br>src/exams/cosmetic/views/formula-prod-vision.js | tests/dom/exams/cosmetic/formula-products.dom.test.js<br>tests/unit/exams/cosmetic/product-vision.test.js | — | — |
| FO-42 | 구현 | 테스트 | DOC-BIZ-02<br>DOC-DSN-13 | html/exams/cosmetic/formula.html<br>src/exams/cosmetic/product-vision.js<br>src/exams/cosmetic/views/formula-prod-vision.js | tests/dom/exams/cosmetic/formula-products.dom.test.js<br>tests/unit/exams/cosmetic/product-vision.test.js | — | — |
| FO-43 | 구현 | 테스트 | DOC-BIZ-02<br>DOC-DSN-13 | html/exams/cosmetic/formula.html<br>src/exams/cosmetic/product-vision.js<br>src/exams/cosmetic/views/formula-prod-vision.js | tests/dom/exams/cosmetic/formula-products.dom.test.js<br>tests/unit/exams/cosmetic/product-vision.test.js | — | — |
| FO-44 | 구현 | 테스트 | DOC-BIZ-02<br>DOC-DSN-12 | src/exams/cosmetic/product-store.js<br>src/exams/cosmetic/views/formula-prod-detail.js | tests/dom/exams/cosmetic/formula-products.dom.test.js<br>tests/unit/exams/cosmetic/product-store.test.js | — | — |
| FO-45 | 구현 | 테스트 | DOC-BIZ-02<br>DOC-DSN-12 | src/exams/cosmetic/product-store.js<br>src/exams/cosmetic/views/formula-prod-detail.js | tests/dom/exams/cosmetic/formula-products.dom.test.js<br>tests/unit/exams/cosmetic/product-store.test.js | — | — |
| FO-46 | 구현 | 테스트 | DOC-BIZ-02<br>DOC-DSN-13 | src/exams/cosmetic/product-vision.js<br>src/exams/cosmetic/views/formula-prod-vision.js | tests/dom/exams/cosmetic/formula-products.dom.test.js<br>tests/unit/exams/cosmetic/product-vision.test.js | — | — |
| FO-47 | 구현 | 테스트 | DOC-BIZ-02<br>DOC-DSN-12 | — | tests/dom/exams/cosmetic/formula-products.dom.test.js | — | — |
| FO-48 | 구현 | 테스트 | DOC-BIZ-02<br>DOC-DSN-12 | src/exams/cosmetic/product-store.js | tests/unit/exams/cosmetic/product-store.test.js | — | — |
| FO-49 | 구현 | 테스트 | DOC-BIZ-02<br>DOC-DSN-12 | src/exams/cosmetic/product-store.js | tests/dom/exams/cosmetic/formula-products.dom.test.js<br>tests/unit/exams/cosmetic/product-store.test.js | — | — |
| FO-50 | 구현 | 테스트 | DOC-BIZ-02<br>DOC-DSN-12 | src/exams/cosmetic/formula-check.js<br>src/exams/cosmetic/product-store.js | tests/unit/exams/cosmetic/product-store.test.js | — | — |
| FO-51 | 구현 | 테스트 | DOC-BIZ-02<br>DOC-DSN-12 | src/exams/cosmetic/product-store.js | tests/dom/exams/cosmetic/formula-products.dom.test.js<br>tests/unit/exams/cosmetic/product-store.test.js | — | — |
| FO-52 | 구현 | 테스트 | DOC-BIZ-02<br>DOC-DSN-12 | src/exams/cosmetic/product-store.js | tests/dom/exams/cosmetic/formula-products.dom.test.js<br>tests/unit/exams/cosmetic/product-store.test.js | — | — |
| FO-53 | 구현 | 테스트 | DOC-BIZ-02<br>DOC-DSN-12 | src/exams/cosmetic/formula-store.js<br>src/exams/cosmetic/product-store.js | tests/unit/exams/cosmetic/product-store.test.js | — | — |
| FO-54 | 구현 | 테스트 | DOC-BIZ-02<br>DOC-DSN-13 | src/exams/cosmetic/product-vision.js<br>src/exams/cosmetic/views/formula-prod-vision.js | tests/dom/exams/cosmetic/formula-products.dom.test.js<br>tests/unit/exams/cosmetic/product-vision.test.js | — | — |
| FO-55 | 구현 | 테스트 | DOC-BIZ-02<br>DOC-DSN-13 | src/exams/cosmetic/formula-check.js<br>src/exams/cosmetic/product-vision.js<br>src/exams/cosmetic/views/formula-prod-vision.js | tests/dom/exams/cosmetic/formula-products.dom.test.js<br>tests/unit/exams/cosmetic/formula-check.test.js | — | — |
| FO-56 | 구현 | 테스트 | DOC-BIZ-02<br>DOC-DSN-14 | src/exams/cosmetic/formula-check.js<br>src/exams/cosmetic/views/formula-audit.js<br>src/exams/cosmetic/views/formula-print.js<br>src/exams/cosmetic/views/formula-sales.js | tests/dom/exams/cosmetic/formula-audit.dom.test.js<br>tests/unit/exams/cosmetic/formula-audit.test.js | — | — |
| FO-57 | 구현 | 테스트 | DOC-BIZ-02<br>DOC-DSN-15 | src/exams/cosmetic/views/formula-material.js<br>src/exams/cosmetic/views/formula-print.js | tests/dom/exams/cosmetic/formula-practical.dom.test.js<br>tests/unit/exams/cosmetic/formula-practical.test.js | — | — |
| FO-58 | 구현 | 테스트 | DOC-BIZ-02<br>DOC-DSN-15 | src/exams/cosmetic/views/formula-batch.js<br>src/exams/cosmetic/views/formula-print.js | tests/dom/exams/cosmetic/formula-practical.dom.test.js | — | — |
| FO-59 | 구현 | 테스트 | DOC-BIZ-02<br>DOC-DSN-15 | src/exams/cosmetic/adverse-store.js<br>src/exams/cosmetic/views/formula-adverse.js<br>src/exams/cosmetic/views/formula-audit.js | tests/dom/exams/cosmetic/formula-practical.dom.test.js<br>tests/unit/exams/cosmetic/formula-practical.test.js | — | — |
| FO-60 | 구현 | 테스트 | DOC-BIZ-02<br>DOC-DSN-15 | src/exams/cosmetic/views/formula-print.js | tests/dom/exams/cosmetic/formula-practical.dom.test.js | — | — |
| FO-61 | 구현 | 테스트 | DOC-BIZ-02<br>DOC-DSN-15 | src/exams/cosmetic/views/formula-batch-form.js<br>src/exams/cosmetic/views/formula-batch.js<br>src/exams/cosmetic/views/formula-material.js | tests/unit/exams/cosmetic/formula-practical.test.js | — | — |
| FO-62 | 구현 | 테스트 | DOC-BIZ-02<br>DOC-DSN-15 | src/exams/cosmetic/views/formula-hub.js<br>src/exams/cosmetic/views/formula.js | tests/dom/exams/cosmetic/formula-practical.dom.test.js | — | — |
| FO-63 | 구현 | 테스트 | DOC-BIZ-02<br>DOC-DSN-14<br>DOC-DSN-15 | src/exams/cosmetic/views/formula-audit.js<br>src/exams/cosmetic/views/formula-compliance.js | tests/dom/exams/cosmetic/formula-practical.dom.test.js<br>tests/unit/exams/cosmetic/formula-practical.test.js | — | — |
| FO-64 | 구현 | 테스트 | DOC-BIZ-02<br>DOC-DSN-14 | src/exams/cosmetic/views/formula-audit.js | tests/unit/exams/cosmetic/formula-audit.test.js | — | — |
| FO-65 | 구현 | 테스트 | DOC-BIZ-02<br>DOC-DSN-14 | src/exams/cosmetic/views/formula-hub.js | tests/dom/exams/cosmetic/formula-nav.dom.test.js | — | — |
| FO-66 | 구현 | 테스트 | DOC-BIZ-02<br>DOC-DSN-14 | src/exams/cosmetic/views/formula-audit.js | tests/unit/exams/cosmetic/formula-audit.test.js | — | — |
| FO-67 | 구현 | 테스트 | DOC-BIZ-02<br>DOC-DSN-14 | src/exams/cosmetic/views/formula-audit.js | tests/unit/exams/cosmetic/formula-audit.test.js | — | — |
| FO-68 | 구현 | 테스트 | DOC-BIZ-02<br>DOC-DSN-14 | tools/check/check_adlint_coverage.js | tests/unit/exams/cosmetic/formula-sales.test.js | — | — |
| FO-69 | 구현 | 테스트 | — | src/exams/cosmetic/biz-profile.js<br>src/exams/cosmetic/views/formula-audit.js<br>src/exams/cosmetic/views/formula-compliance.js<br>src/exams/cosmetic/views/formula-print.js | tests/dom/exams/cosmetic/formula-audit.dom.test.js<br>tests/unit/exams/cosmetic/formula-audit.test.js | — | — |
| FO-70 | 구현 | 테스트 | — | src/exams/cosmetic/views/formula-print.js | tests/unit/exams/cosmetic/formula-audit.test.js | — | — |

## 3.19 계정·클라우드 동기화

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| AU-01 | ✅ | 테스트 | DOC-ADR-03<br>DOC-DSN-08<br>DOC-DSN-09<br>DOC-DSN-11<br>…외 2개 | src/auth-sync/auth-view.js | tests/dom/common/common-auth.dom.test.js | — | — |
| AU-02 | ✅ | 테스트 | DOC-ADR-03<br>DOC-DSN-08<br>DOC-DSN-09<br>DOC-DSN-11<br>…외 3개 | src/auth-sync/auth-view.js<br>src/auth-sync/supabase-client.js | tests/dom/common/common-auth.dom.test.js<br>tests/unit/app/supabase-client.test.js | — | — |
| AU-03 | ✅ | 테스트 | DOC-ADR-03<br>DOC-DSN-08<br>DOC-DSN-09<br>DOC-DSN-11<br>…외 3개 | src/auth-sync/auth-view.js | tests/dom/common/common-auth.dom.test.js | — | — |
| AU-04 | ✅ | 테스트 | DOC-ADR-03<br>DOC-DSN-08<br>DOC-DSN-09<br>DOC-DSN-11<br>…외 3개 | src/auth-sync/auth-view.js | tests/dom/common/common-auth.dom.test.js | — | — |
| AU-05 | ✅ | 테스트 | DOC-ADR-03<br>DOC-DSN-08<br>DOC-DSN-09<br>DOC-DSN-11<br>…외 2개 | src/auth-sync/sync.js | tests/dom/common/common-sync.dom.test.js | — | — |
| AU-06 | ✅ | 테스트 | DOC-ADR-03<br>DOC-DSN-08<br>DOC-DSN-09<br>DOC-DSN-11<br>…외 2개 | src/auth-sync/sync.js | tests/dom/common/common-sync.dom.test.js | — | — |
| AU-07 | ✅ | 테스트 | DOC-ADR-03<br>DOC-DSN-08<br>DOC-DSN-09<br>DOC-DSN-11<br>…외 2개 | src/auth-sync/sync.js | tests/dom/common/common-sync.dom.test.js<br>tests/unit/gates/storage-key-sync.test.js | — | 개인정보보호법 — 타인(고객) PII의 서버 저장 제한 원칙 |
| AU-08 | ✅ | 테스트 | DOC-ADR-03<br>DOC-DSN-08<br>DOC-DSN-09<br>DOC-DSN-11<br>…외 4개 | src/auth-sync/auth-view.js<br>src/auth-sync/supabase-client.js<br>src/auth-sync/supabase-config.js<br>src/auth-sync/sync.js | tests/dom/common/common-auth.dom.test.js<br>tests/dom/common/common-sync.dom.test.js<br>tests/unit/app/supabase-client.test.js | — | — |
| AU-09 | ✅ | 테스트 | DOC-DSN-37<br>DOC-DSN-50<br>DOC-USR-18 | index.html<br>src/auth-sync/auth-view.js | tests/dom/common/common-auth.dom.test.js | — | — |
| AU-10 | ✅ | 테스트 | DOC-DSN-50 | index.html<br>src/auth-sync/auth-view.js | tests/unit/app/account-linking.test.js | — | — |

## 3.20 학습 캘린더·복습·드릴

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| DR-01 | ✅ | 테스트 | DOC-DSN-21 | html/views/trainer.html<br>index.html<br>src/views/trainer-drills.js<br>tools/build/build_ox_drills.js<br>…외 1개 | tests/dom/study/study-trainer-drills.dom.test.js | DOC-ARC-05<br>DOC-ARC-09 | — |
| DR-02 | ✅ | 테스트 | DOC-DSN-04<br>DOC-DSN-21<br>DOC-RBK-02<br>DOC-REF-01 | src/views/trainer-drill-combo.js<br>src/views/trainer-drills.js<br>tools/build/build_combo_drills.js<br>tools/build/drill-utils.js | tests/dom/study/study-trainer-drills.dom.test.js<br>tests/unit/engine/combo-transform.test.js | DOC-ARC-05<br>DOC-ARC-09 | — |
| DR-03 | ✅ | 테스트 | DOC-DSN-32<br>DOC-RBK-02<br>DOC-REF-01 | src/study/statement-tracker.js<br>src/views/trainer-drills.js | tests/dom/study/study-trainer-drills.dom.test.js<br>tests/unit/engine/statement-tracker.test.js | DOC-ARC-05<br>DOC-ARC-09 | — |
| DR-04 | ✅ | 테스트 | DOC-DSN-21<br>DOC-RBK-02<br>DOC-REF-01 | src/study/statement-tracker.js<br>src/study/weak-items.js<br>src/views/trainer-drills.js | tests/dom/study/study-trainer-drills.dom.test.js<br>tests/unit/engine/statement-tracker.test.js<br>tests/unit/engine/weak-items.test.js | DOC-ARC-05<br>DOC-ARC-09 | 법령·고시 수치 (드릴 콘텐츠의 기원 — 문항 자체는 내부 제작) |
| DR-05 | ✅ | 테스트 | DOC-DSN-18<br>DOC-DSN-21<br>DOC-RBK-02<br>DOC-REF-01 | src/study/statement-tracker.js<br>src/views/trainer-drills.js | tests/dom/study/study-trainer-drills.dom.test.js<br>tests/unit/engine/statement-tracker.test.js | DOC-ARC-05<br>DOC-ARC-09 | — |
| DR-06 | ✅ | 테스트 | DOC-RBK-02<br>DOC-REF-01 | src/views/exam-sim/exam-sim-arena.js<br>src/views/exam-sim/exam-simulator.js<br>src/views/trainer-drills.js | tests/dom/study/study-trainer-drills.dom.test.js | DOC-ARC-05<br>DOC-ARC-09 | — |
| DR-07 | ✅ | 테스트 | DOC-RBK-02<br>DOC-REF-01 | src/content/questions.js<br>src/views/trainer-drills.js | tests/dom/study/study-trainer-drills.dom.test.js<br>tests/fixtures/sample-questions.js<br>tests/unit/app/property-based.test.js<br>tests/unit/content/questions.test.js<br>…외 1개 | DOC-ARC-05<br>DOC-ARC-09 | — |
| DR-08 | ✅ | 테스트 | DOC-DSN-56 | src/passloop/core/concept-drill.js | tests/dom/reader/reader-concept-link.dom.test.js<br>tests/unit/concept-drill.test.js | — | — |
| DR-09 | ✅ | 테스트 | DOC-DSN-53 | tools/build/build_textbook_print.js | tests/unit/content/textbook-print.test.js | — | — |
| DR-10 | ✅ | 테스트 | DOC-DSN-53 | ref-pipeline/tests/test_textbook_pdf.py<br>ref-pipeline/textbook_pdf.py | tests/unit/content/textbook-print.test.js | — | — |
| DR-11 | ✅ | 테스트 | DOC-DSN-53 | src/views/reader/reader-render.js | tests/dom/reader/reader-concept-link.dom.test.js | — | — |
| ND-01 | ✅ | 테스트 | DOC-USR-03<br>DOC-USR-04<br>DOC-USR-05<br>DOC-USR-06 | src/views/trainer-drills.js<br>src/views/trainer.js | tests/dom/exams/cosmetic/review-drills-formula.dom.test.js | — | — |
| RV-01 | ✅ | 테스트 | DOC-DSN-21 | html/views/review.html<br>index.html<br>src/views/quiz/quiz-review.js<br>src/views/quiz/quiz.js<br>…외 1개 | tests/dom/exams/cosmetic/review-drills-formula.dom.test.js<br>tests/dom/study/study-review.dom.test.js | — | — |
| RV-02 | ✅ | 테스트 | DOC-DSN-21 | html/views/review.html<br>index.html | tests/dom/study/study-review.dom.test.js | — | — |
| RV-03 | ✅ | 테스트 | DOC-DSN-21 | html/views/review.html<br>index.html | tests/dom/study/study-review.dom.test.js | — | — |
| RV-04 | ✅ | 테스트 | DOC-DSN-21 | html/views/review.html<br>index.html | tests/dom/study/study-review.dom.test.js | — | — |
| SC-01 | ✅ | 테스트 | — | css/study-calendar.css<br>html/views/calendar.html<br>index.html<br>src/views/study-calendar.js | tests/dom/study/study-calendar.dom.test.js | DOC-ARC-05 | — |
| SC-02 | ✅ | 테스트 | — | src/views/study-calendar.js | tests/dom/study/study-calendar.dom.test.js | DOC-ARC-05 | — |
| SC-03 | ✅ | 테스트 | — | src/study/study-tracker-activity.js<br>src/study/study-tracker.js | tests/unit/app/utils.test.js<br>tests/unit/engine/study-tracker.test.js | DOC-ARC-05 | — |
| SC-04 | ✅ | 테스트 | — | html/views/dashboard.html<br>index.html<br>src/views/daily-challenge.js<br>src/views/dashboard.js | tests/dom/study/study-challenge.dom.test.js | — | — |
| SC-05 | ✅ | 테스트 | — | css/study-calendar.css<br>src/study/study-tracker-plan.js<br>src/study/study-tracker.js<br>src/views/study-calendar.js | tests/dom/study/study-calendar.dom.test.js<br>tests/unit/engine/study-tracker.test.js | — | — |
| SC-06 | ✅ | 테스트 | DOC-DSN-16 | css/study-calendar.css<br>src/study/study-tracker-adherence.js<br>src/study/study-tracker.js<br>src/views/dashboard.js<br>…외 1개 | tests/dom/study/study-calendar.dom.test.js<br>tests/unit/engine/study-tracker.test.js | — | — |
| SC-07 | ✅ | 테스트 | DOC-DSN-16 | src/study/study-tracker-adherence.js<br>src/study/study-tracker.js<br>src/views/dashboard.js<br>src/views/study-calendar.js | tests/dom/study/study-calendar.dom.test.js<br>tests/unit/engine/study-tracker.test.js | — | — |
| SC-08 | ✅ | 테스트 | DOC-DSN-16<br>DOC-DSN-21 | css/study-calendar.css<br>src/study/study-tracker-alloc.js<br>src/study/study-tracker.js<br>src/views/study-calendar.js | tests/dom/study/study-calendar.dom.test.js<br>tests/unit/engine/study-tracker.test.js | — | — |
| SC-09 | ✅ | 테스트 | DOC-DSN-21 | src/study/study-tracker-activity.js<br>src/study/study-tracker-adherence.js<br>src/study/study-tracker-alloc.js<br>src/study/study-tracker.js<br>…외 1개 | tests/dom/study/study-calendar.dom.test.js<br>tests/unit/engine/study-tracker.test.js | — | — |
| SC-10 | ✅ | 테스트 | DOC-DSN-21 | css/dashboard.css<br>src/views/dashboard.js | tests/dom/study/study-dashboard.dom.test.js | — | — |
| SC-11 | ✅ | 테스트 | DOC-DSN-21 | src/views/analysis-view.js | tests/dom/study/study-calendar.dom.test.js<br>tests/dom/study/study-dashboard.dom.test.js | — | — |
| SC-12 | ✅ | 테스트 | DOC-DSN-21 | src/study/study-tracker-alloc.js<br>src/views/analysis-view.js | tests/unit/engine/study-tracker.test.js | — | — |
| SC-13 | ✅ | 테스트 | DOC-DSN-21<br>DOC-DSN-32 | src/study/study-tracker-activity.js<br>src/study/study-tracker-alloc.js | tests/dom/study/study-calendar.dom.test.js<br>tests/unit/engine/study-tracker.test.js | — | — |
| SC-14 | ✅ | 테스트 | DOC-DSN-32 | — | tests/dom/study/study-dashboard.dom.test.js | — | — |
| SC-15 | ✅ | 테스트 | — | src/study/analysis-engine.js<br>src/study/study-tracker-activity.js<br>src/study/study-tracker-plan.js<br>src/study/study-tracker.js<br>…외 1개 | tests/dom/study/study-calendar.dom.test.js<br>tests/unit/engine/study-tracker.test.js | — | — |
| SC-16 | ✅ | 테스트 | — | src/shell/onboarding.js<br>src/study/study-tracker-plan.js<br>src/views/dashboard.js<br>src/views/study-calendar.js | tests/unit/engine/study-tracker.test.js | — | — |

## 3.21 UI 모드 전환

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| UM-01 | ✅ | 테스트 | DOC-DSN-01<br>DOC-DSN-02<br>DOC-DSN-11<br>DOC-DSN-25<br>…외 3개 | src/practice-registry.js<br>src/shell/ui-mode.js | tests/dom/common/common-uimode.dom.test.js<br>tests/unit/app/practice-registry.test.js | DOC-ARC-06 | — |
| UM-02 | ✅ | 테스트 | DOC-DSN-01<br>DOC-DSN-02<br>DOC-DSN-11<br>DOC-DSN-25<br>…외 3개 | src/practice-registry.js<br>src/shell/ui-mode.js | tests/dom/common/common-uimode.dom.test.js<br>tests/unit/app/practice-registry.test.js | DOC-ARC-06 | — |
| UM-03 | — | 테스트 | DOC-DSN-01<br>DOC-DSN-02<br>DOC-DSN-11<br>DOC-DSN-25<br>…외 3개 | src/practice-registry.js<br>src/shell/ui-mode.js | tests/dom/common/common-uimode.dom.test.js<br>tests/unit/app/practice-registry.test.js | DOC-ARC-06 | — |
| UM-04 | ✅ | 테스트 | DOC-DSN-01<br>DOC-DSN-02<br>DOC-DSN-11<br>DOC-DSN-25<br>…외 3개 | src/practice-registry.js<br>src/shell/router.js<br>src/shell/ui-mode.js | tests/dom/common/common-uimode.dom.test.js<br>tests/dom/shell/router.dom.test.js<br>tests/dom/shell/ui-structure.dom.test.js<br>tests/unit/app/practice-registry.test.js | DOC-ARC-06 | — |
| UM-05 | ✅ | 테스트 | DOC-DSN-01<br>DOC-DSN-02<br>DOC-DSN-11<br>DOC-DSN-25<br>…외 1개 | src/practice-registry.js<br>src/shell/ui-mode.js | tests/dom/common/common-uimode.dom.test.js<br>tests/unit/app/practice-registry.test.js | DOC-ARC-06 | — |
| UM-06 | ✅ | 테스트 | — | src/practice-registry.js | tests/unit/practice-mode-contract.test.js | — | — |

## 3.22 시험 선택·전환

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| ES-01 | ✅ | 테스트 | DOC-DSN-10<br>DOC-DSN-36<br>DOC-DSN-38<br>DOC-DSN-53<br>…외 2개 | html/views/exam-select.html<br>index.html<br>src/core/exam-context.js<br>src/shell/app-dashboard.js<br>…외 4개 | tests/dom/exam/exam-switching.dom.test.js<br>tests/dom/study/study-examselect.dom.test.js<br>tests/unit/app/exam-context.test.js<br>tests/unit/app/exam-select-group.test.js<br>…외 1개 | DOC-ARC-07 | — |
| ES-02 | ✅ | 테스트 | DOC-DSN-10<br>DOC-DSN-25<br>DOC-DSN-36<br>DOC-DSN-38<br>…외 1개 | src/core/exam-context.js<br>src/shell/app-shell.js<br>src/views/exam-select.js | tests/dom/exam/exam-switching.dom.test.js<br>tests/dom/study/study-examselect.dom.test.js<br>tests/unit/app/exam-context.test.js | DOC-ARC-07 | — |
| ES-03 | ✅ | E2E 테스트 | DOC-DSN-10<br>DOC-DSN-36<br>DOC-DSN-38<br>DOC-RBK-16 | src/core/exam-context.js<br>src/shell/app-shell.js<br>src/views/exam-select.js | tests/dom/exam/exam-switching.dom.test.js<br>tests/dom/study/study-examselect.dom.test.js<br>tests/e2e/exam-switch.spec.js<br>tests/unit/app/exam-context.test.js | DOC-ARC-07 | — |
| ES-04 | ✅ | 테스트 | DOC-DSN-10<br>DOC-DSN-36<br>DOC-DSN-38<br>DOC-RBK-16 | src/core/exam-context.js | tests/dom/exam/exam-switching.dom.test.js<br>tests/unit/app/exam-context.test.js | DOC-ARC-07 | — |
| ES-05 | ✅ | E2E 테스트 | DOC-DSN-10<br>DOC-DSN-36<br>DOC-DSN-38<br>DOC-RBK-16 | src/core/exam-context.js<br>src/shell/app-shell.js | tests/dom/exam/exam-switching.dom.test.js<br>tests/e2e/exam-switch.spec.js<br>tests/unit/app/exam-context.test.js | DOC-ARC-07 | — |
| ES-06 | ✅ | 테스트 | DOC-DSN-36<br>DOC-DSN-38<br>DOC-RBK-16 | src/core/exam-context.js<br>src/views/exam-select.js | tests/dom/study/study-examselect.dom.test.js<br>tests/unit/app/exam-select-summary.test.js | — | — |
| ES-07 | ✅ | 테스트 | DOC-DSN-36<br>DOC-DSN-38<br>DOC-RBK-16 | — | tests/dom/study/study-examselect.dom.test.js | — | — |
| ES-08 | ✅ | 테스트 | DOC-DSN-37<br>DOC-DSN-38<br>DOC-RBK-18 | src/views/listeners/listeners-app.js | tests/dom/common/community-invite.dom.test.js | — | — |
| ES-09 | ✅ | 테스트 | — | — | tests/dom/exam/exam-switching.dom.test.js<br>tests/dom/shell/router.dom.test.js<br>tests/dom/study/study-examselect.dom.test.js | — | — |
| ES-10 | ✅ | E2E 테스트 | — | — | tests/dom/exam/exam-switching.dom.test.js<br>tests/e2e/exam-switch.spec.js | — | — |
| ES-11 | ✅ | 테스트 | — | — | tests/dom/study/study-examselect.dom.test.js | — | — |

## 3.23 사용자 의견 수신

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| FB-01 | ✅ | 테스트 | DOC-DSN-09<br>DOC-DSN-30 | src/shell/feedback.js | tests/dom/shell/feedback.dom.test.js<br>tests/unit/app/feedback.test.js | — | 사업 판단 — docs/dev/design/USER_FEEDBACK_DESIGN.md (유튜브 유입 대응) |
| FB-02 | ✅ | 테스트 | DOC-DSN-09<br>DOC-DSN-30 | src/shell/feedback.js | tests/dom/shell/feedback.dom.test.js<br>tests/unit/app/feedback.test.js | — | 사업 판단 — docs/dev/design/USER_FEEDBACK_DESIGN.md (유튜브 유입 대응) |
| FB-03 | ✅ | 테스트 | DOC-DSN-09<br>DOC-DSN-30 | src/shell/feedback.js | tests/dom/shell/feedback.dom.test.js<br>tests/unit/app/feedback.test.js | — | 사업 판단 — docs/dev/design/USER_FEEDBACK_DESIGN.md (유튜브 유입 대응) |
| FB-04 | ✅ | 테스트 | DOC-DSN-09<br>DOC-DSN-30 | src/shell/feedback.js | tests/dom/shell/feedback.dom.test.js<br>tests/unit/app/feedback.test.js | — | 사업 판단 — docs/dev/design/USER_FEEDBACK_DESIGN.md (유튜브 유입 대응) |
| FB-05 | ✅ | 테스트 | DOC-DSN-09<br>DOC-DSN-30 | src/shell/feedback.js | tests/dom/shell/feedback.dom.test.js<br>tests/unit/app/feedback.test.js | — | 사업 판단 — docs/dev/design/USER_FEEDBACK_DESIGN.md (유튜브 유입 대응) |
| FB-06 | ✅ | 테스트 | DOC-DSN-09<br>DOC-DSN-30 | src/shell/feedback.js | tests/dom/shell/feedback.dom.test.js<br>tests/unit/app/feedback.test.js | — | 사업 판단 — docs/dev/design/USER_FEEDBACK_DESIGN.md (유튜브 유입 대응) |
| FB-07 | ✅ | 테스트 | DOC-DSN-09<br>DOC-DSN-30 | src/shell/feedback.js | tests/dom/shell/feedback.dom.test.js<br>tests/unit/app/feedback.test.js | — | 사업 판단 — docs/dev/design/USER_FEEDBACK_DESIGN.md (유튜브 유입 대응) |
| FB-08 | ✅ (코드) / ⚙️ (대시보드 설정 필요) | 테스트 | DOC-DSN-09<br>DOC-DSN-30<br>DOC-DSN-36<br>DOC-RBK-17 | src/shell/feedback.js<br>tools/supabase/functions/feedback-notify/index.ts | tests/dom/shell/feedback.dom.test.js<br>tests/unit/app/feedback.test.js | — | 사업 판단 — docs/dev/design/USER_FEEDBACK_DESIGN.md (유튜브 유입 대응) |

## 3.24 학습 품질 감사

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| SQ-01 | ✅ | 테스트 | — | tools/audit/audit_study_quality.js | tests/unit/gates/study-quality-audit.test.js | — | — |
| SQ-02 | ✅ | 테스트 | — | tools/audit/audit_study_quality.js | tests/unit/gates/study-quality-audit.test.js | — | — |
| SQ-03 | ✅ | 테스트 | DOC-DSN-32 | tools/audit/audit_study_quality.js | tests/unit/gates/study-quality-audit.test.js | — | — |
| SQ-04 | ✅ | 테스트 | — | tools/audit/audit_study_quality.js | tests/unit/gates/study-quality-audit.test.js | — | — |

## 3.25 의미 유사도

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| SEM-01 | ✅ | 테스트 | — | tools/build/build_embeddings.js | tests/unit/gates/emb-builder.test.js<br>tests/unit/gates/emb-manifest.test.js | — | — |
| SEM-02 | ✅ | 테스트 | DOC-DSN-56<br>DOC-DSN-58 | src/search/semantic-index.js | tests/unit/gates/semantic-index.test.js | — | — |
| SEM-03 | ✅ | 테스트 | — | — | tests/unit/gates/semantic-index.test.js | — | — |
| SEM-04 | ✅ | 테스트 | — | src/search/semantic-index.js | tests/unit/gates/semantic-index.test.js | — | — |
| SEM-05 | ✅ | 테스트 | DOC-DSN-18<br>DOC-DSN-33<br>DOC-DSN-57<br>DOC-DSN-58 | tools/check/check_emb_freshness.js | tests/unit/gates/emb-builder.test.js<br>tests/unit/gates/emb-manifest.test.js | — | — |
| SEM-06 | 미구현 (로드맵) | — | — | — | — | — | — |
| SEM-07 | 미구현 (로드맵) | — | — | — | — | — | — |
| SEM-08 | ✅ v1 (앵커 프록시) | 테스트 | DOC-DSN-56 | src/search/semantic-index.js | tests/unit/gates/semantic-index.test.js | — | — |

## 3.26 관리자

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| AD-01 | 미구현 (로드맵) | 문서 검토 | DOC-DSN-30 | — | — | — | — |
| AD-02 | 미구현 (로드맵) | 문서 검토 | DOC-DSN-30 | — | — | — | — |
| AD-03 | 미구현 (로드맵) | 문서 검토 | DOC-DSN-30 | — | — | — | — |
| AD-04 | 미구현 (로드맵) | 문서 검토 | DOC-DSN-30 | — | — | — | — |
| AD-05 | 미구현 (로드맵) | 문서 검토 | DOC-DSN-30 | — | — | — | — |
| AD-06 | ✅ | 테스트 | DOC-DSN-30<br>DOC-RBK-24 | tools/check/feedback_report.js<br>tools/check/grant_pro.js<br>tools/check/user_report.js<br>tools/lib/supabase_ops.js | tests/unit/app/feedback-report.test.js<br>tests/unit/app/grant-pro.test.js<br>tests/unit/app/user-report.test.js | — | — |
| AD-07 | ✅ | 테스트 | DOC-DSN-30 | tools/check/dashboard_report.js | tests/unit/app/dashboard-report.test.js | — | — |
| AD-08 | ✅ | 테스트 | DOC-DSN-30 | tools/check/user_report.js | tests/unit/app/user-report.test.js | — | — |
| AD-09 | ✅ | 테스트 | DOC-DSN-30 | tools/check/pro_report.js | tests/unit/app/pro-report.test.js | — | — |
| AD-10 | ✅ | 테스트 | DOC-DSN-30<br>DOC-DSN-36<br>DOC-DSN-37<br>DOC-DSN-49<br>…외 2개 | tools/lib/discord.js | tests/unit/gates/discord-notify.test.js | — | — |
| AD-11 | ✅ | 테스트 | DOC-DSN-30<br>DOC-DSN-36<br>DOC-DSN-37<br>DOC-RBK-17 | tools/deploy/register_admin_bot.js<br>tools/supabase/functions/admin-bot/index.ts | tests/unit/gates/admin-bot-contract.test.js | — | — |
| AD-12 | ✅ | 테스트 | DOC-DSN-30<br>DOC-DSN-37 | tools/lib/discord.js | tests/unit/gates/discord-notify.test.js | — | — |
| AD-13 | 미구현 (로드맵) | 문서 검토 | DOC-DSN-30 | — | — | — | — |

## 3.27 AI 제작 지원

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| AI-01 | ✅ | 테스트 | DOC-DSN-53<br>DOC-RBK-16 | tools/ai/ai_apply.js<br>tools/ai/ai_ce06_refine.js<br>tools/ai/ai_textbook.js<br>tools/ai/lib/ai_common.js<br>…외 1개 | tests/unit/content/ai-textbook.test.js<br>tests/unit/content/ai-tools.test.js | — | — |
| AI-02 | ✅ | 테스트 | DOC-DSN-64<br>DOC-RBK-16 | tools/ai/ai_distractors.js<br>tools/ai/ai_draft_questions.js<br>tools/ai/ai_explain.js<br>tools/ai/ai_lint.js<br>…외 5개 | tests/unit/content/ai-tools.test.js | — | — |
| AI-03 | ✅ | 테스트 | DOC-DSN-57<br>DOC-RBK-16 | tools/ai/ai_draft_questions.js<br>tools/ai/ai_explain.js<br>tools/ai/ai_stmt_feedback.js<br>tools/ai/ai_textbook.js<br>…외 2개 | tests/unit/content/ai-textbook.test.js<br>tests/unit/content/ai-tools.test.js | — | — |
| AI-04 | ✅ | 테스트 | DOC-RBK-16 | tools/ai/ai_apply.js<br>tools/ai/ai_explain.js | tests/unit/content/ai-tools.test.js | — | — |
| AI-05 | ✅ | 테스트 | DOC-RBK-16 | tools/ai/ai_apply.js<br>tools/ai/ai_draft_questions.js<br>tools/ai/lib/textbook.js | tests/unit/content/ai-tools.test.js | — | — |
| AI-06 | ✅ | 테스트 | DOC-RBK-16 | tools/ai/ai_distractors.js | tests/unit/content/ai-tools.test.js | — | — |
| AI-07 | ✅ | 테스트 | DOC-RBK-16 | tools/ai/ai_dupcheck.js<br>tools/ai/lib/similarity.js | tests/unit/content/ai-tools.test.js | — | — |
| AI-08 | ✅ | 테스트 | DOC-RBK-16 | tools/ai/ai_statements.js | tests/unit/content/ai-tools.test.js | — | — |
| AI-09 | ✅ | 테스트 | DOC-RBK-16 | tools/ai/ai_tag.js | tests/unit/content/ai-tools.test.js | — | — |
| AI-10 | ✅ | 테스트 | DOC-RBK-16 | tools/ai/ai_lint.js | tests/unit/content/ai-tools.test.js | — | — |
| AI-11 | ✅ | 테스트 | DOC-RBK-16 | tools/ai/ai_coverage.js<br>tools/ai/lib/textbook.js | tests/unit/content/ai-tools.test.js | — | — |
| AI-12 | ✅ | 테스트 | DOC-RBK-16 | tools/ai/ai_stale_scan.js | tests/unit/content/ai-tools.test.js | — | — |
| AI-13 | ✅ | 테스트 | DOC-RBK-16 | tools/ai/ai_coverage.js<br>tools/ai/ai_dupcheck.js<br>tools/ai/ai_stale_scan.js<br>tools/ai/ai_textbook.js<br>…외 1개 | tests/unit/content/ai-tools.test.js | — | — |
| AI-14 | ✅ | 테스트 | DOC-RBK-16 | tools/ai/ai_stmt_feedback.js | tests/unit/content/ai-tools.test.js | — | — |
| AI-15 | ✅ | 테스트 | DOC-RBK-16 | tools/ai/ai_stmt_feedback.js | tests/unit/content/ai-tools.test.js | — | — |
| AI-16 | ✅ | 테스트 | DOC-RBK-16 | tools/ai/ai_stmt_feedback.js | tests/unit/content/ai-tools.test.js | — | — |
| AI-17 | ✅ | 테스트 | DOC-RBK-16 | tools/ai/ai_story.js | tests/unit/content/ai-tools.test.js | — | — |
| AI-18 | ✅ | 테스트 | DOC-RBK-16 | tools/ai/ai_cards.js | tests/unit/content/ai-tools.test.js | — | — |
| AI-19 | ✅ | 테스트 | DOC-RBK-16 | — | tests/unit/content/ai-tools.test.js | — | — |
| AI-20 | ✅ | 테스트 | DOC-RBK-16 | tools/ai/ai_glossary.js | tests/unit/content/ai-tools.test.js | — | — |
| AI-21 | ✅ | 테스트 | DOC-RBK-16 | tools/ai/ai_adphrases.js | tests/unit/content/ai-tools.test.js | — | — |
| AI-22 | ✅ | 테스트 | DOC-RBK-16 | src/content/data-loader.js<br>tools/ai/ai_cards.js | tests/unit/content/ai-tools.test.js | — | — |
| AI-23 | ✅ | 테스트 | DOC-DSN-57<br>DOC-RBK-16 | tools/ai/ai_adoption.js | tests/unit/content/ai-tools.test.js | — | — |
| AI-24 | ✅ | 테스트 | DOC-DSN-53<br>DOC-DSN-66<br>DOC-DSN-67<br>DOC-DSN-68<br>…외 20개 | tools/ai/ai_textbook.js | tests/unit/content/ai-textbook.test.js | — | — |
| AI-25 | ✅ | 테스트 | DOC-DSN-40<br>DOC-DSN-56<br>DOC-DSN-58<br>DOC-DSN-64<br>…외 2개 | tools/supabase/functions/ai-proxy/index.ts<br>tools/supabase/sync_ai_proxy_secrets.js | tests/unit/engine/ai-client.test.js | — | — |
| AI-26 | ✅ | 테스트 | DOC-DSN-40<br>DOC-DSN-56<br>DOC-DSN-58<br>DOC-DSN-64<br>…외 2개 | tools/supabase/functions/ai-proxy/index.ts<br>tools/supabase/sync_ai_proxy_secrets.js | tests/dom/study/ai-feedback.dom.test.js<br>tests/unit/engine/ai-client.test.js | — | — |
| AI-27 | ✅ | 테스트 | DOC-DSN-40<br>DOC-DSN-56<br>DOC-DSN-58<br>DOC-DSN-64<br>…외 2개 | src/ai/ai-client.js | tests/dom/study/ai-feedback.dom.test.js<br>tests/unit/engine/ai-client.test.js | — | — |
| AI-28 | ✅ | 테스트 | DOC-DSN-40<br>DOC-DSN-56<br>DOC-DSN-58<br>DOC-DSN-64<br>…외 2개 | src/ai/ai-client.js<br>src/telemetry/usage-telemetry.js | tests/unit/engine/ai-client.test.js | — | — |
| AI-29 | ✅ | 테스트 | DOC-DSN-40<br>DOC-DSN-56<br>DOC-DSN-58<br>DOC-DSN-59<br>…외 4개 | src/ai/ai-client.js | tests/dom/study/ai-feedback.dom.test.js<br>tests/unit/engine/ai-client.test.js | — | — |
| AI-30 | ✅ | 테스트 | DOC-DSN-40<br>DOC-DSN-56<br>DOC-DSN-58<br>DOC-DSN-59<br>…외 3개 | src/ai/ai-client.js<br>src/ai/gen-gate.js<br>tools/supabase/functions/ai-proxy/index.ts | tests/unit/engine/ai-client.test.js<br>tests/unit/engine/gen-gate.test.js | — | — |
| AI-32 | ✅ | 테스트 | — | src/study/spaced-repetition.js<br>tools/ai/ai_seed_eval.js<br>tools/ai/lib/difficulty.js | tests/dom/study/study-spacedrep.dom.test.js<br>tests/unit/engine/seed-eval.test.js | — | — |
| AI-33 | ✅ | 테스트 | — | — | tests/dom/study/study-aicoach.dom.test.js<br>tests/unit/engine/ai-client.test.js | — | — |
| AI-34 | ✅ | 테스트 | — | src/study/weak-items.js | tests/unit/engine/weak-items.test.js | — | — |
| AI-35 | ✅ | 테스트 | — | — | tests/dom/study/study-aicoach.dom.test.js<br>tests/unit/engine/ai-client.test.js | — | — |
| AI-36 | ✅ | 테스트 | DOC-DSN-56<br>DOC-DSN-58 | — | tests/dom/study/study-aicoach.dom.test.js<br>tests/unit/engine/ai-client.test.js | — | — |
| AI-37 | ✅ | 테스트 | DOC-DSN-64 | src/ai/gen-gate.js | tests/unit/engine/gen-gate.test.js | — | — |
| AI-38 | ✅ | 테스트 | — | — | tests/unit/engine/ai-client.test.js | — | — |
| AI-39 | ✅ | 테스트 | — | tools/ai/ai_trap.js<br>tools/ai/lib/traps.js<br>tools/build/plugins/exams.plugin.js | tests/unit/ai/traps.test.js | — | — |
| AI-40 | 🟡 부분 (단계 2 — 실제 백업 데이터 valid 판정 후 계수 확정) | 테스트 | DOC-DSN-56<br>DOC-DSN-58<br>DOC-DSN-65 | src/passloop/core/mastery.js<br>src/passloop/index.js<br>src/passloop/ports.js<br>src/study/passloop-adapter.js<br>…외 2개 | tests/dom/study/study-mastery.dom.test.js<br>tests/unit/passloop/mastery.test.js | — | — |
| AI-41 | 🟡 부분 (수집·주입 완료 — 라벨 품질 실측 후 조정) | 테스트 | DOC-DSN-56<br>DOC-DSN-58<br>DOC-DSN-65 | src/passloop/core/learner-profile.js<br>src/passloop/index.js<br>src/study/learner-profile-store.js | tests/unit/passloop/learner-profile.test.js | — | — |
| AI-42 | 미구현 (로드맵) | 문서 검토 | DOC-DSN-56<br>DOC-DSN-58 | — | — | — | — |
| AI-43 | 🟡 부분 (도구·런타임 완료 — 정본 편입 후 노출 검증) | 테스트 | DOC-DSN-56<br>DOC-DSN-58 | src/reader/quickcheck.js<br>tools/ai/ai_quickcheck.js | tests/dom/reader/quickcheck.dom.test.js | — | — |
| AI-44 | 🟡 부분 (목록 뷰 완료 — 노트→드릴 진입 훅은 후속) | 테스트 | DOC-DSN-56<br>DOC-DSN-58 | — | tests/dom/study/study-notes.dom.test.js | — | — |
| AI-45 | 미구현 (로드맵 — DOC-DSN-57 설계안) | 문서 검토 | DOC-DSN-57<br>DOC-DSN-58<br>DOC-DSN-64 | — | — | — | — |
| AI-46 | 미구현 (로드맵 — DOC-DSN-57 설계안) | 문서 검토 | DOC-DSN-57<br>DOC-DSN-58<br>DOC-DSN-64 | — | — | — | — |
| AI-47 | 🟡 부분 (author-time 최소 인스턴스(2026-12-04) — `llm_policy.json` 정본: 표면×작업별 primary/fallback/데이터 등급 선언 + llm_client resolveRoute 해석(task 인자·키 부재 폴백 체인·AI_PROVIDER env 오버라이드). trap·explain·draft는 deepseek-flash primary(골든셋 동등 검증), 미평가 작업은 gemini. 미달: 품질 티어·max output·timeout·배치 허용 선언, 정책 외 임의 호출 전면 강제, runtime Deno 해석) | 테스트 | DOC-DSN-64<br>DOC-DSN-65 | tools/ai/llm_client.js | tests/unit/ai/llm-cost.test.js | — | — |
| AI-48 | 🟡 부분 (author-time DeepSeek 어댑터 완료(2026-12-04) — llm_client PROVIDERS에 deepseek 등록(deepseek-flash 기본·OpenAI-compatible chat/completions), cost_calc usage 정규화·가격표 피크 상한 단가 등록, 어댑터 계약·정규화 테스트. API 인증·요청 형식 실호출 검증(402 잔액 게이트 도달). 미달: OpenAI Responses 경로(키 부재)·runtime Deno 어댑터·completeJson 공통 스키마 검증) | 테스트 | DOC-DSN-64<br>DOC-DSN-65 | tools/ai/llm_client.js | tests/unit/ai/llm-cost.test.js | — | — |
| AI-49 | 🟡 부분 (author-time 완료 — llm_prices.json·cost_calc·`ai:cost` 리포트, 로그 정규화 필드 적용. runtime은 ai-proxy 계측 구현·ai_usage_logs **운영+테스트 스키마 적용 완료(2026-12-03)** · **함수 배포 완료(2026-12-04)** — 프로덕션 `hunpzznyiaddekuggupu`에 ai-proxy 계측 버전 배포, 401 인증 게이트 정상. 첫 실호출 후 `report:ai`로 검증 예정) | 테스트 | DOC-DSN-64<br>DOC-DSN-65 | tools/ai/ai_cost_report.js<br>tools/ai/lib/cost_calc.js<br>tools/supabase/report_ai_cost.js | tests/unit/ai/llm-cost.test.js | — | — |
| AI-50 | 미구현 (로드맵 — DOC-DSN-64 설계안) | 문서 검토 | DOC-DSN-64<br>DOC-DSN-65 | — | — | — | — |
| AI-51 | 🟡 부분 (골든셋 체계화 완료(2026-12-04) — `ai:golden` deterministic 층화 추출(seed 42 · 6개 active 시험 × trap 70/explain 39/draft 6 = 115건, 입력 동결 스냅샷·trap refTags 골든 진리 10건) + `ai:modeleval` 단일 설정 실행기(파싱율·어휘위반·미입력숫자·참조수치재현·인용유효·금지발문·호출당 비용·p50/p95 지연 — 비용은 cost_calc 가격표 정본). 평가 루프는 eval_tasks.js로 공용화해 thinkeval과 프롬프트 동일성 보장. 미달: check:answers 통과율·채택률 연동·500건 확장) | 테스트 | DOC-DSN-64<br>DOC-DSN-65 | tools/ai/ai_golden_build.js<br>tools/ai/ai_modeleval.js<br>tools/ai/ai_thinking_eval.js<br>tools/ai/lib/eval_tasks.js | tests/unit/ai/golden-eval.test.js<br>tests/unit/ai/llm-cost.test.js | — | — |
| AI-52 | 🟡 부분 (정본·author-time 강제 완료(2026-12-04) — `llm_policy.json`에 4등급 정의+공급자별 허용 등급+runtime kind 6종·authoring 작업 18종 등급 분류, llm_client가 등급 위반 해석을 전송 전 차단(테스트 검증). deepseek는 public-content만·runtime 비활성. author-time은 이용자 개인정보 무전송이라 처리방침 고지 불요 판단. 미달: runtime 마스킹 파이프라인 점검(name-fmt 연계), deepseek runtime 활성화 시 처리방침·국외 이전 고지 갱신. 해소: gemini paid tier 확인(2026-12-04 Pro 프로브)) | 테스트 | DOC-DSN-64<br>DOC-DSN-65 | tools/ai/llm_client.js | tests/unit/ai/llm-cost.test.js | — | — |
| AI-53 | ✅ (CSP 정합 — 배포 반영 시 프로덕션 적용) | 테스트 | DOC-DSN-64<br>DOC-DSN-65 | src/written/written-grading.js | tests/unit/app/security.test.js | — | — |

## 3.28 주관식 연습 자기채점

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| WP-01 | ✅ | 테스트 | DOC-DSN-65 | src/written/written-practice.js | tests/unit/engine/written-practice.test.js | — | — |
| WP-02 | ✅ | 테스트 | DOC-DSN-65 | src/written/written-practice.js | tests/unit/engine/written-practice.test.js | — | — |
| WP-03 | ✅ | 테스트 | DOC-DSN-65 | src/written/written-practice.js | tests/unit/engine/written-practice.test.js | — | — |
| WP-04 | ✅ | 테스트 | DOC-DSN-65 | src/written/written-practice.js | tests/unit/engine/written-practice.test.js | — | — |
| WP-05 | ✅ | 테스트 | DOC-DSN-65 | src/written/written-practice.js | tests/unit/engine/written-practice.test.js | — | — |
| WP-06 | ✅ | 테스트 | DOC-DSN-65 | src/written/written-practice.js | tests/unit/engine/written-practice.test.js | — | — |
| WP-07 | ✅ | 테스트 | DOC-DSN-65 | src/written/written-grading.js | tests/dom/study/written-grading.dom.test.js<br>tests/unit/engine/written-grading.test.js | — | — |
| WP-08 | ✅ | 테스트 | DOC-DSN-65 | src/written/written-grading.js | tests/dom/study/written-grading.dom.test.js<br>tests/unit/engine/written-grading.test.js | — | — |
| WP-09 | 미구현 (로드맵 — DOC-DSN-65 설계안) | 문서 검토 | DOC-DSN-65 | — | — | — | — |
| WP-10 | 미구현 (로드맵 — DOC-DSN-65 설계안) | 문서 검토 | DOC-DSN-65 | — | — | — | — |
| WP-11 | 미구현 (로드맵 — DOC-DSN-65 설계안) | 문서 검토 | DOC-DSN-65 | — | — | — | — |
| WP-12 | 미구현 (로드맵 — DOC-DSN-65 설계안) | 문서 검토 | DOC-DSN-65 | — | — | — | — |
| WP-13 | 미구현 (로드맵 — DOC-DSN-65 설계안) | 문서 검토 | DOC-DSN-65 | — | — | — | — |
| WP-14 | 미구현 (로드맵 — DOC-DSN-65 설계안) | 문서 검토 | DOC-DSN-65 | — | — | — | — |

## 3.29 서비스 소개 랜딩 페이지

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| LP-01 | ✅ | 테스트 | DOC-DSN-38<br>DOC-DSN-39 | css/landing.css | tests/unit/gates/build-landing.test.js | — | — |
| LP-02 | ✅ | 테스트 | DOC-DSN-38<br>DOC-DSN-39 | tools/build/build_landing.js | tests/unit/gates/build-landing.test.js | — | — |
| LP-03 | ✅ | 테스트 | DOC-DSN-38<br>DOC-DSN-39 | tools/build/build_landing.js | tests/unit/gates/build-landing.test.js | — | — |
| LP-04 | ✅ | 테스트 | DOC-DSN-38<br>DOC-DSN-39 | src/shell/landing.js<br>tools/build/build_landing.js | tests/dom/shell/landing.dom.test.js<br>tests/unit/app/landing.test.js<br>tests/unit/gates/build-landing.test.js | — | — |
| LP-05 | ✅ | 테스트 | DOC-DSN-38<br>DOC-DSN-39 | src/shell/landing.js | tests/dom/shell/landing.dom.test.js<br>tests/unit/app/landing.test.js | — | — |
| LP-06 | ✅ | 테스트 | DOC-DSN-38<br>DOC-DSN-39 | src/views/listeners/listeners-app.js | tests/unit/app/ux-invariants.test.js | — | — |
| LP-07 | ✅ | 테스트 | DOC-DSN-38<br>DOC-DSN-39 | sw.js | tests/unit/gates/build-landing.test.js | — | — |
| LP-08 | ✅ | 테스트 | DOC-DSN-38<br>DOC-DSN-39 | tools/build/build_landing.js | tests/unit/gates/build-landing.test.js | — | — |
| LP-09 | ✅ | 테스트 | DOC-DSN-38<br>DOC-DSN-39 | src/shell/landing.js<br>tools/build/build_landing.js | tests/dom/shell/landing.dom.test.js<br>tests/unit/app/landing.test.js<br>tests/unit/gates/build-landing.test.js | — | — |
| LP-10 | ✅ | 테스트 | DOC-DSN-39 | src/shell/landing-redirect.js | tests/unit/app/ux-invariants.test.js | — | — |
| LP-11 | ✅ | 테스트 | — | src/shell/landing.js | tests/unit/app/ux-invariants.test.js | — | — |
| LP-12 | ✅ | 테스트 | — | tools/build/build_og_image.js | tests/unit/app/ux-invariants.test.js | — | — |
| LP-13 | ✅ | 테스트 | — | — | tests/unit/app/ux-invariants.test.js | — | — |
| LP-14 | ✅ | 테스트 | — | — | tests/unit/app/ux-invariants.test.js | — | — |

## 3.30 개인 맞춤 고도화

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| PS-01 | ✅ | 테스트 | DOC-DSN-65 | src/passloop/core/personalization.js<br>src/views/analysis-view.js<br>src/views/dashboard-queue.js<br>src/views/personalization-view.js | tests/unit/engine/today-queue.test.js<br>tests/unit/personalization-view.test.js<br>tests/unit/personalization.test.js | — | — |
| PS-02 | ✅ | 테스트 | DOC-DSN-65 | src/passloop/core/personalization.js<br>src/views/exam-sim/exam-sim-weak.js | tests/unit/personalization.test.js | — | — |
| PS-03 | ✅ | 테스트 | DOC-DSN-65 | src/passloop/core/personalization.js<br>src/views/dashboard-queue.js<br>src/views/personalization-view.js | tests/unit/engine/today-queue.test.js<br>tests/unit/personalization.test.js | — | — |
| PS-04 | ✅ | 테스트 | DOC-DSN-65 | src/passloop/core/personalization.js<br>src/views/analysis-view.js | tests/unit/personalization.test.js | — | — |
| PS-05 | ✅ | 테스트 | DOC-DSN-52<br>DOC-DSN-65 | src/passloop/core/personalization.js<br>src/views/analysis-view.js<br>src/views/personalization-view.js<br>src/views/trainer-drills.js | tests/unit/personalization-view.test.js<br>tests/unit/personalization.test.js | — | — |
| PS-06 | ✅ | 테스트 | DOC-DSN-65 | src/passloop/core/fsrs.js<br>src/passloop/core/personalization.js<br>src/study/spaced-repetition.js<br>src/views/personalization-view.js | tests/unit/personalization-view.test.js<br>tests/unit/personalization.test.js | — | — |
| PS-07 | ✅ | 테스트 | DOC-DSN-65 | src/passloop/core/personalization.js<br>src/study/analysis-engine.js<br>src/views/personalization-view.js<br>src/views/quiz/quiz.js | tests/unit/personalization-view.test.js<br>tests/unit/personalization.test.js | — | — |
| PS-08 | ✅ | 테스트 | DOC-DSN-65 | src/passloop/core/personalization.js<br>src/views/personalization-view.js<br>src/views/quiz/quiz.js | tests/unit/personalization-view.test.js<br>tests/unit/personalization.test.js | — | — |
| PS-09 | ✅ | 테스트 | DOC-DSN-65 | src/passloop/core/personalization.js<br>src/views/analysis-view.js | tests/unit/personalization.test.js | — | — |
| PS-10 | ✅ v1 | 테스트 | DOC-DSN-65 | src/passloop/core/personalization.js<br>src/views/analysis-view.js<br>src/views/dashboard-queue.js | tests/unit/engine/today-queue.test.js<br>tests/unit/personalization.test.js | — | — |
| PS-11 | ✅ | 테스트 | DOC-DSN-65 | src/passloop/core/personalization.js<br>src/study/analysis-engine.js<br>src/views/personalization-view.js | tests/unit/personalization-view.test.js<br>tests/unit/personalization.test.js | — | — |

## 3.31 Care OS — 요양보호사 실무도구 고도화

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| CO-01 | ✅ | 테스트 | DOC-DSN-44 | src/exams/carework/care-client-field.js<br>src/exams/carework/care-client-resolve.js | tests/unit/exams/carework/care-client-resolve.test.js | — | — |
| CO-02 | ✅ | 테스트 | DOC-DSN-44 | src/exams/carework/care-timeline.js | tests/unit/exams/carework/care-timeline.test.js | — | — |
| CO-03 | ✅ | 테스트 | DOC-DSN-44 | src/exams/carework/care-trend.js | tests/unit/exams/carework/care-trend.test.js | — | — |
| CO-04 | ✅ | 테스트 | DOC-DSN-44 | src/exams/carework/care-trend.js | tests/unit/exams/carework/care-trend.test.js | — | — |
| CO-05 | ✅ | 테스트 | DOC-DSN-44 | src/exams/carework/handover-digest.js | tests/unit/exams/carework/handover-digest.test.js | — | — |
| CO-06 | 미구현 — 조건부(법무) | — | — | — | — | — | — |
| CO-07 | ✅ | 테스트 | — | src/exams/carework/care-csv-presets.js | tests/unit/exams/carework/care-csv-presets.test.js | — | — |
| CO-08 | ✅ lite (가명처리·미리보기·BYOK) | 테스트 | — | src/exams/carework/care-ai.js | tests/dom/exams/carework/care-os-modules.test.js<br>tests/unit/exams/carework/care-funnel.test.js | — | — |
| CO-09 | ✅ lite (주간 요약 텍스트·공유) | 테스트 | — | src/exams/carework/care-report.js | tests/dom/exams/carework/care-os-modules.test.js<br>tests/unit/exams/carework/care-funnel.test.js | — | — |
| CO-10 | ✅ lite (기록 유무 커버리지) | 테스트 | — | src/exams/carework/care-coverage.js | tests/dom/exams/carework/care-os-modules.test.js<br>tests/unit/exams/carework/care-funnel.test.js | — | — |
| CO-11 | 미구현 — 조건부(법무 0b + facility 재개통) | — | — | — | — | — | — |
| CO-12 | ✅ lite (배너·계측) | 테스트 | — | src/exams/carework/care-funnel.js<br>src/exams/carework/views/care-home.js | tests/unit/exams/carework/care-funnel.test.js | — | — |
| CO-13 | care-share.js·출력 뷰 공유 버튼 | E2E 테스트 | DOC-DSN-42<br>DOC-DSN-55<br>DOC-REF-20 | css/doc-export.css<br>src/content/doc-export.js<br>src/content/doc-md.js<br>src/content/doc-wm.js<br>…외 5개 | tests/dom/exams/carework/care-os-modules.test.js<br>tests/dom/exams/carework/care-share.test.js<br>tests/e2e/exams/carework/care-share.spec.js<br>tests/unit/content/doc-md.test.js<br>…외 4개 | — | — |
| CO-14 | 미구현 — 조건부(법무 0b + facility 재개통, 코드 선구축) | 테스트 | — | — | tests/dom/exams/carework/facility-sync.test.js | — | — |
| CO-15 | 미구현 — 조건부(법무 0b + facility 재개통, 코드 선구축) | 테스트 | — | — | tests/dom/exams/carework/facility-sync.test.js | — | — |
| CO-16 | 미구현 — 조건부(법무 0b + facility 재개통, 코드 선구축) | 문서 검토 | DOC-RBK-24 | — | — | — | — |
| CO-17 | 미구현 — 조건부(법무 0b + facility 재개통, 코드 선구축) | 테스트 | — | src/exams/carework/care-form-pdf.js<br>src/exams/carework/form-template-editor.js<br>src/exams/carework/form-template-store.js<br>src/exams/carework/views/care-custom-form.js | tests/dom/exams/carework/care-views.test.js | — | — |
| CO-18 | 부분 구현 | 테스트 | — | src/exams/carework/form-seeds.js<br>src/exams/carework/views/care-custom-form.js | tests/dom/exams/carework/care-views.test.js | — | — |
| CO-19 | 부분 구현 | 테스트 | — | src/content/checklist-import.js<br>src/exams/carework/care-audit.js<br>src/exams/carework/views/care-audit.js | tests/dom/exams/carework/care-views.test.js<br>tests/unit/exams/carework/audit-import.test.js | — | — |
| CO-20 | ✅ | E2E 테스트 | — | src/content/doc-export.js<br>src/content/pdf-utils.js<br>src/reader/exam-viewer.js<br>src/reader/html-viewer.js<br>…외 1개 | tests/dom/reader/print-pdf.test.js<br>tests/e2e/journeys/j-302-docs-print.spec.js<br>tests/unit/content/pdf-utils.test.js | — | — |
| CO-21 | ✅ | E2E 테스트 | — | src/content/pdf-utils.js<br>src/reader/exam-viewer.js<br>src/reader/manual-viewer.js | tests/dom/reader/print-pdf.test.js<br>tests/dom/reader/print-prep.test.js<br>tests/e2e/pdf-pagination.spec.js<br>tests/unit/content/pdf-utils.test.js | — | — |
| CO-22 | ✅ | 테스트 | DOC-DSN-52<br>DOC-REF-20 | src/content/doc-export.js<br>src/content/doc-issues.js<br>src/content/doc-stamp.js<br>src/content/docx-utils.js<br>…외 5개 | tests/dom/exams/cosmetic/formula-print.dom.test.js<br>tests/unit/content/doc-issues.test.js | — | — |

## 3.32 AI 학습 엔진

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| AL-01 | 보류 (예약 — DOC-DSN-58, Phase 1) | 문서 검토 | DOC-DSN-58 | — | — | — | — |
| AL-02 | 보류 (예약 — DOC-DSN-58 §2.3, Phase 0~1) | 문서 검토 | DOC-DSN-58 | — | — | — | — |
| AL-03 | 보류 (예약 — DOC-DSN-58 §2.2, Phase 0) | 문서 검토 | DOC-DSN-58 | — | — | — | — |
| AL-04 | 보류 (예약 — DOC-DSN-58 §4.1, Phase 2) | 문서 검토 | DOC-DSN-58 | — | — | — | — |
| AL-05 | 보류 (예약 — DOC-DSN-58 §4.2~4.3, Phase 2) | 문서 검토 | DOC-DSN-58 | — | — | — | — |
| AL-06 | 보류 (예약 — DOC-DSN-58 §5.2, Phase 2) | 문서 검토 | DOC-DSN-58 | — | — | — | — |
| AL-07 | 보류 (예약 — DOC-DSN-58 §5.3, Phase 2) | 문서 검토 | DOC-DSN-58 | — | — | — | — |
| AL-08 | 보류 (예약 — DOC-DSN-58 §5.4, Phase 3) | 문서 검토 | DOC-DSN-58 | — | — | — | — |
| AL-09 | 보류 (예약 — DOC-DSN-58 §5.5, Phase 3) | 문서 검토 | DOC-DSN-58 | — | — | — | — |
| AL-10 | 보류 (예약 — DOC-DSN-58 §6·§9, Phase 2~3) | 문서 검토 | DOC-DSN-58 | — | — | — | — |
| AL-11 | 보류 (예약 — DOC-DSN-58 §9, Phase 3) | 문서 검토 | DOC-DSN-58 | — | — | — | — |
| AL-12 | 보류 (예약 — DOC-DSN-58 §9.3, Phase 3) | 문서 검토 | DOC-DSN-58 | — | — | — | — |
| AL-13 | 보류 (예약 — DOC-DSN-58 §10, Phase 0~1) | 문서 검토 | DOC-DSN-58 | — | — | — | — |
| AL-14 | 보류 (예약 — DOC-DSN-58 §10.4, Phase 3) | 문서 검토 | DOC-DSN-58 | — | — | — | — |
| AL-15 | 보류 (예약 — DOC-DSN-58 §8.2, Phase 1) | 문서 검토 | DOC-DSN-58 | — | — | — | — |
| AL-16 | 보류 (예약 — DOC-DSN-58 §1.3·§8, Phase 2) | 문서 검토 | DOC-DSN-58 | — | — | — | — |
| AL-17 | 보류 (예약 — DOC-DSN-58 §7, Phase 1~2) | 문서 검토 | DOC-DSN-58 | — | — | — | — |
| AL-18 | 보류 (예약 — DOC-DSN-58 §8.4·§11.4, Phase 1) | 문서 검토 | DOC-DSN-58 | — | — | — | — |
| AL-19 | 보류 (예약 — DOC-DSN-58 §2.2·§6, Phase 1) | 문서 검토 | DOC-DSN-58 | — | — | — | — |
| AL-20 | 보류 (예약 — DOC-DSN-58 §12~13, Phase 0~4) | 문서 검토 | DOC-DSN-58 | — | — | — | — |

## 3.33 AI 아바타 강의

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| AV-01 | 보류 (예약 — DOC-DSN-59 §5.4, Phase 0) | 문서 검토 | DOC-DSN-59 | — | — | — | — |
| AV-02 | 보류 (예약 — DOC-DSN-59 §5.3, Phase 0) | 문서 검토 | DOC-DSN-59 | — | — | — | — |
| AV-03 | 보류 (예약 — DOC-DSN-59 §5.2, Phase 0) | 문서 검토 | DOC-DSN-59 | — | — | — | — |
| AV-04 | 보류 (예약 — DOC-DSN-59 §5.2, Phase 0) | 문서 검토 | DOC-DSN-59 | — | — | — | — |
| AV-05 | 보류 (예약 — DOC-DSN-59 §5.3, Phase 0) | 문서 검토 | DOC-DSN-59 | — | — | — | — |
| AV-06 | 보류 (예약 — DOC-DSN-59 §5.4·§8, Phase 0) | 문서 검토 | DOC-DSN-59 | — | — | — | — |
| AV-07 | 보류 (예약 — DOC-DSN-59 §5.5, Phase 0) | 문서 검토 | DOC-DSN-59 | — | — | — | — |
| AV-08 | 보류 (예약 — DOC-DSN-59 §7, Phase 1) | 문서 검토 | DOC-DSN-59<br>DOC-DSN-60 | — | — | — | — |
| AV-09 | 보류 (예약 — DOC-DSN-59 §7, Phase 1) | 문서 검토 | DOC-DSN-59<br>DOC-DSN-60 | — | — | — | — |
| AV-10 | 보류 (예약 — DOC-DSN-59 §5.3~5.4·§7, Phase 0) | 문서 검토 | DOC-DSN-59 | — | — | — | — |

## 3.34 서사 오디오·보이스 웹툰

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| SO-01 | 보류 (예약 — DOC-DSN-60 §5.2·§6, Phase A/B) | 문서 검토 | DOC-DSN-60<br>DOC-DSN-61 | — | — | — | — |
| SO-02 | 보류 (예약 — DOC-DSN-60 §5.1, Phase A) | 문서 검토 | DOC-DSN-60 | — | — | — | — |
| SO-03 | 보류 (예약 — DOC-DSN-60 §4·§5.1, Phase A) | 문서 검토 | DOC-DSN-60 | — | — | — | — |
| SO-04 | 보류 (예약 — DOC-DSN-60 §5.1~5.2, Phase A) | 문서 검토 | DOC-DSN-60 | — | — | — | — |
| SO-05 | 보류 (예약 — DOC-DSN-60 §5.2, Phase A) | 문서 검토 | DOC-DSN-60 | — | — | — | — |
| SO-06 | 보류 (예약 — DOC-DSN-60 §6, Phase B) | 문서 검토 | DOC-DSN-60<br>DOC-DSN-61 | — | — | — | — |
| SO-07 | 보류 (예약 — DOC-DSN-60 §5.1·§6, Phase A) | 문서 검토 | DOC-DSN-60 | — | — | — | — |
| SO-08 | 보류 (예약 — DOC-DSN-60 §8, Phase A/B) | 문서 검토 | DOC-DSN-60 | — | — | — | — |
| SO-09 | 보류 (예약 — DOC-DSN-60 §8, Phase A/B) | 문서 검토 | DOC-DSN-60 | — | — | — | — |
| SO-10 | 보류 (예약 — DOC-DSN-60 §4·§8, Phase A) | 문서 검토 | DOC-DSN-60 | — | — | — | — |

## 3.35 웹툰형·이야기형 교재 개선

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| WT-01 | 보류 (예약 — DOC-DSN-61 §4, Phase 1) | 문서 검토 | DOC-DSN-61 | — | — | — | — |
| WT-02 | 보류 (예약 — DOC-DSN-61 §5, Phase 1) | 문서 검토 | DOC-DSN-61 | — | — | — | — |
| WT-03 | 보류 (예약 — DOC-DSN-61 §6, Phase 1) | 문서 검토 | DOC-DSN-61 | — | — | — | — |
| WT-04 | 보류 (예약 — DOC-DSN-61 §7, Phase 1) | 문서 검토 | DOC-DSN-61 | — | — | — | — |
| WT-05 | 보류 (예약 — DOC-DSN-61 §8, Phase 3) | 문서 검토 | DOC-DSN-61 | — | — | — | — |
| WT-06 | 보류 (예약 — DOC-DSN-61 §7·§11, Phase 2) | 문서 검토 | DOC-DSN-61 | — | — | — | — |
| WT-07 | 보류 (예약 — DOC-DSN-61 §7, Phase 2) | 문서 검토 | DOC-DSN-61 | — | — | — | — |
| WT-08 | 보류 (예약 — DOC-DSN-61 §4.1·§11, Phase 3) | 문서 검토 | DOC-DSN-61 | — | — | — | — |
| WT-09 | 보류 (예약 — DOC-DSN-61 §9·§11, Phase 2) | 문서 검토 | DOC-DSN-61 | — | — | — | — |
| WT-10 | 보류 (예약 — DOC-DSN-61 §9·§11, Phase 4) | 문서 검토 | DOC-DSN-61 | — | — | — | — |

## 4.1 PWA & 오프라인

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| P-01 | ✅ | E2E 테스트 | DOC-ADR-01<br>DOC-ADR-02<br>DOC-ADR-05<br>DOC-DSN-39<br>…외 2개 | sw.js | tests/e2e/app.spec.js<br>tests/unit/app/pwa-sw.test.js | — | — |
| P-02 | ✅ | E2E 테스트 | DOC-ADR-01<br>DOC-ADR-02<br>DOC-ADR-05<br>DOC-DSN-39<br>…외 4개 | src/config/cache.js<br>sw.js | tests/e2e/app.spec.js<br>tests/unit/app/pwa-sw.test.js | — | — |
| P-03 | ✅ | 테스트 | DOC-ADR-01<br>DOC-ADR-02<br>DOC-ADR-05<br>DOC-DSN-39<br>…외 2개 | sw.js | tests/unit/app/pwa-sw.test.js | — | — |
| P-04 | ✅ | 테스트 | DOC-ADR-01<br>DOC-ADR-02<br>DOC-ADR-05<br>DOC-DSN-39<br>…외 2개 | sw.js | tests/unit/app/pwa-sw.test.js | — | — |
| P-04a | ✅ | 테스트 | DOC-RBK-01 | css/app-responsive.css | tests/unit/app/pwa-sw.test.js | — | — |
| P-05 | ✅ | 테스트 | DOC-ADR-01<br>DOC-ADR-02<br>DOC-ADR-05<br>DOC-DSN-39<br>…외 2개 | sw.js<br>tools/build/stamp_sw_version.js | tests/unit/app/pwa-sw.test.js | — | — |
| P-06 | ✅ | 테스트 | DOC-ADR-01<br>DOC-ADR-02<br>DOC-ADR-05<br>DOC-DSN-39<br>…외 2개 | sw.js | tests/unit/app/pwa-sw.test.js<br>tests/unit/app/sw-prune.test.js | — | — |
| P-07 | ✅ | 테스트 | DOC-DSN-38<br>DOC-DSN-39<br>DOC-RBK-01<br>DOC-RBK-04<br>…외 1개 | css/app-responsive.css<br>src/pwa/pwa-install-capture.js<br>src/pwa/pwa-install.js<br>src/pwa/version-watch.js | tests/unit/app/pwa-sw.test.js<br>tests/unit/pwa/version-watch.test.js | — | — |
| P-08 | ✅ | 테스트 | DOC-RBK-01<br>DOC-RBK-04 | src/pwa/pwa-install.js<br>src/shell/app-shell.js | tests/unit/app/pwa-sw.test.js | — | — |
| P-09 | ✅ | 테스트 | DOC-RBK-01<br>DOC-RBK-04 | src/pwa/pwa-install.js | tests/unit/app/pwa-sw.test.js | — | — |
| P-10 | ✅ | E2E 테스트 | DOC-RBK-01<br>DOC-RBK-04 | src/pwa/pwa-manifest.js | tests/e2e/app.spec.js<br>tests/unit/app/pwa-sw.test.js | — | — |
| P-11 | ✅ | E2E 테스트 | DOC-RBK-01<br>DOC-RBK-04 | src/shell/app-fallback.js | tests/e2e/app.spec.js<br>tests/unit/app/pwa-sw.test.js | — | — |
| P-12 | ✅ | 테스트 | DOC-RBK-01<br>DOC-RBK-04 | tools/check/verify_shell_assets.js | tests/unit/app/pwa-sw.test.js | — | — |
| P-13 | ✅ | 테스트 | DOC-ADR-13<br>DOC-RBK-01<br>DOC-RBK-04<br>DOC-RBK-09 | src/shell/app-version.js<br>src/shell/whats-new.js<br>tools/build/stamp_release_notes.js | tests/dom/shell/whats-new.dom.test.js<br>tests/unit/app/whats-new.test.js | — | — |
| P-14 | ✅ | 테스트 | DOC-RBK-01<br>DOC-RBK-08 | html/views/dashboard.html<br>index.html<br>src/reader/textbook-edition.js<br>sw.js<br>…외 1개 | tests/dom/reader/textbook-edition.dom.test.js<br>tests/unit/app/pack-assets.test.js<br>tests/unit/content/textbook-edition.test.js | — | — |
| P-15 | ✅ | 테스트 | DOC-RBK-01 | src/pwa/app-badge.js | tests/unit/pwa/app-badge.test.js | — | — |
| P-16 | ✅ | 테스트 | DOC-RBK-01 | src/pwa/wake-lock.js | tests/unit/pwa/wake-lock.test.js | — | — |
| P-17 | ✅ | 문서 검토 | DOC-RBK-01 | — | — | — | — |
| P-18 | ✅ | 테스트 | DOC-RBK-01 | src/pwa/share-target.js | tests/unit/pwa/share-target.test.js | — | — |
| P-19 | ✅ | 테스트 | DOC-RBK-01 | src/pwa/study-reminder.js | tests/unit/pwa/study-reminder.test.js | — | — |
| P-20 | ✅ | 문서 검토 | DOC-RBK-01 | — | — | — | — |

## 4.2 오프라인 감지

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| O-01 | ✅ | E2E 테스트 | — | css/app-responsive.css<br>src/views/offline-detection.js | tests/dom/common/common-offline.dom.test.js<br>tests/e2e/flows.spec.js | — | — |
| O-02 | ✅ | 테스트 | — | src/views/offline-detection.js | tests/dom/common/common-offline.dom.test.js | — | — |
| O-03 | ✅ | 테스트 | — | src/views/offline-detection.js | tests/dom/common/common-offline.dom.test.js | — | — |
| O-04 | ✅ | 테스트 | — | src/shell/app-shell.js<br>sw.js | tests/dom/common/common-offline.dom.test.js | — | — |
| O-05 | ✅ | E2E 테스트 | — | src/views/offline-detection.js | tests/dom/common/common-offline.dom.test.js<br>tests/e2e/flows.spec.js | — | — |
| O-06 | ✅ | 테스트 | — | src/config/timing.js<br>src/views/offline-detection.js | tests/dom/common/common-offline.dom.test.js | — | — |
| O-07 | ✅ | 테스트 | — | src/views/offline-detection.js | tests/dom/common/common-offline.dom.test.js | — | — |

## 4.3 보안

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| S-01 | ✅ | 테스트 | DOC-ADR-07<br>DOC-DSN-08<br>DOC-DSN-09 | index.html<br>tools/build/build_html.js | tests/unit/app/security.test.js | — | — |
| S-02 | ✅ | 테스트 | DOC-ADR-07 | src/shell/app.js<br>src/views/event-listeners.js<br>src/views/listeners/listeners-delegation.js | tests/dom/common/common-eventlisteners.dom.test.js | — | — |
| S-03 | ✅ | 테스트 | — | src/shell/app.js<br>src/views/event-listeners.js<br>src/views/listeners/listeners-delegation.js | tests/dom/common/common-eventlisteners.dom.test.js | — | — |
| S-04 | ✅ | 테스트 | — | — | tests/unit/app/delegation-guard.test.js | — | — |
| S-05 | ✅ | 테스트 | DOC-DEV-09<br>DOC-DSN-62 | src/core/sanitize.js<br>tools/check/check_html_escape.js | tests/unit/app/sanitize.test.js | — | — |
| S-06 | ✅ | 테스트 | — | src/core/storage-keys.js<br>src/views/backup.js | tests/dom/common/backup.dom.test.js | — | — |
| S-07 | ✅ | 테스트 | — | index.html | tests/unit/app/security.test.js | — | — |
| S-08 | ✅ | 테스트 | — | src/shell/app.js | tests/unit/app/security.test.js | — | — |

## 4.4 성능

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| PF-01 | ✅ | 테스트 | — | src/content/data-loader.js | tests/unit/gates/perf-invariants.test.js | — | — |
| PF-02 | ✅ | 테스트 | DOC-DSN-18 | src/content/data-loader.js | tests/unit/gates/perf-invariants.test.js | — | — |
| PF-03 | ✅ | 테스트 | — | src/content/data-loader.js | tests/unit/gates/perf-invariants.test.js | — | — |
| PF-04 | ✅ | 테스트 | — | src/reader/html-viewer.js | tests/unit/gates/perf-invariants.test.js | — | — |
| PF-05 | ✅ | 테스트 | — | src/reader/html-viewer.js | tests/unit/gates/perf-invariants.test.js | — | — |
| PF-06 | ✅ | 테스트 | — | src/reader/html-viewer.js | tests/unit/gates/perf-invariants.test.js | — | — |
| PF-07 | ✅ | 테스트 | — | src/content/data-loader.js<br>src/views/dashboard.js | tests/unit/gates/perf-invariants.test.js | — | — |
| PF-08 | ✅ | 테스트 | — | src/views/textbook-search.js | tests/unit/gates/perf-invariants.test.js | — | — |
| PF-09 | ✅ | 테스트 | — | src/views/dictionary.js | tests/unit/gates/perf-invariants.test.js | — | — |
| PF-10 | ✅ | 테스트 | — | src/shell/app.js | tests/unit/gates/perf-invariants.test.js | — | — |
| PF-11 | ✅ | 테스트 | — | ref-pipeline/convert.py<br>ref-pipeline/pdf2md.py | tests/unit/gates/perf-invariants.test.js | — | — |
| PF-12 | ✅ | 테스트 | — | src/keyword-index.js<br>tools/build/build_keyword_index.js | tests/unit/gates/perf-invariants.test.js | — | — |
| PF-13 | ✅ | 테스트 | — | src/reader/mermaid-render.js | tests/unit/gates/perf-invariants.test.js | — | — |
| PF-14 | ✅ | 테스트 | — | css/base.css | tests/unit/gates/perf-invariants.test.js | — | — |
| PF-15 | ✅ | 테스트 | — | ref-pipeline/convert.py | tests/unit/gates/perf-invariants.test.js | — | — |
| PF-16 | ✅ | 테스트 | — | src/reader/mermaid-render.js | tests/unit/gates/perf-invariants.test.js | — | — |
| PF-17 | ✅ | 테스트 | DOC-DSN-20 | — | tests/unit/gates/perf-invariants.test.js | — | — |
| PF-18 | ✅ (목표 확정) | 문서 검토 | DOC-DSN-49 | — | — | — | — |
| PF-19 | ✅ | 테스트 | — | — | tests/unit/tools/check-filenames.test.js | — | — |

## 4.5 접근성

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| A-01 | ✅ | E2E 테스트 | DOC-DSN-01<br>DOC-DSN-25 | index.html | tests/dom/common/common-a11y.dom.test.js<br>tests/e2e/a11y.spec.js | — | — |
| A-02 | ✅ | E2E 테스트 | DOC-DSN-01<br>DOC-DSN-25 | src/views/flashcard.js | tests/dom/common/common-a11y.dom.test.js<br>tests/e2e/a11y-interaction.spec.js | — | — |
| A-03 | ✅ | E2E 테스트 | DOC-DSN-01<br>DOC-DSN-25 | css/base.css<br>css/dashboard.css<br>css/ui-overlay.css | tests/dom/common/common-a11y.dom.test.js<br>tests/e2e/a11y.spec.js | — | — |
| A-04 | ✅ | E2E 테스트 | DOC-DSN-01<br>DOC-DSN-25 | css/base.css | tests/dom/common/common-a11y.dom.test.js<br>tests/e2e/a11y.spec.js | — | — |
| A-05 | ✅ | E2E 테스트 | DOC-DSN-01<br>DOC-DSN-25 | css/base.css<br>css/ui-overlay.css | tests/dom/common/common-a11y.dom.test.js<br>tests/e2e/a11y-interaction.spec.js | — | — |
| A-06 | ✅ | E2E 테스트 | DOC-DSN-01<br>DOC-DSN-25 | css/base.css<br>css/study.css | tests/dom/common/common-a11y.dom.test.js<br>tests/e2e/a11y-interaction.spec.js | — | — |
| A-07 | ✅ | E2E 테스트 | DOC-DSN-01<br>DOC-DSN-25 | src/ui-utils.js | tests/dom/common/common-a11y.dom.test.js<br>tests/e2e/a11y-interaction.spec.js | — | — |
| A-08 | ✅ | E2E 테스트 | — | index.html | tests/e2e/a11y.spec.js | — | — |
| A-09 | ✅ | 테스트 | DOC-DSN-59 | src/views/reader/reader-audio.js | tests/dom/reader/reader-audio.dom.test.js | — | — |
| A-10 | ✅ | 테스트 | — | src/ui-utils.js | tests/dom/common/common-a11y.dom.test.js | — | — |
| A-11 | ✅ | E2E 테스트 | — | — | tests/dom/common/common-a11y.dom.test.js<br>tests/e2e/a11y.spec.js | — | — |
| A-12 | ✅ | E2E 테스트 | — | — | tests/e2e/a11y.spec.js | — | — |
| A-13 | ✅ | E2E 테스트 | — | css/dashboard.css<br>css/study.css<br>css/trainer.css<br>css/ui-overlay.css | tests/e2e/responsive-flow.spec.js | — | — |
| A-14 | ✅ — `ui-utils.js` `markChoiceState`/`clearChoiceState`로 채점 표시에 ✓/✗ 아이콘+sr-only 병용 (훈련소·퀴즈·데일리·OX 공용) · OMR `.solved` 버블에 ✓ 마커+aria-label '풀이 완료' · 히트맵 수치 텍스트·FO-02 배지 텍스트·합격 진단 배지 텍스트는 기충족 | 테스트 | — | — | tests/dom/common/common-a11y.dom.test.js | — | — |
| A-15 | ✅ — 라인·레이더 SVG에 `role="img"` + 데이터 요약 `aria-label` · 각 포인트에 `tabindex="0"`·`focusable` + 데이터 라벨 `aria-label` (포커스 개방은 A-16 계약 공유) | 테스트 | — | — | tests/dom/study/charts.dom.test.js | — | — |
| A-16 | ✅ — 차트 툴팁·RR-05 참조 프리뷰 모두 포커스 개방·Esc 해제·pointer-events 활성+유예 시간으로 hoverable·바깥 터치 해제로 persistent (터치 자동 소멸 폐지) · 링크 `aria-describedby` 연결 · 뷰포트 가정 분기 없음 (`(pointer:coarse)`·`(hover:hover)` 기존 준수) | 테스트 | — | — | tests/dom/reader/reader-ref-links.dom.test.js<br>tests/dom/study/charts.dom.test.js | — | — |
| A-17 | ✅ — router.js 뷰 전환 시 `document.title` = "뷰명 · 앱명" 갱신 + `.main-content` 포커스 이동 · trapFocus의 applyBackgroundInert로 .app-container inert (DOM 제거 시 자동 정리) + 해제 시 트리거 포커스 복귀 · 설정/도움말 드롭다운 Esc → 트리거 복귀 · mobile-more-sheet를 .app-container 밖으로 이동해 inert 커버 | 테스트 | — | — | tests/dom/common/common-a11y.dom.test.js | — | — |
| A-18 | ✅ — `ui-mode.js` `toggleFontSize`/`applyFontScale` · 탭 라벨 ellipsis 억제·모드 토글 폭 상한(96px)·설정 항목 `flex-shrink:0`·액션 행 `.rec-actions`/`.pomo-controls`/`.quiz-card-footer` flex-wrap·`.notice-banner-text` min-width:0 · `responsive-flow.spec.js` font-xl 실측 (문서 오버플로·라벨 침범·설정 넘침 단언) | E2E 테스트 | — | css/app-responsive.css<br>css/base.css<br>src/shell/ui-mode.js | tests/e2e/responsive-flow.spec.js | — | — |

## 4.6 반응형 & 모바일

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| R-01 | ✅ | 테스트 | DOC-DSN-01<br>DOC-DSN-25 | — | tests/dom/common/common-navigation.dom.test.js | — | — |
| R-02 | ✅ | E2E 테스트 | DOC-DSN-01<br>DOC-DSN-25 | css/base.css | tests/dom/common/common-navigation.dom.test.js<br>tests/e2e/responsive-flow.spec.js | — | — |
| R-03 | ✅ | E2E 테스트 | DOC-DSN-01<br>DOC-DSN-25 | css/base.css | tests/dom/common/common-navigation.dom.test.js<br>tests/e2e/app-chrome.spec.js | — | — |
| R-04 | ✅ | E2E 테스트 | DOC-DSN-01<br>DOC-DSN-25 | src/views/navigation.js | tests/dom/common/common-navigation.dom.test.js<br>tests/e2e/responsive-flow.spec.js | — | — |
| R-05 | ✅ | E2E 테스트 | DOC-DSN-01<br>DOC-DSN-25 | css/dashboard.css | tests/dom/common/common-navigation.dom.test.js<br>tests/e2e/responsive-flow.spec.js | — | — |
| R-06 | ✅ | 테스트 | DOC-DSN-01<br>DOC-DSN-25 | — | tests/dom/common/common-navigation.dom.test.js | — | — |
| R-07 | ✅ | 테스트 | DOC-DSN-01<br>DOC-DSN-25 | — | tests/dom/common/common-navigation.dom.test.js | — | — |
| R-08 | ✅ | E2E 테스트 | DOC-DSN-01<br>DOC-DSN-25 | src/shell/app-shell.js | tests/dom/common/common-navigation.dom.test.js<br>tests/e2e/responsive-flow.spec.js | — | — |
| R-09 | ✅ | 테스트 | DOC-DSN-01 | — | tests/dom/common/common-navigation.dom.test.js | — | — |
| R-10 | ✅ | E2E 테스트 | — | css/reader.css | tests/e2e/toc-sidebar.spec.js | — | — |
| R-11 | ✅ | E2E 테스트 | — | css/app-responsive.css | tests/e2e/responsive-flow.spec.js | — | — |

## 4.7 테마 시스템

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| TH-01 | ✅ | E2E 테스트 | DOC-DSN-01<br>DOC-DSN-25 | css/base.css<br>css/reader-extras.css<br>src/shell/theme-toggle.js | tests/dom/common/common-theme.dom.test.js<br>tests/e2e/theme.spec.js | — | — |
| TH-02 | ✅ | E2E 테스트 | DOC-DSN-01<br>DOC-DSN-25 | css/base.css<br>index.html<br>src/shell/theme-init.js<br>src/shell/theme-toggle.js | tests/dom/common/common-theme.dom.test.js<br>tests/e2e/theme.spec.js | — | — |
| TH-03 | ✅ | E2E 테스트 | DOC-DSN-01<br>DOC-DSN-25 | css/base.css<br>src/shell/theme-init.js<br>src/shell/theme-toggle.js | tests/dom/common/common-theme.dom.test.js<br>tests/e2e/theme.spec.js | — | — |
| TH-04 | ✅ | E2E 테스트 | DOC-DSN-01<br>DOC-DSN-25 | css/base.css<br>src/shell/theme-toggle.js | tests/dom/common/common-theme.dom.test.js<br>tests/e2e/theme.spec.js | — | — |
| TH-05 | ✅ | E2E 테스트 | DOC-DSN-01<br>DOC-DSN-25 | css/base.css<br>css/reader-extras.css<br>src/shell/theme-toggle.js | tests/dom/common/common-theme.dom.test.js<br>tests/e2e/theme.spec.js | — | — |
| TH-06 | ✅ | E2E 테스트 | DOC-DSN-01<br>DOC-DSN-25 | css/base.css<br>css/reader-mermaid.css<br>src/reader/mermaid-utils.js | tests/dom/common/common-theme.dom.test.js<br>tests/e2e/flows.spec.js<br>tests/unit/mermaid/mermaid-utils.test.js | — | — |
| TH-07 | ✅ | E2E 테스트 | — | css/base.css | tests/e2e/theme.spec.js<br>tests/unit/app/ux-invariants.test.js | — | — |
| TH-08 | ✅ | E2E 테스트 | — | css/base.css | tests/e2e/theme.spec.js<br>tests/unit/app/ux-invariants.test.js | — | — |

## 4.8 UI/UX 설계 요구사양

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| OB-01 | `onboarding.js` — 단계 진행 도트·건너뛰기·이전 지원, 목표 검증 실패 시 진행 차단. 학습 실행은 `data-click` 위임(모듈 import 없이 기존 액션 재사용). UX-FB-05의 1회성·재열람 계약은 불변 | 테스트 | — | src/shell/onboarding.js | tests/dom/shell/onboarding-zoom.dom.test.js | — | — |
| UX-CTL-01 | A-04의 44px를 기본값(`md`)으로 둔 역할 계층. `sm`은 아이콘 버튼·밀집 행·가로모드 밀도 예외, `lg`는 주요 CTA·전폭 액션. 비대상: 테이블 셀·본문 링크·아바타·이미지·진행바·데코레이터 배지·그리드 타일형 내비 카드(`.more-sheet-grid .mobile-tab-item` 등)의 타일 높이 | 테스트 | — | css/base.css | tests/unit/app/ux-invariants.test.js | — | — |
| UX-CTL-02 | 터치 대역(모바일+태블릿)은 물론 PC도 동일 높이를 쓰는 것이 원칙 — 높이는 대역이 아니라 역할로 결정. `.btn` 기본 규칙에 min-height를 두어 모바일 미디어쿼리 `!important` 보정에 의존하지 않는다 | E2E 테스트 | — | css/base.css<br>css/dashboard.css<br>css/exam.css<br>css/study.css | tests/e2e/mobile-overflow.spec.js<br>tests/unit/app/ux-invariants.test.js | — | — |
| UX-CTL-03 | 기존 `.btn-row`는 `var(--gap-group)`. 태블릿·PC 카드 내부는 `gap-group`→`space-4` 팽창 허용, `gap-ctl`은 대역 무관 고정 | 테스트 | — | css/base.css<br>css/dashboard.css<br>css/exams/carework/care-tools.css<br>css/study.css | tests/unit/app/ux-invariants.test.js | — | — |
| UX-CTL-04 | 가로 라벨 배치(라벨 좌·컨트롤 우)는 설정 행(`.settings-item` 류)·라벨 자체가 토글 타겟인 칩(`.obs-chip`)에만 허용 — 모바일에서 라벨이 컨트롤 폭을 잠식하고 한국어 라벨 길이 변동에 취약. 라벨 요소가 컨트롤을 감싸는 마크업(`<label>텍스트 <input></label>` — `.care-calc-form label` 패턴)은 동일 수직 리듬을 충족하므로 `.ctl-field`와 동형 허용 | 테스트 | — | css/base.css<br>css/exams/carework/care-tools.css | tests/unit/app/ux-invariants.test.js | — | — |
| UX-CTL-05 | 모바일 하단 고정 제출 액션은 `.btn-row-sticky` +  `position:sticky` + `calc(70px + safe-area)` (UX-NAV-05 일반화). 태블릿·PC는 인플로우 배치만 — 스크롤 없는 화면의 고정바는 무의미 | 테스트 | — | css/app-responsive.css<br>css/base.css | tests/unit/app/ux-invariants.test.js | — | — |
| UX-CTL-06 | UX-VFY-06과 동형의 조기 차단 — 토큰 미사용 높이는 커밋 전 탐지. E2E 측 실측은 `touch-targets.json` 기준선(UX-SET-03 확장)이 담당 | 테스트 | — | tools/check/check_mobile_safe.js | tests/unit/app/ux-invariants.test.js | — | — |
| UX-CTL-07 | 헤더-안내문 이중 마진을 빈줄로 착각해 한쪽을 0으로 만들면 섹션 경계가 사라진다(2026-11-08 기관 양식 뷰 실사례). 시각적으로 "헤더→설명→본문" 한 묶음과 "묶음↔묶음" 구분이 모두 명확해야 함 — `.care-log-saved` 등 목록은 `margin: var(--gap-sec) 0`, 헤더 직후 안내문의 `margin-top`은 0으로 정리 | 구현 (테스트 갭) | — | css/exams/carework/care-tools.css | — | — | — |
| UX-FB-01 | `@media (max-width: 768px) { #app-toast { top:auto; bottom: calc(80px + safe-area) } }` — 하단 탭 바 위 | E2E 테스트 | DOC-DSN-25 | css/ui-overlay.css<br>src/ui-utils.js | tests/e2e/a11y-interaction.spec.js<br>tests/unit/app/ux-invariants.test.js | — | — |
| UX-FB-02 | 네이티브 대화상자는 PWA 설치 흐름을 깨고 스타일 제어 불가. 커스텀 모달은 포커스 트랩 + Escape + 배경 클릭 닫기 포함 | E2E 테스트 | DOC-DSN-25 | css/ui-overlay.css<br>src/ui-utils.js<br>tools/check/check_ui_style.js | tests/e2e/app-chrome.spec.js<br>tests/unit/app/ux-invariants.test.js | — | — |
| UX-FB-03 | `animationend` 리스너로 클래스 해제 — `display:none` 상태에서는 애니메이션이 안 돌아 첫 실제 표시에 실행됨. `prefers-reduced-motion`에서는 자동으로 0.01ms 처리됨 | E2E 테스트 | DOC-DSN-25 | css/ui-overlay.css<br>src/ui-utils.js | tests/e2e/reader-markers.spec.js<br>tests/unit/app/ux-invariants.test.js | — | — |
| UX-FB-04 | 부분 스켈레톤보다 구현 비용이 낮고 일관됨 | E2E 테스트 | DOC-DSN-25 | css/ui-overlay.css<br>src/ui-utils.js | tests/e2e/app.spec.js<br>tests/unit/app/ux-invariants.test.js | — | — |
| UX-FB-05 | 기존 사용자는 플래그만 기록해 방해하지 않음 — 재방문 강제 안내 금지 | E2E 테스트 | DOC-DSN-11<br>DOC-DSN-25 | src/shell/onboarding.js | tests/dom/shell/onboarding-zoom.dom.test.js<br>tests/e2e/a11y-interaction.spec.js | — | — |
| UX-FB-06 | 자가 등록 모달(`.cing-*`)이 필드 5개로 `90dvh`를 넘겨 등록·취소 버튼이 잘린 실사례. 공용 `.app-confirm-dialog`(컨펌·의견·Pro·온보딩·통계 공유)와 `.auth-modal-card`·`.f-weigh-card`에 적용 — UX-SET-02(설정 패널)의 다이얼로그 일반화. E2E가 세로·가로 뷰포트에서 푸터 버튼 위치를 실측. 신규 카드는 공용 규약 클래스 `.dialog-card`(css/base.css — 90dvh 상한+스크롤) 사용, `check:mobilesafe`가 `role="dialog"` 마크업에 클래스 부재를 정적 검사 | E2E 테스트 | DOC-DSN-25 | — | tests/dom/common/common-a11y.dom.test.js<br>tests/e2e/mobile-overflow.spec.js | — | — |
| UX-FB-07 | `.skeleton` 유틸은 base.css 공용 — `skeleton-text`/`skeleton-block`·폭 변형(`w-60`/`w-80`). shimmer는 `@media (prefers-reduced-motion)` 전역 무효화에 포함. 전체화면 fetch는 기존 UX-FB-04 오버레이 유지 (혼용 금지 — 부분 본문 교체에만 스켈레톤) | 구현 (테스트 갭) | — | src/views/textbook-reader.js | — | — | — |
| UX-FB-08 | `_prevQueueLen`(직전 큐 길이)로 전이만 감지. `prefers-reduced-motion`에서는 애니메이션 자동 소거 — 상태 메시지 텍스트 자체가 보조 수단 | 구현 (테스트 갭) | — | src/views/dashboard-queue.js | — | — | — |
| UX-FB-09 | **구현** — `src/shell/boot-modal-queue.js`(enqueueBootModal, 우선순위 드레인·MutationObserver 닫힘 감지) + `src/shell/banner-mgr.js`(initBannerCap, 상한 2·지연·회전 복귀). 부팅 모달은 온보딩(20)→변경 이력(30) 큐 등록, 배너 6종 우선순위 레지스트리 적용. 검증: tests/dom/common/ux-feedback.dom.test.js | E2E 테스트 | — | src/shell/app.js<br>src/shell/banner-mgr.js<br>src/shell/boot-modal-queue.js | tests/dom/common/ux-feedback.dom.test.js<br>tests/e2e/ux-feedback.spec.js | — | — |
| UX-FB-10 | **구현** — `ui-utils.js`: showConfirm danger 자동 판정(삭제·초기화·덮어쓰기 키워드, opts.danger 명시 가능), showChoiceModal(병합/덮어쓰기/취소), showActionToast(되돌리기). `backup.js` 가져오기 변경 요약+병합/덮어쓰기+결과 요약. `listeners-flashcard.js` 평가 되돌리기(스케줄 스냅샷 — snapshot/restoreCardSchedule, spaced-repetition.js). 검증: ux-feedback·backup DOM 테스트 | E2E 테스트 | — | src/study/spaced-repetition.js | tests/dom/common/backup.dom.test.js<br>tests/dom/common/ux-feedback.dom.test.js<br>tests/e2e/ux-feedback.spec.js | — | — |
| UX-FB-11 | **구현** — `ui-utils.js`: showGlobalLoading 내장 300ms 지연 임계(전 호출처 플리커 방지), runWithLoading(AbortSignal·취소 버튼·timeoutMs·triggerEl disabled+aria-busy·finally 정리). 적용: care-ai.js AI 초안(취소 가능·30s 타임아웃). 검증: ux-feedback DOM 테스트 | E2E 테스트 | — | src/exams/carework/care-ai.js<br>src/ui-utils.js | tests/dom/common/ux-feedback.dom.test.js<br>tests/e2e/ux-feedback.spec.js | — | — |
| UX-FORM-01 | 16px 미만이면 iOS Safari가 포커스 시 자동 확대 | E2E 테스트 | DOC-DSN-25 | css/base.css<br>css/reader.css | tests/e2e/responsive-flow.spec.js<br>tests/unit/app/ux-invariants.test.js | — | — |
| UX-FORM-02 | 모바일에서 물리적 눌림감 제공 | E2E 테스트 | DOC-DSN-25 | css/base.css | tests/e2e/responsive-flow.spec.js<br>tests/unit/app/ux-invariants.test.js | — | — |
| UX-FORM-03 | 구현 — 공용 패턴: `setFieldError`/`clearFieldError`/`requireFields` (ui-utils.js) + `.field-error` 스타일 + aria-invalid 수정 시 자동 해제 위임 리스너. 적용: 온보딩 목표 입력·기관 초대·로그인(auth-email/password/otp·비밀번호 설정 — setMsg는 비자동소멸 요약 병기)·자가 성분 등록(원료명 귀속 오류 field:'name')·Care OS 전 폼(일지·인수인계·방문예약·결과·사고보고·근무표·수급자 명부·기관 양식 편집기·기관 등록) — 신규 폼은 본 패턴 의무 | E2E 테스트 | — | src/auth-sync/auth-view.js<br>src/exams/carework/views/care-client.js<br>src/exams/carework/views/care-custom-form.js<br>src/exams/carework/views/care-handover.js<br>…외 8개 | tests/dom/common/field-errors.dom.test.js<br>tests/e2e/ux-forms.spec.js<br>tests/unit/app/ux-invariants.test.js | — | — |
| UX-FORM-04 | **구현** — `initKeyboardGuard`(app-shell.js)가 텍스트 포커스+시각 뷰포트 급감(≥150px)을 `body.kb-open`으로 반영: ① resizes-visual은 `innerHeight−vv.height−offsetTop` 점유로 ② resizes-content·iOS는 비집중 기준 높이 대비 급감으로 ③ visualViewport 부재 구형 iOS는 터치 포커스로 간주(3경로 병기). kb-open 시 탭 바 숨김·`.btn-row-sticky`/`.fcb-bottom` 오프셋 해제(키보드 바로 위 부착)·`.main-content` 여백 회수. `--app-height` 급감 매립은 애니메이션 후 `scrollIntoView`로 보정 | E2E 테스트 | — | css/app-responsive.css<br>css/exams/cosmetic/formula.css<br>src/shell/app-shell.js | tests/dom/common/app-shell.dom.test.js<br>tests/e2e/ux-keyboard.spec.js<br>tests/unit/app/ux-invariants.test.js | — | — |
| UX-FORM-05 | 구현 — 공용 기반: `registerViewLeaveGuard`(router.js) 이탈 확인 훅. 적용: 모의고사 응시(드래프트+확인)·의견 보내기(dirty 확인)·리더 메모(TR-30 — 입력 디바운스 자동저장+닫기 시 미반영분 즉시 반영, 빈 텍스트 무언 삭제 없음)·주관식 답안(입력마다 자동저장, 재진입 복원)·Care OS(양식 편집기·기입 폼 전환·방문결과 패널·수급자 명부 dirty 확인 — 뷰 전환은 지연 주입 DOM 유지로 무유실) | E2E 테스트 | — | src/exams/carework/views/care-client.js<br>src/exams/carework/views/care-custom-form.js<br>src/exams/carework/views/care-visit.js<br>src/shell/router.js<br>…외 2개 | tests/dom/reader/reader-notes.dom.test.js<br>tests/e2e/ux-forms.spec.js<br>tests/unit/app/ux-invariants.test.js | — | — |
| UX-HELP-01 | 입력 필드·수식키 조합에서는 미동작. `Esc`·`?`·배경 클릭 닫기, 포커스 트랩 적용. 단축키 조합표는 모듈 상수로 분리해 단위 테스트 가능 | E2E 테스트 | — | src/shell/shortcuts-help.js | tests/dom/shell/shortcut-help.dom.test.js<br>tests/e2e/ux-surfaces.spec.js<br>tests/unit/app/shortcuts-help.test.js | — | — |
| UX-NAV-01 | 한 번에 하나의 네비게이션만 노출 — 중복 방지. 하단 탭 바는 엄지 도달권, 탭 수가 늘어나면 가로 스크롤보다 핵심 5탭 + `role="dialog"` 시트(`#mobile-more-sheet`)가 발견성·터치 안정성에 유리. 활성 탭은 `scrollIntoView({inline:'center'})`로 가시화 + `aria-current="page"`, 시트 소속 뷰 활성 시 더보기 탭에 활성 표시 | E2E 테스트 | DOC-DSN-01<br>DOC-DSN-25<br>DOC-REF-09 | css/app-responsive.css<br>src/shell/app.js<br>src/shell/router.js | tests/dom/common/common-navigation.dom.test.js<br>tests/dom/shell/router.dom.test.js<br>tests/dom/shell/ui-structure.dom.test.js<br>tests/e2e/app.spec.js<br>…외 1개 | — | — |
| UX-NAV-02 | 스크롤 중에도 설정·테마에 접근 가능. 단, 부모가 스크롤 컨테이너(`overflow-y: auto`)일 때만 작동 — `body` 스크롤 구조면 의도대로 동작하는지 확인할 것 | 테스트 | DOC-DSN-01<br>DOC-DSN-25 | — | tests/dom/common/common-navigation.dom.test.js | — | — |
| UX-NAV-03 | 드롭다운은 절대위치로 헤더 경계를 넘어야 함. 넘침 제어는 `min-width:0`+말줄임과 `flex-shrink:0`으로 처리 | 테스트 | DOC-DSN-01<br>DOC-DSN-25 | — | tests/dom/common/common-navigation.dom.test.js | — | — |
| UX-NAV-04 | `.app-container { width: 100% }`. 특히 클래식 스크롤바가 상시 표시되는 데스크톱에서 차이 발생 | E2E 테스트 | DOC-DSN-01<br>DOC-DSN-25 | — | tests/dom/common/common-navigation.dom.test.js<br>tests/e2e/a11y.spec.js | — | — |
| UX-NAV-05 | back-to-top(`bottom:1.25rem`)이 탭 바(z 1400)에 완전히 가려진 실제 사례. 배너·토스트·플로팅 버튼 신규 추가 시에도 동일 규칙 적용. `.main-content`는 `padding-bottom: calc(80px + safe)` + `scroll-padding-bottom`으로 콘텐츠·포커스 요소 보호 | E2E 테스트 | DOC-DSN-01<br>DOC-DSN-25 | — | tests/dom/common/common-navigation.dom.test.js<br>tests/e2e/mobile-overflow.spec.js | — | — |
| UX-NAV-06 | `searchAll()`은 소스 주입 가능한 순수 함수로 분리해 테스트 가능. 실행은 기존 경로 재사용(nav 클릭 시뮬레이션, `startSubjectStudy/Quiz`, `openSubjectChapter`, `ExamViewer.openExam`) — 네비게이션 분기 신설 금지. 뷰 목록은 nav-item DOM 스캔이라 feature 게이팅(`is-hidden`)을 자동 반영. z-index 2500 (탭 바·모달 위). 전 소스 로컬 데이터로 오프라인 동작 | E2E 테스트 | DOC-DSN-01<br>DOC-DSN-11<br>DOC-DSN-25 | src/shell/command-palette.js | tests/dom/common/common-navigation.dom.test.js<br>tests/dom/study/study-commandpalette.dom.test.js<br>tests/e2e/responsive-flow.spec.js<br>tests/unit/app/command-palette.test.js | — | — |
| UX-NAV-07 | 내비게이션(사이드바·탭 바·뒤로가기)은 사용자의 이전 위치를 보존하는 게 기대 동작이지만, "맞춤 리포트 보기"·"퀴즈 풀기" 같은 액션 버튼이 이전 스크롤을 복원하면 중간에서 열려 맥락을 잃는다. `restoreScrollPosition`의 `pendingTop` 플래그가 복원 시점에 소비되어 `saveScrollPosition` 덮어쓰기와 무관하게 동작. 새 액션 딥링크 추가 시 `scrollTop: true` 필수 — `data-args='["view-id", {"scrollTop": true}]'` 또는 직접 호출 모두 지원. `.main-content`는 전 뷰 공유 스크롤 컨테이너라 인트라뷰 패널 전환 시 scrollTop이 잔류해 새 화면 상단이 잘림 — `navigation.js`의 `resetMainScroll()`을 각 전환 지점(훈련소 서브패널·드릴/퀴즈/모의고사 문항·결과 전이, Formula OS showPanel, 자체 스크롤 오버레이는 해당 컨테이너 scrollTop)에 호출 | E2E 테스트 | DOC-DSN-01<br>DOC-DSN-11<br>DOC-DSN-21<br>DOC-DSN-25 | src/views/navigation.js | tests/dom/common/common-navigation.dom.test.js<br>tests/e2e/responsive-flow.spec.js | — | — |
| UX-NAV-08 | SPA에서 뒤로가기가 없으면 Android/PWA 뒤로가기 시 앱이 종료됨. 해시는 공유 가능한 딥링크도 제공. `navigateToView` 재진입은 `_hashNavigating` 플래그로 pushState를 생략해 무한 루프 방지. nav-item 없는 뷰(exam-select)는 `registerViewNavigator`로 등록된 라우터 경로가 `switchView` 폴백을 대신해 제목·해시·렌더를 동일하게 동기화 | E2E 테스트 | DOC-DSN-11<br>DOC-DSN-21<br>DOC-DSN-25<br>DOC-DSN-52<br>…외 1개 | src/shell/modal-back.js<br>src/shell/router.js | tests/dom/shell/router.dom.test.js<br>tests/dom/shell/ui-structure.dom.test.js<br>tests/e2e/app.spec.js<br>tests/e2e/more-sheet.spec.js | — | — |
| UX-NAV-09 | 인플로우 크롬은 본문 높이를 영구 잠식하고, transform만 적용한 숨김은 공간을 회수하지 못함(실측: 본문 63%→89% vh). 오버레이 시 콘텐츠 스크롤 컨테이너에 `padding-top`=크롬 높이를 줘 첫 화면이 크롬 아래 묻히지 않게 함 — 패딩은 스크롤과 함께 밀려나므로 읽는 중 잠식 0. 크롬 아래를 지나는 다른 오버레이(섹션 표시줄 등)는 `~` 시빌링 셀렉터로 숨김 상태와 위치를 연동할 것 | E2E 테스트 | DOC-DSN-25 | css/reader.css | tests/e2e/toc-sidebar.spec.js | — | — |
| UX-NAV-10 | 성분사전 검색 행이 버튼 4개(초기화·CSV·전체 CSV·성분 추가)를 nowrap으로 나열해 모바일에서 '성분 추가'가 잘린 실사례. `text-overflow:ellipsis` 말줄임과 가로 스크롤 컨테이너(표 wrapper 등)는 의도된 클립이라 예외. E2E 스윕(`mobile-overflow.spec.js`)이 전 뷰를 프로젝트 뷰포트별로 실측 | E2E 테스트 | DOC-DSN-25 | — | tests/e2e/mobile-overflow.spec.js | — | — |
| UX-NAV-11 | UX-NAV-05의 실측 확장 — 탭 바 위치 계약을 요소 단위로 검증. 스크롤 컨테이너 가장자리 클립은 스크롤로 도달 가능하므로 예외, 일시 오버레이(토스트·오프라인 배너)는 소멸성이라 예외. E2E(`mobile-overflow.spec.js`)가 전 뷰의 상호작용 요소를 `scrollIntoView`+히트 테스트로 순회 | E2E 테스트 | DOC-DSN-25 | — | tests/e2e/mobile-overflow.spec.js<br>tests/e2e/scroll-occlusion.spec.js | — | — |
| UX-NAV-12 | 그룹 라벨은 `index.template.html`의 `.nav-group-label` 정적 마크업 — 모바일 시트는 멤버가 있는 그룹만 표기하고 라벨·상대 순서는 사이드바를 따른다. 표시명만 바뀌고 `data-target`·라우트 ID는 불변 | 테스트 | DOC-DSN-21<br>DOC-DSN-25 | — | tests/dom/common/common-navigation.dom.test.js | — | — |
| UX-NAV-13 | `html/views/{quiz,exam,trainer,review}.html` 정적 문구 — manifest `uiText` subtitle과 별도 본문 표기라 `check:uitext` 비대상 | 테스트 | DOC-DSN-21<br>DOC-DSN-25 | — | tests/dom/study/study-review.dom.test.js | — | — |
| UX-NAV-14 | `html/views/trainer.html` 정적 구조 — 카드 DOM·`data-click`·`data-feature`·배지 id 불변, 그룹 이동만. 라벨은 본문 텍스트라 `check:uitext` 비대상 | E2E 테스트 | DOC-DSN-21<br>DOC-DSN-25 | css/trainer.css<br>html/views/trainer.html<br>index.html | tests/dom/study/study-trainer.dom.test.js<br>tests/e2e/app.spec.js | — | — |
| UX-NAV-15 | 3대역 네비게이션은 같은 표면의 3형태(UX-NAV-01) — 한 대역의 크롬 배치가 빠지면 대역 전환 시 학습된 위치가 소실되고, 모드별 메뉴 스왑(DA-20) 구조에서는 복귀 경로 자체가 끊긴다 (모드 토글 실사례: 모바일·태블릿은 설정이 유일 경로 + 실무 모드에서 더보기도 `nav-study-only`로 소실 → 탭바 우측 `.mobile-tab-mode` sticky 탭·태블릿 상단 바 우측 푸터 토글로 확장, UM-05). 신규 전역·크롬 기능은 3대역 배치를 함께 설계할 것 | E2E 테스트 | — | css/app-responsive.css<br>css/base.css<br>index.html | tests/dom/common/common-uimode.dom.test.js<br>tests/e2e/responsive-flow.spec.js | — | — |
| UX-NAV-16 | 레지스트리 stats는 build:data 산출 — 카드·퀴즈 0인 시험(carework)은 해당 메뉴가 내비에서 사라지고 뷰는 직접 라우트로만 진입(빈 상태 표시). 탭바 슬롯이 비어도 나머지 탭 순서는 유지 | 테스트 | — | src/shell/app-shell.js | tests/dom/exam/exam-switching.dom.test.js | — | — |
| UX-NAV-17 | UX-NAV-12의 "표시명은 uiText 원본"을 출력물·양식·파일명까지 확장 — 같은 도구가 메뉴·뷰·문서에서 다른 이름을 쓰면 탐색 혼란 (2026-11-08 carework 실사례: 사이드바 '평가 체크리스트'·뷰 '기관 평가 체크리스트'·출력 '기관 평가 점검표' 3-way 불일치 → '평가 체크리스트'로 통일). 신규 도구·양식은 title 정본 하나로 전 표면을 파생하고, 명칭 변경 시 표시명 참조 전수(시드·문서 헤더·공유 제목·테스트)를 함께 갱신한다 | E2E 테스트 | — | src/exams/carework/form-seeds.js | tests/dom/exams/carework/care-views.test.js<br>tests/e2e/exams/carework/care-share.spec.js | — | — |
| UX-PWA-01 | 모바일 OS(Android/iOS)는 웹의 자체 종료를 차단 — 프로그래밍으로 완전 종료 불가. 데스크톱 설치 PWA는 `close()`가 동작하므로 모바일 안내는 불필요. 차단되면 "최근 앱 목록에서 밀어 닫으세요"(터치)/"창을 닫아주세요"(데스크톱) 안내 화면으로 대체하는 것이 최선 | E2E 테스트 | DOC-DSN-25 | src/shell/app.js | tests/e2e/responsive-flow.spec.js<br>tests/unit/app/ux-invariants.test.js | — | — |
| UX-PWA-02 | 브라우저 탭에서 의미 없는 버튼(앱 종료 등)을 숨겨 혼란 방지. iOS는 `navigator.standalone`만 지원하므로 둘 다 확인 필수 | E2E 테스트 | DOC-DSN-25 | src/pwa/pwa-install.js | tests/e2e/responsive-flow.spec.js<br>tests/unit/app/ux-invariants.test.js | — | — |
| UX-PWA-03 | "배포했는데 안 바뀐다" 보고의 대부분이 이 패턴. 사용자 안내 문구와 업데이트 토스트 필수 | E2E 테스트 | DOC-DSN-25 | sw.js<br>tools/check/check_perf_budget.js | tests/e2e/app-chrome.spec.js<br>tests/unit/app/ux-invariants.test.js | — | — |
| UX-PWA-04 | 미설치 상태에서만 노출, 설치 후 자동 숨김 — 헤더 공간 절약 | E2E 테스트 | DOC-DSN-25 | src/pwa/pwa-install.js | tests/e2e/app-chrome.spec.js<br>tests/unit/app/ux-invariants.test.js | — | — |
| UX-PWA-05 | PWA 콜드 스타트에서 `dvh`가 실제 화면보다 크게 측정되면 `.main-content` 끝이 화면 밖으로 밀려 스크롤 끝 콘텐츠가 탭 바에 가려짐(대시보드 '내 학습 분석·도구' 실제 장애). JS 미실행 시 `100dvh` 폴백 | E2E 테스트 | DOC-DSN-25 | src/shell/app.js | tests/dom/common/app-shell.dom.test.js<br>tests/e2e/responsive-flow.spec.js<br>tests/unit/app/ux-invariants.test.js | — | — |
| UX-PWA-06 | 현장(실습·조제실)에서 대시보드 경유 탭을 생략. 시험 도메인 기능이라 플랫폼 공통 `manifest.webmanifest`가 아닌 시험별 매니페스트에만 선언 — exams.json `pwaShortcuts` → `build_exams_list.js` 패스스루 | E2E 테스트 | — | tools/build/build_exams_list.js | tests/e2e/exams/cosmetic/formula-tablet.spec.js<br>tests/unit/app/pwa-sw.test.js | — | — |
| UX-PWA-07 | `id`가 다르면 브라우저가 별개 앱으로 인식해 중복 설치되고, `name`이 다르면 아이콘이 설치 시점 시험명으로 고정된다(설치 후 시험 전환해도 갱신 불가 — 설치 시 manifest URL만 재조회). 시험 구분은 document.title·로고·shortcuts 등 앱 내부 브랜딩으로 표현 | E2E 테스트 | — | src/pwa/pwa-manifest.js<br>tools/build/build_exams_list.js | tests/e2e/exam-switch.spec.js<br>tests/unit/app/pwa-sw.test.js | — | — |
| UX-PWA-08 | **구현** — `src/shell/offline-gate.js`(initOfflineGate·setOfflineFeatureMode): 네트워크 의존 셀렉터 레지스트리(인증·동기화·AI 버튼), 오프라인 시 aria-disabled+offline-blocked 배지+클릭 차단·사유 토스트, MutationObserver로 동적 렌더 대응. 오프라인 판정은 offline-detection 프로브 확정 후 'app:offline-change' 이벤트로 전파. 검증: ux-feedback DOM 테스트 | E2E 테스트 | — | src/shell/app.js<br>src/shell/offline-gate.js<br>src/views/offline-detection.js | tests/dom/common/ux-feedback.dom.test.js<br>tests/e2e/ux-feedback.spec.js | — | — |
| UX-SCR-01 | `@media (pointer: coarse), (max-width: 900px) { * { scrollbar-width: none } ::-webkit-scrollbar { width:0; height:0 } }` — `pointer: coarse`만 믿지 말고 폭 기준을 병기할 것(일부 기기에서 pointer 감지 실패 사례 있음). 모바일 스크롤바는 드래그용이 아니므로 위치 표시도 불필요 | E2E 테스트 | DOC-DSN-25 | css/reader.css<br>src/views/reader/reader-toolbar.js | tests/e2e/responsive-flow.spec.js<br>tests/unit/app/ux-invariants.test.js | — | — |
| UX-SCR-02 | `*` 또는 개별 컨테이너에 지정 | E2E 테스트 | DOC-DSN-25 | css/reader.css | tests/e2e/app-chrome.spec.js<br>tests/unit/app/ux-invariants.test.js | — | — |
| UX-SCR-03 | 하드코딩 색상은 다크/라이트 한쪽에서 묻힘 (실제로 미정의 변수 폴백으로 라이트 배경에 흰 카드가 되는 사고 있었음 — `.comp-item` 사례) | E2E 테스트 | — | css/reader.css | tests/e2e/app-chrome.spec.js<br>tests/unit/app/ux-invariants.test.js | — | — |
| UX-SET-01 | 헤더에 아이콘 버튼을 늘리면 모바일에서 제목과 경쟁. 자주 쓰지 않는 토글(가로/세로 보기 등)은 설정 안으로 이동 | E2E 테스트 | DOC-DSN-25 | css/ui-overlay.css | tests/e2e/app.spec.js<br>tests/unit/app/ux-invariants.test.js | — | — |
| UX-SET-02 | 항목이 늘어나도 뷰포트를 넘지 않음. 없으면 소형 기기에서 하단 항목이 잘림 | E2E 테스트 | DOC-DSN-25 | css/ui-overlay.css | tests/e2e/app.spec.js<br>tests/unit/app/ux-invariants.test.js | — | — |
| UX-SET-03 | Apple HIG/Google Material 최소 터치 영역. 인라인 링크·네이티브 체크박스/라디오(라벨이 타깃)는 면제 — 기준선 축소로 점진 개선 | E2E 테스트 | DOC-DSN-25 | css/ui-overlay.css | tests/e2e/app.spec.js<br>tests/e2e/mobile-overflow.spec.js<br>tests/unit/app/ux-invariants.test.js | — | — |
| UX-SET-04 | 사용자가 "몇 버전인지" 문의할 때 유일한 확인 경로. SW 등록 스크립트 URL에서 버전 자동 추출 | E2E 테스트 | DOC-DSN-25 | css/ui-overlay.css | tests/e2e/app-chrome.spec.js<br>tests/unit/app/ux-invariants.test.js | — | — |
| UX-SET-05 | 일관된 드롭다운 UX | E2E 테스트 | DOC-DSN-25 | css/ui-overlay.css<br>src/views/listeners/listeners-app.js | tests/e2e/app-chrome.spec.js<br>tests/unit/app/ux-invariants.test.js | — | — |
| UX-SET-06 | `.reader-chrome`이 헤더와 같은 z(100)라 DOM 후순으로 패널 상단이 불투명 카드 아래로 가려진 실사례(2026-10-24). `tests/e2e/settings-occlusion.spec.js`가 뷰별 `elementFromPoint` 실측으로 차단, `check:zlayer`가 CSS 대역 계약을 정적 검사 | E2E 테스트 | — | tools/check/check_zlayer.js | tests/e2e/settings-occlusion.spec.js | — | — |
| UX-TXT-01 | keep-all 없이는 CJK 기본 규칙이 공백 무관 어디서든 끊어 단어 중간 분절이 발생한다 — keep-all은 인시던트 지점에만 붙어 있던 것(community-btn·exam 제목 등 13곳)을 루트 상속으로 일반화. keep-all 단독이면 깨지지 않는 영문 장문이 컨테이너를 넘치므로 `overflow-wrap` 병용이 세트 (UX-NAV-10 수평 오버플로 금지와 연동 — break-word는 넘침 시에만 발동해 정상 단어 분절은 일어나지 않음) | 테스트 | — | css/base.css | tests/unit/app/ux-invariants.test.js | — | — |
| UX-VFY-01 | 요구사양 없는 UI 변경은 추적·리뷰 불가 — TR-21~23처럼 선 정의 후 구현하는 관행을 규약화 | 문서 검토 | DOC-DSN-25<br>DOC-RBK-11 | — | — | — | — |
| UX-VFY-02 | jsdom은 레이아웃을 계산하지 않으므로 DOM/단위 테스트로는 기하 요구사항을 검증할 수 없음 | E2E 테스트 | DOC-DSN-25<br>DOC-RBK-11 | — | tests/e2e/mobile-overflow.spec.js | — | — |
| UX-VFY-03 | 신규 UI/UX 요구사항은 E2E와 함께 진입 — 기존 백로그(규약형 다수)는 기준선 승계 후 점진 축소 | 문서 검토 | DOC-DSN-25<br>DOC-RBK-11 | — | — | — | — |
| UX-VFY-04 | 선언이 아닌 계측으로 증명 — 리더 개선(349→527→652px)처럼 전후 수치를 이력에 남김 | 문서 검토 | DOC-DSN-25<br>DOC-RBK-11 | — | — | — | — |
| UX-VFY-05 | SW Cache First로 즉시 반영되지 않고(UX-PWA-03), 기기별 뷰포트·safe-area는 로컬 에뮬레이션과 다를 수 있음 | 문서 검토 | DOC-DSN-25<br>DOC-RBK-11 | — | — | — | — |
| UX-VFY-06 | E2E 스윕이 런타임 실측이라면 체커는 패턴 기반 조기 차단 — 마크업만 봐도 새 다이얼로그·버튼 행의 잘림 위험을 알 수 있음. 자체 스크롤 계약(more-sheet·리더 표 모달 등)은 예외 목록에 사유와 함께 선언, 의도된 nowrap은 `data-msafe-ok`로 명시적 면제 | 테스트 | DOC-DEV-09<br>DOC-DSN-25 | tools/check/check_mobile_safe.js | tests/dom/common/common-a11y.dom.test.js | — | — |
| UX-VFY-07 | UX-VFY-06과 동형 — 정적 마크업만으로 위반 식별이 가능해 e2e 실측 없이 커밋 전 차단이 유효. 기능 식별은 `data-uitext` 키·`data-target`·`data-click` 기준이며, 동일 기능이 사이드바와 모바일 탭에 반복되는 반응형 배치는 허용하고 *다른 기능*의 아이콘 재사용만 차단 | 도구 검증 | — | tools/check/check_nav_icons.js | — | — | — |
| UX-VFY-08 | UX-VFY-06/07과 동형 — 마크업·소스 패턴만으로 위반 식별이 가능해 정적 차단이 유효. 기존 잔여 위반은 `JS_STYLE_BASELINE` 래칫으로 동결하고 신규 유입만 차단하는 점진 축소 모델 | 도구 검증 | — | tools/check/check_ui_style.js | — | — | — |

## 5.1 데이터 아키텍처

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| DA-01 | ✅ | 테스트 | DOC-RBK-03<br>DOC-RBK-08<br>DOC-REF-08 | tools/build/index.js<br>tools/build/manifest_loader.js | tests/unit/app/data-architecture.test.js | — | — |
| DA-02 | ✅ | 테스트 | DOC-DSN-18<br>DOC-DSN-20<br>DOC-DSN-33<br>DOC-DSN-48<br>…외 2개 | src/content/data-loader.js<br>tools/build/index.js | tests/unit/app/data-architecture.test.js | — | — |
| DA-03 | ✅ | 테스트 | DOC-RBK-03<br>DOC-REF-08 | src/content/data-loader.js | tests/unit/app/data-loader.test.js | — | — |
| DA-04 | ✅ | 테스트 | DOC-RBK-03<br>DOC-REF-08 | tools/build/build_study_md_bundle.js | tests/unit/app/data-architecture.test.js | — | — |
| DA-05 | ✅ | 테스트 | DOC-DEV-09<br>DOC-DSN-18<br>DOC-RBK-03<br>DOC-REF-08 | src/core/state.js<br>src/core/storage.js | tests/unit/app/state.test.js | — | — |
| DA-06 | ✅ | 테스트 | DOC-DSN-10<br>DOC-DSN-18<br>DOC-DSN-53<br>DOC-RBK-03<br>…외 1개 | src/core/exam-context.js<br>src/core/paths.js<br>src/pwa/pwa-manifest.js<br>tools/build/exam_targets.js<br>…외 3개 | tests/unit/app/data-architecture.test.js<br>tests/unit/gates/exam-onboard.test.js | — | — |
| DA-07 | ✅ | 테스트 | DOC-DEV-09<br>DOC-DSN-10<br>DOC-RBK-03<br>DOC-REF-08 | src/core/exam-context.js<br>src/core/storage-keys.js<br>src/core/storage.js<br>tools/check/check_seed_keys.js | tests/unit/gates/storage-key-sync.test.js | — | — |
| DA-08 | ✅ | 테스트 | DOC-ADR-16<br>DOC-DSN-08<br>DOC-DSN-10<br>DOC-DSN-18<br>…외 2개 | src/core/exam-context.js<br>tools/check/check_feature_flags.js | tests/unit/app/data-architecture.test.js | — | — |
| DA-09 | ✅ | 테스트 | DOC-ADR-06<br>DOC-DEV-09<br>DOC-RBK-03<br>DOC-REF-08 | src/core/storage.js<br>tools/check/check_storage_access.js | tests/unit/app/storage.test.js | — | — |
| DA-10 | ✅ | 테스트 | — | src/auth-sync/sync.js<br>src/exams/cosmetic/customer-store.js | tests/unit/exams/cosmetic/customer-store.test.js | — | 개인정보보호법 — 상동 (조제관리사가 고객 개인정보를 클라우드에 올리지 않는 설계) |
| DA-11 | ✅ | 테스트 | DOC-RBK-10 | tools/check/check_domain_map.js | tests/unit/gates/multi-exam-gates.test.js | — | — |
| DA-12 | ✅ | 테스트 | DOC-DEV-09<br>DOC-RBK-10 | src/core/uitext-defaults.js<br>tools/check/check_uitext.js | tests/unit/gates/multi-exam-gates.test.js | — | — |
| DA-13 | ✅ | E2E 테스트 | DOC-ADR-16<br>DOC-BIZ-06<br>DOC-DEV-08<br>DOC-DEV-09<br>…외 28개 | — | tests/e2e/exam-switch.spec.js | — | — |
| DA-14 | ✅ | 테스트 | — | src/pwa/pwa-manifest.js<br>src/shell/app-shell.js | tests/unit/app/exam-context.test.js | — | — |
| DA-15 | ✅ | 테스트 | DOC-DSN-36<br>DOC-DSN-37<br>DOC-DSN-38<br>DOC-DSN-42<br>…외 30개 | src/core/exam-context.js<br>tools/check/check_content_independence.js | tests/unit/app/exam-context.test.js<br>tests/unit/gates/da15-content-independence.test.js | — | — |
| DA-16 | ✅ | E2E 테스트 | — | src/content/data-loader.js<br>src/content/unpack.js<br>tools/build/build_study_md_bundle.js<br>tools/lib/content_pack.js | tests/dom/common/unpack.dom.test.js<br>tests/e2e/content-pack.spec.js<br>tests/unit/content-pack.test.js<br>tests/unit/content/data-loader-fallback.test.js | — | — |
| DA-17 | ✅ | 테스트 | — | tools/lib/watermark.js | tests/unit/content-pack.test.js | — | — |
| DA-18 | ✅ | 테스트 | DOC-BIZ-06<br>DOC-BIZ-07<br>DOC-DSN-44 | html/exams/carework/facility-admin.html<br>html/exams/carework/facility-join.html<br>src/exams/carework/views/facility-admin.js<br>src/exams/carework/views/facility-join.js | tests/dom/exams/carework/care-views.test.js | — | — |
| DA-19 | ✅ | 테스트 | — | src/reader/manual-viewer.js | tests/unit/practice-mode-contract.test.js | — | — |
| DA-20 | ✅ | 테스트 | — | src/shell/ui-mode.js | tests/unit/practice-mode-contract.test.js | — | — |
| DA-21 | ✅ | 테스트 | — | css/dashboard.css<br>css/exams/carework/care-tools.css | tests/dom/exams/carework/care-views.test.js | — | — |
| DA-22 | ✅ | 테스트 | — | src/practice-registry.js<br>src/shell/ui-mode.js | tests/dom/common/common-uimode.dom.test.js<br>tests/unit/app/practice-registry.test.js | — | — |
| DA-23 | ✅ | 테스트 | — | src/core/utils.js | tests/unit/app/utils.test.js | — | — |
| DA-24 | ✅ | 테스트 | DOC-REF-20 | src/content/doc-md.js<br>src/content/doc-wm.js<br>src/content/docx-utils.js<br>src/content/md-tokens.js<br>…외 1개 | tests/unit/content/doc-md.test.js<br>tests/unit/content/doc-wm.test.js<br>tests/unit/content/docx-utils.test.js | — | — |
| DA-25 | ✅ | 도구 검증 | — | tools/illustrate/capture_manual.js | — | — | — |
| DA-26 | ✅ | 도구 검증 | — | tools/illustrate/capture_manual.js | — | — | — |

## 5.2 안정적 ID 체계

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| ID-01 | ✅ | 테스트 | DOC-DSN-04<br>DOC-RBK-08<br>DOC-REF-03<br>DOC-REF-05 | src/core/sha256.js<br>tools/build/id_factory.js | tests/unit/app/id-factory.test.js<br>tests/unit/app/sha256.test.js | — | — |
| ID-02 | ✅ | 테스트 | DOC-DSN-04<br>DOC-RBK-08<br>DOC-REF-03<br>DOC-REF-05 | src/core/sha256.js<br>tools/build/id_factory.js | tests/unit/app/id-factory.test.js<br>tests/unit/app/sha256.test.js | — | — |
| ID-03 | ✅ | 테스트 | DOC-DSN-04<br>DOC-RBK-08<br>DOC-REF-03<br>DOC-REF-05 | tools/build/id_factory.js | tests/unit/app/id-factory.test.js | — | — |
| ID-04 | ✅ | 테스트 | DOC-DSN-04<br>DOC-RBK-08<br>DOC-REF-03<br>DOC-REF-05 | tools/build/build_id_migration.js<br>tools/build/id_factory.js | tests/unit/app/id-factory.test.js | — | — |
| ID-05 | ✅ | 테스트 | DOC-ADR-08<br>DOC-DEV-09<br>DOC-DSN-61<br>DOC-RBK-20<br>…외 1개 | tools/check/check_position_independence.js | tests/unit/gates/posindep.test.js | — | — |

## 5.3 빌드 파이프라인

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| BP-01 | ✅ | 테스트 | DOC-ADR-12<br>DOC-PPL-01<br>DOC-RBK-02<br>DOC-RBK-03<br>…외 3개 | src/reader/textbook-core.js<br>tools/build/build_all_data.js<br>tools/build/build_audio_manifest.js<br>tools/build/build_combo_drills.js<br>…외 20개 | tests/unit/gates/build-pipeline.test.js | — | — |
| BP-02 | ✅ | 테스트 | DOC-ADR-12<br>DOC-PPL-01<br>DOC-RBK-02<br>DOC-RBK-03<br>…외 3개 | tools/build/index.js<br>tools/build/schema.js<br>tools/check/check_imports.js | tests/unit/gates/build-pipeline.test.js<br>tests/unit/gates/check-imports-passloop.test.js | — | — |
| BP-03 | ✅ | 테스트 | DOC-ADR-12<br>DOC-PPL-01<br>DOC-RBK-02<br>DOC-RBK-03<br>…외 3개 | tools/build/index.js<br>tools/build/manifest_loader.js<br>tools/check/check_manifest.js | tests/unit/gates/build-pipeline.test.js | — | — |
| BP-04 | ✅ | 테스트 | DOC-ADR-12<br>DOC-PPL-01<br>DOC-RBK-02<br>DOC-RBK-03<br>…외 3개 | tools/build/build_exam_bundles.js<br>tools/build/index.js | tests/unit/gates/build-pipeline.test.js | — | — |
| BP-05 | ✅ | 테스트 | DOC-ADR-12<br>DOC-PPL-01<br>DOC-RBK-02<br>DOC-RBK-03<br>…외 3개 | tools/check/check_parser_parity.js | tests/unit/gates/build-pipeline.test.js | — | — |
| BP-06 | ✅ | 테스트 | DOC-ADR-12<br>DOC-PPL-01<br>DOC-RBK-02<br>DOC-RBK-03<br>…외 3개 | tools/build/build_keyword_index.js | tests/unit/gates/build-pipeline.test.js | — | — |
| BP-07 | ✅ | 테스트 | DOC-ADR-12<br>DOC-PPL-01<br>DOC-RBK-02<br>DOC-RBK-03<br>…외 3개 | tools/build/stamp_release_notes.js<br>tools/build/stamp_sw_version.js<br>tools/deploy/cleanup_staging.js<br>tools/deploy/deploy.js | tests/unit/gates/build-pipeline.test.js | — | — |
| BP-08 | ✅ | 테스트 | DOC-ADR-12<br>DOC-PPL-01<br>DOC-RBK-02<br>DOC-RBK-03<br>…외 3개 | tools/audit/audit_card_quality.js | tests/unit/gates/build-pipeline.test.js | — | — |
| BP-09 | ✅ | 테스트 | DOC-ADR-12<br>DOC-RBK-02<br>DOC-RBK-10 | tools/build/build_doc_bundles.js | tests/unit/gates/multi-exam-gates.test.js | — | — |
| BP-10 | ✅ | 테스트 | DOC-ADR-12<br>DOC-RBK-02<br>DOC-RBK-13<br>DOC-RBK-22 | tools/build/build_story_textbooks.js | tests/unit/gates/reader-analysis-gates.test.js | — | — |
| BP-11 | ✅ | 테스트 | DOC-ADR-12<br>DOC-RBK-02<br>DOC-RBK-13<br>DOC-RBK-22 | tools/build/build_story_textbooks.js | tests/unit/content/story-merge.test.js | — | — |
| BP-12 | ✅ | 테스트 | DOC-ADR-12<br>DOC-RBK-02<br>DOC-RBK-13<br>DOC-RBK-22 | tools/build/build_story_textbooks.js | tests/unit/content/story-merge.test.js | — | — |
| BP-13 | ✅ | 테스트 | DOC-ADR-12<br>DOC-ADR-17<br>DOC-DSN-20<br>DOC-RBK-02 | tools/check/check_vendor.js<br>tools/sync/sync_vendor.js | tests/unit/gates/vendor-manifest.test.js | — | — |
| BP-14 | ✅ | 테스트 | DOC-RBK-02 | tools/build/extract_glossary_candidates.js<br>tools/check/check_glossary_signal.js | tests/unit/content/glossary-extract.test.js<br>tests/unit/gates/check-glossary-signal.test.js | — | — |
| BP-15 | ✅ | 테스트 | DOC-DSN-66<br>DOC-DSN-67<br>DOC-DSN-68<br>DOC-DSN-69<br>…외 21개 | tools/build/scaffold_chapter.js | tests/unit/content/scaffold-chapter.test.js | — | — |

## 5.4 콘텐츠 구조

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| CS-01 | ✅ | 테스트 | DOC-ADR-12<br>DOC-DSN-66<br>DOC-DSN-67<br>DOC-DSN-68<br>…외 30개 | ref-pipeline/batch_convert.py<br>ref-pipeline/md2doc.py<br>src/reader/textbook-core.js<br>tools/build/build_study_md_bundle.js<br>…외 3개 | tests/unit/gates/content-structure.test.js | DOC-ARC-08 | — |
| CS-02 | ✅ | 테스트 | DOC-ADR-12<br>DOC-DSN-66<br>DOC-DSN-67<br>DOC-DSN-68<br>…외 29개 | tools/build/index.js<br>tools/build/plugins/exams.plugin.js<br>tools/sync/sync_textbook_files.js | tests/unit/gates/content-structure.test.js | DOC-ARC-08 | — |
| CS-03 | ✅ | 테스트 | DOC-ADR-12<br>DOC-DSN-48<br>DOC-DSN-66<br>DOC-DSN-67<br>…외 31개 | ref-pipeline/check_laws.py<br>ref-pipeline/convert.py<br>ref-pipeline/pdf2md.py<br>tools/check/check_ref_freshness.js<br>…외 2개 | tests/unit/gates/content-structure.test.js<br>tests/unit/refmd-syllabus-flat.test.js | DOC-ARC-08 | — |
| CS-04 | ✅ | 테스트 | DOC-ADR-12<br>DOC-PPL-01<br>DOC-RBK-03<br>DOC-RBK-07<br>…외 4개 | tools/build/index.js | tests/unit/gates/content-structure.test.js | DOC-ARC-08 | — |
| CS-05 | ✅ | 테스트 | DOC-ADR-12<br>DOC-PPL-01<br>DOC-RBK-03<br>DOC-RBK-07<br>…외 4개 | ref-pipeline/batch_convert.py<br>ref-pipeline/md2doc.py | tests/unit/gates/content-structure.test.js | DOC-ARC-08 | — |
| CS-06 | ✅ | 테스트 | DOC-ADR-12<br>DOC-PPL-01<br>DOC-RBK-03<br>DOC-RBK-07<br>…외 4개 | tools/build/build_keyword_index.js | tests/unit/gates/content-structure.test.js | DOC-ARC-08 | — |
| CS-07 | ✅ | 테스트 | DOC-ADR-12<br>DOC-PPL-01<br>DOC-RBK-03<br>DOC-RBK-07<br>…외 4개 | ref-pipeline/audiobook/cleanup_empty_mp3.py<br>ref-pipeline/audiobook/generate_all_mp3.py<br>ref-pipeline/audiobook/md_chunker.py<br>ref-pipeline/audiobook/mp3_merger.py<br>…외 6개 | tests/unit/gates/content-structure.test.js | DOC-ARC-08 | — |
| CS-08 | ✅ | 테스트 | DOC-ADR-12<br>DOC-PPL-01<br>DOC-RBK-03<br>DOC-RBK-07<br>…외 4개 | tools/build/build_study_md_bundle.js | tests/unit/gates/content-structure.test.js | DOC-ARC-08 | — |
| CS-09 | ✅ | 테스트 | DOC-ADR-12<br>DOC-PPL-01<br>DOC-RBK-03<br>DOC-RBK-07<br>…외 4개 | ref-pipeline/convert.py<br>tools/check/check_ref_subjects.js<br>tools/check/check_reflayout.js<br>tools/check/check_refmerge.js | tests/unit/gates/content-structure.test.js<br>tests/unit/refmd-syllabus-flat.test.js | DOC-ARC-08 | — |
| CS-10 | ✅ | 테스트 | DOC-ADR-12<br>DOC-PPL-01<br>DOC-RBK-03<br>DOC-RBK-07<br>…외 4개 | ref-pipeline/convert.py<br>ref-pipeline/pdf2md.py | tests/unit/gates/content-structure.test.js | DOC-ARC-08 | — |
| CS-11 | ✅ | 테스트 | DOC-RBK-07<br>DOC-REF-07<br>DOC-REF-21 | tools/ai/ai_textbook.js | tests/unit/content/ai-textbook.test.js<br>tests/unit/content/scaffold-chapter.test.js | — | — |
| CS-12 | ✅ | 도구 검증 | DOC-DSN-53<br>DOC-DSN-54<br>DOC-REF-07<br>DOC-REF-21 | tools/check/check_numbering.js | — | — | — |
| CS-13 | ✅ | 테스트 | DOC-DSN-54<br>DOC-DSN-55<br>DOC-DSN-61<br>DOC-REF-07<br>…외 1개 | — | tests/unit/gates/content-structure.test.js | — | — |
| CS-14 | ✅ | 도구 검증 | DOC-RBK-07<br>DOC-REF-07<br>DOC-REF-21 | tools/sync/fix_bare_unit_math.py | — | — | — |
| CS-15 | ✅ | 테스트 | DOC-REF-07<br>DOC-REF-21 | tools/check/check_reflayout.js | tests/unit/gates/content-structure.test.js | — | — |

## 5.5 교재 콘텐츠 학습 보조 요소

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| CE-01 | ✅ | 테스트 | DOC-RBK-07 | — | tests/unit/gates/content-engineering.test.js | — | — |
| CE-02 | ✅ | 테스트 | DOC-RBK-07 | — | tests/unit/gates/content-engineering.test.js | — | — |
| CE-03 | ✅ | 테스트 | DOC-RBK-07 | — | tests/unit/gates/content-engineering.test.js | — | — |
| CE-04 | ✅ | 테스트 | DOC-RBK-07 | — | tests/unit/gates/content-engineering.test.js | — | — |
| CE-05 | ✅ | 테스트 | DOC-RBK-07 | — | tests/unit/gates/content-engineering.test.js | — | — |
| CE-06 | ✅ | 테스트 | — | tools/ai/ai_ce06_refine.js<br>tools/audit/audit_ce06.js | tests/unit/gates/content-engineering.test.js | — | — |

## 5.6 이야기형 교재 서사 구조

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| ST-01 | ✅ | 테스트 | DOC-ADR-03<br>DOC-DSN-54<br>DOC-DSN-61<br>DOC-RBK-07<br>…외 2개 | src/views/reader/reader-loader.js<br>src/views/textbook-reader.js | tests/unit/content/story-textbook.test.js | — | — |
| ST-02 | ✅ | 테스트 | DOC-ADR-03<br>DOC-DSN-54<br>DOC-DSN-61<br>DOC-RBK-07<br>…외 2개 | src/views/textbook-reader.js | tests/unit/content/story-textbook.test.js | — | — |
| ST-03 | ✅ | 테스트 | DOC-ADR-03<br>DOC-DSN-54<br>DOC-DSN-61<br>DOC-RBK-07<br>…외 2개 | src/views/textbook-reader.js | tests/unit/content/story-textbook.test.js | — | — |
| ST-04 | ✅ | 테스트 | DOC-ADR-03<br>DOC-DSN-54<br>DOC-DSN-61<br>DOC-RBK-07<br>…외 2개 | src/views/textbook-reader.js | tests/unit/content/story-textbook.test.js | — | — |
| ST-05 | ✅ | 테스트 | DOC-ADR-03<br>DOC-DSN-54<br>DOC-DSN-61<br>DOC-RBK-07<br>…외 2개 | src/views/textbook-reader.js | tests/unit/content/story-textbook.test.js | — | — |
| ST-06 | ✅ | 테스트 | DOC-DSN-54<br>DOC-DSN-61<br>DOC-RBK-07<br>DOC-RBK-13<br>…외 1개 | src/views/textbook-reader.js | tests/unit/content/story-textbook.test.js | — | — |
| ST-07 | ✅ | 테스트 | DOC-DSN-54<br>DOC-DSN-61<br>DOC-RBK-07<br>DOC-RBK-13<br>…외 1개 | src/views/textbook-reader.js | tests/unit/content/story-textbook.test.js | — | — |

## 7.2 유료화 인프라

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| ROAD-P0 | ✅ | 테스트 | DOC-BIZ-01<br>DOC-BIZ-02<br>DOC-BIZ-03<br>DOC-BIZ-04<br>…외 8개 | src/pro/pro-upgrade.js<br>tools/check/check_plan_features.js | tests/dom/pro/pro-plan.dom.test.js<br>tests/unit/app/learning-pro.test.js | DOC-ARC-01<br>DOC-ARC-03<br>DOC-ARC-06 | — |
| ROAD-P1 | 미구현 (유일한 Phase 1~2 잔여) | 문서 검토 | DOC-BIZ-01<br>DOC-BIZ-02<br>DOC-BIZ-03<br>DOC-BIZ-04<br>…외 4개 | — | — | DOC-ARC-01<br>DOC-ARC-03<br>DOC-ARC-06 | 사업 문서 — docs/exams/cosmetic/report_archive/FEATURE_PROPOSALS.md · SUBSCRIPTION_ROADMAP.md |
| ROAD-P2 | 미구현 | 문서 검토 | DOC-BIZ-01<br>DOC-BIZ-02<br>DOC-BIZ-03<br>DOC-BIZ-04<br>…외 3개 | — | — | DOC-ARC-01<br>DOC-ARC-03<br>DOC-ARC-06 | 사업 문서 — docs/exams/cosmetic/report_archive/FEATURE_PROPOSALS.md · SUBSCRIPTION_ROADMAP.md |
| ROAD-P3 | 미구현 | 문서 검토 | DOC-BIZ-01<br>DOC-BIZ-02<br>DOC-BIZ-03<br>DOC-BIZ-04<br>…외 3개 | — | — | DOC-ARC-01<br>DOC-ARC-02<br>DOC-ARC-03<br>DOC-ARC-06 | 사업 문서 — docs/exams/cosmetic/report_archive/FEATURE_PROPOSALS.md · SUBSCRIPTION_ROADMAP.md |
| ROAD-P4 | ✅ 결정·게이트 구현 | 테스트 | DOC-BIZ-01<br>DOC-BIZ-02<br>DOC-BIZ-03<br>DOC-BIZ-04<br>…외 3개 | src/auth-sync/sync.js | tests/dom/common/common-sync.dom.test.js | DOC-ARC-01<br>DOC-ARC-03<br>DOC-ARC-06<br>DOC-ARC-07 | 사업 문서 — docs/exams/cosmetic/report_archive/FEATURE_PROPOSALS.md · SUBSCRIPTION_ROADMAP.md |
| ROAD-P5 | ✅ | 테스트 | DOC-BIZ-06<br>DOC-BIZ-07<br>DOC-BIZ-10<br>DOC-DSN-21<br>…외 2개 | — | tests/dom/pro/pro-notice.dom.test.js | — | — |
| ROAD-P6 | ✅ | 테스트 | DOC-DSN-35 | src/pro/pro-upgrade.js | tests/dom/pro/pro-notice.dom.test.js | — | — |

## 7.3 Learning Pro 잔여·차별화

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| ROAD-L1 | 🟡 부분 (예상 점수만) | 테스트 | — | src/study/recommendations.js | tests/unit/app/learning-pro.test.js | — | 사업 문서 — docs/exams/cosmetic/report_archive/PRO_MULTI_EXAM_EVALUATION.md · FEATURE_PROPOSALS.md |
| ROAD-L10 | 미구현 | — | — | — | — | — | — |
| ROAD-L11 | 미구현 | — | — | — | — | — | — |
| ROAD-L2 | 미구현 | — | — | — | — | — | 사업 문서 — docs/exams/cosmetic/report_archive/PRO_MULTI_EXAM_EVALUATION.md · FEATURE_PROPOSALS.md |
| ROAD-L3 | 미구현 | — | — | — | — | — | 사업 문서 — docs/exams/cosmetic/report_archive/PRO_MULTI_EXAM_EVALUATION.md · FEATURE_PROPOSALS.md |
| ROAD-L4 | 미구현 | — | — | — | — | — | 사업 문서 — docs/exams/cosmetic/report_archive/PRO_MULTI_EXAM_EVALUATION.md · FEATURE_PROPOSALS.md |
| ROAD-L5 | ✅ 카운터 구현 (판정 데이터 수집 중) | 테스트 | DOC-DSN-21<br>DOC-DSN-35 | src/telemetry/usage-stats.js | tests/dom/common/usage-stats.dom.test.js | — | 사업 문서 — docs/exams/cosmetic/report_archive/PRO_MULTI_EXAM_EVALUATION.md · FEATURE_PROPOSALS.md |
| ROAD-L6 | ①④완료 ⑤보류, 나머지 미구현 | — | — | — | — | — | ML 기법 검토 산출 — LEARNING_ALGORITHM_DESIGN.md (FSRS 적용·RL 보류 판정 근거) |
| ROAD-L7 | ✅ | 테스트 | — | src/study/spaced-repetition.js | tests/dom/common/common-eventlisteners.dom.test.js<br>tests/dom/study/study-flashcard.dom.test.js<br>tests/dom/study/study-spacedrep.dom.test.js<br>tests/unit/engine/fsrs.test.js | — | — |
| ROAD-L8 | 미구현 | — | — | — | — | — | — |
| ROAD-L9 | 미구현 | — | — | — | — | — | — |

## 7.6 학습 표면 계측·구조 축소

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| UX-GATE-01 | 미구현 | 문서 검토 | DOC-DSN-21 | — | — | — | — |
| UX-GATE-02 | 미구현 | 문서 검토 | DOC-DSN-21 | — | — | — | — |
| UX-GATE-03 | 미구현 | 문서 검토 | DOC-DSN-21 | — | — | — | — |
| UX-MET-01 | 구현 (2026-10-13) | E2E 테스트 | DOC-DSN-21 | src/telemetry/usage-stats.js<br>src/views/event-listeners.js<br>src/views/trainer-drills.js | tests/dom/common/usage-stats.dom.test.js<br>tests/e2e/usage-metrics.spec.js<br>tests/unit/app/usage-metrics.test.js | — | — |
| UX-MET-02 | 구현 (2026-10-13) | E2E 테스트 | DOC-DSN-21<br>DOC-DSN-35 | src/telemetry/usage-stats.js | tests/dom/common/usage-stats.dom.test.js<br>tests/e2e/usage-metrics.spec.js | — | — |
| UX-MET-03 | 구현 (2026-10-13) | E2E 테스트 | DOC-DSN-21 | src/telemetry/usage-stats.js<br>tools/check/aggregate_usage.js | tests/dom/common/usage-stats.dom.test.js<br>tests/e2e/usage-metrics.spec.js | — | — |
| UX-MET-04 | 구현 (2026-10-13) | E2E 테스트 | DOC-DSN-21 | src/telemetry/usage-stats.js | tests/dom/common/usage-stats.dom.test.js<br>tests/e2e/usage-metrics.spec.js<br>tests/unit/app/usage-metrics.test.js | — | — |
| UX-MET-05 | 익명 insert 정책 재사용, session_id만 포함(영속 식별자 미전송), `usage_snapshot_sent` 하루 1회 상한. Supabase 미설정 환경 no-op. 학습 내용 미포함 — 카운터 수치만 | 테스트 | DOC-ADR-19<br>DOC-DSN-35<br>DOC-DSN-40<br>DOC-USR-18 | src/telemetry/usage-telemetry.js | tests/unit/app/usage-telemetry.test.js | — | — |
| UX-MET-06 | 구현 (2026-10-22) | E2E 테스트 | DOC-ADR-19<br>DOC-DSN-35<br>DOC-DSN-40<br>DOC-USR-18 | src/telemetry/telemetry-consent.js<br>src/telemetry/usage-telemetry.js | tests/dom/common/telemetry-consent.dom.test.js<br>tests/e2e/usage-metrics.spec.js<br>tests/unit/app/telemetry-consent.test.js<br>tests/unit/app/usage-telemetry.test.js | — | — |
| UX-MET-07 | 구현 (2026-10-22) | 테스트 | DOC-ADR-19<br>DOC-DSN-35<br>DOC-DSN-40<br>DOC-USR-18 | src/telemetry/telemetry-consent.js<br>src/telemetry/usage-telemetry.js | tests/unit/app/telemetry-consent.test.js<br>tests/unit/app/usage-telemetry.test.js | — | — |
| UX-MET-08 | 구현 (2026-10-22) | 테스트 | DOC-ADR-19<br>DOC-DSN-35<br>DOC-DSN-40<br>DOC-USR-18 | src/telemetry/usage-telemetry.js | tests/unit/app/usage-telemetry.test.js | — | — |

## 7.8 P2 유료 수요 검증 — 결제·라이선스 코드

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| PAY-01 | 구현 (2026-10-22) | 테스트 | DOC-DSN-42<br>DOC-DSN-50<br>DOC-DSN-55 | src/pro/pro-redeem.js | tests/dom/pro/pro-redeem.dom.test.js<br>tests/unit/app/pro-redeem.test.js | — | — |
| PAY-02 | 구현 (활성) | 테스트 | DOC-DSN-42<br>DOC-DSN-55 | src/pro/pro-upgrade.js | tests/dom/pro/pro-redeem.dom.test.js | — | — |
| PAY-03 | 구현 (2026-10-22) | 테스트 | DOC-DSN-40<br>DOC-DSN-42<br>DOC-DSN-55<br>DOC-USR-18 | src/pro/pro-redeem.js | tests/dom/pro/pro-redeem.dom.test.js | — | — |
| PAY-04 | 구현 (2026-10-22) | 테스트 | DOC-DSN-40<br>DOC-DSN-42<br>DOC-DSN-55<br>DOC-USR-18 | src/pro/pro-upgrade.js | tests/unit/app/usage-telemetry.test.js | — | — |
| PAY-05 | 구현 (2026-10-22) | 테스트 | DOC-DSN-40<br>DOC-DSN-42<br>DOC-DSN-55<br>DOC-USR-18 | tools/check/issue_pro_code.js | tests/unit/app/pro-redeem.test.js | — | — |
| PAY-06 | 구현 (2026-10-23) | 테스트 | DOC-DSN-40<br>DOC-DSN-42<br>DOC-DSN-55<br>DOC-USR-18 | src/pro/pro-redeem.js<br>src/pro/pro-upgrade.js | tests/dom/pro/pro-redeem.dom.test.js<br>tests/unit/app/pro-redeem.test.js | — | — |
| PAY-07 | 구현 (2026-10-23) | 테스트 | DOC-DSN-40<br>DOC-DSN-42<br>DOC-DSN-55<br>DOC-USR-18 | html/views/dashboard.html<br>index.html<br>src/pro/pro-expiry.js<br>src/pro/pro-redeem.js<br>…외 2개 | tests/dom/pro/pro-plan.dom.test.js<br>tests/dom/pro/pro-redeem.dom.test.js<br>tests/unit/app/pro-expiry.test.js | — | — |
| PAY-08 | 구현 (2026-10-23) | 테스트 | DOC-DSN-42<br>DOC-DSN-55 | src/pro/pro-redeem.js | tests/dom/pro/pro-redeem.dom.test.js<br>tests/unit/app/pro-redeem.test.js | — | — |

## 7.9 게이트 효율 개혁

| ID | 상태 | 검증 수단 | 문서 | 소스 | 테스트 | 보고서 | 출처 |
|----|------|-----------|------|------|--------|--------|------|
| GT-01 | ✅ 구현 (2026-12-02 — autoderive·path_tags·pre-commit, DOC-DSN-63 Phase 1) | 테스트 | DOC-DSN-63 | tools/check/autoderive.js<br>tools/check/path_tags.js | tests/unit/gates/autoderive.test.js | — | — |
| GT-02 | ✅ 구현 (2026-12-02 — P0 16종 재분류·pre-push failFast:p0·ci.yml P1/P2 continue-on-error 요약, DOC-DSN-63 Phase 1) | 테스트 | DOC-DSN-63 | tools/check/ci_p1_summary.js<br>tools/check/run.js<br>tools/check/steps.js | tests/unit/gates/check-runner.test.js | — | — |
| GT-03 | ✅ 구현 (2026-12-02 — audit:weekly·full-gate 주간 실행, DOC-DSN-63 Phase 1) | 테스트 | DOC-DSN-63 | tools/check/steps.js | tests/unit/gates/check-runner.test.js | — | — |
| GT-04 | ✅ 구현 (2026-12-02 — docsync 계약 표면 정밀화·주석 전용 diff 면제·우회 커밋 타입 주간 집계, DOC-DSN-63 Phase 2) | 테스트 | DOC-DSN-63 | tools/check/check_doc_sync.js<br>tools/check/check_test_first.js | tests/unit/gates/doc-sync.test.js<br>tests/unit/gates/test-first.test.js | — | — |
| GT-05 | ✅ 구현 (2026-12-02 — 전 단계 커버·실패 유형 분류·`gate_efficiency_baseline.json` 기준선, DOC-DSN-63 Phase 2) | 테스트 | DOC-DSN-63 | tools/audit/audit_gate_utility.js | tests/unit/gates/gate-utility.test.js | — | — |
| GT-06 | ✅ 구현 (2026-12-02 — `docs:misc` 단일 래퍼·실패 체커명 보고, DOC-DSN-63 Phase 2) | 테스트 | DOC-DSN-63 | tools/check/check_docs_misc.js | tests/unit/gates/docs-misc.test.js | — | — |
| GT-07 | ✅ 구현 (2026-12-02 — AGENTS.md one-in-one-out 규칙, DOC-DSN-63 Phase 1) | 문서 검토 | DOC-DSN-63 | — | — | — | — |
| GT-08 | 🟡 부분 구현 (2026-12-02 — specrefs 의존성 확인·GT-08 관측 계측 구현, DOC-DSN-63 Phase 3. 30일 운영 데이터 확보 후 최종 판정) | 테스트 | DOC-DSN-63 | tools/audit/audit_gate_utility.js | tests/unit/gates/gate-utility.test.js | — | — |

---

## 부록 A — 문서 → 요구사양 역방향 매핑

| 문서 ID | 파일 | 관련 SPEC ID |
|---------|------|--------------|
| DOC-ADR-00 | docs/dev/adr/README.md | — |
| DOC-ADR-01 | docs/dev/adr/0001-exam-data-boot-document-write.md | P-01, P-02, P-03, P-04, P-05, P-06 |
| DOC-ADR-02 | docs/dev/adr/0002-domain-asset-convention-paths.md | P-01, P-02, P-03, P-04, P-05, P-06 |
| DOC-ADR-03 | docs/dev/adr/0003-localstorage-first-storage.md | AU-01, AU-02, AU-03, AU-04, AU-05, AU-06, AU-07, AU-08, ST-01, ST-02, ST-03, ST-04, ST-05 |
| DOC-ADR-04 | docs/dev/adr/0004-vanilla-js-no-framework.md | — |
| DOC-ADR-05 | docs/dev/adr/0005-window-global-data-bundles.md | P-01, P-02, P-03, P-04, P-05, P-06 |
| DOC-ADR-06 | docs/dev/adr/0006-storage-single-funnel.md | DA-09 |
| DOC-ADR-07 | docs/dev/adr/0007-csp-self-event-delegation.md | B-04, S-01, S-02 |
| DOC-ADR-08 | docs/dev/adr/0008-position-independence-gate.md | ID-05, TR-27 |
| DOC-ADR-09 | docs/dev/adr/0009-conventions-as-gates.md | — |
| DOC-ADR-10 | docs/dev/adr/0010-ratchet-baselines.md | — |
| DOC-ADR-11 | docs/dev/adr/0011-html-partial-assembly.md | — |
| DOC-ADR-12 | docs/dev/adr/0012-content-md-ssot-committed-bundles.md | BP-01, BP-02, BP-03, BP-04, BP-05, BP-06, BP-07, BP-08, BP-09, BP-10, BP-11, BP-12, BP-13, CS-01, CS-02, CS-03, CS-04, CS-05, CS-06, CS-07, CS-08, CS-09, CS-10 |
| DOC-ADR-13 | docs/dev/adr/0013-single-deploy-path.md | P-13 |
| DOC-ADR-14 | docs/dev/adr/0014-three-tier-test-stack.md | — |
| DOC-ADR-15 | docs/dev/adr/0015-jsdoc-checkjs-over-typescript.md | — |
| DOC-ADR-16 | docs/dev/adr/0016-multi-exam-registry-feature-flags.md | DA-08, DA-13 |
| DOC-ADR-17 | docs/dev/adr/0017-vendored-assets-hash-manifest.md | BP-13 |
| DOC-ADR-18 | docs/dev/adr/0018-fsrs-over-sm2.md | D-18, D-22, F-07, F-08, F-11 |
| DOC-ADR-19 | docs/dev/adr/0019-telemetry-consent-first-party.md | UX-MET-05, UX-MET-06, UX-MET-07, UX-MET-08 |
| DOC-ARC-01 | docs/exams/cosmetic/report_archive/Cosmetic Master Business Plan.md | FO-01, FO-02, FO-03, FO-04, FO-05, FO-06, FO-07, FO-08, FO-09, FO-10, FO-11, FO-12, FO-13, FO-14, FO-15, FO-16, FO-17, FO-18, FO-19, FO-20, FO-21, FO-22, FO-23, ROAD-P0, ROAD-P1, ROAD-P2, ROAD-P3, ROAD-P4 |
| DOC-ARC-02 | docs/exams/cosmetic/report_archive/EXTERNAL_REVIEW_LEARNING_PRO.md | ROAD-P3 |
| DOC-ARC-03 | docs/exams/cosmetic/report_archive/FEATURE_PROPOSALS.md | ROAD-P0, ROAD-P1, ROAD-P2, ROAD-P3, ROAD-P4 |
| DOC-ARC-04 | docs/exams/cosmetic/report_archive/FORMULA_OS_DESIGN.md | FO-01, FO-02, FO-03, FO-04, FO-05, FO-06, FO-07, FO-08, FO-09, FO-10, FO-11, FO-12, FO-13, FO-14, FO-15, FO-16, FO-17, FO-18, FO-19, FO-20, FO-21, FO-22, FO-23 |
| DOC-ARC-05 | docs/exams/cosmetic/report_archive/PASS_CORE_LOOP_REVIEW.md | D-01, D-02, D-03, D-04, D-05, D-06, D-07, D-08, D-09, D-10, D-11, D-12, D-13, D-14, D-15, DR-01, DR-02, DR-03, DR-04, DR-05, DR-06, DR-07, E-01, E-02, E-03, E-04, E-05, E-06, E-07, F-01, F-02, F-03, F-04, F-05, F-06, F-07, F-08, F-09, F-10, Q-01, Q-02, Q-03, Q-04, Q-05, Q-06, Q-07, Q-08, Q-09, Q-10, Q-11, SC-01, SC-02, SC-03, T-01, T-02, T-03, T-04, T-05 |
| DOC-ARC-06 | docs/exams/cosmetic/report_archive/PASS_TO_PRACTICE_STRATEGY.md | FO-01, FO-02, FO-03, FO-04, FO-05, FO-06, FO-07, FO-08, FO-09, FO-10, FO-11, FO-12, FO-13, FO-14, FO-15, FO-16, FO-17, FO-18, FO-19, FO-20, FO-21, FO-22, FO-23, ROAD-P0, ROAD-P1, ROAD-P2, ROAD-P3, ROAD-P4, UM-01, UM-02, UM-03, UM-04, UM-05 |
| DOC-ARC-07 | docs/exams/cosmetic/report_archive/PRO_MULTI_EXAM_EVALUATION.md | ES-01, ES-02, ES-03, ES-04, ES-05, ROAD-P4 |
| DOC-ARC-08 | docs/exams/cosmetic/report_archive/법령최신확인결과.md | CS-01, CS-02, CS-03, CS-04, CS-05, CS-06, CS-07, CS-08, CS-09, CS-10 |
| DOC-ARC-09 | docs/exams/cosmetic/report_archive/오답위험_분석보고서.md | AN-01, AN-02, AN-03, DR-01, DR-02, DR-03, DR-04, DR-05, DR-06, DR-07, Q-01, Q-02, Q-03, Q-04, Q-05, Q-06, Q-07, Q-08, Q-09, Q-10, Q-11 |
| DOC-ARC-10 | docs/exams/cosmetic/report_archive/출제비중기반학습방법.md | D-01, D-02, D-03, D-04, D-05, D-06, D-07, D-08, D-09, D-10, D-11, D-12, D-13, D-14, D-15, E-01, E-02, E-03, E-04, E-05, E-06, E-07 |
| DOC-ARC-11 | docs/exams/cosmetic/report_archive/출제비중분포조사결과.md | E-01, E-02, E-03, E-04, E-05, E-06, E-07, Q-01, Q-02, Q-03, Q-04, Q-05, Q-06, Q-07, Q-08, Q-09, Q-10, Q-11 |
| DOC-BIZ-01 | docs/exams/cosmetic/business/FORMULA_OS_경쟁전략.md | FO-01, FO-02, FO-03, FO-04, FO-05, FO-06, FO-07, FO-08, FO-09, FO-10, FO-11, FO-12, FO-13, FO-14, FO-15, FO-16, FO-17, FO-18, FO-19, FO-20, FO-21, FO-22, FO-23, ROAD-P0, ROAD-P1, ROAD-P2, ROAD-P3, ROAD-P4 |
| DOC-BIZ-02 | docs/exams/cosmetic/business/맞춤형화장품_조제관리사_자격증플랫폼_사업기획서.md | FO-33, FO-34, FO-35, FO-36, FO-37, FO-38, FO-39, FO-40, FO-41, FO-42, FO-43, FO-44, FO-45, FO-46, FO-47, FO-48, FO-49, FO-50, FO-51, FO-52, FO-53, FO-54, FO-55, FO-56, FO-57, FO-58, FO-59, FO-60, FO-61, FO-62, FO-63, FO-64, FO-65, FO-66, FO-67, FO-68, ROAD-P0, ROAD-P1, ROAD-P2, ROAD-P3, ROAD-P4 |
| DOC-BIZ-03 | docs/exams/cosmetic/business/맞춤형화장품판매업소_조사_2026-09.md | ROAD-P0, ROAD-P1, ROAD-P2, ROAD-P3, ROAD-P4 |
| DOC-BIZ-04 | docs/exams/cosmetic/business/유튜브_홍보동영상_제작의뢰서.md | ROAD-P0, ROAD-P1, ROAD-P2, ROAD-P3, ROAD-P4 |
| DOC-BIZ-05 | docs/exams/cosmetic/business/판매업소_인터뷰_스크립트.md | FO-01, FO-02, FO-03, FO-04, FO-05, FO-06, FO-07, FO-08, FO-09, FO-10, FO-11, FO-12, FO-13, FO-14, FO-15, FO-16, FO-17, FO-18, FO-19, FO-20, FO-21, FO-22, FO-23, ROAD-P0, ROAD-P1, ROAD-P2, ROAD-P3, ROAD-P4 |
| DOC-BIZ-06 | docs/exams/carework/business/CareOS_경쟁전략.md | DA-13, DA-18, ROAD-P5 |
| DOC-BIZ-07 | docs/exams/carework/business/종사자_인터뷰_스크립트.md | DA-18, ROAD-P5 |
| DOC-BIZ-08 | docs/exams/carework/business/유튜브-숏츠-시리즈-제작의뢰서.md | — |
| DOC-BIZ-09 | docs/exams/cosmetic/business/유튜브-숏츠-시리즈-제작의뢰서.md | — |
| DOC-BIZ-10 | docs/exams/carework/business/이용자_관점_평가_2026-11-13.md | ROAD-P5 |
| DOC-BIZ-11 | docs/exams/carework/business/개인정보처리_위탁계약서_초안.md | — |
| DOC-BIZ-12 | docs/exams/carework/business/전문가검토_의뢰서.md | — |
| DOC-BIZ-13 | docs/dev/business/자격시험_학습매체_경쟁분석.md | — |
| DOC-BIZ-14 | docs/exams/skincare/business/BeautyOS_MVP.md | — |
| DOC-DEV-01 | docs/dev/SPEC.md | — |
| DOC-DEV-02 | docs/dev/ARCHITECTURE.md | — |
| DOC-DEV-03 | docs/dev/CHANGES.md | — |
| DOC-DEV-04 | docs/dev/TRACE_MATRIX.md | — |
| DOC-DEV-05 | docs/exams/cosmetic/ingredients_audit_제2026-19호.md | DI-05, FO-05, FO-24, RR-19 |
| DOC-DEV-07 | docs/dev/UIUX_외주전달_패키지.md | — |
| DOC-DEV-08 | docs/DOC_CONVENTIONS.md | DA-13 |
| DOC-DEV-09 | docs/CODE_CONVENTIONS.md | DA-05, DA-07, DA-09, DA-12, DA-13, ID-05, S-05, UX-VFY-06 |
| DOC-DEV-10 | docs/dev/evals/EVAL_BASELINE_2026-10-14.md | — |
| DOC-DEV-11 | docs/dev/evals/EVAL_2026-10-16.md | — |
| DOC-DEV-12 | docs/dev/evals/EVAL_2026-10-16_2.md | — |
| DOC-DEV-13 | docs/dev/evals/EVAL_2026-10-30.md | — |
| DOC-DEV-14 | docs/dev/COMPLEXITY_BACKLOG.md | — |
| DOC-DSN-01 | docs/dev/design/DOM_TEST_DESIGN.md | A-01, A-02, A-03, A-04, A-05, A-06, A-07, R-01, R-02, R-03, R-04, R-05, R-06, R-07, R-08, R-09, TH-01, TH-02, TH-03, TH-04, TH-05, TH-06, UM-01, UM-02, UM-03, UM-04, UM-05, UX-NAV-01, UX-NAV-02, UX-NAV-03, UX-NAV-04, UX-NAV-05, UX-NAV-06, UX-NAV-07 |
| DOC-DSN-02 | docs/exams/cosmetic/design/FORMULA_OS_WORKFLOW_DESIGN.md | FO-01, FO-02, FO-03, FO-04, FO-05, FO-06, FO-07, FO-08, FO-09, FO-10, FO-11, FO-12, FO-13, FO-14, FO-15, FO-16, FO-17, FO-18, FO-19, FO-20, FO-21, FO-22, FO-23, UM-01, UM-02, UM-03, UM-04, UM-05 |
| DOC-DSN-04 | docs/dev/design/QUESTION_SCHEMA_DESIGN.md | DR-02, ID-01, ID-02, ID-03, ID-04, Q-04, Q-05, Q-06, Q-07, Q-08, Q-09, Q-10, Q-11 |
| DOC-DSN-06 | docs/dev/design/STUDY_APP_DESIGN_GUIDE.md | — |
| DOC-DSN-07 | docs/dev/design/SUBSCRIPTION_ROADMAP.md | AN-01, AN-02, AN-03, ROAD-P0, ROAD-P1, ROAD-P2, ROAD-P3, ROAD-P4 |
| DOC-DSN-08 | docs/dev/design/SUPABASE_DESIGN.md | AU-01, AU-02, AU-03, AU-04, AU-05, AU-06, AU-07, AU-08, DA-08, ROAD-P0, S-01 |
| DOC-DSN-09 | docs/dev/design/USER_FEEDBACK_DESIGN.md | AU-01, AU-02, AU-03, AU-04, AU-05, AU-06, AU-07, AU-08, FB-01, FB-02, FB-03, FB-04, FB-05, FB-06, FB-07, FB-08, S-01 |
| DOC-DSN-10 | docs/dev/design/MULTI_EXAM_DB_DESIGN.md | DA-06, DA-07, DA-08, ES-01, ES-02, ES-03, ES-04, ES-05, FO-24, RR-13, RR-17, RR-19 |
| DOC-DSN-11 | docs/dev/design/USER_FLOW.md | AU-01, AU-02, AU-03, AU-04, AU-05, AU-06, AU-07, AU-08, FO-01, FO-02, FO-03, FO-04, FO-05, FO-06, FO-07, FO-08, FO-09, FO-10, FO-11, FO-12, FO-13, FO-14, FO-15, FO-16, FO-17, FO-18, FO-19, FO-20, FO-21, FO-22, FO-23, TR-01, TR-02, TR-03, TR-04, TR-05, TR-06, TR-07, TR-08, TR-09, TR-10, TR-11, TR-12, TR-13, TR-14, TR-15, TR-16, TR-17, TR-18, TR-19, TR-20, TR-21, TR-22, TR-23, UM-01, UM-02, UM-03, UM-04, UM-05, UX-FB-05, UX-NAV-06, UX-NAV-07, UX-NAV-08 |
| DOC-DSN-12 | docs/exams/cosmetic/design/PRODUCT_DB_DESIGN.md | FO-14, FO-32, FO-37, FO-38, FO-39, FO-40, FO-44, FO-45, FO-47, FO-48, FO-49, FO-50, FO-51, FO-52, FO-53 |
| DOC-DSN-13 | docs/exams/cosmetic/design/PRODUCT_VISION_DESIGN.md | FO-32, FO-41, FO-42, FO-43, FO-46, FO-54, FO-55 |
| DOC-DSN-14 | docs/exams/cosmetic/design/AUDIT_REPORT_DESIGN.md | FO-14, FO-24, FO-34, FO-35, FO-36, FO-56, FO-63, FO-64, FO-65, FO-66, FO-67, FO-68 |
| DOC-DSN-15 | docs/exams/cosmetic/design/PRACTICAL_TOOLS_DESIGN.md | FO-16, FO-18, FO-33, FO-34, FO-57, FO-58, FO-59, FO-60, FO-61, FO-62, FO-63 |
| DOC-DSN-16 | docs/dev/design/STUDY_PLAN_PRO_DESIGN.md | D-17, SC-06, SC-07, SC-08 |
| DOC-DSN-18 | docs/dev/design/SEMANTIC_EMBEDDING_DESIGN.md | AN-02, AN-07, AN-09, AN-10, DA-02, DA-05, DA-06, DA-08, DR-05, PF-02, SEM-05, TS-08, TS-09, TS-10, TS-11 |
| DOC-DSN-20 | docs/dev/design/VENDOR_MANAGEMENT_DESIGN.md | BP-13, DA-02, PF-17 |
| DOC-DSN-21 | docs/dev/design/LEARNING_UX_SIMPLIFICATION_DESIGN.md | AN-02, D-08, DR-01, DR-02, DR-04, DR-05, ROAD-L5, ROAD-P0, ROAD-P5, RV-01, RV-02, RV-03, RV-04, SC-08, SC-09, SC-10, SC-11, SC-12, SC-13, T-01, T-02, T-03, T-04, T-05, UX-GATE-01, UX-GATE-02, UX-GATE-03, UX-MET-01, UX-MET-02, UX-MET-03, UX-MET-04, UX-NAV-07, UX-NAV-08, UX-NAV-12, UX-NAV-13, UX-NAV-14 |
| DOC-DSN-25 | docs/dev/design/UIUX_DESIGN_GUIDE.md | A-01, A-02, A-03, A-04, A-05, A-06, A-07, ES-02, R-01, R-02, R-03, R-04, R-05, R-06, R-07, R-08, TH-01, TH-02, TH-03, TH-04, TH-05, TH-06, UM-01, UM-02, UM-03, UM-04, UM-05, UX-FB-01, UX-FB-02, UX-FB-03, UX-FB-04, UX-FB-05, UX-FB-06, UX-FORM-01, UX-FORM-02, UX-NAV-01, UX-NAV-02, UX-NAV-03, UX-NAV-04, UX-NAV-05, UX-NAV-06, UX-NAV-07, UX-NAV-08, UX-NAV-09, UX-NAV-10, UX-NAV-11, UX-NAV-12, UX-NAV-13, UX-NAV-14, UX-PWA-01, UX-PWA-02, UX-PWA-03, UX-PWA-04, UX-PWA-05, UX-SCR-01, UX-SCR-02, UX-SET-01, UX-SET-02, UX-SET-03, UX-SET-04, UX-SET-05, UX-VFY-01, UX-VFY-02, UX-VFY-03, UX-VFY-04, UX-VFY-05, UX-VFY-06 |
| DOC-DSN-30 | docs/dev/design/ADMIN_DESIGN.md | AD-01, AD-02, AD-03, AD-04, AD-05, AD-06, AD-07, AD-08, AD-09, AD-10, AD-11, AD-12, AD-13, AU-01, AU-02, AU-03, AU-04, AU-05, AU-06, AU-07, AU-08, FB-01, FB-02, FB-03, FB-04, FB-05, FB-06, FB-07, FB-08, ROAD-P0, ROAD-P1 |
| DOC-DSN-32 | docs/dev/design/LEARNING_ALGORITHM_DESIGN.md | D-15, D-18, D-19, D-20, D-21, D-22, DR-03, F-07, F-08, F-09, F-11, SC-13, SC-14, SQ-03, TQ-01 |
| DOC-DSN-33 | docs/dev/design/AI_AUTHORING_DESIGN.md | AN-10, CQ-01, CQ-02, CQ-03, CQ-04, CQ-05, CQ-06, DA-02, DA-13, SEM-05 |
| DOC-DSN-34 | docs/dev/design/BUSINESS_VALIDATION.md | — |
| DOC-DSN-35 | docs/dev/design/PAYMENT_PILOT_DESIGN.md | ROAD-L5, ROAD-P0, ROAD-P1, ROAD-P2, ROAD-P3, ROAD-P4, ROAD-P5, ROAD-P6, UX-MET-02, UX-MET-05, UX-MET-06, UX-MET-07, UX-MET-08 |
| DOC-DSN-36 | docs/dev/design/DISCORD_COMMUNITY_DESIGN.md | AD-10, AD-11, DA-15, ES-01, ES-02, ES-03, ES-04, ES-05, ES-06, ES-07, FB-08 |
| DOC-DSN-37 | docs/dev/design/PROMOTION_DESIGN.md | AD-10, AD-11, AD-12, AU-09, DA-15, ES-08 |
| DOC-DSN-38 | docs/dev/design/LANDING_PAGE_DESIGN.md | DA-15, ES-01, ES-02, ES-03, ES-04, ES-05, ES-06, ES-07, ES-08, LP-01, LP-02, LP-03, LP-04, LP-05, LP-06, LP-07, LP-08, LP-09, P-07 |
| DOC-DSN-39 | docs/dev/design/NATIVE_APP_STRATEGY.md | LP-01, LP-02, LP-03, LP-04, LP-05, LP-06, LP-07, LP-08, LP-09, LP-10, P-01, P-02, P-03, P-04, P-05, P-06, P-07 |
| DOC-DSN-40 | docs/dev/design/AI_COACH_DESIGN.md | AI-25, AI-26, AI-27, AI-28, AI-29, AI-30, AU-08, PAY-03, PAY-04, PAY-05, PAY-06, PAY-07, UX-MET-05, UX-MET-06, UX-MET-07, UX-MET-08 |
| DOC-DSN-41 | docs/dev/design/PASSOK_시장분석.md | — |
| DOC-DSN-42 | docs/exams/carework/design/CAREWORK_PRACTICE_TOOL_DESIGN.md | CO-13, DA-13, DA-15, PAY-01, PAY-02, PAY-03, PAY-04, PAY-05, PAY-06, PAY-07, PAY-08, UM-01, UM-02, UM-03, UM-04 |
| DOC-DSN-43 | docs/exams/carework/design/CAREWORK_FACILITY_WORKSPACE.md | — |
| DOC-DSN-44 | docs/exams/carework/design/CARE_OS_DATAHUB_DESIGN.md | CO-01, CO-02, CO-03, CO-04, CO-05, DA-13, DA-18, ROAD-P5 |
| DOC-DSN-45 | docs/dev/design/PASSOK_E2E_AUTOMATION_GUIDE.md | — |
| DOC-DSN-46 | docs/dev/design/PASSOK_E2E_IMPLEMENTATION_DESIGN.md | — |
| DOC-DSN-47 | docs/dev/design/CAPACITOR_PACKAGING_REVIEW.md | — |
| DOC-DSN-48 | docs/dev/design/ASSET_STORAGE_REVIEW.md | CS-03, DA-02, P-02 |
| DOC-DSN-49 | docs/dev/design/DEPLOY_PIPELINE_DESIGN.md | AD-10, PF-18 |
| DOC-DSN-50 | docs/dev/design/ACCOUNT_LINKING_DESIGN.md | AU-09, AU-10, PAY-01 |
| DOC-DSN-51 | docs/exams/carework/design/CAREWORK_SITE_LICENSE_DESIGN.md | — |
| DOC-DSN-52 | docs/dev/design/LEARNING_MEDIA_LINK_DESIGN.md | AN-10, CO-22, PS-05, TQ-02, UX-NAV-08 |
| DOC-DSN-53 | docs/dev/design/TEXTBOOK_IMPROVEMENT_ROADMAP.md | AI-01, AI-24, AN-10, CS-12, DA-06, DR-09, DR-10, DR-11, ES-01 |
| DOC-DSN-54 | docs/dev/design/MEMORIZATION_AIDS_DESIGN.md | CS-12, CS-13, D-22, ST-01, ST-02, ST-03, ST-04, ST-05, ST-06, ST-07 |
| DOC-DSN-55 | docs/exams/hazmat/design/HAZMAT_PRACTICE_TOOL_DESIGN.md | CO-13, CS-13, DA-13, DA-15, PAY-01, PAY-02, PAY-03, PAY-04, PAY-05, PAY-06, PAY-07, PAY-08, UM-01, UM-02, UM-03, UM-04 |
| DOC-DSN-56 | docs/dev/design/AI_PERSONALIZATION_DESIGN.md | AI-25, AI-26, AI-27, AI-28, AI-29, AI-30, AI-36, AI-40, AI-41, AI-42, AI-43, AI-44, DR-08, SEM-02, SEM-08, TR-30 |
| DOC-DSN-57 | docs/dev/design/CONTENT_SAFETY_DESIGN.md | AI-03, AI-23, AI-45, AI-46, CQ-06, CQ-07, CQ-08, SEM-05 |
| DOC-DSN-58 | docs/dev/design/AI_LEARNING_ENGINE_DESIGN.md | AI-25, AI-26, AI-27, AI-28, AI-29, AI-30, AI-36, AI-40, AI-41, AI-42, AI-43, AI-44, AI-45, AI-46, AL-01, AL-02, AL-03, AL-04, AL-05, AL-06, AL-07, AL-08, AL-09, AL-10, AL-11, AL-12, AL-13, AL-14, AL-15, AL-16, AL-17, AL-18, AL-19, AL-20, CQ-07, CQ-08, SEM-02, SEM-05 |
| DOC-DSN-59 | docs/dev/design/AVATAR_LECTURE_DESIGN.md | A-09, AI-29, AI-30, AO-01, AO-02, AO-03, AO-04, AO-05, AO-06, AV-01, AV-02, AV-03, AV-04, AV-05, AV-06, AV-07, AV-08, AV-09, AV-10, CQ-07, ROAD-P0 |
| DOC-DSN-60 | docs/dev/design/STORY_AUDIO_DESIGN.md | AI-29, AI-30, AO-01, AO-02, AO-03, AO-04, AO-05, AO-06, AV-08, AV-09, CQ-07, ROAD-P0, SO-01, SO-02, SO-03, SO-04, SO-05, SO-06, SO-07, SO-08, SO-09, SO-10 |
| DOC-DSN-61 | docs/dev/design/WEBTOON_TEXTBOOK_DESIGN.md | AI-29, CQ-07, CS-13, DA-15, ID-05, SO-01, SO-06, ST-01, ST-02, ST-03, ST-04, ST-05, ST-06, ST-07, TR-27, WT-01, WT-02, WT-03, WT-04, WT-05, WT-06, WT-07, WT-08, WT-09, WT-10 |
| DOC-DSN-62 | docs/dev/design/FRONTEND_SCALING_REVIEW.md | DA-13, DA-15, S-05 |
| DOC-DSN-63 | docs/dev/design/GATE_EFFICIENCY_REFORM.md | CQ-07, DA-15, GT-01, GT-02, GT-03, GT-04, GT-05, GT-06, GT-07, GT-08 |
| DOC-DSN-64 | docs/dev/design/LLM_MULTI_MODEL_DESIGN.md | AI-02, AI-25, AI-26, AI-27, AI-28, AI-29, AI-30, AI-37, AI-45, AI-46, AI-47, AI-48, AI-49, AI-50, AI-51, AI-52, AI-53, CQ-06, CQ-07, CQ-08 |
| DOC-DSN-65 | docs/dev/design/WRITTEN_ASSESSMENT_AI_DESIGN.md | AI-25, AI-26, AI-27, AI-28, AI-29, AI-30, AI-40, AI-41, AI-47, AI-48, AI-49, AI-50, AI-51, AI-52, AI-53, PS-01, PS-02, PS-03, PS-04, PS-05, PS-06, PS-07, PS-08, PS-09, PS-10, PS-11, WP-01, WP-02, WP-03, WP-04, WP-05, WP-06, WP-07, WP-08, WP-09, WP-10, WP-11, WP-12, WP-13, WP-14 |
| DOC-DSN-66 | docs/exams/broker/design/BROKER_TEXTBOOK_SUPPLEMENTATION_PLAN.md | AI-24, BP-15, CS-01, CS-02, CS-03, DA-13, DA-15 |
| DOC-DSN-67 | docs/exams/admagent/design/ADMAGENT_TEXTBOOK_SUPPLEMENTATION_PLAN.md | AI-24, BP-15, CS-01, CS-02, CS-03, DA-13, DA-15 |
| DOC-DSN-68 | docs/exams/appraisal/design/APPRAISAL_TEXTBOOK_SUPPLEMENTATION_PLAN.md | AI-24, BP-15, CS-01, CS-02, CS-03, DA-13, DA-15 |
| DOC-DSN-69 | docs/exams/carework/design/CAREWORK_TEXTBOOK_SUPPLEMENTATION_PLAN.md | AI-24, BP-15, CS-01, CS-02, CS-03, DA-13, DA-15 |
| DOC-DSN-70 | docs/exams/compapp1/design/COMPAPP1_TEXTBOOK_SUPPLEMENTATION_PLAN.md | AI-24, BP-15, CS-01, CS-02, CS-03, DA-13, DA-15 |
| DOC-DSN-71 | docs/exams/compapp2/design/COMPAPP2_TEXTBOOK_SUPPLEMENTATION_PLAN.md | AI-24, BP-15, CS-01, CS-02, CS-03, DA-13, DA-15 |
| DOC-DSN-72 | docs/exams/conssafe/design/CONSSAFE_TEXTBOOK_SUPPLEMENTATION_PLAN.md | AI-24, BP-15, CS-01, CS-02, CS-03, DA-13, DA-15 |
| DOC-DSN-73 | docs/exams/cosmetic/design/COSMETIC_TEXTBOOK_SUPPLEMENTATION_PLAN.md | AI-24, BP-15, CS-01, CS-02, CS-03, DA-13, DA-15 |
| DOC-DSN-74 | docs/exams/distmgr2/design/DISTMGR2_TEXTBOOK_SUPPLEMENTATION_PLAN.md | AI-24, BP-15, CS-01, CS-02, CS-03, DA-13, DA-15 |
| DOC-DSN-75 | docs/exams/distmgr3/design/DISTMGR3_TEXTBOOK_SUPPLEMENTATION_PLAN.md | AI-24, BP-15, CS-01, CS-02, CS-03, DA-13, DA-15 |
| DOC-DSN-76 | docs/exams/eleceng/design/ELECENG_TEXTBOOK_SUPPLEMENTATION_PLAN.md | AI-24, BP-15, CS-01, CS-02, CS-03, DA-13, DA-15 |
| DOC-DSN-77 | docs/exams/elecindeng/design/ELECINDENG_TEXTBOOK_SUPPLEMENTATION_PLAN.md | AI-24, BP-15, CS-01, CS-02, CS-03, DA-13, DA-15 |
| DOC-DSN-78 | docs/exams/fireelec/design/FIREELEC_TEXTBOOK_SUPPLEMENTATION_PLAN.md | AI-24, BP-15, CS-01, CS-02, CS-03, DA-13, DA-15 |
| DOC-DSN-79 | docs/exams/hairdresser/design/HAIRDRESSER_TEXTBOOK_SUPPLEMENTATION_PLAN.md | AI-24, BP-15, CS-01, CS-02, CS-03, DA-13, DA-15 |
| DOC-DSN-80 | docs/exams/hazmat/design/HAZMAT_TEXTBOOK_SUPPLEMENTATION_PLAN.md | AI-24, BP-15, CS-01, CS-02, CS-03, DA-13, DA-15 |
| DOC-DSN-81 | docs/exams/indsafe/design/INDSAFE_TEXTBOOK_SUPPLEMENTATION_PLAN.md | AI-24, BP-15, CS-01, CS-02, CS-03, DA-13, DA-15 |
| DOC-DSN-82 | docs/exams/indsafeind/design/INDSAFEIND_TEXTBOOK_SUPPLEMENTATION_PLAN.md | AI-24, BP-15, CS-01, CS-02, CS-03, DA-13, DA-15 |
| DOC-DSN-83 | docs/exams/insadj/design/INSADJ_TEXTBOOK_SUPPLEMENTATION_PLAN.md | AI-24, BP-15, CS-01, CS-02, CS-03, DA-13, DA-15 |
| DOC-DSN-84 | docs/exams/iteng/design/ITENG_TEXTBOOK_SUPPLEMENTATION_PLAN.md | AI-24, BP-15, CS-01, CS-02, CS-03, DA-13, DA-15 |
| DOC-DSN-85 | docs/exams/itindeng/design/ITINDENG_TEXTBOOK_SUPPLEMENTATION_PLAN.md | AI-24, BP-15, CS-01, CS-02, CS-03, DA-13, DA-15 |
| DOC-DSN-86 | docs/exams/labor/design/LABOR_TEXTBOOK_SUPPLEMENTATION_PLAN.md | AI-24, BP-15, CS-01, CS-02, CS-03, DA-13, DA-15 |
| DOC-DSN-87 | docs/exams/lossadj/design/LOSSADJ_TEXTBOOK_SUPPLEMENTATION_PLAN.md | AI-24, BP-15, CS-01, CS-02, CS-03, DA-13, DA-15 |
| DOC-DSN-88 | docs/exams/skincare/design/SKINCARE_TEXTBOOK_SUPPLEMENTATION_PLAN.md | AI-24, BP-15, CS-01, CS-02, CS-03, DA-13, DA-15 |
| DOC-DSN-91 | docs/dev/design/CITATION_LINE_GATE_IMPROVEMENT.md | CS-01, RR-01, RR-02, RR-03, RR-04, RR-05, RR-06, RR-07, RR-08, RR-09, RR-10, RR-11, RR-12, RR-13, RR-14, RR-15, RR-16 |
| DOC-IDX-01 | docs/README.md | — |
| DOC-IDX-02 | docs/exams/cosmetic/README.md | — |
| DOC-IDX-03 | docs/assets/README.md | — |
| DOC-IDX-04 | docs/exams/carework/README.md | — |
| DOC-IDX-05 | docs/exams/skincare/README.md | — |
| DOC-PPL-01 | ref-pipeline/README.md | AO-01, AO-02, AO-03, AO-04, AO-05, BP-01, BP-02, BP-03, BP-04, BP-05, BP-06, BP-07, BP-08, CS-01, CS-02, CS-03, CS-04, CS-05, CS-06, CS-07, CS-08, CS-09, CS-10 |
| DOC-PPL-02 | ref-pipeline/audiobook/README.md | AO-01, AO-02, AO-03, AO-04, AO-05 |
| DOC-PPL-03 | ref-pipeline/audiobook/AUDIOBOOK_SUMMARY.md | AO-01, AO-02, AO-03, AO-04, AO-05 |
| DOC-PPL-04 | ref-pipeline/tests/fixtures/probe.md | — |
| DOC-RBK-01 | docs/dev/runbooks/AUDIO_HOSTING_GUIDE.md | AO-01, AO-02, AO-03, AO-04, AO-05, P-01, P-02, P-03, P-04, P-04a, P-05, P-06, P-07, P-08, P-09, P-10, P-11, P-12, P-13, P-14, P-15, P-16, P-17, P-18, P-19, P-20 |
| DOC-RBK-02 | docs/dev/runbooks/COMBO_GENERATION_GUIDE.md | BP-01, BP-02, BP-03, BP-04, BP-05, BP-06, BP-07, BP-08, BP-09, BP-10, BP-11, BP-12, BP-13, BP-14, BP-15, DR-02, DR-03, DR-04, DR-05, DR-06, DR-07 |
| DOC-RBK-03 | docs/dev/runbooks/CONTENT_WORKFLOW.md | BP-01, BP-02, BP-03, BP-04, BP-05, BP-06, BP-07, BP-08, CS-01, CS-02, CS-03, CS-04, CS-05, CS-06, CS-07, CS-08, CS-09, CS-10, DA-01, DA-02, DA-03, DA-04, DA-05, DA-06, DA-07, DA-08, DA-09 |
| DOC-RBK-04 | docs/dev/runbooks/DEPLOYMENT_GUIDE.md | C-01, C-02, C-03, C-04, C-05, P-01, P-02, P-03, P-04, P-05, P-06, P-07, P-08, P-09, P-10, P-11, P-12, P-13 |
| DOC-RBK-05 | docs/dev/runbooks/MULTI_MACHINE_SETUP.md | — |
| DOC-RBK-06 | docs/dev/runbooks/Supabase_Custom_SMTP_MagicLink_OTP_설정가이드.md | AU-02, AU-03, AU-04 |
| DOC-RBK-07 | docs/dev/runbooks/TEXTBOOK_AUTHORING_GUIDE.md | BP-15, CE-01, CE-02, CE-03, CE-04, CE-05, CS-01, CS-02, CS-03, CS-04, CS-05, CS-06, CS-07, CS-08, CS-09, CS-10, CS-11, CS-14, ST-01, ST-02, ST-03, ST-04, ST-05, ST-06, ST-07, TR-01, TR-02, TR-03, TR-04, TR-05, TR-06, TR-07, TR-08, TR-09, TR-10, TR-11, TR-12, TR-13, TR-14, TR-15, TR-16, TR-16a, TR-17, TR-18, TR-19, TR-20, TR-21, TR-22, TR-23, TR-24, TR-25, TR-26, TR-27, TR-28, TR-30, TR-31, TR-32 |
| DOC-RBK-08 | docs/dev/runbooks/TEXTBOOK_REPLACEMENT_RUNBOOK.md | BP-01, BP-02, BP-03, BP-04, BP-05, BP-06, BP-07, BP-08, CS-01, CS-02, CS-03, CS-04, CS-05, CS-06, CS-07, CS-08, CS-09, CS-10, DA-01, ID-01, ID-02, ID-03, ID-04, P-14, TS-15, TS-16, TS-17, TS-18 |
| DOC-RBK-09 | docs/dev/runbooks/VERIFY_DEPLOY_PIPELINE.md | BP-01, BP-02, BP-03, BP-04, BP-05, BP-06, BP-07, BP-08, P-13 |
| DOC-RBK-10 | docs/dev/runbooks/NEW_EXAM_RUNBOOK.md | BP-09, DA-11, DA-12, ES-01 |
| DOC-RBK-11 | docs/dev/runbooks/UIUX_VERIFY_RUNBOOK.md | UX-VFY-01, UX-VFY-02, UX-VFY-03, UX-VFY-04, UX-VFY-05 |
| DOC-RBK-12 | docs/dev/runbooks/REF_PDF_EXTERNALIZATION.md | RR-13 |
| DOC-RBK-13 | docs/dev/runbooks/STORY_PATCH_GUIDE.md | BP-10, BP-11, BP-12, ST-01, ST-02, ST-03, ST-04, ST-05, ST-06, ST-07, TS-10 |
| DOC-RBK-14 | docs/dev/runbooks/WHEN_THINGS_BREAK.md | — |
| DOC-RBK-15 | docs/dev/runbooks/INCIDENT_2026-10-17_SUPABASE_PAUSE.md | AU-01, AU-02, AU-03, AU-04, AU-05, AU-06, AU-07, AU-08 |
| DOC-RBK-16 | docs/dev/runbooks/PILOT_EXAM_PROMOTION.md | AI-01, AI-02, AI-03, AI-04, AI-05, AI-06, AI-07, AI-08, AI-09, AI-10, AI-11, AI-12, AI-13, AI-14, AI-15, AI-16, AI-17, AI-18, AI-19, AI-20, AI-21, AI-22, AI-23, DA-15, ES-01, ES-02, ES-03, ES-04, ES-05, ES-06, ES-07 |
| DOC-RBK-17 | docs/dev/runbooks/DISCORD_ADMIN.md | AD-10, AD-11, FB-08 |
| DOC-RBK-18 | docs/dev/runbooks/DISCORD_COMMUNITY_SETUP.md | AD-10, ES-08 |
| DOC-RBK-19 | docs/dev/runbooks/CONTENT_PIPELINE_SPEC.md | — |
| DOC-RBK-20 | docs/dev/runbooks/GATE_TROUBLESHOOTING.md | DA-15, ID-05, P-07 |
| DOC-RBK-21 | docs/dev/runbooks/LFS_MIGRATION.md | — |
| DOC-RBK-22 | docs/dev/runbooks/STORY_TYPE_DESIGN_GUIDE.md | BP-10, BP-11, BP-12, ST-01, ST-02, ST-03, ST-04, ST-05, ST-06, ST-07 |
| DOC-RBK-23 | docs/dev/runbooks/E2E_TEST_SUPABASE.md | — |
| DOC-RBK-24 | docs/dev/runbooks/FACILITY_DATA_OPS.md | AD-06, CO-16 |
| DOC-RBK-25 | docs/dev/runbooks/REF_IMG_EXTERNALIZATION.md | CS-03, P-02, RR-13 |
| DOC-REF-01 | docs/dev/reference/COMBO_STUDY_STRATEGY.md | DR-02, DR-03, DR-04, DR-05, DR-06, DR-07, Q-01, Q-02, Q-03, Q-04, Q-05, Q-06, Q-07, Q-08, Q-09, Q-10, Q-11, Q-12 |
| DOC-REF-02 | docs/dev/reference/DEV_ENVIRONMENT.md | — |
| DOC-REF-03 | docs/dev/reference/FLASHCARD_LOGIC.md | F-01, F-02, F-03, F-04, F-05, F-06, F-07, F-08, F-09, F-10, ID-01, ID-02, ID-03, ID-04, TR-01 |
| DOC-REF-04 | docs/dev/reference/MD_TO_HTML_LOGIC.md | EV-01, EV-02, EV-03, EV-04, EV-05, EV-06, EV-07, EV-08, MV-01, MV-02, MV-03, MV-04, RR-01, RR-02, RR-03, RR-04, RR-05, RR-06, RR-07, RR-08, RR-09, RR-10, RR-11, RR-12, RR-13, RR-14, RR-15, RR-16, TR-01 |
| DOC-REF-05 | docs/exams/cosmetic/reference/NUMBERING_SYSTEM.md | CS-01, CS-02, CS-03, CS-04, CS-05, CS-06, CS-07, CS-08, CS-09, CS-10, ID-01, ID-02, ID-03, ID-04, TR-01, TR-02, TR-03, TR-04, TR-05, TR-06, TR-07, TR-08, TR-09, TR-10, TR-11, TR-12, TR-13, TR-14, TR-15, TR-16, TR-16a, TR-17, TR-18, TR-19, TR-20, TR-21, TR-22, TR-23, TR-24, TR-25, TR-26, TR-27, TR-28, TR-30, TR-31, TR-32 |
| DOC-REF-06 | docs/dev/reference/TESTING.md | — |
| DOC-REF-07 | docs/exams/cosmetic/reference/TEXTBOOK_REFERENCE_MAPPING.md | CS-01, CS-02, CS-03, CS-04, CS-05, CS-06, CS-07, CS-08, CS-09, CS-10, CS-11, CS-12, CS-13, CS-14, CS-15, RR-01, RR-02, RR-03, RR-04, RR-05, RR-06, RR-07, RR-08, RR-09, RR-10, RR-11, RR-12, RR-13, RR-14, RR-15, RR-16 |
| DOC-REF-08 | docs/dev/reference/ENGINEERING_PRACTICES.md | BP-01, BP-02, BP-03, BP-04, BP-05, BP-06, BP-07, BP-08, DA-01, DA-02, DA-03, DA-04, DA-05, DA-06, DA-07, DA-08, DA-09 |
| DOC-REF-09 | docs/dev/reference/SCREEN_MAP.md | UM-01, UM-02, UM-03, UM-04, UM-05, UX-NAV-01, UX-NAV-08 |
| DOC-REF-10 | docs/dev/reference/SOFTWARE_ENGINEERING_TECHNIQUES.md | — |
| DOC-REF-11 | docs/dev/reference/PROJECT_STRUCTURE_TOUR.md | — |
| DOC-REF-12 | docs/dev/reference/CODE_READING_GUIDE.md | — |
| DOC-REF-13 | docs/dev/reference/FEATURE_MAP.md | — |
| DOC-REF-14 | docs/dev/reference/GATE_MAP.md | — |
| DOC-REF-15 | docs/dev/reference/PROJECT_METRICS.md | — |
| DOC-REF-16 | docs/dev/reference/PROJECT_OVERVIEW.md | — |
| DOC-REF-17 | docs/dev/reference/TOOLS_MAP.md | — |
| DOC-REF-18 | docs/dev/reference/CONVENTIONS_CHEATSHEET.md | DA-15, ID-05 |
| DOC-REF-19 | docs/dev/reference/COMMANDS.md | — |
| DOC-REF-20 | docs/dev/reference/DOCX_GENERATION.md | CO-13, CO-22, DA-24 |
| DOC-REF-21 | docs/exams/hazmat/reference/TEXTBOOK_REFERENCE_MAPPING.md | CS-01, CS-02, CS-03, CS-04, CS-05, CS-06, CS-07, CS-08, CS-09, CS-10, CS-11, CS-12, CS-13, CS-14, CS-15, RR-01, RR-02, RR-03, RR-04, RR-05, RR-06, RR-07, RR-08, RR-09, RR-10, RR-11, RR-12, RR-13, RR-14, RR-15, RR-16 |
| DOC-REF-22 | docs/dev/reference/QNET_2027_EXAM_CHANGES.md | — |
| DOC-REF-23 | docs/exams/eleceng/reference/KEC_COVERAGE_MATRIX.md | CS-01, CS-02, CS-03, RR-01, RR-02, RR-03, RR-04, RR-05, RR-06, RR-07, RR-08, RR-09, RR-10, RR-11, RR-12, RR-13, RR-14, RR-15, RR-16 |
| DOC-REF-24 | docs/exams/elecindeng/reference/KEC_COVERAGE_MATRIX.md | CS-01, CS-02, CS-03, RR-01, RR-02, RR-03, RR-04, RR-05, RR-06, RR-07, RR-08, RR-09, RR-10, RR-11, RR-12, RR-13, RR-14, RR-15, RR-16 |
| DOC-ROOT-01 | README.md | — |
| DOC-ROOT-02 | AGENTS.md | — |
| DOC-USR-01 | docs/exams/cosmetic/user/exam_strategy.md | — |
| DOC-USR-03 | docs/exams/cosmetic/user/subject1_numbers.md | ND-01 |
| DOC-USR-04 | docs/exams/cosmetic/user/subject2_numbers.md | ND-01 |
| DOC-USR-05 | docs/exams/cosmetic/user/subject3_numbers.md | ND-01 |
| DOC-USR-06 | docs/exams/cosmetic/user/subject4_numbers.md | ND-01 |
| DOC-USR-07 | docs/user/user_manual.md | MV-01, MV-02, MV-03, MV-04 |
| DOC-USR-18 | docs/user/PRIVACY_POLICY.md | AI-25, AI-26, AI-27, AI-28, AU-08, AU-09, PAY-03, PAY-04, PAY-05, PAY-06, PAY-07, UX-MET-05, UX-MET-06, UX-MET-07, UX-MET-08 |

## 부록 B — 테스트 갭 (소스 연결 있으나 테스트 @spec 미연결)

소스에 @spec이 있지만 tests/에서 참조가 없는 요구사항 9개 — 테스트 백로그 후보.

| ID | 절 | 구현 소스 |
|----|-----|-----------|
| CS-12 | 5.4 콘텐츠 구조 | tools/check/check_numbering.js |
| CS-14 | 5.4 콘텐츠 구조 | tools/sync/fix_bare_unit_math.py |
| DA-25 | 5.1 데이터 아키텍처 | tools/illustrate/capture_manual.js |
| DA-26 | 5.1 데이터 아키텍처 | tools/illustrate/capture_manual.js |
| UX-CTL-07 | 4.8 UI/UX 설계 요구사양 | css/exams/carework/care-tools.css |
| UX-FB-07 | 4.8 UI/UX 설계 요구사양 | src/views/textbook-reader.js |
| UX-FB-08 | 4.8 UI/UX 설계 요구사양 | src/views/dashboard-queue.js |
| UX-VFY-07 | 4.8 UI/UX 설계 요구사양 | tools/check/check_nav_icons.js |
| UX-VFY-08 | 4.8 UI/UX 설계 요구사양 | tools/check/check_ui_style.js |

## 부록 C — 관련 SPEC ID 헤더 누락 문서

- docs/assets/README.md
- docs/dev/business/자격시험_학습매체_경쟁분석.md
- docs/dev/runbooks/CONTENT_PIPELINE_SPEC.md
- docs/dev/runbooks/E2E_TEST_SUPABASE.md
- docs/exams/carework/business/개인정보처리_위탁계약서_초안.md
- docs/exams/carework/business/유튜브-숏츠-시리즈-제작의뢰서.md
- docs/exams/carework/business/전문가검토_의뢰서.md
- docs/exams/carework/design/CAREWORK_FACILITY_WORKSPACE.md
- docs/exams/carework/design/CAREWORK_SITE_LICENSE_DESIGN.md
- docs/exams/cosmetic/business/유튜브-숏츠-시리즈-제작의뢰서.md
- ref-pipeline/tests/fixtures/probe.md
