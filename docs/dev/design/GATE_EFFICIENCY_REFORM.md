# 게이트 효율 개혁 설계 — 검출형·신선도형·예방형 3분류와 P0 압축 + 자동 재생성 전환

> **문서 ID**: DOC-DSN-63
> **범위**: platform · 판본: none
> **관련 SPEC ID**: `GT-01~08`(신규 제안 — 본 문서 §5) · `CQ-07`(AI 산출물 게이트) · `DA-15`(시험 리터럴 하드코딩 금지 — contentind 게이트의 정본)
> **관련 문서**: DOC-REF-14 (GATE_MAP — 게이트 4층 구조 정본) · DOC-DSN-62 (프론트엔드 확장성 — 메타작업 비중 지적의 맥락)
> **작성**: 2026-12-01 · **상태**: Phase 1·2 구현 · Phase 3 관측 계측 반영(2026-12-02 — GT-01~07 구현, GT-08 부분 구현) · **성격**: 실측 감사 기반 개혁 설계안
> **결론**: **게이트 190단계의 비용은 "버그 검출"이 아니라 "신선도 복구 연쇄"에 집중 — pre-commit 자동 재생성으로 신선도형 게이트의 실패 자체를 구조적으로 소멸시키고, P0는 46→15로 압축, 우회율 19%의 docsync·testfirst는 재설계**

## 1. 배경·질의 경위

프로젝트 점검에서 "메타작업 비중이 제품 작업을 압도한다"는 진단이 나왔다 — npm 스크립트 189개·tools/ 218파일·최근 커밋의 절반 이상이 docs/chore/게이트 복구 계열. 본 문서는 이 진단을 실측 데이터로 검증하고, 게이트 체계의 구조적 개혁안을 확정한다.

감사 입력은 두 가지다 — ①`tools/state/step_runs.jsonl` 실행 텔레메트리(최근 90일 로컬, 10,481회 실행) ②git 로그(최근 3개월, 5,146커밋)의 게이트 관련 커밋 분류. 기존 `audit:gateutil`은 P2 단계만 보는데, 데이터상 비용은 P0/P1에 집중되어 있어 별도 전수 분석을 수행했다.

## 2. 실측 데이터

### 2.1 텔레메트리 (90일 로컬 실행)

| 지표 | 수치 |
|---|---|
| 총 단계 실행 | 10,481회 · 누적 7.2시간 |
| 총 실패 | 263회 (2.5%) |
| 최악 비용 게이트 | `docs:orphans` — 314회 실행 × 평균 50초 = **누적 263분(4.4시간), 실패 1회** |
| 최다 실패 게이트 | `content:datafresh` — 24% 실패율 (29/121회) |
| 실버그 검출 1위 | `content:unit` — 26% 실패율 (24/94회), 테스트 실패는 진짜 결함 신호 |
| 무실패 300회+ 게이트 | `docs:storage`(313) · `featflags`(312) · `seedkeys`(312) · `notes`(312) · `ciparity`(312) · `runbooks`(312) · `webp`(255) — 전부 0회 검출 |

### 2.2 신선도 계열 실패 집계 (90일)

| 단계 | 실패/실행 | 실패의 성격 |
|---|---|---|
| content:datafresh | 29/121 | 빌드 누락 |
| content:trace | 14/122 | TRACE 재생성 누락 |
| content:docbundles | 14/112 | 문서 번들 재생성 누락 |
| landing | 12/84 | 조립 누락 |
| html | 10/83 | 조립 누락 |
| content:embfresh | 8/110 | 임베딩 재생성 누락 |
| content:drillfresh | 4/113 | 드릴 재생성 누락 |
| **합계** | **91회+** | **전부 "재생성 까먹음" — 버그 0건** |

### 2.3 git 로그 (3개월, 5,146커밋 — 하루 평균 56.5)

