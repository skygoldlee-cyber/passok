# AGENTS.md — AI 에이전트 프로젝트 가이드라인

> 이 파일은 Devin, Claude Code, Cursor 등 AI 코딩 에이전트가 프로젝트에 진입했을 때 참조하는 가이드라인입니다.
> **문서 ID**: DOC-ROOT-02
> **범위**: platform · 판본: none
> **관련 SPEC ID**: 해당 없음 (작업 가이드 — ID 인용 규약은 별도 절)

## 프로젝트 개요

**PassOK** — 멀티시험 자격시험 학습 플랫폼. 시험은 콘텐츠 팩(`content/exams/<id>/` + `exams.json` 엔트리)으로 온보딩되며, 기본 팩은 맞춤형화장품 조제관리사(`cosmetic`, 앱명 Passmula + Formula OS 실무 배합). 시험 전용 실행 모듈은 `src/exams/<id>/`에 격리된다 (SPEC DA-13).

- 순수 HTML/CSS/JavaScript (Vanilla ES Modules, 프레임워크 없음)
- PWA (Service Worker 오프라인 캐시, 설치 가능)
- Vercel 정적 배포 + **선택적 Supabase** (로그인 사용자 클라우드 동기화 — 미설정 시 앱 정상 동작)
- 사용자 진행 상황은 localStorage가 1차 저장소 (계정 없이 전 기능 사용 가능)

## 핵심 명령어

> **주의**: Windows PowerShell 환경. `npm`/`npx` 스크립트가 실행 정책으로 차단되므로 `npm.cmd`/`npx.cmd` 사용.
> **환경 요구사양**(Node/Python 버전, 선택 도구, 최초 설정 절차)은 `docs/dev/reference/DEV_ENVIRONMENT.md` 참조.
> **전체 명령 카탈로그**: `docs/dev/reference/COMMANDS.md` — npm 스크립트·검증 단계 전체 표 (⚙️ 생성물. 정본: package.json + tools/check/steps.js, 재생성 `npm run build:commands`). 아래는 일상 진입점만 발췌.

```powershell
# 테스트
npm.cmd test                          # 유닛 테스트 (node --test)
npm.cmd run test:dom                  # DOM 테스트 (Vitest + jsdom)
npm.cmd run test:e2e                  # E2E 테스트 (Playwright 실브라우저 — serve.js 자동 기동)
npm.cmd run test:all                  # 전체 테스트 (unit + parser + dom)

# 빌드·파생물
npm.cmd run build:data                # content/exams/<id>/*.md → data/exams/<id>/ 번들 생성 (전 시험 순회)
npm.cmd run build:derived             # 파생 생성물 일괄 재생성 — 콘텐츠·SPEC·테스트·스크립트 변경 후 신선도 게이트 복구 명령 (임베딩 제외 — build:derived:full)
npm.cmd run build:html                # index.template.html + html/views·exams → index.html 조립 (뷰 마크업 변경 시 필수)
npm.cmd run check:html                # index.html 조립 신선도 비교 (pre-push·CI 게이트)
npm.cmd run build:landing             # landing.template.html + exams.json → landing.html 조립 (LP-02)
npm.cmd run build:commands            # package.json·steps.js → COMMANDS.md 명령 카탈로그 재생성

# 콘텐츠 동기화 (교재·문제은행 파일 추가/이름변경/삭제 시 — build:data에 자동 통합)
node tools/sync/sync_citation_lines.js --check   # 인용 라인번호 동기 상태 확인만
node tools/sync/sync_textbook_files.js           # 파일 ↔ manifest·sw.js MD_ASSETS 구조 동기화 (--check=보고만, --rename <구> <신>=파일명 변경 전파)

# 로컬 서버 (vercel.json 헤더 미러링 — 프로덕션 CSP·캐시 정책 그대로 적용)
npm.cmd run serve                     # http://localhost:3000 (index.html·data/ 번들은 git 미추적 — 생성물 없으면 빌드 안내 후 종료)

# 배포
npm.cmd run deploy                    # 배포 가드(clean tree + CI success 확인 + 파생물 재생성) → sw/버전 스탬프 → vercel --prod → deploy/<버전> 태그 + 스탬프 확정 커밋
# ※ 사용자가 "배포"라고 요청하면 이 명령 하나로 전체 단계 수행
# ※ `vercel --prod` 직접 실행 금지 — 미푸시 커밋/미커밋 변경이 프로덕션에 올라감

# CI 진단·재실행
npm.cmd run ci:diagnose               # CI 실패 위치 진단 — 실패 잡·스텝 나열 (기본 HEAD, 인자 sha · --specs=실패 e2e 샤드)
npm.cmd run ci:watch                  # 최신 CI run 감시 — 실패 잡 로그 출력 (--deploy=통과 시 배포 체인)
npm.cmd run ci:retrigger              # CI 플레이크 재실행 — 빈 커밋 push → 완료 폴링 (로컬 재현 통과 확인 후 사용)
# ※ CI 실패 시 절차: ci:diagnose → 실패 스텝 로컬 재현 → 통과하면 ci:retrigger, 실패하면 수정
# ※ 만성 플레이크 스펙 임시 제외: PW_QUARANTINE="visual.spec" npm run test:e2e (playwright.config.js testIgnore)

# 전체 점검 (단일 진입점 — run.js 실행기 + steps.js 레지스트리 · 비-serial 단계 워커풀 병렬(--jobs N, 기본 3) · --ref로 diffScoped 단계 축소)
npm.cmd run check:all                 # 저장소 전체 검증 (preset all)
npm.cmd run check:all:quick           # DOM 테스트 생략 빠른 점검
npm.cmd run check:all:e2e             # 전체 점검 + E2E 실브라우저 (배포 전 완전 검증 — 시간 소요)
npm.cmd run check:ci                  # CI 게이트 로컬 재현 (preset ci · `-- --affected`=유닛을 영향 테스트 권장 세트로 치환)
npm.cmd run check -- --preset <all|ci|content|docs|refs|freshness|audit> [--quick|--content-only|--build]  # 통합 실행기
npm.cmd run check -- --step <id>      # 단일 단계만 (--list로 id 조회 — 출력 [P0|P1|P2]는 우선순위 티어)
npm.cmd run check:audit               # 감시·감사 묶음 (preset audit — P2 advisory, 실패해도 종료 0·차단 없음)
npm.cmd run audit:weekly              # 주간 저빈도 감사 (GT-03 — 고아 자산·SPEC/문서 노후 후보, full-gate 월요일 실행)
npm.cmd run check:onboard             # 시험 팩 온보딩·승격 진단 + 성숙도 티어 게이트 (exams.json tier: draft/pilot/active/retired — 미달 시 차단, retired=요건 면제 퇴역)
npm.cmd run check:size                # 시험 팩 콘텐츠 크기 예산 게이트 (content_size_baseline.json budget_mb — 초과 시 차단, --update=신규 책정·스탬프)
npm.cmd run audit:size                # 시험 팩별 콘텐츠 규모 리포트 — 추적 MB·예산 사용률·구성 (외부화·퇴역 판단 자료)
npm.cmd run pack:use -- <id>…|--all|--status  # 시험 팩 sparse 선택 체크아웃 — 작업 팩만 작업트리+LFS 실체화 (DEV_ENVIRONMENT §4)
npm.cmd run fix:all                    # 복구 트리아지 — build:derived + build:html + sync 일괄 (게이트 실패 1차 복구 명령)
npm.cmd run check:terms                # 사용자 표시 용어 정합 — Pro/Free 잔재 차단 (PLAN_TERMS=uitext-defaults.js 정본)
npm.cmd run check:provenance           # 문서 원본 선언 경로 존재 검증 — 콘텐츠 출처 추적
npm.cmd run audit:specfresh            # SPEC 활성 행 중 코드 미참조 후보 나열 (노후 요구사항 advisory)
npm.cmd run audit:doclinks             # docs/dev 미참조 문서 나열 (노후 문서 advisory)
npm.cmd run check:content             # 콘텐츠 통합 검증 (교재 교체 등 — --build=build:data 선실행 · --quick · --content-only=CI용)

# 감사·AI·복구 도구 — 개별 명령은 COMMANDS.md 카탈로그 참조
#   audit:* (cards·combo·study·tools·gates·syllabus)  # advisory 감사 — tools/audit/
#   ai:* (18개)  # AI 제작 초안 → tmp/ai_drafts/ → 사람 리뷰 → content/ 편입 (AI_AUTHORING_DESIGN.md)
#     키: AI_PROVIDER=openai|anthropic|gemini + AI_API_KEY — .env 로컬 전용, --dry-run=무키 검증
#   fix:·sync:*  # 게이트가 차단한 드리프트의 기계적 복구 — 실패 메시지의 복구 명령을 그대로 실행

# 참조자료 PDF → ref_md 변환·식약처 고시 감지 (ref-pipeline — Python, 별도 작업실)
# ※ 원본 PDF·교재/*/images/*.png 마스터는 git 추적 해제 — GitHub Releases 에셋 외부 호스팅 (DOC-RBK-12). pdf_hosting.json 선언 시험만 해당
# ※ PDF 교체/재변환 절차: ⓪ fetch:refpdfs(미복원 시) ① PDF 교체 ② convert:refs ③ verify:refs ④ ref_md_v2 → ref_md/과목N/{문서}/ 승격 (출제기준 등 과목 공통 문서는 ref_md/{문서}.md 평탄형) ⑤ check:reffresh -- --update — 교체 PDF는 릴리스 에셋에도 업로드 (해시로 감지)
# ※ ref_md는 `#L####` 라인 인용이 의존 — 항상 시각적 줄 그대로(segment=False) 변환. 대상 시험 해석(--exam > EXAM_CONTENT_ROOT > EXAM_ID > exams.json default)은 _exam_root.py 공용
# ※ 고시 감지 크론은 선택(Settings→Secrets LAW_OC_KEY) — 개정 원문 자동 확보·대조 절차 상세는 COMMANDS.md convert/fetch 그룹 + docs/dev/runbooks/
```

## 디렉토리 구조

```
index.template.html     # App Shell 템플릿 — <!-- @include --> 마커로 뷰 파셜 조립
index.html              # App Shell (생성물·git 미추적 — npm run build:html 산출, 직접 편집 금지)
landing.template.html   # 서비스 소개 랜딩 템플릿 — <!-- @landing-exams -->/@landing-demo 마커 (LP-01~09)
landing.html            # 서비스 소개 페이지 (생성물·git 미추적 — npm run build:landing 산출)
html/views/             # 뷰 마크업 파셜 12개 — 뷰 HTML 편집은 여기서, build:html로 재생성
html/exams/<id>/        # 시험 도메인 뷰 파셜 (지연 주입 — formula.html 등, data-lazy-view)
  carework/care-calc.html # carework 장기요양 비용 계산기 뷰 파셜 (Phase 1, DOC-DSN-42)
  carework/care-card.html # carework 상황별 대처카드 뷰 파셜 (Phase 2)
  carework/care-log.html  # carework 요양일지 생성기 뷰 파셜 (Phase 3)
  carework/care-audit.html # carework 기관 평가 체크리스트 뷰 파셜 (Phase 4)
  carework/care-handover.html # carework 인수인계서 뷰 파셜 (Phase 5)
  carework/care-visit.html  # carework 면회·방문 기록 뷰 파셜 (Phase 6c)
  carework/care-client.html # carework 대상자 명부 뷰 파셜 (Phase 6d)
  carework/care-incident.html # carework 사고·낙상 보고서 뷰 파셜 (Phase 6d)
  carework/care-roster.html # carework 교대 근무표 뷰 파셜 (Phase 6d)
  carework/care-finder.html # carework 요양기관 찾기 뷰 파셜 (Phase 6g)
  carework/care-forms.html  # 보고서·서식 모음 뷰 파셜 (정적 링크 디렉터리)
  carework/care-custom-form.html # carework 기관 자체 양식 뷰 파셜 — 등록·편집·기입·출력 완결 (CO-17)
  carework/facility-join.html # carework 기관 가입 클라이언트 뷰 파셜 (Phase 6a)
  carework/facility-admin.html # carework 기관 관리 어드민 뷰 파셜 (Phase 6a)
  carework/care-webtoon.html # carework 웹툰 버블 뷰 파셜 (이야기 슬롯 → 말풍선 컷)
  carework/care-flow.html # carework 4단계 학습 흐름 뷰 파셜 (미리풀기→이야기→요약→시나리오, DOC-USR-24)
