# 멀티모델 LLM 라우팅 설계 — 공급자 다양화·비용 계측·품질 게이트

> 상위 문서: `AI_COACH_DESIGN.md` (DOC-DSN-40, 런타임 AI) · `AI_AUTHORING_DESIGN.md` (DOC-DSN-33, author-time AI) · `AI_LEARNING_ENGINE_DESIGN.md` (DOC-DSN-58, 서버측 학습 엔진 예비안) · `../ARCHITECTURE.md` · `../SPEC.md`
> **문서 ID**: DOC-DSN-64
> **범위**: platform · 판본: none
> **관련 SPEC ID**: `AI-47~53`(신규 — 본 문서 §5) · `AI-02` (공급자 추상화) · `AI-25~30` (ai-proxy·쿼터·템플릿) · `AI-37` (생성물 검증 게이트) · `AI-45~46` (팩트체크·프로비넌스 로드맵) · `CQ-06~08` (콘텐츠 정합 게이트)
> **작성**: 2026-12-03 · **상태**: 설계안 (미구현 — 승인 후 §10 단계 순서로 구현. SPEC.md에 AI-47~53 로드맵 행 등록됨)
> **결론**: 새 LLM 서버나 Next.js식 Gateway를 만들지 않고, 기존 **author-time `tools/ai/llm_client.js`**와 **runtime Supabase `ai-proxy`**를 분리 확장한다. 모델 추가보다 계측·평가·개인정보 정책을 먼저 고정하고, 자동 폴백은 작업 등급별로 제한한다.

## 1. 배경·목적

현재 PassOK의 AI 호출은 두 계열로 나뉜다.

1. **author-time AI** — `tools/ai/*`가 문제·해설·교재 초안을 만들고 사람 리뷰 후 `content/`에 편입한다. 이미 OpenAI·Anthropic·Gemini를 선택할 수 있는 공급자 추상화가 있다(AI-02).
2. **runtime AI** — 로그인 사용자의 오답 피드백·주간 진단·교재 QA·생성형 미니퀴즈를 Supabase Edge Function `ai-proxy`가 처리한다. 이 경로는 Gemini 단일 모델만 호출한다(AI-25).

Gemini 단일 런타임은 장애 대체 수단이 없고, 작업별 최적 비용을 선택할 수 없으며, 모델 가격 변경의 영향을 비교할 계측이 부족하다. 특히 현재 기본 모델인 `gemini-3.8-flash`는 2026년 말까지 프로모션 가격이 적용되고 2027년부터 표준 가격이 상승하므로, 모델별 품질·비용 비교는 더 이상 선택 사항이 아니다.

본 문서의 목적은 다음이다.

- Google 의존을 제거하는 것이 아니라 **Google을 기본 후보로 유지하면서 OpenAI·DeepSeek 등 대체 후보를 추가**한다.
- 모든 작업에 같은 모델을 쓰지 않고 **작업 등급·품질 티어·개인정보 허용 범위**에 따라 라우팅한다.
- 모델 도입 전에 **동일 과제 벤치마크와 비용 계측**을 먼저 구축한다.
- PassOK의 기존 아키텍처(Vanilla ESM 정적 PWA + Supabase Edge Function + Node CLI)를 유지한다.

## 2. 현재 구조 진단

### 2.1 author-time AI

`tools/ai/llm_client.js`는 `AI_PROVIDER=openai|anthropic|gemini`를 지원한다. 그러나 다음 한계가 있다.

- DeepSeek 어댑터가 없다.
- OpenAI 경로는 구형 `chat/completions` 계약과 `max_tokens`를 사용한다. GPT-6 계열을 쓰려면 Responses API 계약 검토가 필요하다.
- 사용량 로그 `_llm_usage.jsonl`는 존재하나 모델별 표준화된 입력·출력·캐시 토큰과 추정 원가를 비교하기에는 부족하다.
- 작업별 primary/fallback 정책이 없고, 실행 시점 env 하나만 선택한다.

### 2.2 runtime AI

`tools/supabase/functions/ai-proxy/index.ts`는 다음 순서로 동작한다.

```
JWT 검증 → ai_usage 일일 쿼터 → kind별 고정 템플릿 → Gemini responseSchema 호출 → 정규화 응답
```

이 구조는 남용 방어와 프롬프트 통제에는 유효하지만, 다음 한계가 있다.

- Gemini만 호출한다.
- `ai_usage`는 카운터만 기록하고 토큰·원가·실제 모델·폴백 여부·지연시간을 기록하지 않는다.
- 글로벌 일일 비용 상한이 없다. 사용자별 쿼터와 출력 토큰 상한만 있다.
- 장애 시 같은 기능을 다른 공급자로 대체하는 경로가 없다.

### 2.3 BYOK와 CSP 불일치

브라우저 BYOK 계약은 OpenAI·Anthropic·Gemini를 표시하지만, 프로덕션 CSP의 `connect-src`에는 Gemini endpoint만 있다. 따라서 OpenAI·Anthropic 직접 브라우저 호출은 배포 환경에서 차단될 수 있다. 멀티모델 도입 전에 다음 둘 중 하나를 확정해야 한다.

1. BYOK 직접 호출을 계속 지원하고 CSP를 공급자별로 넓힌다.
2. 브라우저 직접 호출은 Gemini만 유지하거나 축소하고, 나머지 공급자는 서버 경유만 허용한다.

