# 📚 문서 인덱스 (Documentation Index)

> **Cosmetic Pass Master / Passmula** — 맞춤형화장품 조제관리사 스마트 학습 + 실무(Formula OS) 플랫폼
> 최종 갱신: 2026-11-13
> **문서 ID**: DOC-IDX-01
> **범위**: platform · 판본: none
> **관련 SPEC ID**: 해당 없음 (문서 인덱스·ID 레지스트리)

이 문서는 `docs/` 아래 모든 문서의 **역할 설명**과 **목적별 읽기 순서**를 제공합니다.

---

## 🧭 목적별 읽기 순서

### ① 프로젝트 전체를 처음 이해하는 경우 (신규 기여자)

> **비개발자·기획자**는 먼저 [docs/dev/reference/PROJECT_STRUCTURE_TOUR.md](dev/reference/PROJECT_STRUCTURE_TOUR.md) — 그림 중심 입문 자료.
> **초보 개발자**는 투어 다음에 [docs/dev/reference/CODE_READING_GUIDE.md](dev/reference/CODE_READING_GUIDE.md) — 부팅 시퀀스·위임 패턴·첫 변경 레시피.

```
1. README.md (루트)          — 프로젝트 소개·기능·기술 스택·폴더 구조
2. AGENTS.md (루트)          — 명령어·코드 규칙·검증 체크리스트 (작업 전 필수 · 10분 요약: reference/CONVENTIONS_CHEATSHEET.md)
3. docs/dev/reference/CODE_READING_GUIDE.md — 앱이 켜지는 순서·클릭 위임·데이터 흐름·첫 변경 레시피
4. docs/dev/ARCHITECTURE.md  — Local-First·ESM·DataLoader·SW 캐시·동기화 등 설계 결정
5. docs/dev/SPEC.md          — 구현 완료된 기능의 요구사양 명세
6. docs/dev/runbooks/CONTENT_WORKFLOW.md — 콘텐츠=SSOT, 빌드 파이프라인 개요
7. docs/dev/reference/TESTING.md       — 유닛 1190 + DOM 665 + E2E 101 테스트 구조
8. docs/dev/reference/GATE_MAP.md      — 검증 게이트 전체 지도 (훅→CI→배포 4층, 실패별 복구)
9. docs/dev/CHANGES.md       — 변경 이력 (왜 바뀌었는지의 맥락)
```

### ② 교재·문제은행·참조자료 콘텐츠를 편집하는 경우

```
1. CONTENT_WORKFLOW.md           — content/exams/<id>/ 편집 → build:data → 검증 절차
2. TEXTBOOK_AUTHORING_GUIDE.md   — 교재 MD 작성 규칙 (카드/퀴즈 추출 규칙)
3. NUMBERING_SYSTEM.md           — 교재 챕터/섹션 십진 번호체계
4. QUESTION_SCHEMA_DESIGN.md     — 문항 스키마 (단일/복수정답·OX·단답)
5. COMBO_GENERATION_GUIDE.md     — 복수정답형 드릴 문항 생성 도구 절차
6. TEXTBOOK_REFERENCE_MAPPING.md — 교재↔참조자료 매핑 규칙
7. STORY_PATCH_GUIDE.md         — 이야기형 교재 서사 패치 작성 (build:story)
```

### ③ Formula OS(실무 기능)를 이해·확장하는 경우

```
1. FORMULA_OS_WORKFLOW_DESIGN.md — 9개 조제 업무 확장 설계 (Phase A~D)
2. SPEC.md §3.18                 — 구현된 상세 요구사양
3. exams/cosmetic/report_archive/FORMULA_OS_DESIGN.md — Phase 5-A 기본 설계 (아카이브, 설계 근거 참고용)
```

### ④ 배포·환경·운영 작업

```
1. DEPLOYMENT_GUIDE.md    — Vercel 배포·CSP/캐시 정책·트러블슈팅
2. MULTI_MACHINE_SETUP.md — 새 머신에서 Git/Vercel 환경 재현
3. AUDIO_HOSTING_GUIDE.md — 오디오북 호스팅 구조
4. SUPABASE_DESIGN.md §A.7~A.8 — 계정·동기화 구조 + 대시보드 설정 요건
5. Supabase_Custom_SMTP_MagicLink_OTP_설정가이드.md — SMTP·메일 템플릿 운영 절차
```

### ⑤ 제품 전략·수익화 방향 검토

```
1. docs/exams/cosmetic/business/맞춤형화장품_조제관리사_자격증플랫폼_사업기획서.md — 플랫폼 사업기획서 v3.5 (현행 기준서)
2. SUBSCRIPTION_ROADMAP.md       — 월 구독 전환 로드맵 + Learning Pro 구현 과제 (통합본)
3. USER_FEEDBACK_DESIGN.md       — 사용자 피드백 수신 + 독자 피드백 공유 설계안 (통합본, 공유 쪽 미구현)
4. business/FORMULA_OS_경쟁전략.md          — Formula OS 경쟁 지도·차별화 축·시나리오별 대응
5. business/판매업소_인터뷰_스크립트.md      — Step 0 판매업소 인터뷰 질문·중단 기준·집계 시트
6. business/맞춤형화장품판매업소_조사_2026-09.md — 판매업소·솔루션 공급사·시장 수치·규제 동향 조사 (인터뷰 모집 자료)
7. business/유튜브_홍보동영상_제작의뢰서.md   — 홍보 영상 외주 제작 브리프 (콘티·사양·납품 기준)
```

> **전략 원전 문서 (아카이브)**: 사업기획서 v3.5가 재구성한 상위 전략 문서들은 `exams/cosmetic/report_archive/`에 보관 —
> Cosmetic Master Business Plan(구판 기획서)·PASS_TO_PRACTICE_STRATEGY(Pass→Practice 전략)·
> FEATURE_PROPOSALS(핵심 루프 제안)·PASS_CORE_LOOP_REVIEW(코드 반영도 진단)·
> EXTERNAL_REVIEW_LEARNING_PRO·PRO_MULTI_EXAM_EVALUATION. 설계 근거·결정 이력 참고용.

### ⑥ 학습자(사용자) 관점 문서

```
docs/user/user_manual.md(앱 내·공용) → 학습안내서(앱 내·시험별) → exams/cosmetic/user/exam_strategy.md → exams/cosmetic/user/subject1~4_numbers.md
```

---

## 📂 문서 구조

> **범위 체계**: `docs/dev/`는 플랫폼 공통(범위 `platform`), `docs/exams/<id>/`는 시험 종속(범위 `exam:<id>`)이다. 각 문서 헤더의 `> **범위**: … · 판본: …`가 기계 검증되는 선언 — `판본: textbook`이면 교재 교체 시 갱신 대상, `판본: refmat`이면 참조자료(법령·고시) 판본 변경 시 갱신 대상. 교재 교체 런북이 이 선언으로 영향 문서를 자동 조회하고(`docs/dev/runbooks/TEXTBOOK_REPLACEMENT_RUNBOOK.md`), `check:textbookdocs`가 교재 커밋 이후 미갱신 `판본: textbook` 문서를 게이트한다. 기준 판본 라벨은 `content/exams/<id>/manifest.json`의 `textbookEdition`이 선언(check:manifest 필수, 앱 개정 안내 배너 P-14의 트리거). `content/exams/<id>/docs/` 앱 내 문서도 같은 헤더 대상이며, `ref_md/`·`교재/*.md`는 판본이 파일명·변환 파이프라인에 내재화돼 헤더 대상에서 제외된다.

```
docs/
├── README.md                    ← 본 파일 (문서 인덱스 + 읽기 순서)
├── DOC_CONVENTIONS.md           ← 문서 규약 정본 — 분류·명칭·배치·헤더·ID·생명주기 (DOC-DEV-08)
├── CODE_CONVENTIONS.md          ← 코드 규약 정본 — 파일 계층·명칭·금지 패턴·추적성 (DOC-DEV-09)
├── dev/                         ← 플랫폼 공통 개발 문서 (119개)
│   ├── 수위 문서 (6개)         ← ARCHITECTURE·SPEC·CHANGES·TRACE_MATRIX·COMPLEXITY_BACKLOG·UIUX_외주전달_패키지
│   ├── adr/                   ← 아키텍처 결정 기록 (20개 — README + ADR 19건)
│   ├── runbooks/              ← 실행 절차·운영 런북 (25개)
│   ├── design/                ← 설계·계획·평가 문서 (44개)
│   ├── reference/             ← 명세·로직·참조 문서 (19개 + images/)
│   └── evals/                 ← 프로젝트 평가 보고서 아카이브 (4개 — §9 스냅샷 이력)
├── user/                      ← 앱 공용 사용자 문서 (2개 — 사용자 매뉴얼·개인정보처리방침 + images/ — 런타임 fetch·배포 대상)
└── exams/<id>/                  ← 시험 종속 문서 — docs/exams/admagent/ (1개) · docs/exams/appraisal/ (1개) · docs/exams/broker/ (1개) · docs/exams/carework/ (12개) · docs/exams/compapp1/ (1개) · docs/exams/compapp2/ (1개) · docs/exams/conssafe/ (1개) · docs/exams/cosmetic/ (32개) · docs/exams/distmgr2/ (1개) · docs/exams/distmgr3/ (1개) · docs/exams/eleceng/ (2개) · docs/exams/elecindeng/ (2개) · docs/exams/fireelec/ (1개) · docs/exams/hairdresser/ (1개) · docs/exams/hazmat/ (3개) · docs/exams/indsafe/ (1개) · docs/exams/indsafeind/ (1개) · docs/exams/insadj/ (1개) · docs/exams/iteng/ (1개) · docs/exams/itindeng/ (1개) · docs/exams/labor/ (1개) · docs/exams/lossadj/ (1개) · docs/exams/skincare/ (3개)
    ├── README.md              ← 시험별 문서 인덱스
    ├── user/                  ← 학습자 문서 (5개)
    ├── business/              ← 사업 기획·시장 조사·마케팅 문서 (cosmetic 6개 · carework 6개 · skincare 1개)
    ├── design/                ← 시험 종속 설계 문서 (교재 보강 계획 전 팩 + cosmetic 5개 — Formula OS 계열 · carework 4개 · hazmat 1개)
    ├── reference/             ← 교재 종속 참조 문서 (2개 — 번호체계·참조매핑)
    ├── report_archive/        ← 시점 스냅샷 보고서 + 대체된 전략 원전 (11개)
    └── ingredients_audit_제2026-19호.md  ← 고시 대조 리포트 (판본: refmat)
```

### 🗂️ 문서 분류·배치 규칙

문서가 `dev/`와 `exams/<id>/` 양쪽에 나뉘어 있는 것은 **의도된 도메인 격리**다 — 플랫폼 공통은 `docs/dev/`, 시험 종속은 `docs/exams/<id>/`(DA-13). 버킷별 판정 기준·판정 순서·명칭 규약의 정본은 **[DOC_CONVENTIONS.md](DOC_CONVENTIONS.md)** — 요약: `design/`=설계 의도(설계안·가이드·계획·흐름 명세) / `reference/`=현행 기술 명세 / `runbooks/`=실행 절차 / `adr/`=결정 기록 / `report_archive/`=앱 런타임·콘텐츠 미참조 스냅샷·대체된 원전 / 시험 루트=분류 예외 / `content/exams/<id>/docs/`=앱 번들 문서.

---

## 🔧 개발 문서 (docs/dev/)

### 아키텍처·명세