style.css               # CSS 진입점 (@import로 모듈 로드) — 컨트롤 높이 --control-h-sm/md/lg · 행간격 --gap-ctl/group/sec 토큰 규약 (SPEC §4.8.9, UX-CTL)
sw.js                   # Service Worker
manifest.webmanifest    # PWA 매니페스트
manifests/              # 시험별 PWA 매니페스트 (<id>.webmanifest — build:exams-list 생성물, pwa-manifest.js가 활성 시험 파일로 링크 교체)
feature-plan.json       # 기능별 무료/Pro 전환 설정 (pro = 배지+안내, free = 완전 무료)
.env.example            # 루트 .env 스키마 정본 — 선언 키 목록·용도 (check:env 대조 기준, 시크릿 값 기재 금지)
serve.js                # 로컬 개발 서버
src/                    # ES Modules
  shell/app.js                # 메인 애플리케이션 로직 (초기화, 이벤트 위임, 라우팅)
  shell/app-dashboard.js      # 대시보드 셀렉트·시험/리소스 카드·스토리지 경고 (app.js 분리)
  shell/app-shell.js          # 뷰포트·가로세로·data-click 접근성·시험 브랜딩(타이틀·로고·아이콘·앱명)·기능 플래그 (app.js 분리)
  shell/app-fallback.js       # ESM 로드 실패 시 자동 복구 (모바일 PWA 대응)
  shell/boot-modal-queue.js   # 부팅 모달 우선순위 큐 — 1개씩 순차 표시 (UX-FB-09)
  shell/banner-mgr.js         # 배너 동시 표시 상한 2·우선순위 회전 복귀 (UX-FB-09)
  shell/offline-gate.js       # 오프라인 네트워크 기능 비활성+사유 안내·클릭 차단 (UX-PWA-08)
  shell/router.js           # 뷰 라우터 (navigateToView, getViewTitles, initViewHashRouting — #/슬러그 딥링크·뒤로가기)
  core/                # 플랫폼 코어 — 의존성 리프·기반 계층 (전 모듈이 참조)
    dom.js               # 널 가드 내장 DOM 헬퍼 (setText/toggleCls/showEl — 호출부 if 가드 제거·복잡도 억제)
    entity-store.js      # localStorage 엔티티 스토어 팩토리 — 시험 도메인 *-store의 공통 CRUD·한도·훅 계약 (list/add/update/remove/save)
    store-fields.js      # 스토어 공통 부품 — loadItems/saveItems(+Async)·newId·clamp*/pickEnum/numOrNull/sanitizeStringList (시험 무관)
    exam-context.js      # 활성 시험 해석/전환, scopedKey 네임스페이스, hasFeature, getExamAppName(시험별 앱 이름 — exams.json appName)
    paths.js             # 파일 경로 상수 중앙 관리 (시험 루트 인지형)
    sanitize.js          # XSS 방어 (escapeHTML, safeTextWithBreaks, esc, stripTags)
    sha256.js            # 안정적 ID 해시
    state.js             # 전역 상태 + 진행 영속성 (saveProgress — 저장은 storage.js 위임)
    storage.js           # 저장소 추상화 계층 — 백엔드 교체 가능(getItem/setItem 동기·Async 이중 API), 스코프·쓰기훅·쿼터 감지 중앙화
    storage-keys.js      # localStorage 키 중앙 관리
    types.js             # 중앙 JSDoc 타입 정의 모듈 (@spec none)
    uitext-defaults.js   # 플랫폼 공통 UI 텍스트 기본값 + mergeUiText (manifest.uiText > 공통 > 템플릿 순, DA-12)
    utils.js             # 공통 유틸리티 (shuffle·todayKey/localDateKey·getChosung·escapeRegExp·debounce·fmtClock/fmtMMSS)
  ui-utils.js           # showToast, showConfirm, trapFocus + 훈련 공용 마크업(markChoiceButtons·wrongReviewHtml·trainerResultHtml·showAnswerFeedback)
  voice.js              # 음성 입력 공용 — Web Speech API ko-KR 토글, 미지원 시 🎤 숨김 (시니어 타자 부담 감소)
  search/search-index.js       # 통합검색 인덱스 코어 순수 로직 (소스 레지스트리·시험 스코프 무효화·지연 소드 상태머신·어절 역색인·티어 랭킹 — TS-08~09,TS-13~18)
  search/search-sources.js     # 통합검색 콘텐츠 소스 프로바이더 (교재 섹션 수집·서사/참조/문제은행 로더·리더 이동 페이로드 해석 — TS-10~12,TS-18)
  search/search-morpheme.js    # 검색 형태소 경계 판정·동의어 확장 순수 로직 (어휘 마이닝·DP 커버·termHitQuality·expandSynonyms — TS-13/TS-14)
  content/data-loader.js        # 온디맨드 콘텐츠 로더 (DataLoader)
  content/unpack.js             # pk1 번들 디코더 (DA-16 — 콘텐츠 비평문화)
  content/pdf-utils.js         # PDF 생성 지연 로더 — jsPDF+html2canvas 벤더, 미리보기 렌더→PDF File (CO-13)
  content/docx-utils.js        # Word(.docx) 생성 — 미니멀 OOXML 직접 작성 (zip stored 엔트리, 의존성 없음, CO-13)
  content/doc-wm.js            # 문서 워터마크 공용 — "기관명 · 출력일" 문구 규약(docWmText) + DOM 오버레이(docWmHtml). docx/pdfFileFromEl의 wm 인자 + css/doc-export.css와 세트 (CO-13)
  content/name-fmt.js          # 성명 표기·마스킹 공용 — 성·이름 한 칸 규칙(fmtDocName/fmtDocNames)·개인정보 가림(maskDocName/maskDocPhone), 성씨 게이트로 오변환 방지
  content/checklist-import.js  # 점검표 파일 → 섹션 파서 공용 — 헤더 매핑·열 휴리스틱·sha256 안정 id (CO-19)
  content/doc-stamp.js         # 생성 문서 추적 번호 — `유형-YYYYMMDD-내용해시6` (cosmetic FO-70 체계, CO-22)
  content/doc-issues.js        # 문서 발행 대장 팩토리 — 시험별 키/기관명 결합형 공용 스토어 (CO-22)
  content/doc-export.js        # 내보내기 메뉴 골격 팩토리 — createDocExport({org, issue, ui, ...}) 주입형, 시험 팩은 docShare 어댑터만 export (CO-13, CO-22)
  content/doc-md.js            # 문서 MD 초안 빌더·미리보기 팩토리 — createDocMd({org, sign}) 공급자 주입형, 시험 팩은 내용(MD)만 제공 (CO-13, DA-24)
  content/md-tokens.js         # 문서 MD 분류 규약 공용 정본 — 마커·인라인·이미지 토큰 + apprRoles·imgLineKey (doc-md·docx-utils 공유, CO-13, DA-24)
  content/qr.js                # QR 인코더 — 의존성 0, 매트릭스/PNG/data URL (문서번호 검증용, CO-22)
  study/scratchpad.js          # 스크래치패드 캔버스 (계산 연습용)
  study/trainer-calc.js       # 계산 트레이너 문제 생성기 (순수 로직, 전역 스코프 실행)
  study/spaced-repetition.js  # FSRS 간격 반복 저장 어댑터 (스케줄 수학은 passloop/core/fsrs.js 위임, 공용 API)
  study/study-aids.js         # 학습 보조 (기출·중요 마커 추출 카드, 숫자 암기표)
  study/study-tracker.js      # 학습 캘린더/목표 추적 배럴 (re-export — 분리: -activity 캘린더·목표, -plan D-day·역산, -adherence 준수율·마일스톤, -alloc 과목별 가중 배분)
  study/study-tracker-activity.js    # 학습 캘린더 기록 + 일일/주간 목표 (recordStudyActivity, getStudyGoals)
  study/study-tracker-plan.js        # 시험일·D-day·역산 학습 계획 (computeStudyPlan, getDDay, getExamLeadStatus)
  study/study-tracker-adherence.js   # 계획 준수율·학습 마일스톤 (computePlanAdherence, evalStudyMilestones)
  study/study-tracker-alloc.js       # 과목별 가중 배분 순수 로직 (computeSubjectAllocation, apportionByWeight, selectExamRiskSession)
  study/statement-tracker.js  # 진술 원자(sid) 단위 오판 통계·졸업 추적 (FSRS 연동)

  search/semantic-index.js     # 의미 유사도 이웃 인덱스 조회 — 사전계산 임베딩 번들 지연 로드 (SEM-02~04, features.semantic) + 앵커 프록시 자유 검색 searchByText (SEM-08 v1)
  study/reader-notes.js       # 리더 섹션 메모 스토어 — 북마크 키(subj|chapterKey|title) 매핑 scoped 저장 (TR-30)
  shell/shortcuts-help.js     # 키보드 단축키 도움말 — SHORTCUT_GROUPS 정본 + `?` 키 오버레이 (UX-HELP-01)
  study/recommendations.js    # 합격 전략 추천 엔진 + 예상 점수 추정 + 실제 결과 보고 (순수 로직)
  study/analysis-engine.js    # 학습 진단 심층 분석 순수 로직 (AN-01~09 — 예측 점수·취약 단원·주간 리포트)
  study/passloop-adapter.js   # PassLoop 엔진 런타임 어댑터 — 신호 수집·ContentIndex 포트 구현 (subj:§N.M 정규화, AI-40)
  study/learner-profile-store.js # PassLoop 취약 개념 프로필 영속화 어댑터 — ai_learner_profile LRU 맵 (AI-41)
  passloop/                   # PassLoop 학습엔진 — 순수 코어 (코어 외부 import 금지·check:imports 강제, 포트 주입 — DOC-DSN-56 §3.7)
    ports.js                  # 엔진 포트 계약 타입 정의 (ContentIndex·신호·설정 JSDoc — 런타임 코드 없음)
    core/fsrs.js              # FSRS-6 기억 모델 순수 함수 (DSR 상태 전이·간격 산출·SM-2 지연 변환)
    core/knowledge-tracing.js # BKT 단원 숙달 추정 순수 함수 (관측 시퀀스 → P(L), D-22)
    core/personalization.js   # 개인 맞춤 고도화 순수 로직 (PS-01~11 — 약점 개념 클러스터·취약 자동편성·통합 큐·합격 확률·딥링크·FSRS/BKT 피팅·원인 추론·주간 리포트·클리닉)
    core/concept-drill.js     # 개념 문항 딥링크 선별 순수 로직 — #/trainer/concept/<cid> 진입 시 conceptId 직접 일치→같은 장 인접 보충, 오답/미풀이 우선 (DR-08, DOC-DSN-52)
    core/mastery.js           # 개념 숙련도 산출 순수 로직 (신호 집계·점수·등급·추천 — AI-40)
    core/learner-profile.js   # 취약 개념 프로필 연산 순수 로직 (LRU·만료·top5 — AI-41)
    index.js                  # 엔진 공개 API (재export — 어댑터·뷰는 여기만 소비)
  shell/command-palette.js    # 통합 검색 팔레트 (Ctrl+K) — 뷰/교재/카드/퀴즈/성분/문제집 검색·실행
  study/weak-items.js         # 약점(오답) 항목 ID 문법·해석 공용 모듈 (weak_quiz_/weak_sim_ 접두사, 퀴즈·카드 인덱스 캐시, DOM 비의존)
  content/questions.js          # 문항 스키마 (single/combo/short/ox), deriveComboAnswer, validateQuestion (샘플 문항은 tests/fixtures/sample-questions.js)
  written/written-practice.js   # 주관식 연습 자기채점 런타임 — ###S 파서 + 답안 서술·rubric 체크 오버레이 (WP-01~06, manifest.written + features.writtenPractice)
  written/written-grading.js    # 주관식 AI 보조 채점 — 공급자(openai·anthropic·gemini) 직접 호출 + rubric 항목 판정 파싱 (WP-07~08, 키 디바이스 로컬)
  content/combo-doc.js          # 복수정답형 드릴 → 문제집 MD 런타임 직렬화 (과목N_복수정답형.md 산출물 대체)
  shell/doc-overlay.js        # MD 문서 오버레이 공용 베이스 — 세션 캐시·번들 주입·TOC·셸 수명주기 (exam/manual 뷰어 공용)
  shell/modal-back.js         # 모달/오버레이 뒤로가기 닫기 — is-hidden 토글 감시 + 동일 URL 마커 pushState/popstate
  charts.js             # SVG 레이더/꺾은선 차트
  pdf-registry.js       # 참조자료 경로 매핑 (생성물 — 시험별 테이블, getRefTables())
  law-links.js          # 참조 문서 → law.go.kr 원문 링크 매퍼 (생성물 — content/lawdb.json + references.json lawRefs → build:pdf-registry)
  shell/notice-check.js       # 식약처 고시 감시 — 다문서 배너·실시간 확인 버튼·상태 패널·참조 링크 현행본 보정
  reader/               # 교재·문서 읽기/표시 모듈 (뷰어·파서·TOC·줌·Mermaid)
    exam-viewer.js        # 문제집/참조자료 MD 뷰어
    manual-viewer.js      # 학습안내서/매뉴얼 MD 뷰어
    glossary-query.js     # 용어집 인덱스 쿼리 API (getGlossaryIndex())
    html-viewer.js        # 외부 HTML 콘텐츠 뷰어
    reader-format.js      # 교재 본문 포맷터
    reader-toc.js         # 리더 목차 추출 순수 헬퍼 (메타 섹션 필터·계층 판정·하위 헤딩)
    textbook-core.js      # 교재 MD 파싱 공통 코어 (런타임·빌드 플러그인 공유)
    textbook-parser.js    # 교재 MD 파서 런타임 진입점 (textbook-core.js 어댑터)
    textbook-edition.js   # 교재 개정 감지 배너 — registry.textbookEdition vs textbook_edition_seen (P-14)
    markdown-parser.js    # 공통 MD 파서
    mermaid-utils.js       # Mermaid 다이어그램 설정
    mermaid-render.js      # Mermaid 지연 로딩 + 컨테이너 렌더링 + 다이어그램 확대 모달 (reader/search/manual 공용, 모바일은 모달 내 핀치 제스처 — TR-26)
    image-zoom.js          # 교재 본문 이미지(.reader-img) 라이트박스 확대 모달 — 모바일도 바인딩, 모달 내 핀치 제스처 (TR-26)
    webtoon-render.js      # 웹툰 버블 렌더 공용 모듈 — story:start 씬 파싱·화자 추정·말풍선 렌더
    quickcheck.js          # 리더 "이해도 점검" 퀵체크 — 섹션 말미 OX/단답 채점 + 개념 드릴 연결 (AI-43)
    zoom-gestures.js       # 줌 모달 공용 핀치·패닝·더블탭 제스처 (Pointer Events, touch-action:none 표면, 이미지·머메이드 모달 공용 — TR-26)
  keyword-index.js      # 교재 셀→참조자료 키워드 매핑 (시험별 — 자동 생성)
  telemetry/web-vitals.js         # Core Web Vitals 모니터링

  telemetry/error-telemetry.js    # 런타임 오류 텔레메트리 — error/unhandledrejection 수집 + 세션 핑(kind=session, 오류율 분모) → client_errors 익명 insert (미설정 시 no-op, 오류 세션 상한·중복 억제)
  telemetry/usage-telemetry.js    # 과업 퍼널 텔레메트리 — quiz/daily start↔complete 이벤트 → usage_events 익명 insert (세션당 랜덤 UUID 쌍 묶기·이벤트 상한, 미설정 시 no-op)
  telemetry/telemetry-session.js  # 텔레메트리 공유 세션 ID — 페이지 로드당 랜덤 UUID 1개를 client_errors·usage_events·bug 피드백(meta.session_id)이 공유하는 join 키 (사용자 식별 아님)
  telemetry/telemetry-consent.js  # 텔레메트리 동의·익명 설치 ID — opt-out 플래그(telemetry_opt_out)+최초 고지 마커+getInstallId(DEVICE_ID 재사용) (UX-MET-06/07, ADR-0019)
  shell/exam-data-boot.js     # 활성 시험 데이터 번들 부트 (클래식) — 파싱 중 {dataRoot}/registry.js·id_migration.js 동기 삽입, 비활성 시험 번들 미로드
  content/csv-utils.js          # CSV 파서·EUC-KR 폴백 디코딩·BOM 직렬화 (사전 내보내기 등 공용)
  content/xlsx-utils.js         # Excel(.xlsx/.xls) 읽기·쓰기 — SheetJS 지연 로드 (readTableFile·downloadSheet)
  pwa/                  # PWA 부트·설치·매니페스트 모듈
    pwa-install.js        # PWA 설치 프롬프트 설정
    pwa-install-capture.js # beforeinstallprompt 조기 캡처 + SW 조기 등록 (<head> 즉시 실행, 클래식 스크립트)
    pwa-manifest.js       # 시험별 동적 PWA 매니페스트 (클래식 스크립트 — 빌드 산출물 manifests/<id>.webmanifest 실제 파일로 링크 교체 + 문서 제목·설명·apple-mobile-web-app-title 갱신, blob: 금지)
    app-badge.js          # 설치 PWA 아이콘 "미적용 업데이트" 플래그 배지 — setAppBadge()/clearAppBadge, standalone·API 존재 게이트 (P-15). Windows는 렌더러 결함(빈 원 상시 잔존)으로 set 비활성·clear만 수행 + Android 대체 경로 showNotification 업데이트 알림 (P-17)
    version-watch.js       # 배포 버전 감시 — data/version.js 무캐시 폴링(부팅 즉시+5분+탭 복귀)으로 APP_VERSION 불일치 시 새 버전 프롬프트 배너+아이콘 배지/알림 → 확인 시 SW 캐시 우회 리로드
    wake-lock.js          # 화면 꺼짐 방지 — Wake Lock sentinel 획득·visibilitychange 재획득·설정 토글 (P-16)
    share-target.js       # 공유 받기 — manifest share_target으로 수신한 텍스트/URL을 통합검색 진입어로 해석 (P-18)
    study-reminder.js     # 학습 리마인더 — SW showNotification 로컬 알림, 백로그 카드 기준 하루 1회·설정 토글 (P-19)
  shell/app-version.js        # 앱 버전 접근·표시 포맷터 (window.APP_VERSION → formatAppVersion)
  shell/whats-new.js          # 새 버전 변경 이력 알림 (APP_VERSION 비교 → 모달, 설정 "변경 이력" 재열람)
  shell/onboarding.js         # 첫 방문 시작 안내 모달 (학습 데이터 없는 최초 방문 1회, 설정에서 재열람)
  shell/feedback.js           # 의견 수신 — 설정 "의견 보내기" 모달, ?src= 유입 추적, 익명 insert, 오프라인 큐
  pro/pro-upgrade.js        # Pro 안내 — feature-plan.json 로드, PRO 배지(data-pro-feature) 제어, 한도 초과 업그레이드 모달, Free/Pro 플랜 비교 모달 (showPlanCompare — 설정 '플랜 안내'), PAYMENT_NOTICE 결제 안내 (PAY-02)
  pro/pro-redeem.js         # 라이선스 코드 활성화 — 설정 '라이선스 코드' 입력 다이얼로그 → redeem_code RPC → pro_entitled (PAY-01) + profiles.plan 서버 동기화 initPlanSync (PAY-03)
  pro/pro-expiry.js         # Pro 만료 상태 판정 + 대시보드 만료 임박·만료·연장 배너 (PAY-07) — 만료일 tombstone·시험일-만료 괴리 경고
  telemetry/usage-stats.js        # 로컬 사용 카운터 (ROAD-L5) — 뷰·액션 횟수를 기기 단위(익명 device_id) localStorage에 누적, Pro 후보 액션 20회 판정, 설정 '내 사용 통계' 모달
  shell/theme-init.js         # 테마 초기화 (즉시 실행)
  shell/theme-toggle.js       # 테마 토글 UI
  shell/landing.js            # 서비스 소개 랜딩 스크립트 — 체험 데모(퀴즈·학습계획)·설치 CTA·버전 (LP-04/05/09)
  shell/landing-redirect.js   # 신규 방문자 '/' → landing.html 안내 (LP-10 — 부트 이전 동기 판정, index.html에서 로드)
  shell/ui-mode.js            # 학습/실무 UI 모드 전환 (ui_mode 전역 키, 학습 도구 접이식)
  practice-registry.js  # 실무작업실 피처 레지스트리 — 시험 features 키 → 뷰/랜딩/지연로더/핸들러 정의 (신규 실무 피처는 여기 엔트리 추가)
  auth-sync/            # 계정·인증·클라우드 동기화 모듈
    supabase-config.js    # Supabase 프로젝트 URL·Publishable key (공개 설계상 키)
    supabase-client.js    # Supabase lazy init — vendor/supabase UMD 동적 로드
    auth-view.js          # 계정/로그인 모달 (이메일+PW·회원가입·매직링크)
    sync.js               # 클라우드 스냅샷 동기화 (sync_snapshots push/pull, dirty 훅·디바운스·충돌 확인, 고객 키 제외, Pro entitlement 게이트)
  ai/                   # 런타임 AI 클라이언트 — 서버 프록시 경유 기능 (AI-25~30, AI_COACH_DESIGN.md)
    ai-client.js        # ai-proxy Edge Function 호출 래퍼 — 세션 JWT 첨부·타임아웃·콘텐츠 해시 캐시·BYOK 폴백 분기 (AI-27~29)
    ai-key-settings.js  # AI API 키(BYOK) 설정 오버레이 — 설정 메뉴 진입점, 주관식 패널과 동일 저장 계약(로컬 전용)
    gen-gate.js         # 런타임 AI 생성물 검증 게이트 — 스키마·인용 강제·n-gram dupcheck·AI 배지 규약 (AI-37)
  globals.d.ts          # 전역 타입 선언 (jsconfig checkJs용)
  package.json          # {"type":"module"} — src/ ESM 선언
  config/
    timing.js           # 타이밍 상수 (PWA 프로브, 스와이프 임계값 등)
    cache.js            # 캐시 설정 상수
  exams/                # 시험 도메인 모듈 격리 (DA-13) — 시험 전용 실행 코드
    cosmetic/           # 맞춤형화장품 조제관리사 도메인 (domain:cosmetic)
      formula-store.js      # Formula OS — 포뮬러 CRUD·저장 한도(5개), 고객·원료 스키마 정제
      formula-rules.js      # Formula OS — 추천 규칙 (베이스·고민/피부 매핑, 안전 필터, 맞춤 규칙)
      formula-check.js      # Formula OS — 고시 한도 규정 검증 엔진 (원료 인덱스, 4상태 판정)
      formula-stability.js  # Formula OS — 제형 안정성 체크 (상 비율·상호작용·단계·pH)
      store-utils.js        # Formula OS — 스토어 헬퍼 (범용부는 core/store-fields.js re-export + 고객 필드 정제)
      batch-store.js        # Formula OS — 조제 기록(배치) 채번·QC·위생·스냅샷 (50건)
      customer-store.js     # Formula OS — 고객 카드·상담 이력(append-only) (20명)
      product-store.js      # Formula OS — 기성품 전성분 DB (순서보존·라이브분석·역조회·JSON) (30종)
      product-vision.js     # Formula OS — 기성품 사진 인식 (BYOK Gemini·이미지 전처리·JSON 추출)
      material-ledger.js    # Formula OS — 원료 입고·사용기한·재고, 기한 경고·재고 차감 (30종)
      doc-issue-store.js    # Formula OS — 문서 발행 대장 (formula_doc_issues) — 증적 문서 발행 이력 (CO-22)
      adverse-store.js      # Formula OS — 소비자 이상사례(부작용) 기록 (30건, FO-59)
      custom-ingredient-store.js # Formula OS — 자가 등록 성분 CRUD·공식 동명 차단·superseded (50종)
      biz-profile.js        # Formula OS — 사업 유형 프로파일 (맞춤형·제조업·책임판매업, 패널 게이트)
      ad-lint.js            # Formula OS — 광고 문구 금지 표현 린트 엔진 (화장품법 제13조)
      usage-guide.js        # Formula OS — 사용 안내문 생성기 (제형 템플릿+원료 주의)
      views/            # Formula OS 뷰 모듈 (practice-registry 지연 로드)
        formula.js          # Formula OS 공용 진입점 파사드 (named export 재수출 — data-click 디스패치·테스트 호환)
        formula-core.js     # 공용 상태(calc)·패널 전환·서브내비·성분 인덱스
        formula-hub.js      # 허브 초기화·사업 유형 프로파일·점검/백업 리마인더·고대비
        formula-list.js     # My 포뮬러 목록·열기/복제/삭제
        formula-calc.js     # 배합 계산기 행 렌더·검증·드래프트 자동 저장·저장
        formula-weigh.js    # 계량 모드 오버레이 (원료별 투입량 순회)
        formula-ing-modal.js # 자가 등록 성분 모달·CRUD
        formula-io.js       # 조제 기록지·작업지시서 인쇄·JSON 보내기/가져오기
        formula-recommend.js # 추천 베이스·원료 패널 + 맞춤 규칙 UI
        formula-fields.js   # 처방 작업대 고객·안정성 필드 블록
        formula-batch.js    # 조제 기록(배치) 목록·상세·저장·인쇄 + 폼 핸들러 재수출
        formula-batch-form.js # 배치 신규·보정 폼 (처방/고객 바인딩·QC·위생·LOT·기한 제안)
        formula-customer.js # 고객 관리 패널 (카드·상담 이력·역참조·기성품 알레르기 교차)
        formula-products.js # 기성품 DB 패널 (목록·폼 액션·JSON IO + 분리 모듈 재수출)
        formula-prod-state.js # 기성품 폼 공유 상태 (prodForm·전성분 칩 렌더)
        formula-prod-vision.js # 기성품 사진 인식 (LLM 초안→칩 검토, FO-41~43·46·54·55)
        formula-prod-detail.js # 기성품 상세·교차·비교 (분석·알레르기 교차·포뮬러/기성품 비교)
        formula-material.js # 원료 장부 패널 (기한 배지·경고·LOT 추적)
        formula-adverse.js  # 소비자 이상사례 기록 패널 (FO-59)
        formula-compliance.js # 법규 준수 체크리스트 + 법령 MD 링크 (유형별 세트)
        formula-sales.js    # 표시사항 검토 + 광고 문구 점검 패널 (mfg·sales 유형)
        formula-audit.js    # 종합 규정 점검 보고서 수집기 (FO-56, 유형별 게이트)
        formula-print.js    # 인쇄 빌더 (조제 기록지·라벨·안내문·종합 보고서)
        trainer-ingredients.js # 원료 배합 챌린지 (features.ingredients)
    carework/           # 요양보호사 도메인 (domain:carework) — 현장도구 Phase 1 (DOC-DSN-42)
      care-calc.js        # 장기요양 비용 계산 로직 — 재가 15%·시설 20%·감경·등급 한도
      care-calc-data.js   # 계산 상수 — 등급 월한도·부담률·감경률 (ref_md 법령 출처 주석)
      care-card.js        # 대처카드 데이터 로더 — care_cards.json fetch·조회
      care-log.js         # 요양일지 생성 로직 — 제공기준 고시 기록 항목 기반 텍스트 조립
      care-log-store.js   # 일지 로컬 저장 — 무료 10건 한도·Pro 안내 (Phase 3, 구독 핵심)
      care-audit.js       # 기관 평가 체크리스트 — audit_checklist.json + 체크 상태 로컬 저장 + 기관 업로드 커스텀 점검표 (Phase 4, CO-19 — 파서는 content/checklist-import.js 공용)
      care-handover.js    # 인수인계서 생성 로직 — 교대근무 표준 포맷 + 일지 병합 (Phase 5)
      handover-store.js   # 인수인계 기록 저장 — 외부화 시 미저장 문서 자동 저장 (기관 기록 준법)
      handover-digest.js  # 인수인계 이력 자동 집계 — 근무일 기준 대상자별 일지·사고·방문 수집 순수 로직 (CO-05)
      care-visit.js       # 면회·방문 기록 로직 — 예약→완료/취소 상태 전이 + 기록 문서 조립 (Phase 6c)
      care-visit-store.js # 방문 기록 로컬 저장 — 무료 10건 한도·Pro 안내 (Phase 6c)
      care-client-store.js # 대상자 명부 로컬 저장 — 무료 10건 한도 (Phase 6d)
      care-client-csv.js   # 수급자 CSV 왕복 (파싱·직렬화 순수 로직)
      care-client-resolve.js # clientId 해석 — 이름→명부 단일 매칭·지연 백필 (CO-01)
      care-csv-presets.js   # ERP 명부 가져오기 프리셋 — 롱텀·이지케어·케어포 컬럼 alias → 정식 헤더 정규화 (CO-07)
      care-client-field.js  # 대상자 명부 셀렉트 — datalist 자동완성·미등록 등록 제안·clientField 저장 판독 (CO-01)
      care-timeline.js      # 대상자 이력 통합 조회 — clientId+스냅샷 근사 매칭·시간순 병합 순수 로직 (CO-02)
      care-trend.js         # 관찰 추세 확인 — obs 시계열 연속 악화 감지, "기록 요약·확인 권장" 문구 (CO-04)
      care-funnel.js        # 전환 퍼널 계측 — 실무도구 첫 사용 시점·도구별 횟수 로컬 누적 (CO-12)
      care-incident.js    # 사고·낙상 보고서 로직 — 유형·중증도 + 보고서 조립 (Phase 6d)
      incident-store.js   # 사고 보고 로컬 저장 — 무료 10건 한도 (Phase 6d)
      care-roster.js      # 교대 근무표 로직 — 근무조·표 텍스트 조립 (Phase 6d)
      care-ai.js          # BYOK AI 초안 — 가명처리·전송 미리보기·BYOK 키 호출 (CO-08)
      care-report.js      # 보호자 주간 리포트 — 대상자 주간 기록 요약 텍스트 (CO-09)
      care-coverage.js    # 평가 증적 커버리지 — 점검 항목 ↔ 기록 유무 매칭 (CO-10)
      care-share.js       # 생성 문서 공유 어댑터 — content/doc-export.js 골격에 facility·발행대장 프로바이더 결합 (CO-13)
      doc-md.js           # 문서 MD 초안 빌더 바인딩 — content/doc-md.js 팩토리에 facility 공급자 결합 (CO-13)
      doc-issue-store.js  # 문서 발행 대장 — docNo별 발행 이력·판본(rev)·파일명/형식 병합 누적 (CO-13)
      form-template-store.js # 기관 자체 양식 템플릿·기입 문서 스토어 — {{키}} 파싱·치환·custom_form write-through (CO-17)
      form-template-editor.js # 양식 등록 편집기 공용 — 본문 실시간 미리보기({{키}} 기입란 칩) + 파일 추출 파이프라인 (PDF·DOCX·Excel → AI 초안, CO-17)
      care-form-pdf.js    # 양식 파일 추출 — pdf.js 텍스트·AcroForm + DOCX zip/OOXML + Excel SheetJS (CO-17)
      form-seeds.js       # 내장 도구 표준 양식 시드·본문 오버라이드 — TOOL_FORM_SEEDS·renderToolBody (CO-18)
      roster-store.js     # 근무 배정 로컬 저장 — 무료 30건 한도 (Phase 6d)
      care-admit.js       # 서류체크 스키마 정본 — 수급자 서류현황·CSV (독립 뷰는 통합 폐지)
      care-finder.js      # 요양기관 찾기 — 공공데이터 시설 검색·기관명 연결 (Phase 6g)
      facility.js         # 기관 워크스페이스 API — create/join/membership RPC (Phase 6a, DOC-DSN-43)
      views/
        care-home.js      # Care OS 홈 뷰 — 오늘 요약·추세 배지·빠른 기록 진입점 (CO-12)
        care-calc.js      # 계산기 뷰 모듈 (practice-registry 지연 로드)
        care-card.js      # 대처카드 뷰 모듈 (Phase 2)
        care-log.js       # 요양일지 생성기 뷰 모듈 (Phase 3)
        care-audit.js     # 평가 체크리스트 뷰 모듈 (Phase 4)
        care-handover.js  # 인수인계서 뷰 모듈 — navigator.share 공유 (Phase 5)
        care-visit.js     # 면회·방문 기록 뷰 모듈 — 예약·결과·기관 면회 대장 (Phase 6c)
        care-client.js    # 대상자 명부 뷰 모듈 — 등록·수정·내보내기 (Phase 6d)
        care-incident.js  # 사고·낙상 보고서 뷰 모듈 — 기관 사고 대장 공유 (Phase 6d)
        care-roster.js    # 교대 근무표 뷰 모듈 — 근무조 배정·출력 (Phase 6d)
        care-custom-form.js # 기관 자체 양식 뷰 모듈 — 등록·편집·기입·미리보기·기관등록·문서 기록 (CO-17)
        care-finder.js    # 요양기관 찾기 뷰 모듈 (Phase 6g)
        care-forms.js    # 보고서·서식 모음 뷰 모듈 (정적 링크)
        facility-join.js  # 기관 가입 클라이언트 뷰 — 초대 코드 가입·소속 표시 (Phase 6a)
        facility-admin.js # 기관 어드민 뷰 — 등록·초대코드·멤버 관리 manager 전용 (Phase 6a)
        care-flow.js   # 4단계 학습 흐름 뷰 모듈 — 개념 사이클 상태머신 (DOC-USR-24)
        care-webtoon.js  # 웹툰 버블 뷰 모듈 — 이야기 슬롯 → 말풍선 컷 렌더
  views/                # 뷰 컨트롤러 (직속 23개 + 하위 4그룹 22개)
    exam-sim/           # 모의고사 클러스터 (파사드·세션·아레나·드래프트·상태·리뷰·오답)
      exam-simulator.js           # 실전 모의고사 파사드 — 분리 모듈 재수출 + 성적 이력 저장
      exam-sim-session.js         # 모의고사 세션 수명주기 (시험 구성·시작·드래프트 복구·나가기)
      exam-sim-arena.js           # 모의고사 아레나 (타이머·OMR·문항 렌더·응답·채점 제출)
      exam-sim-draft.js           # 모의고사 임시 세션(드래프트) 저장·복구 배너
      exam-sim-state.js           # 시뮬레이터 상태
      exam-sim-review.js          # 시뮬레이터 결과 리뷰
      exam-sim-weak.js            # 오답 모의고사 (exam-simulator.js에서 분리)
    listeners/           # 이벤트 위임 클러스터 (앱·위임·사전·플래시카드·퀴즈·시뮬레이터)
      listeners-app.js            # 앱 셸 공통 (진도 초기화·설정 메뉴·접이식)
      listeners-delegation.js     # data-click/data-input 위임 (CSP 대응)
      listeners-dictionary.js     # 성분 사전 검색 디바운스
      listeners-flashcard.js      # 플래시카드 (플립·스와이프·단축키)
      listeners-quiz.js           # 퀴즈·훈련소 (제출·숫자/OX 단축키)
      listeners-simulator.js      # 모의고사 (OMR 이동·제출·단축키)
    reader/           # 리더 뷰 컨트롤러 (오디오·로더·진행·참조링크·렌더·툴바)
      reader-audio.js             # 오디오북 플레이어
      reader-loader.js            # 이야기형 챕터 로딩 + LRU 캐시 (textbook-reader.js에서 분리)
      reader-progress.js          # 리더 세션 상태 + 읽기 위치·진척 영속화 (textbook-reader.js에서 분리)
      reader-ref-links.js         # 참조자료 링크 생성·프리뷰·클릭 위임 (textbook-reader.js에서 분리)
      reader-render.js            # 챕터 본문 렌더 — TOC·섹션 카드·바인딩 (textbook-reader.js에서 분리)
      reader-toolbar.js           # 교재 리더 툴바·독서 설정·스크롤 이벤트 (textbook-reader.js에서 분리)
    quiz/           # 퀴즈 클러스터 (퀴즈·리뷰·오답원인)
      quiz.js                     # 기출 퀴즈
      quiz-review.js              # 오답 노트(복습) 목록·필터·약점 집중 퀴즈 (quiz.js에서 분리)
      quiz-wrong-cause.js         # 오답 원인 태깅·재학습 액션 (quiz.js에서 분리)
    navigation.js       # 뷰 전환 유틸 (switchView)
    textbook-reader.js  # 교재 리더 오케스트레이터 (과목·챕터 선택·진입점)
    textbook-search.js # 교재 검색 (역색인)
    flashcard.js        # 3D 플래시카드
    daily-challenge.js  # 데일리 챌린지
    dashboard.js        # 대시보드 뷰 (과목 카드·통계·히트맵)
    dashboard-queue.js  # "오늘 할 일" 단일 큐 — 추천 소스 병합·렌더 (TQ-01~05)
    analysis-view.js    # 학습 진단 뷰 (개인화 진단 카드·주간 리포트, dashboard.js에서 분리)
    personalization-view.js # 개인 맞춤 뷰 어댑터 — personalization.js ↔ 뷰·저장소 접착 (피팅 영속·클러스터·cid 해석, PS-01~11)
    score-estimate.js   # 복합 예상 점수·실제 결과 기록 (dashboard.js에서 분리)
    subject-stats.js    # 과목별 진행 통계 집계 공용 헬퍼 (dashboard.js에서 분리)
    trainer.js          # 훈련소 허브 (재수출)
    trainer-calc-practice.js  # 계산 연습기
    trainer-drills.js   # O/X 드릴 + 드릴 공통 오케스트레이션
    trainer-drill-combo.js # 복수정답형(combo) 드릴 (trainer-drills.js에서 분리)
    pomodoro.js         # 뽀모도로 타이머
    exam-select.js      # 시험 선택/전환 뷰
    dictionary.js       # 지식DB 사전 (스키마 드리븐 — manifest.knowledge → registry.knowledge)
    study-calendar.js    # 학습 캘린더/목표 뷰
    glossary-renderer.js # 용어집 렌더링
    event-listeners.js  # 이벤트 리스너 진입점 — 도메인 바인딩 합성 (listeners-*.js)
    backup.js           # 백업/복원
    offline-detection.js # 오프라인 감지 (app.js에서 분리)