보안·프라이버시 측면에서는 장기적으로 서버 경유가 우선이며, BYOK는 사용자가 명시적으로 자기 키를 등록한 보조 경로로 유지한다.

### 2.4 DOC-DSN-58과의 관계

`AI_LEARNING_ENGINE_DESIGN.md`(DOC-DSN-58)는 Python Learning API와 별도 학습 엔진을 전제로 한 예비안이다. 본 설계는 그 엔진 도입 여부와 무관하게 **현행 Vanilla/Supabase 구조의 LLM 호출 기반**을 정리한다.

- DOC-DSN-58의 `AL-18`이 실제 착수되면 본 문서의 사용량·원가 계측 스키마와 정책을 재사용할 수 있다.
- 반대로 본 문서는 Python Learning API 도입을 전제하지 않는다.
- 중복 구현을 피하기 위해, DOC-DSN-58 Phase 0 착수 시 둘의 통합 여부를 다시 확정한다.

## 3. 모델·비용 기준 (2026-12-03 스냅샷)

가격은 변경 가능하므로 코드에 영구 상수로 박지 않고, **효력 시작일이 있는 가격표 데이터**로 관리한다. 아래 표는 설계 판단을 위한 스냅샷이며 실제 과금은 각 공급자의 계정·계약·처리 모드에 따른다.

| 티어 | 후보 | 용도 후보 | 비고 |
|---|---|---|---|
| 저비용 | GPT-6 Luna | 분류·태그·대량 요약·단순 생성 | 고품질 검증 모델이 아니라 고볼륨 효율 모델 |
| 저비용 | DeepSeek Flash | 대량 분류·초안 생성 | 피크/오프피크 가격 차이 — 오프라인 배치는 오프피크 활용 가능 |
| 저비용 | Gemini 3.5 Flash-Lite | 단순 분류·저비용 런타임 후보 | Gemini 생태계 내 저가 대안 |
| 표준 | Gemini 3.8 Flash | 현행 기본 런타임·법령 근거 해설 후보 | 2027-01-01부터 표준 가격 상승 |
| 고품질 | GPT-6.2 Sol | 독립 검증·고난도 작업 | Luna와 역할 혼동 금지 |
| 고품질 | Gemini 4 Neon/Carbon | 상위 검증·복잡 추론 | 비용 높음 — 샘플 검수·판정기 중심 |

### 3.1 비용 해석 규칙

모델 비교는 단순히 입력·출력 표준 단가만으로 하지 않는다.

- **기능 1회 호출당 비용**을 기본 단위로 한다.
- 입력·출력 비율은 작업별로 측정한다. 분류는 입력 편중, 생성은 출력 비중이 커질 수 있다.
- 캐시 hit/write, reasoning/thinking token, 긴 컨텍스트 surcharge, Batch/Flex/오프피크 여부를 분리한다.
- 실패·재시도·스키마 오류·폴백 호출도 비용에 포함한다.
- 오프라인 제작은 Batch/Flex/오프피크를 적극 활용하고, 런타임은 지연시간 제약 때문에 동일 조건으로 비교하지 않는다.

## 4. 설계 원칙

1. **기존 아키텍처 우선** — Next.js `app/api` 구조나 별도 LLM 서버를 도입하지 않는다.
2. **두 경로 분리 확장** — author-time(Node CLI)과 runtime(Supabase Edge)은 실행 환경이 다르므로 어댑터 구현은 분리하되, 정책 스키마·모델 티어·로그 필드는 공유한다.
3. **정책 먼저, 모델 추가는 나중** — 계측·평가·예산 없이 신규 공급자를 운영 경로에 투입하지 않는다.
4. **품질 하향 폴백 금지** — 단순 분류는 저가형 간 폴백 가능하지만, 법령 검증·고난도 해설은 동급 이상으로만 폴백하거나 실패시킨다.
5. **스키마 우선** — 공급자별 structured output 차이를 흡수하고, 공통 스키마 검증 실패는 성공으로 간주하지 않는다.
6. **프롬프트·응답 본문 미기록** — 사용량 로그는 메타데이터만 저장한다. 본문 저장이 필요한 디버깅은 로컬 임시 파일로 한정한다.
7. **개인정보 최소화** — carework 실무 문서·대상자 정보는 공급자별 허용 정책과 마스킹을 통과하기 전에는 외부 LLM으로 보내지 않는다.
8. **LiteLLM 보류** — 공급자 5개 이상·모델 10개 이상·팀별 virtual key가 필요해지기 전에는 별도 프록시를 운영하지 않는다.

## 5. 요구사항 (SPEC 등록 — AI-47~53)