| 문서 | 설명 |
|------|------|
| [ARCHITECTURE.md](dev/ARCHITECTURE.md) | 시스템 아키텍처·설계 철학 — Local-First + 선택적 클라우드, ESM 구조, 데이터 흐름, PWA/SW 전략, 계정·동기화, UI 모드, Formula OS, 배포 파이프라인, 구현 레시피, 강건성 가이드라인 |
| [DOC_CONVENTIONS.md](DOC_CONVENTIONS.md) | 문서 규약 정본 — 분류·명칭·배치·헤더·ID·생명주기 규약 + 게이트 매핑 (DOC-DEV-08) |
| [CODE_CONVENTIONS.md](CODE_CONVENTIONS.md) | 코드 규약 정본 — 파일 계층·명칭·금지 패턴·저장소/UI/추적성 규약 + 규약→게이트 매핑 (DOC-DEV-09) |
| [SPEC.md](dev/SPEC.md) | 요구사양 명세서 — 구현된 기능을 역공학해 정리 (현행 기준서) |
| [자격시험_학습매체_경쟁분석.md](dev/business/자격시험_학습매체_경쟁분석.md) | 전 팩 공통 — 교재·인강·CBT 매체별 약점 분석 + 구현 현황 대조(부록 A 갭 4개) (DOC-BIZ-13) |
| [TRACE_MATRIX.md](dev/TRACE_MATRIX.md) | SPEC↔코드 추적 매트릭스 — 요구사항별 @spec 태그·테스트·문서 매핑 (자동 생성 — `npm run build:trace`) |
| [COMPLEXITY_BACKLOG.md](dev/COMPLEXITY_BACKLOG.md) | 순환복잡도 상위 함수 분해 백로그 — 임계 초과 함수 목록·분해 순서 (⚙️ 생성물 — `node tools/check/check_complexity.js --report`) (DOC-DEV-14) |
| [AI_COACH_DESIGN.md](dev/design/AI_COACH_DESIGN.md) | AI 코치 설계 — 서버측 Gemini 런타임 학습 기능·ai-proxy·ai_usage 계측 (DOC-DSN-40) |
| [adr/](dev/adr/README.md) | 아키텍처 결정 기록 — 대안 검토·트레이드오프 등 결정의 "왜" 보존 (색인 README + ADR 18건) |
| [MULTI_EXAM_DB_DESIGN.md](dev/design/MULTI_EXAM_DB_DESIGN.md) | 멀티시험 확장 설계 — 법령DB·지식DB의 시험 비종속 일반화 (Phase A~C 구현 완료) |
| [LEARNING_ALGORITHM_DESIGN.md](dev/design/LEARNING_ALGORITHM_DESIGN.md) | 학습 알고리즘 통합본 — FSRS-4.5·FSRS-6 업그레이드·시험일 목표 R·due 클램프·지식 추적 (DOC-DSN-32, 구 DSN-17·26~29 통합) |
| [SEMANTIC_EMBEDDING_DESIGN.md](dev/design/SEMANTIC_EMBEDDING_DESIGN.md) | 빌드타임 문장 임베딩 → int8 정적 번들 — 유사 진술·이웃 인덱스 인프라 + 오답 원인 자동 분류 설계 (DOC-DSN-18, 구 DSN-19 통합) |
| [VENDOR_MANAGEMENT_DESIGN.md](dev/design/VENDOR_MANAGEMENT_DESIGN.md) | vendor/ 자산 거버넌스 — 매니페스트·해시/버전 무결성 게이트·주기 신선도 워크플로 (DOC-DSN-20, BP-13) |
| [LEARNING_UX_SIMPLIFICATION_DESIGN.md](dev/design/LEARNING_UX_SIMPLIFICATION_DESIGN.md) | 학습 표면 단순화 통합본 — Phase 0 "오늘 할 일" 큐·Phase 1 복습 허브·Phase 1.5 훈련소 재편·Phase 2 계측+유보 트리거 (DOC-DSN-21, 구 DSN-22~24 통합) |
| [PROJECT_OVERVIEW.md](dev/reference/PROJECT_OVERVIEW.md) | 프로젝트 개요 — 한 장 요약 (무엇을 하는가·멀티시험 구조·기술 원칙·품질 게이트·배포·문서 지도) (DOC-REF-16) |
| [PROJECT_STRUCTURE_TOUR.md](dev/reference/PROJECT_STRUCTURE_TOUR.md) | 프로젝트 구조 투어 — 비개발자·기획자용 그림 중심 입문 (폴더 지도·데이터 파이프라인·멀티시험·품질 관문·용어 풀이) |
| [CODE_READING_GUIDE.md](dev/reference/CODE_READING_GUIDE.md) | 코드 읽기 가이드 — 초보 개발자용 부팅 시퀀스·data-click 위임·저장소 2계층·첫 변경 레시피·게이트 치트시트 |
| [FEATURE_MAP.md](dev/reference/FEATURE_MAP.md) | 기능→소스 지도 — "이 기능을 바꾸려면 어느 파일" 조회표 (도메인별 핵심 소스·관련 테스트·SPEC 접두사) |
| [CONVENTIONS_CHEATSHEET.md](dev/reference/CONVENTIONS_CHEATSHEET.md) | 규약 치트시트 — 기여자·에이전트 10분 요약 (불변식·명령·커밋 규약·우회 — AGENTS.md 압축본) (DOC-REF-18) |

### UI/UX 명세·검증

UI/UX 작업의 문서 계열 — 역할 분담과 읽기 순서는 "무엇을(SPEC ID) → 어떤 화면(SCREEN_MAP) → 어떤 흐름(USER_FLOW) → 기기별 배치(SPEC §4.10) → 어떻게 검증(UIUX_VERIFY_RUNBOOK)" 순이다. **요구사항 ID의 원천은 SPEC.md만** — 나머지 문서는 뷰·계약·절차이며 새 ID를 만들지 않는다.