css/                    # 스타일시트 모듈 (base.css, reader.css, app-responsive.css, reader-extras.css, reader-mermaid.css, trainer.css, exam.css, dashboard.css, study.css, study-calendar.css, doc-export.css, print.css, ui-overlay.css, html-viewer.css, landing.css — @import 순서가 캐스케이드, style.css 참조. landing.css만 랜딩 전용 별도 링크로 @import 예외)
  exams/<id>/           # 시험 도메인 스타일 (cosmetic/formula.css 등) — 피처 진입 시 practice-registry가 <link> 지연 주입 (style.css @import 아님 — 비활성 시험 미로드)
    carework/care-tools.css # carework 실무도구 공용 스타일 — 4피처 카드·폼·진행률·인쇄 격리 (DOC-DSN-42)
content/                # 시험 콘텐츠 컨테이너
  exams.json            # 시험 레지스트리 (멀티시험 엔트리 — 멀티시험 구조 섹션 참조)
  lawdb.json            # 공용 법령DB — law.go.kr 메타데이터 SSOT (id·slug·type·matchKeys·watch). 시험별 사용 목록은 references.json.lawRefs가 지정 → build:pdf-registry가 src/law-links.js 생성
  exams/cosmetic/       # 기본 시험 콘텐츠 루트 (contentRoot)
    manifest.json       # 과목/교재/문제은행 선언 + textbookEdition(교재 판본 라벨 — check:manifest 필수, 교체 시 런북 0d에서 갱신) + knowledge(사전 뷰 엔티티 스키마)
    references.json     # 참조자료 매핑 설정 + lawRefs(법령 링크 대상) + noticeCore(고시 감시 기준 문서)
    law_verified.json   # check_laws.py 수동 검증값 {"문서명": ["번호","시행일","판정"]}
    교재/                # 4과목 MD 파일 (표준형 4 + 이야기형 4 = 8파일, 총 19챕터 — 과목별 2·5·5·7)
    문제은행/            # 과목별 문제은행 MD
    참조자료/            # 법령고시/별표/참조자료 — PDF는 공통·과목1~4 폴더, MD 변환본은 ref_md/과목N/{문서}/{문서}.md (과목 문서) + ref_md/{문서}.md 평탄형 (출제기준 등 과목 공통 문서)
      원료/              # 원료 참조자료 MD — GENERATED-TABLE 표는 knowledge/ingredients.json에서 빌드 재생성 (마커 밖 서술만 수기)
    knowledge/          # 지식DB SSOT — ingredients.json (원료 1,402종 items + meta 버전·이력, db_version.json 계승)
    audiobook/          # 오디오북 MP3 산출물 (생성 스크립트는 ref-pipeline/audiobook/)
    number-drills/      # 숫자 암기 드릴 JSON
    피드백/              # 피드백 정본 — stmt_explain.json (sid→해설, ai:stmtfb --apply 편입 → build:drills가 진술 explain에 병합, AI-15) · card_tip.json (cardId→암기팁, ai:cards --apply 편입 → 런타임 오버레이, AI-19) · card_exclude.json (cardId→사유, 런타임 카드 목록 제외, AI-22)
    landing_demo.json    # 랜딩 체험 퀴즈 문항 (선택 자산 — 선언 시험만 랜딩 데모 노출, LP-04)
  exams/<id>/           # 추가 시험도 동일한 내부 구조 (대칭)