| ID | 요구사항 | Phase |
|----|---------|-------|
| AI-47 | **작업 계층·라우팅 정책 정본** — `runtime|authoring` 표면 × 작업(kind/도구)별로 primary 모델·허용 fallback·품질 티어·max output·timeout·배치 허용·개인정보 허용 등급을 선언하는 정책을 둔다. 단순 분류·태그는 저비용 티어, 법령 기반 검증·최종 검수는 상위 티어로 제한하고, 정책에 없는 임의 모델 호출을 금지한다. 정책은 정적 배포물로 시작하고 DB 관리 화면은 후속으로 미룬다 | Phase 1 |
| AI-48 | **공급자 어댑터 표준화** — Gemini 외에 OpenAI Responses API와 DeepSeek OpenAI-compatible API를 지원한다. author-time과 runtime은 각각 Node/Deno 환경에 맞는 어댑터를 두되, 반환 계약은 `{text, usage, model, provider, latencyMs, rawMeta?}`로 통일하고 `completeJson`은 공통 스키마 검증 결과를 함께 반환한다. 기존 OpenAI `chat/completions` 경로는 GPT-6 계열 대상 Responses 경로로 교체·보완한다 | Phase 2 |
| AI-49 | **토큰·원가 사용량 로그** — runtime은 Supabase `ai_usage_logs`(가칭)에 provider·model·요청 모델·실제 응답 모델·fallback 단계·입력/출력/캐시/추론 토큰·추정 원가·지연·성공/실패 코드를 service-role로만 기록한다. author-time은 `_llm_usage.jsonl`을 같은 필드 계약으로 확장한다. 프롬프트·응답 본문은 저장하지 않으며, 가격표는 effective-from/to를 가진 버전 데이터로 관리한다 | Phase 1 |
| AI-50 | **예산 상한·회로 차단** — 기존 사용자별 일일 쿼터(AI-26)를 유지하면서, 서비스 전체 일일 추정 원가·모델별 월 예산·작업별 호출 상한을 추가한다. 연속 업스트림 실패·폴백 비율 급증·예산 초과 시 해당 작업의 LLM 호출을 차단하고 사용자에게는 기능 일시 중지로 응답한다. Pro 무제한도 서비스 원가 회로 차단은 우회하지 못한다 | Phase 4 |
| AI-51 | **모델 평가 하네스** — 시험별·과목별·문형별로 층화한 골든셋(초기 100~200건, 이후 500~1,000건)으로 모델을 비교한다. 지표는 JSON 스키마 통과율·인용 라인 유효율·`check:answers` 통과율·사람 채택률·리뷰 수정률·중복 폐기율·호출당 비용·p50/p95 지연·폴백률로 하고, 결과를 author-time 평가 로그 파일(가칭 `model_eval_log.jsonl`)에 기록한다. 운영 라우팅 반영은 이 하네스의 최소 표본 통과 후에만 가능하다 | Phase 3 |
| AI-52 | **공급자별 데이터 전송 정책** — task별로 `public-content`, `learning-metadata`, `personal-data`, `facility-sensitive` 데이터 등급을 구분하고, 공급자별 허용 등급을 정책에 선언한다. carework 기관·대상자 정보가 포함될 수 있는 작업은 승인된 공급자만 사용하고, 입력 전 성명·연락처·식별자 마스킹을 적용한다. 학습에 사용될 수 있는 무료 tier는 운영 데이터에 사용하지 않으며, 신규 공급자 활성화 전 개인정보 처리 방침·국외 이전 고지를 갱신한다 | Phase 2 |
| AI-53 | **BYOK·CSP 정합** — 브라우저 직접 BYOK에서 지원할 공급자 목록을 확정하고, 지원하는 경우 `connect-src`와 설정 UI를 일치시킨다. 서버 경유만 지원하기로 한 공급자는 BYOK 선택지에서 제거하거나 비활성 사유를 표시한다. BYOK 키는 기존 계약대로 디바이스 로컬 저장·백업/동기 제외를 유지한다 | Phase 2 |

## 6. 아키텍처

### 6.1 전체 흐름

```
[author-time]                         [runtime]
tools/ai/*                            src/ai/ai-client.js
     │                                     │
     ▼                                     ▼
tools/ai/llm_client.js          Supabase Edge ai-proxy
     │                                     │
     ├─ task policy 해석 ◄──── 공통 정책 스키마 ────┤
     │                                     │
     ├─ provider adapter                   ├─ 인증·쿼터·템플릿(AI-25~30 유지)
     │   ├─ Gemini                         ├─ task policy 해석
     │   ├─ OpenAI Responses               ├─ provider adapter
     │   └─ DeepSeek                       │   ├─ Gemini
     │                                     │   ├─ OpenAI Responses
     ▼                                     │   └─ DeepSeek
_llm_usage.jsonl                          ▼
(로컬 author-time 로그)              ai_usage + ai_usage_logs
```

### 6.2 변경 위치

새 프레임워크 구조를 만들지 않고 다음 위치를 확장한다.

```text
tools/supabase/functions/ai-proxy/
  index.ts                  # 기존 라우팅·쿼터 유지, provider router 연결
  providers/                # Deno runtime용 어댑터 (Phase 2)
  policy.ts                 # 정책 생성물 또는 정적 선언

tools/ai/
  llm_client.js             # author-time 공급자 계약 확장
  model_policy.js|json      # 작업 정책 정본(형식은 구현 단계 확정)
  cost_calculator.js        # 가격표·토큰 → 추정 원가
  model_eval.js             # 평가 하네스 (Phase 3)
```

정책 파일을 Node와 Deno가 직접 공유하기 어려우면, 단일 JSON 정본에서 두 runtime용 모듈을 생성하거나 계약 테스트로 동등성을 검증한다. 이 이중 유지 방지 장치는 구현 시점에 결정한다.

### 6.3 작업 등급 기본안