| 문서 | 역할 | 언제 보는가 |
|------|------|------|
| [SPEC.md](dev/SPEC.md) §4.5~4.9 | 요구사항 ID 원천 (A-·R-·TH-·UX-·UX-VFY-) | 요구사항 추가·변경 시 먼저 |
| [SCREEN_MAP.md](dev/reference/SCREEN_MAP.md) | 화면 지도 — 13개 뷰의 view id ↔ 파셜 ↔ URL 해시 ↔ 내비 위치 ↔ SPEC § 매핑 | "이 화면은 어느 SPEC 섹션인가" 탐색 |
| [USER_FLOW.md](dev/design/USER_FLOW.md) | 사용자 흐름 명세 — 기동/학습 루프/리더/모의고사/Formula OS/시험 전환/모드 전환의 진입·분기·종료 조건 계약 | 화면 간 전환·상태 분기 작업 |
| [SPEC.md](dev/SPEC.md) §4.10 | 기기별 UI/UX 계약 — 브레이크포인트 대역·화면별 모바일/태블릿/PC 배치 매트릭스·대역별 공통 규칙·미구현 제안 백로그·검수 뷰포트 | 기기별 레이아웃·입력·PWA 동작 정의 |
| [UIUX_DESIGN_GUIDE.md](dev/design/UIUX_DESIGN_GUIDE.md) | UI/UX 설계 가이드 — 국제 표준(WCAG·APG·HIG·Material·Nielsen·ISO 9241) 기반 표면 모델·기능 버튼 노출(정본) 규약·규약↔게이트 매핑 (DOC-DSN-25) | UI 요소 배치·노출 원칙 판단 시 |
| [LEARNING_ALGORITHM_DESIGN.md](dev/design/LEARNING_ALGORITHM_DESIGN.md) | 학습 알고리즘 통합본 — FSRS 스케줄링·시험일 최적화(목표 R·due 클램프)·지식 추적 (DOC-DSN-32, 구 DSN-17·26~29 통합) | 스케줄 엔진·시험일 정책·숙달도 추정 판단 시 |
| [ADMIN_DESIGN.md](dev/design/ADMIN_DESIGN.md) | 관리자 콘솔 설계 — app_metadata 권한 모델·관리자 RLS·피드백 인박스·사용자 관리·운영 CLI, Phase 1(CLI)→2(인앱 #/admin) 점진 도입 (DOC-DSN-30, 설계안) | 운영 표면·사용자 관리 기능 판단 시 |
| [UIUX_VERIFY_RUNBOOK.md](dev/runbooks/UIUX_VERIFY_RUNBOOK.md) | UI/UX 검증 런북 — TRACE 체계 단계별 확인 (SPEC 선행 → @spec 연결 → E2E 실측 → 배포·실기기 확인) | UI/UX 변경 검증·배포 절차 |
| [UIUX_외주전달_패키지.md](dev/UIUX_외주전달_패키지.md) | 외주 인도용 추출본 — 위 계열 문서를 프로젝트 중립화해 단일 파일로 묶은 패키지 (수주사 요구사양·산출물 의무·검수 기준) | 외주 개발 발주 시 단독 인도 |
| [DEV_ENVIRONMENT.md](dev/reference/DEV_ENVIRONMENT.md) | 개발환경 요구사양 — Node/Python/CLI 도구 버전, 최초 설정 절차, 검증·빌드·배포 명령 |
| [SUPABASE_DESIGN.md](dev/design/SUPABASE_DESIGN.md) | Supabase 계정·클라우드 동기화·Pro 권한 설계 — Phase 1~2 구현 완료, URL/PWA 동일 로그인 UX + Firebase 이관 대안 설계 (구 DSN-31 통합) |
| [FLASHCARD_LOGIC.md](dev/reference/FLASHCARD_LOGIC.md) | 플래시카드 생성·난이도·필터·SM-2 간격 반복 로직 |
| [MD_TO_HTML_LOGIC.md](dev/reference/MD_TO_HTML_LOGIC.md) | MD→HTML 변환 로직 — 런타임 파서(manual-viewer)와 빌드 파이프라인 |
| [DOCX_GENERATION.md](dev/reference/DOCX_GENERATION.md) | Word(.docx) 생성 + 워터마크 파이프라인 — 무의존 OOXML·MD 서브셋·워터마크 앵커 설계·1장 원칙·시험 팩 적용 레시피·검증 절차 (DOC-REF-20) |

### 콘텐츠 파이프라인

| 문서 | 설명 |
|------|------|
| [NEW_EXAM_RUNBOOK.md](dev/runbooks/NEW_EXAM_RUNBOOK.md) | 새 시험 추가 런북 — scaffold:exam 스캐폴딩 → 콘텐츠·기능 플래그 선언 → 빌드·검증 → 배포, 체크리스트 |
| [PILOT_EXAM_PROMOTION.md](dev/runbooks/PILOT_EXAM_PROMOTION.md) | 파일럿 시험 승격 계획 — 등록 4개 팩(lossadj·insadj·indsafe·admagent) 현황·잔여 작업·승격 절차 트래커 (DOC-RBK-16) |
| [CONTENT_WORKFLOW.md](dev/runbooks/CONTENT_WORKFLOW.md) | 콘텐츠 변경 표준 절차 — `content/`=SSOT, `build:data` 파이프라인, 검증 명령 |
| [TEXTBOOK_REPLACEMENT_RUNBOOK.md](dev/runbooks/TEXTBOOK_REPLACEMENT_RUNBOOK.md) | 교재 교체 작업 순서도 — 준비→교체→빌드→인용→이관→파생물→배포·롤백 단일 런북 |
| [ref-pipeline/README.md](../ref-pipeline/README.md) | 교재·참조자료 변환 도구 — PDF→MD, MD→HTML, 오디오북 TTS, 법령 검증 (독립 실행) |
| [TEXTBOOK_AUTHORING_GUIDE.md](dev/runbooks/TEXTBOOK_AUTHORING_GUIDE.md) | 교재 Markdown 작성 지침 — 카드/퀴즈 추출 규칙, manifest.json, 빌드 검증 |
| [AI_AUTHORING_DESIGN.md](dev/design/AI_AUTHORING_DESIGN.md) | AI 제작 지원 설계 — LLM 문제·해설 초안 생성 도구, 근거 강제·기존 감사 게이트 연동 (DOC-DSN-33, 설계안) |
| [CONTENT_SAFETY_DESIGN.md](dev/design/CONTENT_SAFETY_DESIGN.md) | AI 콘텐츠 신뢰성 안전장치 설계 — AI 잔재 패턴 게이트·LLM 팩트체크·프로비넌스·zero-tolerance (DOC-DSN-57, 설계안) |
| [STORY_PATCH_GUIDE.md](dev/runbooks/STORY_PATCH_GUIDE.md) | 이야기형 교재 서사 패치 작성 — 슬롯 마커·지시어 문법 (`*_이야기형.md`는 `build:story` 생성물, 직접 편집 금지) |
| [STORY_TYPE_DESIGN_GUIDE.md](dev/runbooks/STORY_TYPE_DESIGN_GUIDE.md) | 이야기형 교재 서사 유형 설계 — 시험 유형별 서사 선정·캐릭터·구조 (DOC-RBK-22) |
| [CONTENT_PIPELINE_SPEC.md](dev/runbooks/CONTENT_PIPELINE_SPEC.md) | 콘텐츠 파이프라인 규약 — 자료수집 → 참조자료 → 문제은행·교재 전체 경로·단계별 파일·선언·게이트 (DOC-RBK-19) |
| [QNET_2027_EXAM_CHANGES.md](dev/reference/QNET_2027_EXAM_CHANGES.md) | Q-Net 2027년 공지 정리 — 검정시행계획 일정표·2027.1.1 종목 개편·팩별 영향 (DOC-REF-22) |
| [NUMBERING_SYSTEM.md](exams/cosmetic/reference/NUMBERING_SYSTEM.md) | 교재 챕터/섹션 십진 번호체계 |
| [QUESTION_SCHEMA_DESIGN.md](dev/design/QUESTION_SCHEMA_DESIGN.md) | 문항 데이터 스키마 — 복수정답형의 "진술 단위 O/X → 조합 도출" 구조 |
| [COMBO_GENERATION_GUIDE.md](dev/runbooks/COMBO_GENERATION_GUIDE.md) | 복수정답형 드릴 생성 도구 — `build_combo_drills.js` + `ref_statements.js` |
| [TEXTBOOK_REFERENCE_MAPPING.md](exams/cosmetic/reference/TEXTBOOK_REFERENCE_MAPPING.md) | 교재 챕터/섹션 ↔ 참조자료 파일 매핑 정의 (cosmetic) |
| [TEXTBOOK_REFERENCE_MAPPING.md](exams/hazmat/reference/TEXTBOOK_REFERENCE_MAPPING.md) | 교재 챕터/섹션 ↔ 참조자료 파일 매핑 정의 (hazmat) (DOC-REF-21) |
| [KEC_COVERAGE_MATRIX.md](exams/eleceng/reference/KEC_COVERAGE_MATRIX.md) | KEC 조문·수치 ↔ 5과목 교재 반영 ↔ 문제은행 출제 커버리지 매트릭스 (eleceng) (DOC-REF-23) |
| [KEC_COVERAGE_MATRIX.md](exams/elecindeng/reference/KEC_COVERAGE_MATRIX.md) | KEC 조문·수치 ↔ 5과목 교재 반영 ↔ 문제은행 출제 커버리지 매트릭스 (elecindeng) (DOC-REF-24) |
| [COMBO_STUDY_STRATEGY.md](dev/reference/COMBO_STUDY_STRATEGY.md) | 복수정답형 학습 전략 — 진술 원자 단위 학습법, 전략→기능 매핑 (코드 주석에서 참조) |
| [ENGINEERING_PRACTICES.md](dev/reference/ENGINEERING_PRACTICES.md) | 소프트웨어 공학 요소 — SSOT, 신선도 게이트, 추적성, 다층 검증, 결정성 빌드 등 |
| [SOFTWARE_ENGINEERING_TECHNIQUES.md](dev/reference/SOFTWARE_ENGINEERING_TECHNIQUES.md) | 적용 공학 기법 카탈로그 — PBT·변이 테스트·성능 예산·ADR·도메인 경계·오류 텔레메트리 포함 전 기법 색인 |
| [PROJECT_METRICS.md](dev/reference/PROJECT_METRICS.md) | 프로젝트 평가지표 — 5버킷 범용 프레임워크·해석 함정·평가 프로세스·이 저장소 측정 소스·실측 사례 |
| [evals/EVAL_BASELINE_2026-10-14.md](dev/evals/EVAL_BASELINE_2026-10-14.md) | 프로젝트 평가 기준선 스냅샷 — §9 첫 측정 아카이브 (DOC-DEV-10) |
| [evals/EVAL_2026-10-16.md](dev/evals/EVAL_2026-10-16.md) | 프로젝트 평가 보고서 — 2026-10-16 재측정 (DOC-DEV-11) |
| [evals/EVAL_2026-10-16_2.md](dev/evals/EVAL_2026-10-16_2.md) | 프로젝트 평가 보고서 — 2026-10-16 2차 재측정 (DOC-DEV-12) |
| [evals/EVAL_2026-10-30.md](dev/evals/EVAL_2026-10-30.md) | 프로젝트 평가 보고서 — 2026-10-30 재측정 (DOC-DEV-13) |
| [ingredients_audit_제2026-19호.md](exams/cosmetic/ingredients_audit_제2026-19호.md) | 원료 DB ↔ 고시 제2026-19호 별표1·별표2 전수 대조 리포트 — 오류 정정·누락 추가·반영 결과 (`ref-pipeline/compare_ingredients_official.py`) |

### Formula OS (실무)

| 문서 | 설명 |
|------|------|
| [FORMULA_OS_WORKFLOW_DESIGN.md](exams/cosmetic/design/FORMULA_OS_WORKFLOW_DESIGN.md) | 조제관리사 9개 업무 전체 커버리지 — 고객·배치·원료장부·법규 (Phase A~D 구현 완료). Phase 5-A 기본 설계는 `docs/exams/cosmetic/report_archive/FORMULA_OS_DESIGN.md` |
| [PRODUCT_DB_DESIGN.md](exams/cosmetic/design/PRODUCT_DB_DESIGN.md) | 기성품 전성분 DB 설계 — 개인 기성품 DB 구축·교차 분석 (FO-37~40 + 보완, 구현 완료) |
| [PRODUCT_VISION_DESIGN.md](exams/cosmetic/design/PRODUCT_VISION_DESIGN.md) | 기성품 사진 인식 등록 — Gemini Flash BYOK·멀티샷 전성분 추출 (FO-41~43, 구현 완료) |
| [AUDIT_REPORT_DESIGN.md](exams/cosmetic/design/AUDIT_REPORT_DESIGN.md) | 종합 규정 점검 보고서 — 체크리스트·표시사항·광고 점검·포뮬러 검증 통합 출력 (FO-56, 구현 완료) |
| [PRACTICAL_TOOLS_DESIGN.md](exams/cosmetic/design/PRACTICAL_TOOLS_DESIGN.md) | 실무 도구 확장 — LOT 역추적·판매내역서·이상사례·동의서·재고 차감·리마인더 (FO-57~63) |

### 테스트·품질

| 문서 | 설명 |
|------|------|
| [TESTING.md](dev/reference/TESTING.md) | 테스트 가이드 — 유닛(node:test) + DOM(Vitest/jsdom) 전체 목록·규칙 |
| [DOM_TEST_DESIGN.md](dev/design/DOM_TEST_DESIGN.md) | DOM 시나리오 테스트 설계 — jsdom 경계, 케이스 유형 매트릭스, Phase 1~6 로드맵 (E2E 포함) |
| [TOOLS_MAP.md](dev/reference/TOOLS_MAP.md) | 도구 계층 지도 — tools/ 디렉터리별 역할·진입점 3종(스크립트·steps.js·문서 생명줄)·새 게이트 추가 절차·분기 감사 규약 (DOC-REF-17) |
| [COMMANDS.md](dev/reference/COMMANDS.md) | 명령 카탈로그 — npm 스크립트·검증 단계 전체 표 (⚙️ 생성물: `npm run build:commands`, 정본 package.json·steps.js·도구 헤더) (DOC-REF-19) |
| [PASSOK_E2E_AUTOMATION_GUIDE.md](dev/design/PASSOK_E2E_AUTOMATION_GUIDE.md) | 사용자환경 E2E 자동화 구축 가이드 — Devin+agent-browser 외부 원안 (DOC-DSN-45, 참조용 원본) |
| [PASSOK_E2E_IMPLEMENTATION_DESIGN.md](dev/design/PASSOK_E2E_IMPLEMENTATION_DESIGN.md) | E2E 자동화 구현 설계 — 기존 Playwright 체계 위에 가이드 절차 요소 이식 (DOC-DSN-46) |

### 운영·환경

| 문서 | 설명 |
|------|------|
| [DEPLOYMENT_GUIDE.md](dev/runbooks/DEPLOYMENT_GUIDE.md) | Vercel 배포·오디오 호스팅 — 용량 최적화, CSP/캐시 정책, 체크리스트, 트러블슈팅 |
| [VERIFY_DEPLOY_PIPELINE.md](dev/runbooks/VERIFY_DEPLOY_PIPELINE.md) | 전체구조 점검→배포 게이트 파이프라인 — check:all/ci 구성, 생성물 신선도 게이트, 실패 복구 표 |
| [WHEN_THINGS_BREAK.md](dev/runbooks/WHEN_THINGS_BREAK.md) | 장애·깨짐 증상 색인 — 증상→원인→정본 문서 라우팅, 우회 장치 일람, 기준선 갱신 정당성 규약 (DOC-RBK-14) |
| [E2E_TEST_SUPABASE.md](dev/runbooks/E2E_TEST_SUPABASE.md) | J-102 해제 런북 — 테스트 Supabase 프로젝트 생성·키 등록·스키마/계정 시드·안전장치 (DOC-RBK-23) |
| [INCIDENT_2026-10-17_SUPABASE_PAUSE.md](dev/runbooks/INCIDENT_2026-10-17_SUPABASE_PAUSE.md) | 인시던트 보고서 — Supabase Free 일시정지 실측·복구·keep-alive 재발 방지 로직 (DOC-RBK-15) |
| [MULTI_MACHINE_SETUP.md](dev/runbooks/MULTI_MACHINE_SETUP.md) | 다중 머신 개발 환경 — GitHub SSH, Vercel CLI 인증, Actions 자동 배포 |
| [AUDIO_HOSTING_GUIDE.md](dev/runbooks/AUDIO_HOSTING_GUIDE.md) | 오디오북 호스팅·청취 아키텍처 — GitHub Releases 연동, 모바일 청취 동작 |
| [REF_PDF_EXTERNALIZATION.md](dev/runbooks/REF_PDF_EXTERNALIZATION.md) | 참조자료 PDF(73MB) 외부 호스팅 이전 계획 — Releases + sha256 다운로더, 절차·주의사항 |
| [Supabase_Custom_SMTP_MagicLink_OTP_설정가이드.md](dev/runbooks/Supabase_Custom_SMTP_MagicLink_OTP_설정가이드.md) | Supabase 운영 런북 — Custom SMTP(Gmail 앱 비밀번호)·Magic Link/OTP 템플릿·체크리스트 |
| [DISCORD_ADMIN.md](dev/runbooks/DISCORD_ADMIN.md) | Discord 운영 서버 셋업 — 알림 webhook(AD-10)·조회 명령 봇(AD-11) 최초 1회 절차 (DOC-RBK-17) |
| [DISCORD_COMMUNITY_SETUP.md](dev/runbooks/DISCORD_COMMUNITY_SETUP.md) | Discord 커뮤니티 서버 개설 절차 — Community 활성화·역할 게이트·Onboarding·초대 링크→`discordInvite` 연결 (DOC-RBK-18) |
| [GATE_TROUBLESHOOTING.md](dev/runbooks/GATE_TROUBLESHOOTING.md) | 게이트 실패 트러블슈팅 — 검증 실패별 원인·복구 절차 (DOC-RBK-20) |
| [LFS_MIGRATION.md](dev/runbooks/LFS_MIGRATION.md) | Git LFS 마이그레이션 런북 — 이미지 자산 이력 이전 (DOC-RBK-21) |
| [FACILITY_DATA_OPS.md](dev/runbooks/FACILITY_DATA_OPS.md) | 기관 데이터 운영 절차 — 운영자 접근 통제·허용 목적·접근 기록 + Free 플랜 기준 백업(pg_dump)·시나리오별 복구·위탁 종료 반환/파기 (DOC-RBK-24, 위탁계약 별지 2 근거) |
| [REF_IMG_EXTERNALIZATION.md](dev/runbooks/REF_IMG_EXTERNALIZATION.md) | 참조자료 ref_md 이미지(~1.5GB LFS) 외부 호스팅 이전 계획 — Releases+sha256·SW 중계·팩별 Phase (DOC-RBK-25) |
| [ASSET_STORAGE_REVIEW.md](dev/design/ASSET_STORAGE_REVIEW.md) | 대형 자산 저장 검토 — 바이너리 git 관리 판단·외부화 기각 근거·LFS 후보 기준 (DOC-DSN-48) |
| [DEPLOY_PIPELINE_DESIGN.md](dev/design/DEPLOY_PIPELINE_DESIGN.md) | 배포 파이프라인 속도 개선 설계 — 게이트 실패 반복·CI 직렬 대기 해소 (DOC-DSN-49) |
| [ACCOUNT_LINKING_DESIGN.md](dev/design/ACCOUNT_LINKING_DESIGN.md) | 계정 연결 설계 — 로그인 수단 간 유료 권한 통합 (linkIdentity·충돌 수동 복구 경로, DOC-DSN-50) |
| [LEARNING_MEDIA_LINK_DESIGN.md](dev/design/LEARNING_MEDIA_LINK_DESIGN.md) | 학습매체 연결 설계 — `#/trainer/concept/<cid>` 개념 문항 딥링크 + 교재 QR + 함정(`trap`) 태그 Phase 1~3 (DOC-DSN-52, DOC-BIZ-13 부록 A 갭 실행 설계) |
| [TEXTBOOK_IMPROVEMENT_ROADMAP.md](dev/design/TEXTBOOK_IMPROVEMENT_ROADMAP.md) | 교재 보완 로드맵 — 팩별 볼륨·구조·카드 규약 현황 + 잔여 과제(ai-draft 검수·헤딩 정규화·2차 확장) 추적 (DOC-DSN-53) |
| [MEMORIZATION_AIDS_DESIGN.md](dev/design/MEMORIZATION_AIDS_DESIGN.md) | 암기 지원 도구 설계안 — 이야기형 확장·두음법 개인화·cloze 자동 생성·서사↔복습 결합 우선순위 (DOC-DSN-54, 제안 검토) |
| [AI_PERSONALIZATION_DESIGN.md](dev/design/AI_PERSONALIZATION_DESIGN.md) | PassLoop 학습엔진 설계 — 개념 숙련도 맵·취약 개념 프로필·다턴 교재 튜터·챕터 퀵체크·통합 노트 (DOC-DSN-56, DeepTutor 벤치마크 이식 제안) |
| [AI_LEARNING_ENGINE_DESIGN.md](dev/design/AI_LEARNING_ENGINE_DESIGN.md) | AI 학습 엔진 설계 — Python Learning API + DeepTutor 무상태 RAG 튜터 + 서버측 숙달도·FSRS·문항 풀 (DOC-DSN-58, 외부 원안 v1.1 이식 설계안 — cosmetic 파일럿, AL-01~20) |
| [AVATAR_LECTURE_DESIGN.md](dev/design/AVATAR_LECTURE_DESIGN.md) | AI 아바타 강의 설계 — 런타임 아바타 오버레이(기존 오디오북 재사용·의사 립싱크) Phase 0 + 선별 요약 강의 영상 Phase 1 조건부 (DOC-DSN-59, 설계안, AV-01~09) |
| [STORY_AUDIO_DESIGN.md](dev/design/STORY_AUDIO_DESIGN.md) | 서사 오디오·보이스 웹툰 설계 — 교재 낭독 → 서사 멀티보이스(Edge-TTS) 전환, 리더 story 트랙 + 웹툰 말풍선 음성 동기 (DOC-DSN-60, 설계안, SO-01~10) |
| [WEBTOON_TEXTBOOK_DESIGN.md](dev/design/WEBTOON_TEXTBOOK_DESIGN.md) | 웹툰형·이야기형 교재 개선 설계 — 화자 모델 webtoon.json v2 주입·슬롯 id 주소 체계·표면 역할 분리·오답→컷 연동·생성형 컷 삽화(배경 생성+SVG 합성) (DOC-DSN-61, 설계안, WT-01~10) |
| [FRONTEND_SCALING_REVIEW.md](dev/design/FRONTEND_SCALING_REVIEW.md) | 프론트엔드 확장성 검토 — Astryx·shadcn/ui 적합성 판정(React 전용 불가) + Vanilla ESM 한계 실측 진단 + 무-빌드 유지 A→B→C→D 점진 경로 (DOC-DSN-62, 검토 보고서) |
| [GATE_EFFICIENCY_REFORM.md](dev/design/GATE_EFFICIENCY_REFORM.md) | 게이트 효율 개혁 설계 — 검출형·신선도형·예방형 3분류, pre-commit 자동 재생성 + P0 압축 + 우회 게이트 재설계 (DOC-DSN-63, 설계안, GT-01~08) |
| [LLM_MULTI_MODEL_DESIGN.md](dev/design/LLM_MULTI_MODEL_DESIGN.md) | 멀티모델 LLM 라우팅 설계 — 기존 ai-proxy·tools/ai 분리 확장, 공급자 어댑터·원가 계측·평가 하네스·데이터 전송 정책 (DOC-DSN-64, 설계안, AI-47~53) |
| [WRITTEN_ASSESSMENT_AI_DESIGN.md](dev/design/WRITTEN_ASSESSMENT_AI_DESIGN.md) | 서버 검증형 주관식 AI 채점 설계 — 기존 WP + ai-proxy + PassLoop 중심, 루브릭 검증·부분 점수·근거·캘리브레이션 (DOC-DSN-65, 설계안, WP-09~14) |
| [CITATION_LINE_GATE_IMPROVEMENT.md](dev/design/CITATION_LINE_GATE_IMPROVEMENT.md) | 인용 라인 동기화 ±3 허용오차 게이트 개선안 — 통과 기준을 득표 탐색 범위로 재정의, exact 재탐색 최근접 득표·공출현 요건 (DOC-DSN-91, 설계안, 미구현) |
| [CHANGES.md](dev/CHANGES.md) | 코드 변경 이력 (Changelog) — 변경의 이유와 맥락 |

### 제품 전략·기획

| 문서 | 설명 |
|------|------|
| [USER_FEEDBACK_DESIGN.md](dev/design/USER_FEEDBACK_DESIGN.md) | 사용자 피드백 수신 + 독자 피드백 공유 — YouTube 유입 추적·앱 내 의견 제출·큐레이션 공유 (DOC-DSN-09, 수신 구현·공유 미구현, 구 DSN-05 통합) |
| [SUBSCRIPTION_ROADMAP.md](dev/design/SUBSCRIPTION_ROADMAP.md) | 월 구독 서비스 전환 로드맵 + Learning Pro 구현 과제 (구 DSN-03 통합) |
| [BUSINESS_VALIDATION.md](dev/design/BUSINESS_VALIDATION.md) | 사업 검증 계획 — 가설 H1~H5·단계별 진입 조건·판정 기준·KPI 정의·의사결정 로그 (DOC-DSN-34) |
| [PAYMENT_PILOT_DESIGN.md](dev/design/PAYMENT_PILOT_DESIGN.md) | P2 유료 수요 검증 — 결제 수단·라이선스 코드·가격·환불·전환 계측 실행 설계 (DOC-DSN-35, 선실험 범위) |
| [DISCORD_COMMUNITY_DESIGN.md](dev/design/DISCORD_COMMUNITY_DESIGN.md) | Discord 커뮤니티 설계 — 시험별 역할 게이트 카테고리·파일럿 축소 채널·유입/자동화/도입 단계 (DOC-DSN-36, 설계안) |
| [PROMOTION_DESIGN.md](dev/design/PROMOTION_DESIGN.md) | 홍보·유입 기능 보완 — 현황 인벤토리 + OG 태그·성과 공유 카드·다중 커뮤니티 링크·추천 코드·SEO·UTM 계측 백로그 (DOC-DSN-37, 설계안) |
| [LANDING_PAGE_DESIGN.md](dev/design/LANDING_PAGE_DESIGN.md) | 서비스 소개 랜딩 페이지 — `/landing.html` 별도 정적 페이지, exams.json 구동 시험 카드·빌드 체인·SW/진입점 정책 (DOC-DSN-38, 설계안) |
| [NATIVE_APP_STRATEGY.md](dev/design/NATIVE_APP_STRATEGY.md) | 네이티브 앱 전환 전략 검토 — TWA→Capacitor→Flutter 단계 권고·이주 대비 (DOC-DSN-39, 검토 메모) |
| [CAPACITOR_PACKAGING_REVIEW.md](dev/design/CAPACITOR_PACKAGING_REVIEW.md) | Capacitor 네이티브 패키징 적합성 검토 — webDir 복사 모델 호환성·앱 크기·OAuth 딥링크 실측 (DOC-DSN-47) |
| [PASSOK_시장분석.md](dev/design/PASSOK_시장분석.md) | 국가자격 시장분석 실측 갱신 — KOSIS 5개년 응시자 반영·우선순위 재조정 (DOC-DSN-41) |
| [STUDY_PLAN_PRO_DESIGN.md](dev/design/STUDY_PLAN_PRO_DESIGN.md) | 스마트학습 과목별 가중 계획 — 출제 비중·약점 정답률 가중 주차별 배분표 (SC-08, 구현 완료) |
| [STUDY_APP_DESIGN_GUIDE.md](dev/design/STUDY_APP_DESIGN_GUIDE.md) | 학습 앱 재사용 설계 가이드 — 다른 자격시험/교재 적용 템플릿 |

---

## 💼 사업 문서 (docs/exams/cosmetic/business/)

| 문서 | 설명 |
|------|------|
| [맞춤형화장품_조제관리사_자격증플랫폼_사업기획서.md](exams/cosmetic/business/맞춤형화장품_조제관리사_자격증플랫폼_사업기획서.md) | 플랫폼 사업기획서 v3.5 — 현행 기준서 (구판은 아카이브) |
| [FORMULA_OS_경쟁전략.md](exams/cosmetic/business/FORMULA_OS_경쟁전략.md) | Formula OS 경쟁 지도·차별화 축·시나리오별 대응 |
| [판매업소_인터뷰_스크립트.md](exams/cosmetic/business/판매업소_인터뷰_스크립트.md) | Step 0 판매업소 인터뷰 질문·중단 기준·집계 시트 |
| [맞춤형화장품판매업소_조사_2026-09.md](exams/cosmetic/business/맞춤형화장품판매업소_조사_2026-09.md) | 판매업소·솔루션 공급사·시장 수치·규제 동향 조사 |
| [유튜브_홍보동영상_제작의뢰서.md](exams/cosmetic/business/유튜브_홍보동영상_제작의뢰서.md) | 홍보 영상 외주 제작 브리프 (콘티·사양·납품 기준) |
| [유튜브-숏츠-시리즈-제작의뢰서.md](exams/cosmetic/business/유튜브-숏츠-시리즈-제작의뢰서.md) | 유튜브 숏츠 시리즈 외주 제작 브리프 (DOC-BIZ-09) |

> `.html`은 `md2doc.py` 생성물 (gitignore 대상) — `.md`가 원본입니다.

## 💼 사업 문서 (docs/exams/carework/business/)

| 문서 | 설명 |
|------|------|
| [CareOS_경쟁전략.md](exams/carework/business/CareOS_경쟁전략.md) | Care OS 경쟁 지도 — 장기요양 ERP 시장 검증 분석·보완층 전략·P0~P2 개선 로드맵 (DOC-BIZ-06, 2026-11 조사) |
| [종사자_인터뷰_스크립트.md](exams/carework/business/종사자_인터뷰_스크립트.md) | Care OS §6-0 검증 인터뷰 — 시설·방문요양 종사자 표본 설계·중단 기준·집계 시트 (DOC-BIZ-07) |
| [유튜브-숏츠-시리즈-제작의뢰서.md](exams/carework/business/유튜브-숏츠-시리즈-제작의뢰서.md) | carework 유튜브 숏츠 시리즈 외주 제작 브리프 (DOC-BIZ-08) |
| [이용자_관점_평가_2026-11-13.md](exams/carework/business/이용자_관점_평가_2026-11-13.md) | 외부 이용자 관점 평가 — 수험 기능 유료 전환 가능성·무료/유료 경계 권고 + 코드 대조 검증 부록 (DOC-BIZ-10) |
| [개인정보처리_위탁계약서_초안.md](exams/carework/business/개인정보처리_위탁계약서_초안.md) | 기관 워크스페이스 수탁계약서 초안 — 표준양식 기반 + 별지 3종(처리항목·안전조치·재수탁자) (DOC-BIZ-11, 법무 0b 산출물) |
| [전문가검토_의뢰서.md](exams/carework/business/전문가검토_의뢰서.md) | 위탁계약 전문가 검토 의뢰 패키지 — 서비스·사실관계 브리프 + 검토 질문 8건 + 첨부 문서 목록 (DOC-BIZ-12, 법무 0b) |

## 💼 사업 문서 (docs/exams/skincare/business/)

| 문서 | 설명 |
|------|------|
| [BeautyOS_MVP.md](exams/skincare/business/BeautyOS_MVP.md) | BeautyOS 피부샵 케어 연속성 MVP v1.4 — AI 케어 계획·고객 공유 링크·타임라인 + 검증 게이트·규제 점검 (DOC-BIZ-14) |

## 🔧 설계 문서 (docs/exams/carework/design/)

| 문서 | 설명 |
|------|------|
| [CAREWORK_PRACTICE_TOOL_DESIGN.md](exams/carework/design/CAREWORK_PRACTICE_TOOL_DESIGN.md) | 요양보호사 현장도구 설계 — 시험→실무 구독 전환·Phase 1~5 + CO-13·CO-18/19 + §11 구현 현황(Phase 6 계열 포함, 정본은 SPEC CO-01~22) (DOC-DSN-42) |
| [CAREWORK_FACILITY_WORKSPACE.md](exams/carework/design/CAREWORK_FACILITY_WORKSPACE.md) | 기관 워크스페이스 설계 — PassOK가 기관 기록 서버가 되는 구독 확장 (DOC-DSN-43) |
| [CARE_OS_DATAHUB_DESIGN.md](exams/carework/design/CARE_OS_DATAHUB_DESIGN.md) | Care OS 데이터 허브 — clientId 정규화·360° 카드·인수인계 로컬 다이제스트 (DOC-DSN-44, CO-01~05) |
| [CAREWORK_SITE_LICENSE_DESIGN.md](exams/carework/design/CAREWORK_SITE_LICENSE_DESIGN.md) | 기관 사이트 라이선스 — 요양원 단위 월권·기간권, facility_subscriptions + 멤버십 연동 entitlement (DOC-DSN-51) |

## 🔧 설계 문서 (docs/exams/hazmat/design/)

| 문서 | 설명 |
|------|------|
| [HAZMAT_PRACTICE_TOOL_DESIGN.md](exams/hazmat/design/HAZMAT_PRACTICE_TOOL_DESIGN.md) | 위험물 실무도구 설계 — 안전관리자 6단계(지정수량·혼재·소화·탱크·점검표·기록부), Pro 게이팅 (DOC-DSN-55) |

## 🔧 설계 문서 (docs/exams/broker/design/)

| 문서 | 설명 |
|------|------|
| [BROKER_TEXTBOOK_SUPPLEMENTATION_PLAN.md](exams/broker/design/BROKER_TEXTBOOK_SUPPLEMENTATION_PLAN.md) | 공인중개사 교재 보강 계획 — active 최저 분량(과목당 677줄) 개선, 세법·공법 P1 우선, ai:textbook 파이프라인 연계 (DOC-DSN-66) |

---

## 📚 교재 보강 계획 (docs/exams/<id>/design/ — 전 시험 팩)

2026-12-08 전 팩 교재 볼륨 조사에 따른 팩별 보강 계획 — 과목당 표준형 줄 오름차순 (얕을수록 시급). 상위 broker 외 팩은 측정 자동 생성 초안.

| 문서 | 시험 | 과목당 줄 | DOC ID |
|------|------|------|------|
| [INDSAFEIND_TEXTBOOK_SUPPLEMENTATION_PLAN.md](exams/indsafeind/design/INDSAFEIND_TEXTBOOK_SUPPLEMENTATION_PLAN.md) | 산업안전산업기사 | 316 | DOC-DSN-82 |
| [HAIRDRESSER_TEXTBOOK_SUPPLEMENTATION_PLAN.md](exams/hairdresser/design/HAIRDRESSER_TEXTBOOK_SUPPLEMENTATION_PLAN.md) | 미용사(일반) | 360 | DOC-DSN-79 |
| [DISTMGR2_TEXTBOOK_SUPPLEMENTATION_PLAN.md](exams/distmgr2/design/DISTMGR2_TEXTBOOK_SUPPLEMENTATION_PLAN.md) | 유통관리사2급 | 391 | DOC-DSN-74 |
| [SKINCARE_TEXTBOOK_SUPPLEMENTATION_PLAN.md](exams/skincare/design/SKINCARE_TEXTBOOK_SUPPLEMENTATION_PLAN.md) | 미용사(피부) | 412 | DOC-DSN-88 |
| [LOSSADJ_TEXTBOOK_SUPPLEMENTATION_PLAN.md](exams/lossadj/design/LOSSADJ_TEXTBOOK_SUPPLEMENTATION_PLAN.md) | 손해평가사 | 457 | DOC-DSN-87 |
| [APPRAISAL_TEXTBOOK_SUPPLEMENTATION_PLAN.md](exams/appraisal/design/APPRAISAL_TEXTBOOK_SUPPLEMENTATION_PLAN.md) | 감정평가사 | 458 | DOC-DSN-68 |
| [DISTMGR3_TEXTBOOK_SUPPLEMENTATION_PLAN.md](exams/distmgr3/design/DISTMGR3_TEXTBOOK_SUPPLEMENTATION_PLAN.md) | 유통관리사3급 | 490 | DOC-DSN-75 |
| [CONSSAFE_TEXTBOOK_SUPPLEMENTATION_PLAN.md](exams/conssafe/design/CONSSAFE_TEXTBOOK_SUPPLEMENTATION_PLAN.md) | 건설안전기사 | 506 | DOC-DSN-72 |
| [ELECENG_TEXTBOOK_SUPPLEMENTATION_PLAN.md](exams/eleceng/design/ELECENG_TEXTBOOK_SUPPLEMENTATION_PLAN.md) | 전기기사 | 562 | DOC-DSN-76 |
| [ELECINDENG_TEXTBOOK_SUPPLEMENTATION_PLAN.md](exams/elecindeng/design/ELECINDENG_TEXTBOOK_SUPPLEMENTATION_PLAN.md) | 전기산업기사 | 604 | DOC-DSN-77 |
| [COMPAPP1_TEXTBOOK_SUPPLEMENTATION_PLAN.md](exams/compapp1/design/COMPAPP1_TEXTBOOK_SUPPLEMENTATION_PLAN.md) | 컴퓨터활용능력1급 | 667 | DOC-DSN-70 |
| [BROKER_TEXTBOOK_SUPPLEMENTATION_PLAN.md](exams/broker/design/BROKER_TEXTBOOK_SUPPLEMENTATION_PLAN.md) | 공인중개사 | 677 | DOC-DSN-66 |
| [INSADJ_TEXTBOOK_SUPPLEMENTATION_PLAN.md](exams/insadj/design/INSADJ_TEXTBOOK_SUPPLEMENTATION_PLAN.md) | 손해사정사 | 688 | DOC-DSN-83 |
| [ITENG_TEXTBOOK_SUPPLEMENTATION_PLAN.md](exams/iteng/design/ITENG_TEXTBOOK_SUPPLEMENTATION_PLAN.md) | 정보처리기사 | 709 | DOC-DSN-84 |
| [ITINDENG_TEXTBOOK_SUPPLEMENTATION_PLAN.md](exams/itindeng/design/ITINDENG_TEXTBOOK_SUPPLEMENTATION_PLAN.md) | 정보처리산업기사 | 737 | DOC-DSN-85 |
| [ADMAGENT_TEXTBOOK_SUPPLEMENTATION_PLAN.md](exams/admagent/design/ADMAGENT_TEXTBOOK_SUPPLEMENTATION_PLAN.md) | 행정사 | 813 | DOC-DSN-67 |
| [FIREELEC_TEXTBOOK_SUPPLEMENTATION_PLAN.md](exams/fireelec/design/FIREELEC_TEXTBOOK_SUPPLEMENTATION_PLAN.md) | 소방설비기사(전기) | 822 | DOC-DSN-78 |
| [INDSAFE_TEXTBOOK_SUPPLEMENTATION_PLAN.md](exams/indsafe/design/INDSAFE_TEXTBOOK_SUPPLEMENTATION_PLAN.md) | 산업안전기사 | 855 | DOC-DSN-81 |
| [COMPAPP2_TEXTBOOK_SUPPLEMENTATION_PLAN.md](exams/compapp2/design/COMPAPP2_TEXTBOOK_SUPPLEMENTATION_PLAN.md) | 컴퓨터활용능력2급 | 971 | DOC-DSN-71 |
| [LABOR_TEXTBOOK_SUPPLEMENTATION_PLAN.md](exams/labor/design/LABOR_TEXTBOOK_SUPPLEMENTATION_PLAN.md) | 공인노무사 | 2976 | DOC-DSN-86 |
| [COSMETIC_TEXTBOOK_SUPPLEMENTATION_PLAN.md](exams/cosmetic/design/COSMETIC_TEXTBOOK_SUPPLEMENTATION_PLAN.md) | 조제관리사 | 3351 | DOC-DSN-73 |
| [HAZMAT_TEXTBOOK_SUPPLEMENTATION_PLAN.md](exams/hazmat/design/HAZMAT_TEXTBOOK_SUPPLEMENTATION_PLAN.md) | 위험물산업기사 | 4247 | DOC-DSN-80 |
| [CAREWORK_TEXTBOOK_SUPPLEMENTATION_PLAN.md](exams/carework/design/CAREWORK_TEXTBOOK_SUPPLEMENTATION_PLAN.md) | 요양보호사 | 6922 | DOC-DSN-69 |

---

## 👤 사용자 문서 (docs/user/ · docs/exams/cosmetic/user/)

| 문서 | 설명 | 접근 방법 |
|------|------|-----------|
| [user_manual.md](user/user_manual.md) | 사용자 매뉴얼 (앱 공용 — 모든 시험 공통) | 앱 내 "매뉴얼" 메뉴 (manual-viewer 렌더, 공용 문서) |
| [PRIVACY_POLICY.md](user/PRIVACY_POLICY.md) | 개인정보처리방침 | 직접 열기·스토어 제출용 |
| [formula_manual.md](../content/exams/cosmetic/docs/formula_manual.md) | Formula OS 실무 매뉴얼 | 앱 내 실무 매뉴얼 (doc: 링크 연동, 시험별 문서) |
| [exam_strategy.md](exams/cosmetic/user/exam_strategy.md) | 시험 합격 공략법 — 4과목·100문항·과락 기준 전략 | 직접 열기 |
| [subject1~4_numbers.md](exams/cosmetic/user/subject1_numbers.md) | 과목별 숫자 암기 요약정리 (4파일) | 직접 열기 |
| [학습안내서.md](../content/exams/cosmetic/docs/학습안내서.md) | 학습 안내서 | 앱 내 "요약집" 메뉴 (`content/exams/cosmetic/docs/`) |

> 사용자 문서는 앱의 `manual-viewer.js`가 런타임에 fetch하여 인앱 오버레이로 렌더링합니다.

---

## 🗄️ 아카이브 (docs/exams/cosmetic/report_archive/)

1회성 분석 보고서 + **대체된 전략/설계 원전** — 앱 런타임·콘텐츠에서 참조하지 않음 (소스 주석의 설계 근거 인용은 허용 — [DOC_CONVENTIONS.md](DOC_CONVENTIONS.md) §3). 이력·설계 근거 보관용.

| 문서 | 설명 |
|------|------|
| Cosmetic Master Business Plan.md | 구판 사업기획서 — 사업기획서 v3.5(`docs/exams/cosmetic/business/`)로 대체됨 |
| PASS_TO_PRACTICE_STRATEGY.md | Pass→Practice 전략 원전 — 사업기획서·SPEC §3.18에 흡수 |
| FEATURE_PROPOSALS.md | 합격 핵심 루프 11단계 제안 원전 — 잔여 과제는 SPEC §7·SUBSCRIPTION_ROADMAP |
| PASS_CORE_LOOP_REVIEW.md | 핵심 루프 코드 반영도 진단 (2026-09-11 스냅샷) |
| EXTERNAL_REVIEW_LEARNING_PRO.md | Learning Pro 외부 리뷰 인풋 — 채택분은 SUBSCRIPTION_ROADMAP(구 LEARNING_PREMIUM_PLAN 절)에 반영 |
| PRO_MULTI_EXAM_EVALUATION.md | Learning Pro 멀티시험 적합성 평가 — 결론은 SPEC §7.4 |
| FORMULA_OS_DESIGN.md | Phase 5-A 기본 설계 원전 — 현행은 SPEC §3.18 + FORMULA_OS_WORKFLOW_DESIGN |
| 법령최신확인결과.md | 교재 법령 수치의 최신 개정 반영 여부 조사 |
| 오답위험_분석보고서.md | 문제은행 오답 유발 패턴 분석 |
| 출제비중기반학습방법.md | 출제 비중 기반 학습 우선순위 제안 |
| 출제비중분포조사결과.md | 과목별 출제 비중 조사 데이터 |

---

## 🔗 루트 문서

| 문서 | 설명 |
|------|------|
| [README.md](../README.md) | 프로젝트 소개·기능·기술 스택·폴더 구조·시작하기 |
| [AGENTS.md](../AGENTS.md) | AI 에이전트/개발자 작업 가이드 — 명령어·코드 규칙·검증 체크리스트 |

---

## 📌 문서 작성 규칙

문서 작성·배치·명칭·헤더·생명주기 규약의 정본은 **[DOC_CONVENTIONS.md](DOC_CONVENTIONS.md)** (DOC-DEV-08). 핵심 요약:

- **문서 ID**: 모든 문서 상단에 `> **문서 ID**: DOC-XX-NN` 표기 — 아래 레지스트리에서 채번. `npm run check:docs`가 누락·중복을 검증
- **업데이트 날짜**: 각 문서 상단에 `최종 업데이트` 명시
- **링크**: 상대 경로 사용 (`../`, `dev/`, `exams/<id>/`); 공백 파일명은 `%20` 인코딩
- **Mermaid 다이어그램**: `securityLevel: 'strict'` + crypto nonce로 인앱 및 GitHub 렌더링 지원

---

## 🏷️ 문서 ID 레지스트리

모든 문서는 `DOC-{영역}-{NN}` 고유 ID를 갖는다. 신규 문서는 해당 영역의 다음 번호를 채번하고 이 표에 등록한다.

| 접두사 | 영역 | 범위 |
|--------|------|------|
| `DOC-ROOT` | 루트 문서 | README.md · AGENTS.md |
| `DOC-IDX` | 문서 인덱스 | docs/README.md (본 파일) · docs/exams/<id>/README.md |
| `DOC-DEV` | 개발 수위 문서 | SPEC · ARCHITECTURE · CHANGES · TRACE_MATRIX · 규약·패키지 등 독립 산출물 |
| `DOC-DSN` | 설계·계획 | docs/dev/design/ · docs/exams/<id>/design/ |
| `DOC-REF` | 명세·로직 참조 | docs/dev/reference/ · docs/exams/<id>/reference/ |
| `DOC-RBK` | 운영 런북·절차 | docs/dev/runbooks/ |
| `DOC-ADR` | 아키텍처 결정 기록 | docs/dev/adr/ |
| `DOC-USR` | 사용자 문서 | docs/user/ · docs/exams/<id>/user/ · content/exams/<id>/docs/ |
| `DOC-BIZ` | 사업 문서 | docs/exams/<id>/business/ |
| `DOC-ARC` | 아카이브 | docs/exams/<id>/report_archive/ |
| `DOC-PPL` | 파이프라인 도구 | ref-pipeline/ |

| ID | 파일 |
|----|------|
| DOC-ROOT-01 | `README.md` |
| DOC-ROOT-02 | `AGENTS.md` |
| DOC-ROOT-03 | `combo_review_queue.md` (자동 생성, gitignore) |
| DOC-IDX-01 | `docs/README.md` |
| DOC-IDX-02 | `docs/exams/cosmetic/README.md` |
| DOC-IDX-03 | `docs/assets/README.md` |
| DOC-IDX-04 | `docs/exams/carework/README.md` |
| DOC-IDX-05 | `docs/exams/skincare/README.md` |
| DOC-DEV-01 | `docs/dev/SPEC.md` |
| DOC-DEV-02 | `docs/dev/ARCHITECTURE.md` |
| DOC-DEV-03 | `docs/dev/CHANGES.md` |
| DOC-DEV-04 | `docs/dev/TRACE_MATRIX.md` (자동 생성 — npm run build:trace) |
| DOC-DEV-05 | `docs/exams/cosmetic/ingredients_audit_제2026-19호.md` |
| DOC-DEV-07 | `docs/dev/UIUX_외주전달_패키지.md` |
| DOC-DEV-08 | `docs/DOC_CONVENTIONS.md` |
| DOC-DEV-09 | `docs/CODE_CONVENTIONS.md` |
| DOC-DEV-10 | `docs/dev/evals/EVAL_BASELINE_2026-10-14.md` |
| DOC-DEV-11 | `docs/dev/evals/EVAL_2026-10-16.md` |
| DOC-DEV-12 | `docs/dev/evals/EVAL_2026-10-16_2.md` |
| DOC-DEV-13 | `docs/dev/evals/EVAL_2026-10-30.md` |
| DOC-DEV-14 | `docs/dev/COMPLEXITY_BACKLOG.md` (자동 생성 — `node tools/check/check_complexity.js --report`) |
| DOC-DSN-01 | `docs/dev/design/DOM_TEST_DESIGN.md` |
| DOC-DSN-02 | `docs/exams/cosmetic/design/FORMULA_OS_WORKFLOW_DESIGN.md` |
| DOC-DSN-03 | — (통합 → `docs/dev/design/SUBSCRIPTION_ROADMAP.md` · DOC-DSN-07, 2026-10-17) |
| DOC-DSN-04 | `docs/dev/design/QUESTION_SCHEMA_DESIGN.md` |
| DOC-DSN-05 | — (통합 → `docs/dev/design/USER_FEEDBACK_DESIGN.md` · DOC-DSN-09, 2026-10-17) |
| DOC-DSN-06 | `docs/dev/design/STUDY_APP_DESIGN_GUIDE.md` |
| DOC-DSN-07 | `docs/dev/design/SUBSCRIPTION_ROADMAP.md` |
| DOC-DSN-08 | `docs/dev/design/SUPABASE_DESIGN.md` |
| DOC-DSN-09 | `docs/dev/design/USER_FEEDBACK_DESIGN.md` |
| DOC-DSN-10 | `docs/dev/design/MULTI_EXAM_DB_DESIGN.md` |
| DOC-DSN-11 | `docs/dev/design/USER_FLOW.md` |
| DOC-DSN-12 | `docs/exams/cosmetic/design/PRODUCT_DB_DESIGN.md` |
| DOC-DSN-13 | `docs/exams/cosmetic/design/PRODUCT_VISION_DESIGN.md` |
| DOC-DSN-14 | `docs/exams/cosmetic/design/AUDIT_REPORT_DESIGN.md` |
| DOC-DSN-15 | `docs/exams/cosmetic/design/PRACTICAL_TOOLS_DESIGN.md` |
| DOC-DSN-16 | `docs/dev/design/STUDY_PLAN_PRO_DESIGN.md` |
| DOC-DSN-17 | — (통합 → `docs/dev/design/LEARNING_ALGORITHM_DESIGN.md` · DOC-DSN-32, 2026-10-17) |
| DOC-DSN-18 | `docs/dev/design/SEMANTIC_EMBEDDING_DESIGN.md` |
| DOC-DSN-19 | — (통합 → `docs/dev/design/SEMANTIC_EMBEDDING_DESIGN.md` · DOC-DSN-18, 2026-10-17) |
| DOC-DSN-20 | `docs/dev/design/VENDOR_MANAGEMENT_DESIGN.md` |
| DOC-DSN-21 | `docs/dev/design/LEARNING_UX_SIMPLIFICATION_DESIGN.md` |
| DOC-DSN-22 | — (통합 → `docs/dev/design/LEARNING_UX_SIMPLIFICATION_DESIGN.md` · DOC-DSN-21, 2026-10-17) |
| DOC-DSN-23 | — (통합 → `docs/dev/design/LEARNING_UX_SIMPLIFICATION_DESIGN.md` · DOC-DSN-21, 2026-10-17) |
| DOC-DSN-24 | — (통합 → `docs/dev/design/LEARNING_UX_SIMPLIFICATION_DESIGN.md` · DOC-DSN-21, 2026-10-17) |
| DOC-DSN-25 | `docs/dev/design/UIUX_DESIGN_GUIDE.md` |
| DOC-DSN-26 | — (통합 → `docs/dev/design/LEARNING_ALGORITHM_DESIGN.md` · DOC-DSN-32, 2026-10-17) |
| DOC-DSN-27 | — (통합 → `docs/dev/design/LEARNING_ALGORITHM_DESIGN.md` · DOC-DSN-32, 2026-10-17) |
| DOC-DSN-28 | — (통합 → `docs/dev/design/LEARNING_ALGORITHM_DESIGN.md` · DOC-DSN-32, 2026-10-17) |
| DOC-DSN-29 | — (통합 → `docs/dev/design/LEARNING_ALGORITHM_DESIGN.md` · DOC-DSN-32, 2026-10-17) |
| DOC-DSN-30 | `docs/dev/design/ADMIN_DESIGN.md` |
| DOC-DSN-31 | — (통합 → `docs/dev/design/SUPABASE_DESIGN.md` · DOC-DSN-08, 2026-10-17) |
| DOC-DSN-32 | `docs/dev/design/LEARNING_ALGORITHM_DESIGN.md` |
| DOC-DSN-33 | `docs/dev/design/AI_AUTHORING_DESIGN.md` |
| DOC-DSN-34 | `docs/dev/design/BUSINESS_VALIDATION.md` |
| DOC-DSN-35 | `docs/dev/design/PAYMENT_PILOT_DESIGN.md` |
| DOC-DSN-36 | `docs/dev/design/DISCORD_COMMUNITY_DESIGN.md` |
| DOC-DSN-37 | `docs/dev/design/PROMOTION_DESIGN.md` |
| DOC-DSN-38 | `docs/dev/design/LANDING_PAGE_DESIGN.md` |
| DOC-DSN-39 | `docs/dev/design/NATIVE_APP_STRATEGY.md` |
| DOC-DSN-40 | `docs/dev/design/AI_COACH_DESIGN.md` |
| DOC-DSN-41 | `docs/dev/design/PASSOK_시장분석.md` |
| DOC-DSN-42 | `docs/exams/carework/design/CAREWORK_PRACTICE_TOOL_DESIGN.md` |
| DOC-DSN-43 | `docs/exams/carework/design/CAREWORK_FACILITY_WORKSPACE.md` |
| DOC-DSN-44 | `docs/exams/carework/design/CARE_OS_DATAHUB_DESIGN.md` |
| DOC-DSN-45 | `docs/dev/design/PASSOK_E2E_AUTOMATION_GUIDE.md` (외부 원안 — design 잔류: 실행 런북이 아닌 참조 문서) |
| DOC-DSN-46 | `docs/dev/design/PASSOK_E2E_IMPLEMENTATION_DESIGN.md` |
| DOC-DSN-47 | `docs/dev/design/CAPACITOR_PACKAGING_REVIEW.md` |
| DOC-DSN-48 | `docs/dev/design/ASSET_STORAGE_REVIEW.md` (구 DOC-DSN-19에서 재채번 — DSN-19는 회수 유지) |
| DOC-DSN-49 | `docs/dev/design/DEPLOY_PIPELINE_DESIGN.md` (구 DOC-DSN-90에서 재채번) |
| DOC-DSN-50 | `docs/dev/design/ACCOUNT_LINKING_DESIGN.md` |
| DOC-DSN-51 | `docs/exams/carework/design/CAREWORK_SITE_LICENSE_DESIGN.md` |
| DOC-DSN-52 | `docs/dev/design/LEARNING_MEDIA_LINK_DESIGN.md` |
| DOC-DSN-53 | `docs/dev/design/TEXTBOOK_IMPROVEMENT_ROADMAP.md` |
| DOC-DSN-54 | `docs/dev/design/MEMORIZATION_AIDS_DESIGN.md` |
| DOC-DSN-55 | `docs/exams/hazmat/design/HAZMAT_PRACTICE_TOOL_DESIGN.md` |
| DOC-DSN-56 | `docs/dev/design/AI_PERSONALIZATION_DESIGN.md` |
| DOC-DSN-57 | `docs/dev/design/CONTENT_SAFETY_DESIGN.md` |
| DOC-DSN-58 | `docs/dev/design/AI_LEARNING_ENGINE_DESIGN.md` (외부 원안 "PassOK DeepTutor Hybrid AI Learning 설계서 v1.1" 이식) |
| DOC-DSN-59 | `docs/dev/design/AVATAR_LECTURE_DESIGN.md` |
| DOC-DSN-60 | `docs/dev/design/STORY_AUDIO_DESIGN.md` |
| DOC-DSN-61 | `docs/dev/design/WEBTOON_TEXTBOOK_DESIGN.md` |
| DOC-DSN-62 | `docs/dev/design/FRONTEND_SCALING_REVIEW.md` |
| DOC-DSN-63 | `docs/dev/design/GATE_EFFICIENCY_REFORM.md` |
| DOC-DSN-64 | `docs/dev/design/LLM_MULTI_MODEL_DESIGN.md` |
| DOC-DSN-65 | `docs/dev/design/WRITTEN_ASSESSMENT_AI_DESIGN.md` |
| DOC-DSN-66 | `docs/exams/broker/design/BROKER_TEXTBOOK_SUPPLEMENTATION_PLAN.md` |
| DOC-DSN-67 | `docs/exams/admagent/design/ADMAGENT_TEXTBOOK_SUPPLEMENTATION_PLAN.md` |
| DOC-DSN-68 | `docs/exams/appraisal/design/APPRAISAL_TEXTBOOK_SUPPLEMENTATION_PLAN.md` |
| DOC-DSN-69 | `docs/exams/carework/design/CAREWORK_TEXTBOOK_SUPPLEMENTATION_PLAN.md` |
| DOC-DSN-70 | `docs/exams/compapp1/design/COMPAPP1_TEXTBOOK_SUPPLEMENTATION_PLAN.md` |
| DOC-DSN-71 | `docs/exams/compapp2/design/COMPAPP2_TEXTBOOK_SUPPLEMENTATION_PLAN.md` |
| DOC-DSN-72 | `docs/exams/conssafe/design/CONSSAFE_TEXTBOOK_SUPPLEMENTATION_PLAN.md` |
| DOC-DSN-73 | `docs/exams/cosmetic/design/COSMETIC_TEXTBOOK_SUPPLEMENTATION_PLAN.md` |
| DOC-DSN-74 | `docs/exams/distmgr2/design/DISTMGR2_TEXTBOOK_SUPPLEMENTATION_PLAN.md` |
| DOC-DSN-75 | `docs/exams/distmgr3/design/DISTMGR3_TEXTBOOK_SUPPLEMENTATION_PLAN.md` |
| DOC-DSN-76 | `docs/exams/eleceng/design/ELECENG_TEXTBOOK_SUPPLEMENTATION_PLAN.md` |
| DOC-DSN-77 | `docs/exams/elecindeng/design/ELECINDENG_TEXTBOOK_SUPPLEMENTATION_PLAN.md` |
| DOC-DSN-78 | `docs/exams/fireelec/design/FIREELEC_TEXTBOOK_SUPPLEMENTATION_PLAN.md` |
| DOC-DSN-79 | `docs/exams/hairdresser/design/HAIRDRESSER_TEXTBOOK_SUPPLEMENTATION_PLAN.md` |
| DOC-DSN-80 | `docs/exams/hazmat/design/HAZMAT_TEXTBOOK_SUPPLEMENTATION_PLAN.md` |
| DOC-DSN-81 | `docs/exams/indsafe/design/INDSAFE_TEXTBOOK_SUPPLEMENTATION_PLAN.md` |
| DOC-DSN-82 | `docs/exams/indsafeind/design/INDSAFEIND_TEXTBOOK_SUPPLEMENTATION_PLAN.md` |
| DOC-DSN-83 | `docs/exams/insadj/design/INSADJ_TEXTBOOK_SUPPLEMENTATION_PLAN.md` |
| DOC-DSN-84 | `docs/exams/iteng/design/ITENG_TEXTBOOK_SUPPLEMENTATION_PLAN.md` |
| DOC-DSN-85 | `docs/exams/itindeng/design/ITINDENG_TEXTBOOK_SUPPLEMENTATION_PLAN.md` |
| DOC-DSN-86 | `docs/exams/labor/design/LABOR_TEXTBOOK_SUPPLEMENTATION_PLAN.md` |
| DOC-DSN-87 | `docs/exams/lossadj/design/LOSSADJ_TEXTBOOK_SUPPLEMENTATION_PLAN.md` |
| DOC-DSN-88 | `docs/exams/skincare/design/SKINCARE_TEXTBOOK_SUPPLEMENTATION_PLAN.md` |
| DOC-DSN-91 | `docs/dev/design/CITATION_LINE_GATE_IMPROVEMENT.md` |
| DOC-REF-01 | `docs/dev/reference/COMBO_STUDY_STRATEGY.md` |
| DOC-REF-02 | `docs/dev/reference/DEV_ENVIRONMENT.md` |
| DOC-REF-03 | `docs/dev/reference/FLASHCARD_LOGIC.md` |
| DOC-REF-04 | `docs/dev/reference/MD_TO_HTML_LOGIC.md` |
| DOC-REF-05 | `docs/exams/cosmetic/reference/NUMBERING_SYSTEM.md` |
| DOC-REF-06 | `docs/dev/reference/TESTING.md` |
| DOC-REF-07 | `docs/exams/cosmetic/reference/TEXTBOOK_REFERENCE_MAPPING.md` |
| DOC-REF-08 | `docs/dev/reference/ENGINEERING_PRACTICES.md` |
| DOC-REF-09 | `docs/dev/reference/SCREEN_MAP.md` |
| DOC-REF-10 | `docs/dev/reference/SOFTWARE_ENGINEERING_TECHNIQUES.md` |
| DOC-REF-11 | `docs/dev/reference/PROJECT_STRUCTURE_TOUR.md` |
| DOC-REF-12 | `docs/dev/reference/CODE_READING_GUIDE.md` |
| DOC-REF-13 | `docs/dev/reference/FEATURE_MAP.md` |
| DOC-REF-14 | `docs/dev/reference/GATE_MAP.md` |
| DOC-REF-15 | `docs/dev/reference/PROJECT_METRICS.md` |
| DOC-REF-16 | `docs/dev/reference/PROJECT_OVERVIEW.md` |
| DOC-REF-17 | `docs/dev/reference/TOOLS_MAP.md` |
| DOC-REF-18 | `docs/dev/reference/CONVENTIONS_CHEATSHEET.md` |
| DOC-REF-19 | `docs/dev/reference/COMMANDS.md` |
| DOC-REF-20 | `docs/dev/reference/DOCX_GENERATION.md` |
| DOC-REF-21 | `docs/exams/hazmat/reference/TEXTBOOK_REFERENCE_MAPPING.md` |
| DOC-REF-22 | `docs/dev/reference/QNET_2027_EXAM_CHANGES.md` |
| DOC-REF-23 | `docs/exams/eleceng/reference/KEC_COVERAGE_MATRIX.md` |
| DOC-REF-24 | `docs/exams/elecindeng/reference/KEC_COVERAGE_MATRIX.md` |
| DOC-RBK-01 | `docs/dev/runbooks/AUDIO_HOSTING_GUIDE.md` |
| DOC-RBK-02 | `docs/dev/runbooks/COMBO_GENERATION_GUIDE.md` |
| DOC-RBK-03 | `docs/dev/runbooks/CONTENT_WORKFLOW.md` |
| DOC-RBK-04 | `docs/dev/runbooks/DEPLOYMENT_GUIDE.md` |
| DOC-RBK-05 | `docs/dev/runbooks/MULTI_MACHINE_SETUP.md` |
| DOC-RBK-06 | `docs/dev/runbooks/Supabase_Custom_SMTP_MagicLink_OTP_설정가이드.md` |
| DOC-RBK-07 | `docs/dev/runbooks/TEXTBOOK_AUTHORING_GUIDE.md` |
| DOC-RBK-08 | `docs/dev/runbooks/TEXTBOOK_REPLACEMENT_RUNBOOK.md` |
| DOC-RBK-09 | `docs/dev/runbooks/VERIFY_DEPLOY_PIPELINE.md` |
| DOC-RBK-10 | `docs/dev/runbooks/NEW_EXAM_RUNBOOK.md` |
| DOC-RBK-11 | `docs/dev/runbooks/UIUX_VERIFY_RUNBOOK.md` |
| DOC-RBK-12 | `docs/dev/runbooks/REF_PDF_EXTERNALIZATION.md` |
| DOC-RBK-13 | `docs/dev/runbooks/STORY_PATCH_GUIDE.md` |
| DOC-RBK-14 | `docs/dev/runbooks/WHEN_THINGS_BREAK.md` |
| DOC-RBK-15 | `docs/dev/runbooks/INCIDENT_2026-10-17_SUPABASE_PAUSE.md` |
| DOC-RBK-16 | `docs/dev/runbooks/PILOT_EXAM_PROMOTION.md` |
| DOC-RBK-17 | `docs/dev/runbooks/DISCORD_ADMIN.md` |
| DOC-RBK-18 | `docs/dev/runbooks/DISCORD_COMMUNITY_SETUP.md` |
| DOC-RBK-19 | `docs/dev/runbooks/CONTENT_PIPELINE_SPEC.md` |
| DOC-RBK-20 | `docs/dev/runbooks/GATE_TROUBLESHOOTING.md` |
| DOC-RBK-21 | `docs/dev/runbooks/LFS_MIGRATION.md` |
| DOC-RBK-22 | `docs/dev/runbooks/STORY_TYPE_DESIGN_GUIDE.md` |
| DOC-RBK-23 | `docs/dev/runbooks/E2E_TEST_SUPABASE.md` |
| DOC-RBK-24 | `docs/dev/runbooks/FACILITY_DATA_OPS.md` |
| DOC-RBK-25 | `docs/dev/runbooks/REF_IMG_EXTERNALIZATION.md` |
| DOC-ADR-00 | `docs/dev/adr/README.md` |
| DOC-ADR-01 | `docs/dev/adr/0001-exam-data-boot-document-write.md` |
| DOC-ADR-02 | `docs/dev/adr/0002-domain-asset-convention-paths.md` |
| DOC-ADR-03 | `docs/dev/adr/0003-localstorage-first-storage.md` |
| DOC-ADR-04 | `docs/dev/adr/0004-vanilla-js-no-framework.md` |
| DOC-ADR-05 | `docs/dev/adr/0005-window-global-data-bundles.md` |
| DOC-ADR-06 | `docs/dev/adr/0006-storage-single-funnel.md` |
| DOC-ADR-07 | `docs/dev/adr/0007-csp-self-event-delegation.md` |
| DOC-ADR-08 | `docs/dev/adr/0008-position-independence-gate.md` |
| DOC-ADR-09 | `docs/dev/adr/0009-conventions-as-gates.md` |
| DOC-ADR-10 | `docs/dev/adr/0010-ratchet-baselines.md` |
| DOC-ADR-11 | `docs/dev/adr/0011-html-partial-assembly.md` |
| DOC-ADR-12 | `docs/dev/adr/0012-content-md-ssot-committed-bundles.md` |
| DOC-ADR-13 | `docs/dev/adr/0013-single-deploy-path.md` |
| DOC-ADR-14 | `docs/dev/adr/0014-three-tier-test-stack.md` |
| DOC-ADR-15 | `docs/dev/adr/0015-jsdoc-checkjs-over-typescript.md` |
| DOC-ADR-16 | `docs/dev/adr/0016-multi-exam-registry-feature-flags.md` |
| DOC-ADR-17 | `docs/dev/adr/0017-vendored-assets-hash-manifest.md` |
| DOC-ADR-18 | `docs/dev/adr/0018-fsrs-over-sm2.md` |
| DOC-ADR-19 | `docs/dev/adr/0019-telemetry-consent-first-party.md` |
| DOC-USR-01 | `docs/exams/cosmetic/user/exam_strategy.md` |
| DOC-USR-02 | `content/exams/cosmetic/docs/formula_manual.md` |
| DOC-USR-03 | `docs/exams/cosmetic/user/subject1_numbers.md` |
| DOC-USR-04 | `docs/exams/cosmetic/user/subject2_numbers.md` |
| DOC-USR-05 | `docs/exams/cosmetic/user/subject3_numbers.md` |
| DOC-USR-06 | `docs/exams/cosmetic/user/subject4_numbers.md` |
| DOC-USR-07 | `docs/user/user_manual.md` |
| DOC-USR-08 | `content/exams/cosmetic/docs/학습안내서.md` |
| DOC-USR-09 | `content/exams/cosmetic/docs/두음법_암기_총정리.md` |
| DOC-USR-10 | `content/exams/lossadj/docs/2차_주관식_설계.md` |
| DOC-USR-11 | `content/exams/lossadj/docs/2028_개편_대비.md` |
| DOC-USR-12 | `content/exams/insadj/docs/시험_구조_안내.md` |
| DOC-USR-13 | `content/exams/insadj/docs/과목4_참고_문항.md` |
| DOC-USR-14 | `content/exams/skincare/docs/학습안내서.md` |
| DOC-USR-15 | `content/exams/skincare/docs/시험_구조_안내.md` |
| DOC-USR-16 | `content/exams/hairdresser/docs/학습안내서.md` |
| DOC-USR-17 | `content/exams/hairdresser/docs/시험_구조_안내.md` |
| DOC-USR-18 | `docs/user/PRIVACY_POLICY.md` |
| DOC-USR-19 | `content/exams/carework/docs/요양보호사_표준교재_목차_Passok_학습구조.md` |
| DOC-USR-20 | `content/exams/carework/docs/실무매뉴얼.md` |
| DOC-USR-22 | content/exams/carework/docs/적응형 학습 엔진 설계.md |
| DOC-USR-23 | content/exams/carework/docs/인물 설정표.md |
| DOC-USR-24 | content/exams/carework/docs/4단계 런타임 플로우 설계.md |
| DOC-USR-25 | `content/exams/carework/docs/학습안내서.md` |
| DOC-USR-26 | content/exams/carework/docs/웹툰 컷 가이드라인.md |
| DOC-USR-27 | content/exams/cosmetic/docs/인물 설정표.md |
| DOC-USR-28 | content/exams/hazmat/docs/인물 설정표.md |
| DOC-USR-29 | `content/exams/admagent/docs/두음법_암기_총정리.md` |
| DOC-USR-30 | `content/exams/admagent/docs/학습안내서.md` |
| DOC-USR-31 | `content/exams/appraisal/docs/두음법_암기_총정리.md` |
| DOC-USR-32 | `content/exams/appraisal/docs/학습안내서.md` |
| DOC-USR-33 | `content/exams/broker/docs/두음법_암기_총정리.md` |
| DOC-USR-34 | `content/exams/broker/docs/학습안내서.md` |
| DOC-USR-35 | `content/exams/carework/docs/두음법_암기_총정리.md` |
| DOC-USR-36 | `content/exams/compapp1/docs/두음법_암기_총정리.md` |
| DOC-USR-37 | `content/exams/compapp1/docs/학습안내서.md` |
| DOC-USR-38 | `content/exams/compapp2/docs/두음법_암기_총정리.md` |
| DOC-USR-39 | `content/exams/compapp2/docs/학습안내서.md` |
| DOC-USR-40 | `content/exams/conssafe/docs/두음법_암기_총정리.md` |
| DOC-USR-41 | `content/exams/conssafe/docs/학습안내서.md` |
| DOC-USR-42 | `content/exams/distmgr2/docs/두음법_암기_총정리.md` |
| DOC-USR-43 | `content/exams/distmgr2/docs/학습안내서.md` |
| DOC-USR-44 | `content/exams/distmgr3/docs/두음법_암기_총정리.md` |
| DOC-USR-45 | `content/exams/distmgr3/docs/학습안내서.md` |
| DOC-USR-46 | `content/exams/eleceng/docs/두음법_암기_총정리.md` |
| DOC-USR-47 | `content/exams/eleceng/docs/학습안내서.md` |
| DOC-USR-48 | `content/exams/elecindeng/docs/두음법_암기_총정리.md` |
| DOC-USR-49 | `content/exams/elecindeng/docs/학습안내서.md` |
| DOC-USR-50 | `content/exams/fireelec/docs/두음법_암기_총정리.md` |
| DOC-USR-51 | `content/exams/fireelec/docs/학습안내서.md` |
| DOC-USR-52 | `content/exams/hairdresser/docs/두음법_암기_총정리.md` |
| DOC-USR-53 | `content/exams/hazmat/docs/두음법_암기_총정리.md` |
| DOC-USR-54 | `content/exams/hazmat/docs/학습안내서.md` |
| DOC-USR-55 | `content/exams/indsafe/docs/두음법_암기_총정리.md` |
| DOC-USR-56 | `content/exams/indsafe/docs/학습안내서.md` |
| DOC-USR-57 | `content/exams/indsafeind/docs/두음법_암기_총정리.md` |
| DOC-USR-58 | `content/exams/indsafeind/docs/학습안내서.md` |
| DOC-USR-59 | `content/exams/insadj/docs/두음법_암기_총정리.md` |
| DOC-USR-60 | `content/exams/insadj/docs/학습안내서.md` |
| DOC-USR-61 | `content/exams/iteng/docs/두음법_암기_총정리.md` |
| DOC-USR-62 | `content/exams/iteng/docs/학습안내서.md` |
| DOC-USR-63 | `content/exams/itindeng/docs/두음법_암기_총정리.md` |
| DOC-USR-64 | `content/exams/itindeng/docs/학습안내서.md` |
| DOC-USR-65 | `content/exams/labor/docs/두음법_암기_총정리.md` |
| DOC-USR-66 | `content/exams/labor/docs/학습안내서.md` |
| DOC-USR-67 | `content/exams/lossadj/docs/두음법_암기_총정리.md` |
| DOC-USR-68 | `content/exams/lossadj/docs/학습안내서.md` |
| DOC-USR-69 | `content/exams/skincare/docs/두음법_암기_총정리.md` |
| DOC-USR-70 | `content/exams/insadj/docs/모범답안_검수_판정노트.md` |
| DOC-BIZ-01 | `docs/exams/cosmetic/business/FORMULA_OS_경쟁전략.md` |
| DOC-BIZ-02 | `docs/exams/cosmetic/business/맞춤형화장품_조제관리사_자격증플랫폼_사업기획서.md` |
| DOC-BIZ-03 | `docs/exams/cosmetic/business/맞춤형화장품판매업소_조사_2026-09.md` |
| DOC-BIZ-04 | `docs/exams/cosmetic/business/유튜브_홍보동영상_제작의뢰서.md` |
| DOC-BIZ-05 | `docs/exams/cosmetic/business/판매업소_인터뷰_스크립트.md` |
| DOC-BIZ-06 | `docs/exams/carework/business/CareOS_경쟁전략.md` |
| DOC-BIZ-07 | `docs/exams/carework/business/종사자_인터뷰_스크립트.md` |
| DOC-BIZ-08 | `docs/exams/carework/business/유튜브-숏츠-시리즈-제작의뢰서.md` |
| DOC-BIZ-09 | `docs/exams/cosmetic/business/유튜브-숏츠-시리즈-제작의뢰서.md` |
| DOC-BIZ-10 | `docs/exams/carework/business/이용자_관점_평가_2026-11-13.md` |
| DOC-BIZ-11 | `docs/exams/carework/business/개인정보처리_위탁계약서_초안.md` |
| DOC-BIZ-12 | `docs/exams/carework/business/전문가검토_의뢰서.md` |
| DOC-BIZ-13 | `docs/dev/business/자격시험_학습매체_경쟁분석.md` |
| DOC-BIZ-14 | `docs/exams/skincare/business/BeautyOS_MVP.md` |
| DOC-ARC-01 | docs/exams/cosmetic/report_archive/Cosmetic Master Business Plan.md |
| DOC-ARC-02 | `docs/exams/cosmetic/report_archive/EXTERNAL_REVIEW_LEARNING_PRO.md` |
| DOC-ARC-03 | `docs/exams/cosmetic/report_archive/FEATURE_PROPOSALS.md` |
| DOC-ARC-04 | `docs/exams/cosmetic/report_archive/FORMULA_OS_DESIGN.md` |
| DOC-ARC-05 | `docs/exams/cosmetic/report_archive/PASS_CORE_LOOP_REVIEW.md` |
| DOC-ARC-06 | `docs/exams/cosmetic/report_archive/PASS_TO_PRACTICE_STRATEGY.md` |
| DOC-ARC-07 | `docs/exams/cosmetic/report_archive/PRO_MULTI_EXAM_EVALUATION.md` |
| DOC-ARC-08 | `docs/exams/cosmetic/report_archive/법령최신확인결과.md` |
| DOC-ARC-09 | `docs/exams/cosmetic/report_archive/오답위험_분석보고서.md` |
| DOC-ARC-10 | `docs/exams/cosmetic/report_archive/출제비중기반학습방법.md` |
| DOC-ARC-11 | `docs/exams/cosmetic/report_archive/출제비중분포조사결과.md` |
| DOC-PPL-01 | `ref-pipeline/README.md` |
| DOC-PPL-02 | `ref-pipeline/audiobook/README.md` |
| DOC-PPL-03 | `ref-pipeline/audiobook/AUDIOBOOK_SUMMARY.md` |
| DOC-PPL-04 | `ref-pipeline/tests/fixtures/probe.md` |
- **인코딩**: UTF-8 (BOM 없음)
- **신규 문서 추가 시**: 이 인덱스의 해당 분류 표에 행 추가 + 읽기 순서 경로에 필요 시 반영
- **시점 스냅샷 문서** (리뷰·조사 보고서): `docs/exams/<id>/report_archive/`에 두거나 문서 상단에 작성 시점 명시
- **문서 범위**: 모든 문서 상단에 `> **범위**: platform | exam:<id>` + `· 판본: none | textbook | refmat` 표기 — `check:docs`가 누락·위치 불일치를 검증. `docs/exams/<id>/` 아래 문서는 반드시 `exam:<id>`, 그 외는 `platform`