data/                   # 빌드 생성 번들
  exams.js              # 전역 시험 목록 (window.EXAMS_LIST)
  audio_manifest.js     # 전역 오디오 매니페스트 (시험 id 키 분리)
  version.js            # window.APP_VERSION — 배포 스탬프와 동기화
  release-notes.json    # 사용자용 변경 이력 진실 소스 (notes:draft → JSON 편집 → deploy)
  release-notes.js      # window.RELEASE_NOTES — 생성 파일 (직접 편집 금지)
  docs_md/              # 앱 공용 문서 번들 (docs/user/*.md → user_manual.js 등, MV-04)
  exams/cosmetic/       # 기본 시험 데이터 루트 (dataRoot: registry.js, subjects/, exams/, drills/, study_md/, docs_md/, id_migration.js 등)
  exams/<id>/           # 추가 시험 데이터 루트 (동일 구조)
tools/                  # 빌드·검증 스크립트
  build/                # 데이터 파이프라인 (manifest → registry + 해시 번들) + 생성기 (build_trace_matrix·scaffold_exam·drill-utils·trace·build_textbook_print 교재 인쇄 QR 산출)
  check/                # 차단 게이트·검증 스크립트 (run.js 통합 실행기·steps.js 단계 레지스트리·push_gate.js pre-push 적응형 게이트·autoderive.js pre-commit 파생물 자동 재생성·path_tags.js 경로 태그 공용 분류·check_*·verify_shell_assets·coverage_merge·impact_tests — audit_* 감사는 audit/로 분리)
  audit/                # 감사 도구 (audit_* — advisory 리포트·기준선 감사, audit:* 스크립트 진입점)
  config/               # 도구 설정 (domain-map.json 파일 계층 분류표·docs_paths_allowlist·citation_fingerprints·layer_registry z-index 대역 예외)
  state/                # 게이트 기준선·스탬프 (*_baseline.json·test_stats.json — 추적) + 로컬 산출물 (리포트·검수 큐·대시보드 — gitignore)
  sync/                 # 콘텐츠 동기화 (sync_citation_lines·sync_textbook_files)
  import/               # 외부 데이터 임포트 (import_facilities.js — 공공데이터 CSV → 실무 시설 목록, DSN-43 6g)
  deploy/               # 배포 가드 (deploy.js)
  ci/                   # CI 진단·재실행 도구 (ci_diagnose.js 실패 잡·스텝 조회 + --specs 샤드 스펙 나열 · ci_retrigger.js 빈 커밋 재트리거 + 완료 폴링)
  merge/                # git 머지 드라이버 (merge_stamps.js — 배포 스탬프 파일 자동 병합, .gitattributes merge=stamps)
  lib/                  # 공용 스캔·파싱 라이브러리 (trace_scan.js)
  ai/                   # AI 제작 지원 도구 (llm_client + 초안 생성·검수 9종, lib/ 공용 파서 — AI-01~13)
  supabase/             # Supabase 서버측 자산 — schema.sql 프로비저닝(check:supabase·check:rls 대상) + functions/ Edge Function 정본 (admin-bot·feedback-notify·ai-proxy, AI-25~26)