| 작업 | primary 후보 | fallback 허용 | 비고 |
|---|---|---|---|
| 태그·분류·중복 보조 | 저비용 티어 | 저비용 티어 | 대량 반복 — Batch/오프피크 우선 |
| 대량 문제 초안 | 저비용~표준 티어 | 동급 | 근거·중복 게이트가 최종 방어 |
| 기본 해설 초안 | 표준 티어 | 동급 이상 | 한국어 법령 문체 평가 필요 |
| 법령 기반 정답 검증 | 고품질 티어 | 고품질 티어 또는 실패 | 저가형 하향 폴백 금지 |
| runtime 오답 피드백 | 저비용~표준 티어 | 표준 티어 1개 | 지연시간 중요, 출력 짧음 |
| 교재 QA | 표준 티어 | 동급 이상 | 근거 스니펫 밖 답변 금지 유지 |
| 개인정보 가능 실무 문서 | 승인 공급자만 | 승인 공급자만 | DeepSeek는 초기 비활성 후보 |

이 표는 초기 방향이며, 실제 primary는 AI-51 벤치마크 결과로 확정한다.

## 7. 데이터·계측 설계

### 7.1 runtime 사용량 로그

`ai_usage`의 일일 카운터는 쿼터 정본으로 유지한다. 별도 `ai_usage_logs`(가칭)는 분석용 상세 메타데이터만 기록한다.

| 필드 | 의미 |
|---|---|
| `id` | 로그 ID |
| `user_id` | 호출 사용자 — 로그인 필수 경로 |
| `surface` | `runtime` 고정 (authoring은 로컬 JSONL) |
| `kind` | wrong_feedback·weekly_diagnosis·quiz_gen 등 |
| `provider` / `model` | 실제 호출 공급자·모델 |
| `requested_provider` / `requested_model` | primary 요청 — 폴백 분석용 |
| `fallback_step` | 0=primary, 1 이상=fallback |
| `input_tokens` / `output_tokens` | 공급자 응답 usage 기준 |
| `cache_read_tokens` / `cache_write_tokens` | 캐시 토큰 |
| `reasoning_tokens` | 공급자가 노출하는 경우만 |
| ~~`cost_usd`~~ | **개정(2026-12-03): 저장하지 않음** — 토큰이 원본이고 원가는 분석 시점에 llm_prices.json 버전으로 계산. 가격 정정 소급·Edge/Node 가격표 이중 유지 해소 |
| `latency_ms` | 업스트림 호출 시간 |
| `status` / `error_code` | success·schema_error·timeout·quota·http 등 |
| `created_at` | 시각 |

RLS는 `ai_usage`와 동일하게 클라이언트 전면 차단, service-role만 기록한다. 프롬프트·응답 본문·문항 원문·수험생 답안은 저장하지 않는다.

### 7.2 가격표

가격은 코드 주석이나 문서 표만으로 관리하지 않고, 다음 필드를 가진 정적 데이터로 관리한다.

```json
{
  "provider": "openai",
  "model": "gpt-6-luna",
  "inputPerMtok": 0.10,
  "outputPerMtok": 0.50,
  "cacheReadPerMtok": 0.01,
  "cacheWritePerMtok": 0.125,
  "effectiveFrom": "2026-11-01",
  "effectiveTo": null
}
```

추정 원가는 회계상 청구액이 아니라 **관리용 근사치**다. 월 단위로 공급자 청구서와 차이를 대조하고, 큰 차이는 토큰 카테고리 누락 여부를 점검한다.

### 7.3 author-time 로그

기존 `tmp/ai_drafts/_llm_usage.jsonl`는 gitignore 영역의 로컬 로그로 유지한다. 필드 계약은 runtime과 맞추되, 사용자 식별자 대신 다음을 기록한다.

- `surface: "authoring"`
- `tool`: ai:draft·ai:explain 등
- `batch`: 초안 배치 ID
- `exam`, `subject` 필터 메타데이터

민감한 학습 데이터가 아니라도 프롬프트·응답 원문은 로그에 남기지 않는다.

## 8. 프라이버시·보안

### 8.1 데이터 등급

| 등급 | 예시 | 기본 전송 정책 |
|---|---|---|
| `public-content` | 이미 제품에 공개된 문제·교재·법령 원문 | 승인 공급자 전송 가능 |
| `learning-metadata` | 정답률·오답 수·취약 라벨 등 집계 수치 | 구조화 인자로 제한, 식별자 최소화 |
| `personal-data` | 사용자 답안·이름·연락처·기관 식별 정보 | 승인 공급자 + 마스킹 후만 |
| `facility-sensitive` | 요양기관 대상자 기록·사고 보고·건강 관련 내용 | 별도 법적 검토 전 금지 또는 승인 공급자만 |

### 8.2 통제

- 서버 키는 Supabase Edge Function secrets에만 둔다. 저장소·정적 번들·SW 캐시에 포함하지 않는다.
- BYOK 키는 기존 계약대로 디바이스 로컬 저장이며 백업·동기 대상에서 제외한다.
- production 운영 데이터에는 학습에 사용될 수 있는 무료 tier를 사용하지 않는다.
- 신규 공급자 활성화 전 `PRIVACY_POLICY.md`의 수집 항목·국외 이전·처리 위탁 고지를 갱신한다.
- DeepSeek는 가격이 낮더라도 carework의 `personal-data`·`facility-sensitive` 작업에는 초기 비활성으로 둔다.
- CSP 정합은 AI-53에서 처리한다.

## 9. 평가·벤치마크

### 9.1 골든셋

초기 평가는 100~200건 층화 표본으로 시작하고, 유의미한 오류 유형이 확인되면 500~1,000건으로 확장한다.

층화 기준:

- 시험 팩별
- 과목별
- 문형별(선다형·단답형·복수정답형·서술형)
- 법령 인용 유무
- 단순 분류/생성/검증 작업별

### 9.2 지표

| 지표 | 해석 |
|---|---|
| JSON 스키마 통과율 | 자동 파이프라인 안정성 |
| 인용 라인 유효율 | `파일#LNN`의 실재성·범위 적합성 |
| `check:answers` 통과율 | 정답·인용 의미 정합의 1차 신호 |
| 사람 채택률 | 실제 제작 생산성 |
| 리뷰 수정률 | 초안 품질 |
| 중복 폐기율 | 문제은행 오염 위험 |
| 호출당 비용 | 작업 단위 실질 원가 |
| p50/p95 지연 | runtime UX 적합성 |
| 폴백 발생률 | 공급자 안정성 |

### 9.3 채택 규칙

- LLM-as-judge는 보조 지표로만 사용하고, 법령 정확성의 최종 판단은 인용 검증·기존 게이트·사람 샘플 리뷰가 담당한다.
- 생성 모델과 검증 모델은 가능하면 다른 공급자로 둔다. 같은 모델의 자기검증은 독립 검증으로 인정하지 않는다.
- 운영 라우팅은 벤치마크 최소 표본을 통과한 작업에만 적용한다.
- 평가 결과는 배치·모델·프롬프트 버전과 함께 기록해 모델 업데이트 후 품질 회귀를 비교한다.

## 10. 도입 단계

| Phase | 내용 | 완료 조건 |
|---|---|---|
| 0. 현황 계측 | 현재 `GEMINI_MODEL` 실제 값·`ai_usage` 최근 30일·평균 토큰·기능별 호출 분포 확인 | 현행 호출당 원가 추정치 산출 — **✅ 완료 (2026-12-03, §10.1)** |
| 1. 정책·로그 기반 | AI-47 정책 정본 + AI-49 사용량/원가 로그 | 모델 추가 없이 현행 Gemini의 작업별 비용 가시화 |
| 2. 어댑터·정책 정합 | AI-48 OpenAI Responses·DeepSeek 어댑터, AI-52 데이터 정책, AI-53 BYOK/CSP 정합 | dry-run과 소량 실호출 검증, 방침 갱신 |
| 3. 오프라인 평가 | AI-51 하네스로 author-time 작업부터 비교 | 저비용 대체 가능 작업 목록 확정 |
| 4. runtime 제한 도입 | 비민감·저위험 kind부터 primary/fallback 적용 + AI-50 예산 상한 | 런타임 비용·지연·오류율 대시보드 |
| 5. 운영 대시보드 | 공급자별 비용·사용량·품질·폴백률 시각화 | 운영 알림·월 청구액 대조 절차 확정 |
| 6. LiteLLM 조건부 검토 | 공급자/모델/팀 키 요구가 커질 때만 별도 프록시 검토 | 도입 트리거 문서화 |

## 10.1 Phase 0 측정 기준선 (2026-12-03 실측)

다음 수치는 Phase 0 계측 결과로, 이후 비용 절감 주장의 비교 기준선이다.

### runtime (ai-proxy)

- **`ai_usage` 테이블 0행** — 프로덕션 런타임 AI 실사용이 아직 없다. 런타임 비용은 현재 실질 0이며, 런타임 멀티모델 최적화의 정량 근거는 사용자 채택이 생긴 뒤에야 확보할 수 있다.
- 모델: `gemini-3.8-flash` (`.env` 시크릿과 함수 기본값 일치)
- Free 일일 쿼터 10회, Pro 무제한, 출력 상한 기본 400토큰(`form_extract` 3000)
- **`generationConfig`에 `thinkingConfig` 미설정** — thinking이 기본 활성 상태로 과금되고 있으며, `usageMetadata`를 아예 읽지 않아 런타임 토큰 계측이 전무하다 (AI-49가 메우는 공백)
- 투영 단가(구조화 입력이 작은 kind 기준): 입력 수백 토큰 + 출력 100~300토큰 규모라 호출당 약 $0.001~0.002 수준으로 추정. 단 `form_extract`는 입력 최대 8,000자+출력 3,000토큰이라 호출당 약 $0.01~0.02까지 갈 수 있는 고비용 kind다

### author-time (`tmp/ai_drafts/_llm_usage.jsonl`, 5,354행)

| 지표 | 값 |
|---|---|
| 실호출 | 4,897건 (dry-run 457건 제외) — 전량 `gemini-3.8-flash` |
| 기간 | 2026-10-22 ~ 2026-12-02 — **10월 집중(4,869건)**, 11월 28건. 배치성 제작 사용 |
| 입력 토큰 합계 | 5,789,155 (호출당 평균 1,182) |
| 출력 토큰 합계 | 답변 5,586,871 + **thinking 3,552,862** = 과금 출력 9,139,733 |
| thinking 비중 | 과금 출력의 **38.9%** — 최대 절감 레버 |
| 누적 추정 원가 | 프로모션가(입력 $0.75/출력 $3.75) 기준 **$38.62**, 호출당 **$0.0079** |
| 2027 표준가 환산 | 입력 $1.50/출력 $7.50 기준 **$77.23**, 호출당 **$0.0158** — 동일 사용량이 2배 |

### 기준선이 시사하는 것