| 신호 | 수치 | 해석 |
|---|---|---|
| `[no-docs]` 우회 마크 | **985회 (19%)** | docsync 게이트 사실상 무력화 |
| `[no-test]` 우회 마크 | 250회 — 그중 fix 커밋 86건 | testfirst 회피 실존 |
| 스탬프·재생성 커밋 | 스탬프 확정 464 + sw/webmanifest 언급 747 + TRACE 재생성 전용 108 + 파생물 재생성 50 | 커밋의 ~25%가 기계적 파생물 이력 |
| 배포 | 463회 (5회/일) | 배포당 스탬프 커밋 1건씩 누적 |
| 실버그 검출 언급 fix | escape 8 · assets 5 · lint 4 · parser 3 · storage 3 · specrefs 2 | XSS 이스케이프가 최고 가치 게이트 |
| e2e 플레이크·스테일 수정 언급 | 92회 | 브라우저 테스트 유지 비용 별도 존재 |

## 3. 분석 — 게이트 3분류 프레임워크

모든 게이트는 실패의 의미에 따라 세 종류로 나뉘며, 비용 구조가 근본적으로 다르다.

### ① 검출형 — 실패가 곧 버그 (건강)

`unit`(90일 24실패) · `dom` · `parser` · `escape`(3개월간 8회 검출) · `specrefs`(15%) · `refformat`(14%) · `lint` · `types` · `imports`. 실패할 때마다 실제 결함을 잡는다. **유지 — 개혁 대상 아님.**

### ② 신선도형 — 실패가 곧 순수 비용 (문제의 본체)

`datafresh` · `trace` · `docbundles` · `drillfresh` · `embfresh` · `reffresh` · `refmap` · `textbookdocs` · `html` · `landing`. 90일간 91회+ 실패했지만 **한 번도 버그를 잡은 적이 없다** — 잡는 건 "원본 편집 후 파생물 재생성 누락"이라는 프로세스 실수이고, 복구는 기계적(`fix:all`·`build:derived`)이며, 복구 커밋이 다시 다음 신선도 게이트의 입력을 바꿔 **연쇄 실패**를 일으킨다. git 로그의 재생성·스탬프 커밋 ~1,300건이 이 계열의 존재 비용이다.

핵심 통찰: **이 게이트들의 실패는 정보가 아니라 좌표 정렬 비용이다.** 원본과 파생물의 정합은 사람이 기억해서 맞추는 게 아니라 기계가 커밋 시점에 맞추는 구조로 바꾸면 게이트의 실패 자체가 소멸한다.

### ③ 예방형 — 무실패가 정상이나 신호 측정 불가

`docs:storage`(313회 무실패) · `posind`/`contentind`(각 1회) · `zlayer` · `filenames` · `domainmap` 등 정적 규약 체커. 규약이 정착돼 위반이 안 나오는 것은 성공이지만, 정착 후에도 검사 비용은 영구적이다. 실행 자체는 밀리초 단위로 싸므로 문제는 실행 비용이 아니라 **단계 수 자체의 인지·유지 비용**이다.

### 우회 게이트 — 비용은 내고 효과는 회피

`docsync`는 커밋의 19%가 `[no-docs]`로 우회되고, `testfirst`는 fix 커밋 86건이 `[no-test]`다. **우회율 19%의 차단 게이트는 없는 것보다 나쁘다** — 규칙을 무시하는 문화를 학습시키면서 비용만 청구한다. 우회가 만성화된 원인은 게이트가 넓게 잡히기 때문(사소한 코드 변경에도 문서 갱신 강제)으로 보인다.

## 4. 결정 요약