ref-pipeline/           # 교재·참조자료 생성/변환 독립 도구함 (PDF→MD, MD→HTML, 오디오북 TTS, 법령 검증) — 사용 절차는 ref-pipeline/README.md 참조
vendor/                 # 자체 호스팅 자산 (fonts/, fontawesome/)
tests/                  # 테스트
  unit/                 # node --test 유닛 테스트 — 주제별 하위 (gates/ 체커·게이트 회귀, engine/ 학습엔진, content/ 파서·콘텐츠, app/ 런타임 인프라, mermaid/ 다이어그램, 도메인 테스트는 unit/exams/<id>/)
  dom/                  # Vitest + jsdom DOM 테스트 — 주제별 하위 (common/·study/·reader/·exam/·shell/·pro/·search/, helpers.js 공용 셋업, 도메인 테스트는 dom/exams/<id>/)
  fixtures/             # 테스트 픽스처
  e2e/                  # Playwright 실브라우저 E2E (도메인 테스트는 e2e/exams/<id>/)
docs/                   # 문서 (인덱스: docs/README.md · 규약 정본: docs/DOC_CONVENTIONS.md=문서 · docs/CODE_CONVENTIONS.md=코드)
  dev/                  # 플랫폼 공통 개발 문서 — 아키텍처, 명세, 런북, 설계, 참조
    adr/                # 아키텍처 결정 기록 (ADR — 결정의 "왜" 보존, README.md 템플릿·규약)
  user/                 # 앱 공용 사용자 문서 (사용자 매뉴얼 — 런타임 fetch·배포 대상, 시험 무관)
  exams/cosmetic/       # 시험 종속 문서 — user·business·design·reference·report_archive (범위·판본 헤더로 선언)