1. **비용 문제의 실체는 author-time 배치다.** 런타임은 사용량이 0이라 최적화 우선순위가 낮고, author-time 10월 한 달 집중 사용(약 $35 추정)이 현재 유일한 실비용이다.
2. **가장 큰 단일 절감 레버는 모델 교체가 아니라 thinking 제어다.** 과금 출력의 38.9%가 thinking이다. 단순 생성·분류 작업에서 thinking budget을 낮추거나 끌 수 있으면 모델을 바꾸지 않고도 출력 비용을 크게 줄일 수 있다 — Phase 1에서 모델 추가보다 먼저 검증할 항목.
3. **2027년 가격 인상이 확정된 상태에서 동일 작업은 2배가 된다.** 멀티모델 비교(AI-51)는 인상 전인 2026년 12월 안에 파일럿을 돌리는 것이 유리하다.
4. Gemini 키의 `serviceTier`는 `standard`로 기록됨 — 무료 tier 여부는 AI Studio 결제 설정을 콘솔에서 별도 확인해야 한다(미결 사항 7).

## 10.2 thinking 절감 실험 결과 (2026-12-03 파일럿)

§10.1의 최대 레버 후보였던 thinking 제어를 `tools/ai/ai_thinking_eval.js`(npm `ai:thinkeval`)로 실측했다. 동일 입력을 `default`(미설정) / `thinkingBudget=0` 양팔로 호출하는 AI-51 하네스의 첫 인스턴스이며, carework 실제 문항으로 분류형(trap 태깅 배치 10문)과 생성형(해설 생성 6문)을 비교했다.

### 비용 — 총 호출 원가 68% 절감

| arm | 입력 | 출력 | thinking | 프로모션가 | 2027 표준가 |
|---|---|---|---|---|---|
| default | 5,060 | 598 | 3,576 | $0.0194 | $0.0389 |
| budget=0 | 5,060 | 654 | **0** | **$0.0062** | **$0.0125** |

배치 분류에서 thinking 911토큰(답변 139토큰의 6.6배), 해설 생성에서 건당 229~836토큰(답변의 3~12배)이 관측됐다. **소출력 구조화 작업일수록 thinking이 과금의 대부분**이 되므로 절감률은 §10.1 평균(38.9%)보다 훨씬 컸다.

### 품질 — 자동 지표 동등, 스팟 리뷰 동등

- 분류형: 양팔 모두 JSON 파싱 성공·어휘 위반 0. 태그 커버리지는 오히려 off가 9/10으로 default 8/10보다 높았고, 문항별 태그 일치율(Jaccard) 83% — 10문 중 8문 완전 일치
- 생성형: 양팔 모두 빈 응답 0·문장 수 준수·미입력 숫자(환각 프록시) 0. 3문 스팟 리뷰에서 정답 근거·선지 소거 논리 모두 동등한 수준, 일부는 off가 더 충실

### 3-arm 확장 실험 (2026-12-03 2차 — 복잡 생성 포함)

1차 파일럿 직후 `low`(thinkingBudget=512) arm과 **복잡 생성 태스크(`ai:draft` 문항 초안)**를 추가해 재실행했다 — 분류형 10문·해설 6문·교재 청크 초안 2개(청크당 3문 지시) × 3 arms.

#### 비용 — 입력 포함 총원가 기준 55% 절감 (low·off 동일)

| arm | 입력 | 출력 | thinking | 프로모션가 | 2027 표준가 |
|---|---|---|---|---|---|
| default | 8,244 | 1,919 | 4,825 | $0.0315 | $0.0629 |
| low(512) | 8,244 | 2,137 | **0** | $0.0142 | $0.0284 |
| off(0) | 8,244 | 2,102 | **0** | $0.0141 | $0.0281 |

입력이 큰 초안 생성(교재 청크)이 포함돼 절감률은 1차(68%)보다 낮지만, 출력측만 보면 thinking 4,825토큰이 전량 사라진다. **`low` arm은 모든 태스크에서 thinking이 0으로 관측** — 이 작업군에서는 모델이 512 예산 내에서도 사고를 선택하지 않거나 사실상 off와 동일하게 동작했다. 비용은 low≈off이므로 중간값 도입의 실익이 없어 **off 단일 정책으로 단순화**했다.

#### 품질 — 복잡 생성도 기계 게이트 전부 통과

- 분류형: 3 arms 모두 파싱 성공·어휘 위반 0·태그 9/10. 쌍별 일치율 default~low 94% · default~off 87% · low~off 89%
- 해설: 전 arm 빈 응답 0·미입력 숫자 0 (low 1건 문장 1개 — 경미)
- **초안 생성: 전 arm 청크당 생성 3/3 · 문제은행 파서 적합 3/3 · 인용 라인 유효 3/3 · 금지 발문 표현 0 · 부정 발문 규칙(청크당 ≤1) 준수**. 스팟 리뷰에서도 고령화사회 분류 기준(7/14/20%) 같은 수치 문항이 3 arms 모두 정확

### 해석·적용 정책 (확정)