| 항목 | 결정 | 근거 |
|------|------|------|
| 신선도 10단계 | **pre-commit 훅에서 파생물 자동 재생성 + 자동 스테이징** — 유발 커밋에 산출물이 동승해 "까먹음"이 구조적으로 불가능. 게이트 자체는 CI 확인용으로 강등 | 신선도 실패 91회/분기 + 재생성 전용 커밋 소멸 — 본 개혁의 중심 (GT-01) |
| P0 46개 | **15개로 압축** — 검출 실적·장애 파괴력 기준. 규약 정적 체커·testfirst·docsync·specrefs는 P1로 | P0 과잉은 우선순위가 아니라 소음 — CI 차단은 진짜 장애 신호에 한정 (GT-02) |
| docs:orphans | **check:all에서 제외, 주간 배치로** | 4.4시간 써서 1회 검출 — 압도적 최악 비용 (GT-03) |
| testfirst·docsync | **재설계** — 차단 유지하되 대상 범위를 좁히고, 우회 통계를 주간 리포트로 공개. P1 경고 전환은 후속 판정 | 우회 19%/5% — 현 상태는 최악의 조합 (GT-04) |
| audit:gateutil | **P0/P1 전 단계로 확장 + 실패 유형 자동 분류** — "실패 후 fix 커밋"(실버그) vs "재실행 통과"(신선도 복구) 구분 | 기존 감사가 P2만 봐 비용 집중층을 놓침 (GT-05) |
| 무신호 문서 게이트 | `featflags`·`seedkeys`·`notes`·`ciparity`·`runbooks`·`webp`를 **`docs:misc` 단일 단계로 통합** | 312회 무실패 6종 — 단계 수 자체가 인지 비용 (GT-06) |
| 신규 게이트 규칙 | **one-in-one-out** — 신규 체크 단계 추가는 기존 단계 하나 제거·통합 시에만 | 게이트 190단계의 성장 억제 — 본 개혁의 재팽창 방지 (GT-07) |
| TRACE_MATRIX | git 추적 유지하되 재생성은 훅 자동화에 편입 — GT-08 1차 의존성 확인 후에도 현행 유지, 30일 운영 지표로만 전환 실익 재판정 | 108회 재생성 전용 커밋은 비용이나, 추적 해제는 열람용 진실 소스·CI 신선도·배포 드리프트 정리 경로의 재설계 비용을 발생시킴 (GT-08) |

## 5. 요구사항 (SPEC 등록 — GT-01~08)

| ID | 요구사항 | Phase |
|----|---------|-------|
| GT-01 | **파생물 자동 재생성 훅** — pre-commit이 스테이징된 파일 경로로 파생물 의존을 해석해(`push_gate.js`의 경로 태그 재사용) 필요한 build 단계만 실행하고, git 추적 중인 산출물은 같은 커밋에 자동 스테이징하며 gitignore 산출물(index.html·landing.html·data/ 등)은 로컬 신선도를 갱신. 대상: html 파셜→build:html, 교재/문제은행→build:data, SPEC·@spec·문서 헤더→build:trace, exams.json·landing 템플릿→build:landing. 재생성 실패 시 커밋 차단(현행과 동일 결과), 성공 시 신선도 게이트 입력이 항상 정합 | Phase 1 |
| GT-02 | **P0 압축 재분류** — steps.js의 P0를 15개로 압축: lint·types·imports·unit·dom·parser·diffcov·escape·mobilesafe·uistyle·secrets·storage·binary·vendor·perf·assets(16개 — 세부 조정 허용). 강등: posind·contentind·zlayer·filenames·domainmap·toolslayout·specrefs·testfirst·docsync·ci:html 등. CI의 `failFast` 차단은 P0만, P1 실패는 경고 누적 표시 | Phase 1 |
| GT-03 | **docs:orphans 주간화** — check:all·pre-commit에서 제외, `audit:weekly` 스크립트(신규 신설 — audit:doclinks·specfresh 등 저빈도 감사와 동반)로 이동. 50초 실행 비용은 유지하되 빈도를 1/300으로 | Phase 1 |
| GT-04 | **testfirst·docsync 재설계** — ①대상 범위 축소: docsync는 src/ 의미 변경(주석·공백·테스트 전용 diff는 이미 면제) 중 뷰·라우팅·저장소 계약 변경에만 발화하도록 파일 패턴 정밀화 ②우회 통계 공개: gate_bypasses.jsonl을 주간 리포트로 집계해 `[no-docs]`·`[no-test]` 상위 커밋 유형 노출 — 우회가 구조적(게이트 과민)인지 습관적(회피)인지 데이터로 판정 후 차단 등급 재결정 | Phase 2 |
| GT-05 | **audit:gateutil 확장** — P0/P1 포함 전 단계 커버 + 실패 유형 자동 분류: step_runs.jsonl의 실패 시점 이후 첫 커밋이 fix/코드 변경이면 "검출", 재실행 통과·빌드 재생성이면 "신선도 복구"로 분류해 게이트별 검출 가치를 자동 계량 — 본 문서 §2의 수동 분석을 상설화 | Phase 2 |
| GT-06 | **docs:misc 통합** — featflags·seedkeys·notes·ciparity·runbooks·webp 6종을 단일 단계로 병합(개별 체커는 유지, 래퍼가 순차 실행). 실패 시 내부 체커명을 그대로 보고해 진단성 유지 | Phase 2 |
| GT-07 | **게이트 추가 규칙 (one-in-one-out)** — steps.js에 신규 단계 등록은 기존 단계 하나의 제거·통합 커밋과 동반. AGENTS.md 작업 절차 절에 명문화 | Phase 1 |
| GT-08 | **TRACE_MATRIX 추적 정책 재평가** — GT-01 안정화 후 git 추적 해제 + CI 빌드 대조 전환의 실익 재측정. specrefs 양방향 검증 체인과의 의존 확인이 선행 조건 | Phase 3 (조건부) |