```

## 아키텍처 핵심

1. **Local-First + Optional Cloud**: 순수 프론트엔드 + Vercel 정적 호스팅이 기본, Supabase는 로그인 사용자에게만 붙는 선택 레이어 (미설정 시 완전 정상 동작)
2. **Vanilla ES Modules**: `<script type="module">`, import/export, 프레임워크 없음
3. **DataLoader 온디맨드**: `{contentRoot}/*.md`를 런타임 fetch + parseMarkdown으로 렌더링
4. **Service Worker**: Cache First (HTML/JS/CSS), DATA_CACHE (MD/참조자료, 배포 간 유지)
5. **이벤트 위임**: `data-click`/`data-arg` 속성 기반, CSP `script-src 'self'` 호환
6. **멀티시험 플랫폼**: 시험별 `contentRoot`/`dataRoot` 분리 — 아래 "멀티시험 구조" 참조

## 멀티시험 구조

- **시험 레지스트리**: `content/exams.json` → `data/exams.js` 번들(`window.EXAMS_LIST`, `npm run build:data`에 포함). 각 시험 엔트리: `id`, `name`, `appName`(시험별 앱 이름 — 브랜드면 표기), `title`/`logoMain`/`logoSub`(브랜딩), `desc`, `icon`, `year`, `default`, `contentRoot`, `dataRoot`, `registryBundle`, `registryGlobal`, `features`(기능 플래그). **`year`가 시험 연도의 유일한 진실 소스(SSOT)** — `build:exams-list`가 각 시험의 `manifest.json` `contentYear`와 `index.html`·`manifest.webmanifest`의 연도 텍스트(기본 시험 기준)로 자동 전파하므로, 연도 변경은 `exams.json`만 수정 후 `build:data` 재실행
- **시험별 루트 (대칭)**: 모든 시험이 `content/exams/<id>/`(manifest.json + references.json + 교재/문제은행/참조자료/audiobook 등)와 `data/exams/<id>/`(registry.js, subjects/, exams/, drills/, embeddings/, study_md/, docs_md/, supplements/, id_migration.js 등 — 전부 빌드 생성물로 git 미추적; embeddings/·id_migration.js·card_terms_snapshot.json·combo_pilot.js만 추적) 구조 — 기본 시험(cosmetic)도 예외 없음. `content/`·`data/` 루트에는 전역 파일만: `exams.json`/`exams.js`, `audio_manifest.js`(시험 id 키 분리), `docs_md/`(앱 공용 문서)
- **시험 컨텍스트**: `src/core/exam-context.js` — `contentPath()`/`dataPath()`(경로 해석), `hasFeature()`(기능 게이팅), `selectExam()`(전환 = `location.reload()`로 모듈 상태 리셋), `scopedKey()`(진도 네임스페이스 `<examId>:key`)
- **진도 격리**: `safeGetItem`/`safeSetItem` 등이 자동으로 시험 접두사 적용. 테마·리더 설정 등 `GLOBAL_KEYS`만 비네임스페이스. 백업 파일은 비접두사 논리 키(시험 간 호환)
- **새 시험 추가 절차**: ① `npm.cmd run scaffold:exam -- <id> --name "시험명"`으로 골격 생성(권장 — 수동으로 디렉터리를 먼저 만들면 domainmap 미등록 오류) 후 manifest.json + references.json + 교재/문제은행 배치 — 법령 참조가 있으면 `content/lawdb.json`에 엔트리 + `references.json.lawRefs`·`noticeCore` 설정, 사전이 있으면 `manifest.knowledge` 스키마 선언 ② `content/exams.json`에 엔트리 추가 (`contentRoot`/`dataRoot`/`registryBundle`/`registryGlobal` 지정 — 비기본 시험은 `registryGlobal: "DATA_REGISTRY_<id>"`) ③ `npm.cmd run check:content -- --build` → 끝 (앱 로직 변경 불필요). **도메인 자산 규약**: 시험 전용 코드·마크업·스타일·테스트는 `src/exams/<id>/`·`html/exams/<id>/`·`css/exams/<id>/`·`tests/{unit,dom}/exams/<id>/`에, 시험 종속 문서는 `docs/exams/<id>/`에 배치 — 플랫폼 레지스트리가 `exams/${getActiveExamId()}/` 규약으로 해석하므로 기존 실무 피처 재사용은 파일 배치만으로 동작. 상세: `docs/dev/runbooks/NEW_EXAM_RUNBOOK.md`·`docs/dev/design/MULTI_EXAM_DB_DESIGN.md`
- **기능 플래그**: `features`에 없는 기능은 `data-feature` 속성/`hasFeature()`로 자동 숨김 — 성분사전·원료배합·계산연습·오디오북·참조자료 등 도메인 특화 기능
- **UI/UX 기준선 = cosmetic**: 공용 학습 UX(뽀모도로·학습 안내서·이야기형 교재·사전·법령 개정 배너 등)는 cosmetic 팩이 전 팩의 기준선 — 콘텐츠가 존재하는데 플래그 미선언으로 숨겨진 상태는 결함으로 간주한다. 신규 공용 기능은 전 시험 노출을 기본으로 하고, 도메인 특화(실무 피처)만 팩별 플래그로 제한한다
- **Node 도구**: `EXAM_ID`/`EXAM_CONTENT_ROOT`/`EXAM_DATA_ROOT` env로 대상 시험 지정 (예: `EXAM_ID=<id> node tools/build/index.js`)
- **Python 도구**: ref-pipeline 전 스크립트가 `ref-pipeline/_exam_root.py`로 동일 순서 해석 — `--exam` 인자 > `EXAM_CONTENT_ROOT` > `EXAM_ID` > exams.json default (예: `python ref-pipeline/check_laws.py --exam <id>`)

## 작업 절차 — 설계 문서 우선 (Docs-First)

- 소스(`src/`, `tools/` 등)를 수정하기 **전에** 항상 설계 문서를 먼저 점검·갱신한다:
  1. **SPEC 점검** — 변경 대상 기능의 요구사양(`docs/dev/SPEC.md`의 SPEC ID)과 현재 설계(`docs/dev/ARCHITECTURE.md`·`docs/dev/design/`)를 확인하고, 의도하는 동작 변경이 문서와 어긋나면 문서를 먼저 수정한다. 신규 기능이면 SPEC에 ID를 부여한 뒤 구현에 들어간다.
  2. **테스트 선행** — 버그 수정은 재현 테스트(실패하는 테스트)를 먼저 작성하고, 기능 변경은 기대 동작을 테스트로 고정한 뒤 구현한다.
  3. 그 다음 소스를 구현하고, 완료 시 문서↔코드 정합은 기존 게이트(`check:docs`, `check:docsync`, `build:trace`)가 검증한다.
- 사후 문서화(check:docsync)는 최소 안전망일 뿐이며, 이 규칙의 선행 절차를 대체하지 않는다.
- **게이트 추가 규칙 (GT-07, one-in-one-out)** — `tools/check/steps.js`에 신규 검증 단계를 등록할 때는 기존 단계 하나의 제거·통합을 같은 커밋에 동반한다. 게이트 수 자체가 인지·실행 비용이므로, 추가가 필요하면 먼저 통합 대상 또는 저가치 단계를 찾는다.
- **기계적 강제**: `check:testfirst`가 실행 로직(`src/*.js`·`ref-pipeline/*.py`) 변경에 테스트(`tests/`·`ref-pipeline/tests/`) 변경 동반을 요구한다 — pre-commit(`--staged`)·pre-push/CI(`--ref origin/main`)·`check:ci` 3층에서 작동하므로 머신과 무관하게 강제된다. 브랜치에 커밋된 테스트 변경도 인정돼 "테스트→구현" 커밋 분할이 가능하다. 주석·공백 전용 diff는 로직 변경으로 보지 않아 트리거에서 자동 면제된다. 기존 테스트로 충분한 변경은 `[no-test]` 또는 `SKIP_TESTFIRST=1`로 면제 — 우회 사용은 `tools/state/gate_bypasses.jsonl`에 누적돼 `audit:gates` "게이트 우회 이력"이 빈도를 보고한다 (우회 잦음 = 게이트 정밀도 검토 신호).

## 구조 변경 시 문서 갱신 규칙

- 디렉터리/파일 이동·삭제·추가 시 경로를 참조하는 문서를 함께 갱신: `README.md`·`AGENTS.md` 디렉터리 트리, `docs/dev/ARCHITECTURE.md` 트리·변경 매트릭스, `docs/README.md` 인덱스, 관련 런북(`docs/dev/runbooks/CONTENT_WORKFLOW.md`, `docs/dev/runbooks/TEXTBOOK_REPLACEMENT_RUNBOOK.md`, `ref-pipeline/README.md`)
- 갱신 후 `npm.cmd run check:docs` 통과 필수 — 문서 내 스테일 경로 참조를 자동 탐지 (`check:content`에도 통합돼 자동 실행)
- 계획/미구현 경로·이력 서술 등 의도적 참조는 `tools/config/docs_paths_allowlist.json`에 `reason`과 함께 등록

## 요구사양 ID 체계 (SPEC ID)

- `docs/dev/SPEC.md`의 기능/비기능/데이터 요구사항은 **접두사+번호 ID**로 식별 (예: `Q-05`, `FB-01`, `UX-NAV-07`). 접두사는 절별 유일 — 신규 기능은 SPEC에 먼저 ID를 부여한다.
- ID → 구현 매핑은 `docs/dev/ARCHITECTURE.md` "🔗 요구사양 추적 (SPEC ID 매트릭스)" 절 참조.
- 다른 dev 문서는 헤더에 `> **관련 SPEC ID**: XX-##` 행으로 자신이 다루는 요구사항을 표기한다. 복수 ID 나열 구분자는 `,` `·` `/` 모두 허용 (`FO-24/RR-19` 가능 — 단 접두사 생략형 `FO-24/25`는 비지원). CHANGES.md·커밋 메시지에서도 관련 ID 인용 권장.
- **코드 추적**: 소스/테스트 파일의 헤더 주석에 `// @spec FB-01~08` (JS/TS), `/* @spec TH-01 */` (CSS), `# @spec CS-03` (Python), `<!-- @spec S-01 -->` (HTML) 형태로 구현 범위를 표기. SPEC 미해당 인프라 파일은 `@spec none (사유)` 표기로 "의도적 미커버"를 명시. 비자명한 로직에는 함수 직상단에 `// @spec UX-NAV-07 — 이유` 형태의 선택 태그 권장.
- `npm.cmd run check:specrefs`로 양방향 검증 — 코드가 참조하는 ID가 SPEC에 없으면 실패(ID 삭제·개명 시 스테일 참조 탐지), SPEC ID가 어떤 코드에도 없으면 커버리지 공백 경고. `check:content`에 통합됨.