1. **author-time 전 작업에 `GEMINI_THINKING_BUDGET=0` 적용 확정 (2026-12-03)** — 분류·해설·복잡 초안 생성 모두 품질 동등이 확인됐고, `.env`에 적용했다. 단 적용 근거는 carework 팩이므로 다른 팩 대량 배치 전 소량 확인을 권장한다.
2. **품질 감시는 사람 채택률로** — 초안은 어차피 사람 리뷰 게이트를 통과해야 정본이 되므로, `_llm_usage.jsonl`의 `thinkingBudget` 필드와 `ai:adoption` 로그를 상관해 채택률 하락 징후가 보이면 즉시 env 제거 또는 512로 상향한다. 이것이 모델 정책 롤백의 운영 절차다.
3. **법령 검증 성격 작업(`ai:verify` AI-45 등 미구현 티어)은 도입 시 재실험** — 판단·검증 작업은 생성과 thinking 의존성이 다를 수 있어 이 실험 결과를 일반화하지 않는다.
4. ai-proxy 런타임 적용은 사용자-facing이므로 Phase 4 범위 — author-time과 분리해 판단한다.
5. 절감 효과는 2027년 표준가에서 동일 비율로 커진다(절대액 2배).

### 다음 실험 후보

- 시험 팩 확대(cosmetic·hazmat) — carework 단일 팩 편향 검증
- `ai:verify` 등 검증 작업 도입 시 thinking on/off 재실험
- 채택률 상관 분석 — thinking off 전환 후 첫 실배치의 사람 채택률 vs §10.1 시대 baseline

## 10.3 구현 현황 (2026-12-04)

| 항목 | 상태 |
|---|---|
| AI-49 author-time | ✅ 완료 — `llm_prices.json` 가격표 정본 + `lib/cost_calc.js` 정규화 계산기 + `_llm_usage.jsonl` 원가 필드 + `ai:cost` 리포트(과거 로그 소급 계산 확인: 누적 $38.70) |
| AI-49 runtime | ✅ 배포 완료(2026-12-04) — 스키마 운영+테스트 적용 + ai-proxy 계측 버전 프로덕션 배포, 401 인증 게이트 정상. 첫 실호출 적재 후 `report:ai` 검증 예정 (배포 절차: DEPLOYMENT_GUIDE §8) |
| AI-53 BYOK/CSP | ✅ 완료·프로덕션 반영(2026-12-04 배포 v20261204-0ca0eca) — connect-src 3개 공급자 정합, 브라우저 BYOK OpenAI·Anthropic 차단 해소 |
| AI-51 골든셋·하네스 | 🟡 체계화(2026-12-04) — `ai_golden_build.js`(seed deterministic 층화 추출, 6개 active 시험 115건 입력 동결) + `ai_modeleval.js`(§9.2 기계 지표 + 비용 cost_calc + p50/p95 지연) + 평가 루프 eval_tasks.js 공용화. 기준선 `baseline-gemini38flash-think0` 기록. 미달: check:answers 연동·채택률 지표·500건 확장 |
| AI-48 author-time DeepSeek | 🟡 부분(2026-12-04) — llm_client PROVIDERS 등록(deepseek-flash 기본·OpenAI-compatible) + thinkingBudget=0→thinking disabled 매핑 + cost_calc 정규화 + 가격표 피크 상한 단가 + 계약 테스트 9건. **골든셋 첫 평가 완료 — 기계 지표 기준선 동등·비용 60~80% 절감·지연 2.3배 단축** (§10.4 표). 미달: OpenAI Responses·runtime Deno 어댑터·스팟 리뷰 |
| AI-47 author-time | 🟡 부분(2026-12-04) — llm_policy.json 정본(표면×작업 primary/fallback/등급) + resolveRoute 해석. trap·explain·draft deepseek-flash 라우팅 실적용. 미달: 품질 티어·timeout·배치 선언, 정책 외 호출 전면 강제, runtime Deno 해석 |
| AI-52 | 🟡 부분(2026-12-04) — 4등급 정의·공급자별 허용 등급·runtime kind 6종+authoring 18종 분류 정본, 등급 위반 전송 전 차단. author-time 무개인정보 판단으로 처리방침 고지 불요. 미달: runtime 마스킹 점검·deepseek runtime 시 고지 갱신 |
| — gemini paid tier | ✅ 해소(2026-12-04) — gemini-2.5-pro 프로브 성공, 결제 계정 연결 확인 (미결 7) |
| AI-50 | 미착수 — 다음 단계 |

### 10.4 잔여 작업·다음 세션 시작점 (2026-12-04 세션 종료 시점 기록)

**DeepSeek 첫 평가 완료(2026-12-04, tag deepseek-flash-think0 — 잔액 $20 충전 후 실행)**

| 지표 | gemini-3.8-flash think0 | deepseek-flash think0 |
|---|---|---|
| trap 파싱·어휘위반 | OK·0 | OK·0 (동등) |
| trap 참조태그 Jaccard (n=10) | 70% | 75% |
| trap 태그 커버리지 | 81% | 66% (보수적 태깅 — 스팟 리뷰 필요) |
| explain 참조수치재현 | 71% | 66% |
| explain 빈응답·미입력숫자 | 0·0 | 0·0 (동등) |
| explain p50 지연 | 2440ms | 1068ms (2.3배 빠름) |
| draft 파서적합·인용유효 | 18/18·18/18 | 18/18·18/18 (동등) |
| draft 부정발문 | 5 | 4 — 모델 무관 재현 → 프롬프트 구조 신호 (아래 미해결 신호 참조) |
| 비용/회 (46호출) | $0.0709 | $0.0281 상한 — 오프피크 실행이라 실비 ~$0.014 추정 (60~80% 절감) |

**다음 단계**