## 6. GT-01 상세 설계 — 자동 재생성 훅

### 6.1 동작 계약

```
커밋 ──► pre-commit
         ① staged 파일 경로 수집
         ② 파생 의존 해석 (경로 → build 단계 매핑)
            html/views/**·html/exams/**·index.template.html → build:html
            landing.template.html·content/exams.json        → build:landing
            content/exams/** 교재·문제은행·manifest         → build:data
            SPEC.md·@spec 태그 파일·문서 헤더               → build:trace
            (매핑 없으면 no-op — 순수 src/ 변경 등)
         ③ 필요 단계만 순차 실행 (build:data는 자체 체인 내장)
         ④ git 추적 중인 산출물은 git add → 커밋에 동승
            (index.html·landing.html·data/ 등 gitignore 산출물은 로컬만 갱신)
         ⑤ 빌드 실패 시 커밋 차단 + 오류 출력 (현행 게이트와 동일 효과)
```

### 6.2 설계 판정

| 쟁점 | 결정 | 근거 |
|------|------|------|
| 실행 시간 | datafresh 평균 4초·html 재생성 수 초 — 커밋당 수초 추가는 허용 범위. build:data 전체는 콘텐츠 편집 커밋에만 발화 | 텔레메트리상 빌드 게이트 평균 4초 |
| push_gate.js와의 관계 | **경로 태그 해석 로직을 공용 모듈로 추출해 양쪽이 재사용** — pre-push는 검증 시점(이미 정합이라 no-op 통과), pre-commit은 정합 생성 시점으로 역할 분리 | 경로 해석의 이중 유지는 drift 원인 |
| CI의 신선도 게이트 | **유지하되 P2 확인용으로** — 훅 미설치 환경(신규 클론·CI 직접 push)의 최후 방어선. 발화하면 훅 미작동 신호로 해석 | hooks 미설치는 ci:hooks가 이미 감시 |
| 임베딩 제외 | build:embeddings는 API 비용·시간이 크므로 훅 대상에서 제외 — embfresh는 기존대로 수동 빌드 + 게이트 유지 | 비용 비대칭 — 텔레메트리상 embfresh 실패는 8회뿐 |
| 커밋 분리 선호 | 파생물만 별도 커밋하고 싶은 경우를 위해 `SKIP_AUTODERIVE=1` 환경변수 우회 제공 — 단 gate_bypasses에 기록 | 강제는 새로운 우회 문화를 낳음 (GT-04의 교훈) |

### 6.3 부수 효과

- 재생성 전용 커밋(`chore: TRACE_MATRIX 재생성` 108회/분기 등) 소멸 — 유발 커밋에 동승
- pre-push의 신선도 단계가 사실상 no-op 통과로 바뀌어 푸시 시간 단축
- `fix:all` 복구 트리아지 필요 빈도 급감 — 복구 명령은 유지하되 사용 빈도로 효과를 계측(GT-05 입력)

## 7. 구현 순서·검증

| Phase | 항목 | 검증 |
|---|---|---|
| 1 | GT-01 훅 자동 재생성 · GT-02 P0 재분류 · GT-03 orphans 주간화 · GT-07 규칙 명문화 | ①훅 설치 상태에서 html 파셜 편집→커밋 경로의 build:html 실행과 로컬 index.html 갱신 확인(파일 자체는 gitignore라 커밋 미동승) ②경로 매핑 없는 커밋에서 no-op 확인 ③GATE_MAP 4층 구조표 갱신 ④`check:ci` 통과 |
| 2 | GT-04 우회 게이트 재설계 · GT-05 gateutil 확장 · GT-06 docs:misc 통합 | ①gateutil 리포트에 P0/P1 검출/복구 분류 출력 ②docs:misc 실패 시 내부 체커명 보고 확인 |
| 3 | GT-08 TRACE 정책 재평가 (조건부) | GT-01의 30일 운영 데이터 — 재생성 커밋 소멸·우회율로 판정 |