## 문서 ID 체계 (DOC ID)

- 모든 마크다운 문서(`docs/`, `ref-pipeline/`, `content/exams/<id>/docs/`(앱 내 문서), 루트 `README.md`·`AGENTS.md`)는 상단에 `> **문서 ID**: DOC-XX-NN` 헤더를 갖는다.
- **대상 제외**: `content/exams/<id>/참조자료/ref_md/`·`교재/*.md` — 판본이 파일명(제N호·시행일)과 변환 파이프라인(pdf_hashes·고시 감지)에 내재화된 자동 변환물이라 헤더를 부여하지 않는다.
- 접두사는 문서 종류별 구분 — `DOC-ROOT`(루트) · `DOC-IDX`(인덱스) · `DOC-DEV`(수위 문서) · `DOC-DSN`(design/) · `DOC-REF`(reference/) · `DOC-RBK`(runbooks/) · `DOC-USR`(사용자 문서) · `DOC-BIZ`(사업 문서) · `DOC-ARC`(아카이브) · `DOC-PPL`(ref-pipeline/). 시험 종속 문서도 같은 종류 접두사를 쓰되 위치는 `docs/exams/<id>/` 또는 `content/exams/<id>/docs/`다.
- 모든 문서는 `> **범위**: platform | exam:<id>` + `· 판본: none | textbook | refmat` 헤더로 시험·판본 종속성을 선언한다 — `check:docs`가 누락·위치 불일치를 검증. `판본: textbook`은 교재 교체 시, `판본: refmat`은 법령·고시 등 참조자료 판본 변경 시 갱신 대상. 기준 판본 라벨은 `manifest.json`의 `textbookEdition`이 선언한다(check:manifest 필수).
- ID → 파일 매핑 레지스트리는 `docs/README.md` "문서 ID 레지스트리" 절 — 신규 문서는 해당 영역 다음 번호를 채번해 표에 등록한다.
- `npm.cmd run check:docs`(check_doc_ids.js 포함)가 헤더 누락·형식 오류·ID 중복을 검증한다.
- 문서 분류·명칭·배치·헤더·생명주기 규약의 정본은 `docs/DOC_CONVENTIONS.md` (DOC-DEV-08) — 신규 문서 배치 판정·버킷 정의·이동 절차는 거기를 따른다.

## 추적 매트릭스 (TRACE MATRIX)

- 요구사양(SPEC ID) ↔ 문서(DOC ID) ↔ 소스·테스트(@spec) ↔ 보고서(report_archive 헤더)의 유기적 추적은 `docs/dev/TRACE_MATRIX.md`(DOC-DEV-04)가 담당 — `npm.cmd run build:trace`로 재생성하는 자동 산출물(직접 편집 금지).
- 연결 규약: 각 문서 헤더의 `> **관련 SPEC ID**: XX-##` 행 + 코드의 `@spec` 태그가 원천. `check:specrefs`가 양쪽 모두 SPEC 존재 여부를 검증한다.
- SPEC ID 변경·문서 추가·@spec 태그 변경 후에는 `npm.cmd run build:trace`로 매트릭스를 갱신한다. `npm.cmd run check:trace`가 입력 해시로 신선도를 검증(check:content 포함) — 스테일이면 실패.
- 활용 도구: `node tools/build/trace.js Q-05`(요구사항 도시어 — 문서·소스·테스트·보고서 즉시 조회), `node tools/check/impact_tests.js [파일…]`(변경 파일 → 영향 요구사항·권장 테스트 역산 — 인자 없으면 미커밋 변경 자동 분석).

## 코드 스타일 및 규칙

> 코드 규약(배치·계층·명칭·금지 패턴·저장소/UI/추적성)의 정본은 `docs/CODE_CONVENTIONS.md` (DOC-DEV-09) — 아래는 실무 속성표다.

### 공통
- **로컬 폴더명·절대 경로 하드코딩 금지** — `C:\Project\...` 같은 로컬 절대 경로는 폴더 리네임·멀티 머신에서 깨짐. 코드는 `__file__`/`import.meta` 기준 상대 경로로 해석하고, 문서의 파일 참조는 저장소 루트 상대(`@/src/...`)로 표기. GitHub 리포 slug(`skygoldlee-cyber/passok`)·Vercel 프로젝트명 같은 원격 식별자는 예외.