1. ~~DeepSeek 키 발급·어댑터~~ ✅ / ~~골든셋 첫 평가~~ ✅ (2026-12-04)
2. ~~스팟 리뷰~~ ✅ (2026-12-04) — trap은 정밀도 높은 보수적 태깅(미태그 문항 표본이 실제 함정 없는 단순 암기 문항), explain은 선지별 분류 교정까지 채택 수준. 저가 전환 확정
3. ~~AI-52 정책 정본 + author-time 라우팅~~ ✅ (2026-12-04) — llm_policy.json 정본 + trap·explain·draft deepseek-flash primary 실적용. 후속: 미평가 작업(distractors·quickcheck 등) 골든셋 확장 평가 후 순차 전환, v4-pro는 고품질 티어 비교용 별도 평가(법령 검증 성격 작업 도입 시)
4. 주의: DeepSeek는 §8 데이터 정책상 개인정보·carework 민감 데이터 제외, 공개 콘텐츠 제작 작업만 시험. 가격표는 피크·캐시미스 상한 단가 — 실비는 오프피크 절반 이하

**관찰된 미해결 신호**

- draft 부정 발문 청크당 1건(6개 시험 골든셋 기준선) — carework 단독 thinkeval 실험에선 0이었음. 시험별 발문 규칙상 허용 유형인지 위반인지 확인 필요. 상세: `tmp/ai_drafts/model_eval/2026-12-04T02-52-39*` 스팟 리뷰

**후속 로드맵 잔여**

- AI-51 미달분: check:answers 통과율 연동·채택률 지표·골든셋 500건 확장
- AI-47 작업 계층·라우팅 정책 정본 / AI-50 예산 상한·회로 차단 / AI-52 공급자별 데이터 전송 정책
- runtime: ai-proxy 첫 실호출 적재 후 `npm run report:ai` 검증 (현재 실사용 0건 — 사용자 채택 대기)
- 법령 검증 성격 작업 도입 시 thinking off 재실험 필요 (§10.2 경계 영역)
- 미결 사항 7: Gemini 키 paid tier 여부 AI Studio 콘솔 확인 (가격표 정확도에 영향)

## 11. 비목표

- Next.js App Router 또는 별도 LLM 서버 도입
- 런타임 AI의 자유 채팅 일반화 — AI-30 고정 템플릿 원칙 유지
- AI 생성물의 사람 리뷰 없는 자동 정본 편입
- SWE-2.1 등 비공개 모델의 직접 API 연동
- 공급자별 가격을 코드에 영구 하드코딩
- LiteLLM의 초기 도입

## 12. 리스크·완화

| 리스크 | 완화 |
|---|---|
| 모델 품질 하향 폴백 | 작업 등급별 동급 이상 제한, 실제 응답 모델 로그 |
| DeepSeek 개인정보·국외 이전 리스크 | 초기에는 공개 콘텐츠/비민감 author-time 중심, 민감 작업 비활성 |
| OpenAI API 계약 변경 | Responses 어댑터로 격리, 공급자별 계약 테스트 |
| 비용 폭증 | 출력 토큰 상한 + 사용자 쿼터 + 전역 예산 + 회로 차단 |
| 스키마 불일치 | 공통 스키마 검증 실패는 오류로 처리, 텍스트 JSON 추출은 폴백으로만 |
| 가격표 드리프트 | effective-from/to 데이터 + 월 청구액 대조 |
| 이중 정책 유지 | 단일 정본 또는 생성물/계약 테스트로 Node·Deno 정합 확인 |

## 13. 미결 사항

1. 정책 정본의 물리 형식 — JSON 단일 정본 + runtime별 생성물, 또는 Edge/Node 각각 선언 + 계약 테스트
2. `ai_usage_logs`의 정확한 테이블명과 기존 `ai_usage` 통합 여부 — 카운터와 분석 로그를 분리하는 현안대로 할지, 단일 테이블로 합칠지
3. ~~BYOK의 장기 지원 범위~~ **해소(2026-12-03)**: SPEC WP-07이 문서화한 openai·anthropic·gemini 3개 직접 BYOK 유지로 결정 — vercel.json connect-src에 api.openai.com·api.anthropic.com 추가(AI-53 ✅). 서버 경유 중심 재편은 멀티모델 도입 후 별도 판단
4. DeepSeek의 계약·개인정보 검토 결과 — author-time 공개 콘텐츠만 허용할지, 일부 runtime 비민감 작업까지 허용할지. **진전(2026-12-04)**: author-time public-content는 정책 정본으로 허용 확정(AI-52), runtime 허용 여부는 법적 검토+고지 갱신 선행 조건 유지
5. 평가 하네스의 최소 통과 기준 — 작업별 스키마 통과율·채택률·인용 유효율 임계값은 첫 파일럿 분포를 보고 확정
6. DOC-DSN-58 착수 시 본 라우팅 계층을 재사용할지, Learning API 내부에 별도 계층을 둘지
7. ~~Gemini API 키의 무료/paid tier 여부~~ **해소(2026-12-04)**: paid tier 확인 — GA Pro 모델(gemini-2.5-pro, 무료 티어 호출 불가) 프로브 성공으로 결제 계정 연결 검증. `serviceTier: standard` echo는 기본 라우팅 티어라 billing과 무관(enum에 free 값 없음) — 프로브 방법이 정답. paid tier는 입력이 모델 학습에 사용되지 않으므로 §8.2 "무료 tier 운영 데이터 금지" 조항 충족