**Phase 2 구현 메모(2026-12-02)**: GT-04는 docsync 트리거를 사용자·운영 계약 표면으로 좁히고 JS/HTML/CSS 주석 전용 diff를 면제하며, `[no-docs]`·`[no-test]` 커밋 마크를 `gate_bypasses.jsonl`에 sha 중복 없이 기록한다. 차단 등급은 일단 현행(P1 경고)을 유지하고, 주간 리포트의 우회 유형 데이터가 축적된 후 재결정한다. GT-05는 `audit:gateutil`이 P0/P1/P2 전 단계 커버리지·검출/신선도 복구/미분류·우회 커밋 타입을 보고하고 `--json` 기계 판독 출력을 제공한다. 초기 기준선은 설계 등록 커밋 시점(`--until 2026-12-01T03:32:34Z`)으로 고정해 `tools/state/gate_efficiency_baseline.json`에 보존했다. GT-06은 `docs:misc`가 6개 체커를 계속 실행해 실패 체커 id를 그대로 보고한다.

**Phase 3 1차 평가 메모(2026-12-02)**: GT-08의 선행 조건인 specrefs 의존성을 확인한 결과, `check:specrefs`·`trace.js`·`build:trace`는 모두 `tools/lib/trace_scan.js`의 원천 스캔(SPEC·@spec·문서 헤더)을 직접 사용하고 `TRACE_MATRIX.md`를 입력으로 읽지 않는다. 따라서 추적 해제가 자동화된 양방향 검증 실행 체인 자체를 약화시키지는 않는다. 반면 `TRACE_MATRIX.md`의 실질 의존은 ①사람·문서가 보는 추적 진실 소스와 링크/레지스트리 ②`completeness_report`의 커버리지 집계 ③`check:trace`의 입력 해시 신선도 비교 ④deploy 파생물 드리프트 정리 경로다. 이 네 경로를 재설계하지 않고 추적 해제하면 신선 클론 문서 링크와 CI 신선도 의미가 깨진다. GT-01 가동 후 30일이 경과하지 않았으므로 추적 해제 전환은 보류하고 현행 git 추적을 유지한다. `audit:gateutil`에 GT-08 관측 절을 추가해 rollout 이후 커밋 수·TRACE 동승/재생성 전용 커밋·trace 단계 실패·autoderive 우회를 자동 집계한다. 판정 가능 시점은 2027-01-01(UTC)이며, 그때 재생성 전용 커밋이 유의미하게 남거나 autoderive 우회·trace 실패가 구조적이면 추적 해제+CI 빌드 대조를 재검토하고, 지표가 0에 수렴하면 git 추적 유지를 확정한다. 초기 관측(수 시간 표본으로 판정 근거 아님)은 Phase 2 커밋에 TRACE가 동승했고 재생성 전용 커밋·autoderive 우회·trace 실패는 0건이다.

**효과 계측**: 본 개혁의 성공 지표는 ①`[no-docs]` 비율(현 19%) ②재생성·스탬프 커밋 비율(현 ~25%) ③신선도 단계 실패 횟수(현 91회/분기) ④check:ci 월등 소요 시간. GT-05 확장이 계측 경로 — 착수 전 스냅샷을 `tools/state/`에 기준선으로 보존한다.

## 8. 비목표 (Out of Scope)

- **게이트 체계 자체의 폐기** — 검출형 게이트(unit·escape·parser 등)는 90일 데이터로 검증된 자산. 개혁은 신선도 비용과 우회 구조에 한정
- **e2e 플레이크 체계 개편** — 92회의 플레이크 수정은 별도 비용 축이나 게이트 체계와 다른 문제(브라우저 타이밍) — 별도 과제
- **빌드 파생물의 git 추적 해제 전면 전환** — 배포 산출물을 추적하는 현 구조의 장점(vercel 정적 배포 단순성·diff 감사)을 버리는 결정이라 GT-08의 조건부 검토로 유보
- **npm 스크립트 189개 정리** — 증상은 같으나 대상이 다름(스크립트는 단계가 아님). COMMANDS.md 카탈로그가 이미 진입점 역할을 하므로 우선순위 낮음