### JavaScript
- ES Modules (`import`/`export`), 클래식 스크립트는 데이터 파일/외부 라이브러리만
- 4-space 들여쓰기 (`.editorconfig` + 실물 코드 정본 — JS 소스는 4칸 공백)
- `window` 전역 노출: `data-click` 이벤트 위임을 위해 `app.js`에서 `window`에 핸들러 매핑
- 인라인 `onclick`/`oninput` 금지 (CSP 차단) → `data-click`/`data-input` 사용 (`check:uistyle` 게이트)
- `element.style.display = '...'` 금지 → `classList.add/remove('is-hidden')` 사용 (`check:uistyle` 게이트)
- `alert()`/`confirm()` 금지 → `showToast()`/`showConfirm()` 사용 (src/ui-utils.js, `check:uistyle` 게이트)
- **강건성 규칙** (상세: `docs/dev/ARCHITECTURE.md` 강건성 가이드라인 섹션):
  - 배열 접근 후 bounds 체크: `if (!item) return;`
  - `window.X` 접근 시 존재 체크: `window.X && window.X[key]`
  - `parseInt()` 결과 `isNaN()` 체크
  - `localStorage` 접근 시 `try/catch` 래핑 (또는 `safeGetItem`/`safeSetItem` 사용)
  - `document.getElementById()` 결과 null 체크
  - Promise 체인에 `.catch()` 추가

### CSS
- `style.css`가 진입점, `@import`로 `css/*.css` 로드
- 디자인 토큰은 `css/base.css` `:root`의 CSS 변수 사용 (`--color-primary`, `--radius-md` 등)
- `!important` 최소화 (Mermaid 다이어그램 규칙은 예외 — 인라인 스타일 덮어쓰기용)
  - 출력 보정 규약: mermaid 출력은 **화면 색상 그대로(WYSIWYG 하이브리드)** — `fixMermaidPrintContrast`(pdf-utils.js)가 `print-color-adjust: exact`만 부여하고 색은 변경하지 않는다(미렌더 원문 블록만 백지 보정). `css/reader-mermaid.css` 규칙은 전부 `!important`이므로 보정 인라인도 `'important'` 우선순위 필수 — 일반 인라인은 패배한다. 상자↔글자 대비는 토큰(`--mermaid-*`)이 보장 — 토큰 값을 바꾸면 화면·출력이 함께 바뀌니 대비를 함께 검증. 계약 테스트: `tests/unit/content/pdf-utils.test.js`, E2E `pdf-pagination.spec.js`
  - 표 출력 규약: 인쇄 표는 **위아래 수평선만** — 래퍼 좌우·하단 테두리 제거(수직선·하단 이중선 방지), 테두리는 반투명/흰색이면 `_PRINT_LINE`(#e5e7eb)으로, 헤더 밴드는 저알파 틴트만 `_PRINT_BAND`(#f3f4f6)으로 통일(진한 원색 유지), 지브라는 극저알파만 `#f9fafb` 복원. 선은 하나만 — border+box-shadow 이중선·thead 복제 헤더는 분할 시에만 페이지 시작에 허용. 표 분할은 **조정 1건당 전체 경계 재측정** 수렴 방식(`_cutsWithTableSplit`), rowspan 그룹은 통째 이동, 넓은 표는 font-size 축소, th는 sticky 정적화·nowrap 해제. `fixPrintLines`·`_fixTableExtras`·`_fixBorder`·`_fixTableFrame`이 4개 출력 경로(styled·plain·window.print·인쇄창)에서 공유되고 `print.css`에 선언형 안전망이 있다 — 규칙 추가 시 양쪽 동기화. 계약 테스트: `tests/unit/content/pdf-utils.test.js`, E2E `pdf-pagination.spec.js`
- 미디어 쿼리 브레이크포인트: 768px / 900px / 1200px (3단계)
- 마크업 인라인 `style="…"` 속성 전면 금지 → CSS 클래스·유틸리티 사용 (`check:uistyle` 게이트, 면제는 `style-ok` 토큰)
- 유틸리티 클래스: `.is-hidden`, `.text-muted`, `.mb-4`~`.mb-7`, `.mt-3`~`.mt-7`, `.ml-2` (css/base.css)

### HTML
- 단일 `index.html` (App Shell)
- `<h1>`은 페이지당 1개 (사이드바 브랜드)
- 헤딩 위계: h1 → h2 → h3 → h4 순서 준수 (h5/h6는 위계 역행 주의)
- 인라인 이벤트 핸들러 (`onclick`, `oninput` 등) 금지
- 아이콘 전용 버튼에는 `aria-label` 필수
- 동적 피드백 영역에는 `role="status" aria-live="polite"` 권장

## Service Worker 캐시 규칙

- `sw.js`의 `CACHE_VERSION`은 배포마다 bump 필요
- 형식: `v{번호}-{날짜}-{설명 또는 커밋해시}`
- `stamp:sw` 스크립트로 커밋 해시 자동 스탬프 가능
- `SHELL_CACHE`: HTML/JS/CSS (배포마다 삭제 후 재캐시)
- `DATA_CACHE`: MD/참조자료 (배포 간 유지, 해시 파일명으로 갱신 감지)

## 검증 체크리스트 (변경 후 필수)

1. `node --check` — 수정한 JS 파일 문법 검증
2. `npm.cmd test` — 유닛 테스트 통과 확인
3. `npm.cmd run check:parser` — 콘텐츠 변경 시 파서 등가성 검증
4. `npm.cmd run check:imports` — src/ 내 ES 모듈 import/export 교차 검증
5. `npm.cmd run verify:assets` — SHELL_ASSETS 파일 존재 확인
6. `git status` — 임시 파일(`_temp_*.js`, `.git/COMMIT_MSG.txt`) 제거 확인
7. `sw.js` `CACHE_VERSION` bump 확인
8. `npm run deploy`의 배포 후 스모크 자동 통과 확인 (200·sw.js·APP_VERSION 스탬프 — passok.vercel.app)

## 주의사항

- **PowerShell 환경**: `&&` 연산자 사용 불가 → `;` 사용. `npm` → `npm.cmd`.
- **Mermaid `!important`**: `css/reader.css`의 Mermaid 규칙 `!important`는 제거 금지 (Mermaid 라이브러리 인라인 스타일 덮어쓰기용)
- **콘텐츠 편집 후**: `npm.cmd run build:data` 실행 후 `data/` 번들 커밋 필요. `check:content`(CI의 `--content-only` 단계 포함)가 스냅샷 drift·인용 대상 파일 부재·미등록 md·구조 드리프트를 차단 — 교재 파일 추가/이름 변경/삭제 시 `node tools/sync/sync_textbook_files.js`(`--rename` 포함)로 선언·프리캐시·인용 경로를 먼저 동기화할 것
- **CSP**: `vercel.json`에 `script-src 'self'` (인라인 스크립트 금지)
- **DOM 테스트**: `tests/dom/` — Phase 1~5 전 뷰 커버 (매트릭스·작성 규칙은 `docs/dev/design/DOM_TEST_DESIGN.md`, 파일별 목록·정책은 `docs/dev/reference/TESTING.md`)

## 관련 문서

- `docs/dev/ARCHITECTURE.md` — 시스템 아키텍처 상세
- `docs/dev/design/UIUX_DESIGN_GUIDE.md` — UI/UX 설계 가이드 — 국제 표준 기반 표면 모델·기능 버튼 노출(정본) 규약
- `docs/dev/runbooks/DEPLOYMENT_GUIDE.md` — 배포 가이드
- `docs/dev/reference/GATE_MAP.md` — 검증 게이트 전체 지도 (훅→CI→배포 4층·실패별 복구 표 — 게이트 실패 시 먼저)
- `docs/dev/runbooks/VERIFY_DEPLOY_PIPELINE.md` — 전체구조 점검→배포 게이트 파이프라인 (신선도 게이트·실패 복구 표)
- `docs/dev/runbooks/WHEN_THINGS_BREAK.md` — 장애 증상 색인 (증상→정본 문서 라우팅·우회 장치 일람·기준선 갱신 규약)
- `docs/dev/runbooks/CONTENT_WORKFLOW.md` — content 변경 시 작업 절차 가이드
- `docs/dev/CHANGES.md` — 변경 이력
- `docs/dev/reference/TESTING.md` — 테스트 가이드
- `docs/dev/reference/ENGINEERING_PRACTICES.md` — 소프트웨어 공학 요소 정리 (SSOT·신선도 게이트·추적성)
- `docs/dev/reference/SOFTWARE_ENGINEERING_TECHNIQUES.md` — 적용 공학 기법 카탈로그 (PBT·변이·성능 예산·ADR·도메인 경계·텔레메트리 포함 전 기법 색인)
- `docs/dev/design/DOM_TEST_DESIGN.md` — jsdom UI 시나리오 테스트 설계
- `docs/dev/design/SEMANTIC_EMBEDDING_DESIGN.md` — 임베딩 기반 의미 유사도 설계 (인프라 구현됨 + 오답 원인 분류 설계 통합, 구 DSN-19)
- `docs/dev/design/LEARNING_ALGORITHM_DESIGN.md` — 학습 알고리즘 통합 설계안 (FSRS·시험일 최적화·지식 추적 — 구 DSN-17·26~29, DOC-DSN-32)
- `docs/dev/design/SUPABASE_DESIGN.md` — 계정·클라우드 동기화 설계안 (Phase 1~2 구현 완료, Pro entitlement는 미구현 + Firebase 대안 부록, 구 DSN-31)
- `docs/dev/design/ADMIN_DESIGN.md` — 관리자 콘솔 설계안 (권한 모델·피드백 인박스·사용자 관리 — 미구현, AD-01~06)
- `docs/dev/runbooks/TEXTBOOK_AUTHORING_GUIDE.md` — 교재 작성 가이드
- `docs/exams/cosmetic/reference/NUMBERING_SYSTEM.md` — 교재 번호체계 가이드 (십진법)
- `docs/dev/design/QUESTION_SCHEMA_DESIGN.md` — 문항 스키마 + 복수정답형 변환 파이프라인 설계
- `docs/dev/design/AI_AUTHORING_DESIGN.md` — AI 제작 지원 설계안 (문제·해설 초안 자동화 — 미구현, DOC-DSN-33)
- `docs/exams/cosmetic/design/FORMULA_OS_WORKFLOW_DESIGN.md` — 조제관리사 9개 업무 전체 커버리지 확장 설계안 (고객·배치·원료장부·안내문)
- `docs/exams/carework/business/CareOS_경쟁전략.md` — Care OS 경쟁전략 — 장기요양 ERP 시장 분석·보완층 전략·P0~P2 개선 로드맵 (DOC-BIZ-06)
- `docs/dev/runbooks/COMBO_GENERATION_GUIDE.md` — 복수정답형 문항 생성 절차·품질 게이트·수치 조정 가이드
- `docs/dev/reference/COMBO_STUDY_STRATEGY.md` — 복수정답형 학습 전략 (전략→기능 매핑 포함)
- `docs/user/user_manual.md` — 사용자 매뉴얼 (앱 공용 — 시험 무관)
- `content/exams/cosmetic/docs/formula_manual.md` — 실무 매뉴얼 (Formula OS — 시험별 문서)
