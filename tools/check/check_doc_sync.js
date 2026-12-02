#!/usr/bin/env node
/**
 * check_doc_sync.js — 소스 변경 시 관련 문서 갱신 강제 게이트
 *
 * 문서가 스테일해질 수 있는 계약 변경(뷰·라우팅·저장소 계약, 사용자 마크업,
 * 운영 설정, 게이트 진입점)이 일어났는데 관련 문서(docs/, AGENTS.md, README.md)가
 * 함께 갱신되지 않으면 실패한다. GT-04부터 일반 src 로직·내부 체커·유닛 테스트
 * 단독 변경은 트리거하지 않아 과민 차단과 [no-docs] 우회를 줄인다.
 *
 * 사용법:
 *   node tools/check/check_doc_sync.js            # 작업 트리(HEAD 대비) 검사
 *   node tools/check/check_doc_sync.js --staged   # 스테이징된 변경 검사 (pre-commit)
 *   node tools/check/check_doc_sync.js --ref origin/main  # ref 대비 브랜치 변경 검사 (pre-push/CI)
 *
 * 우회:
 *   - 커밋 메시지 행 끝에 [no-docs] 기재 — --ref 모드 전용, 그 커밋의 파일만 면제
 *     (pre-commit은 메시지가 아직 없어 불가 — SKIP_DOCSYNC=1 사용)
 *   - 환경변수 SKIP_DOCSYNC=1 (모든 모드)
 *   - pre-commit: git commit --no-verify
 *
 * 예외:
 *   - sw.js·data/ — deploy.js의 'CACHE_VERSION 스탬프' 자동 커밋 대상
 *   - content/ — 콘텐츠는 check:content 파이프라인·런북이 검증
 *   - ref-pipeline/ · vendor/ — 독립 도구함·서드파티 (자체 README로 충분)
 */

// @spec GT-04 — 문서 동기화 게이트 대상 범위 정밀화·우회 텔레메트리
const { execSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { parseStatusLine } = require('../lib/git_status.js');
const { isCommentOnlyDiff, diffTexts } = require('./check_test_first.js');

// 문서 갱신을 요구하는 변경 — GT-04의 좁혀진 계약 표면.
// 일반 src 로직·내부 체커·유닛 테스트는 SPEC/테스트가 추적하므로 docsync 대상이 아니다.
const TRIGGERS = [
    /^html\//,                       // 사용자 뷰 마크업
    /^css\//,                        // 사용자 시각 계약
    /^\.github\//,                   // CI 운영 계약
    /^\.githooks\//,                 // 로컬 게이트 계약
    /^src\/views\//,                 // 플랫폼 뷰 동작
    /^src\/exams\/[^/]+\/views\//,   // 시험 도메인 뷰 동작
    /^src\/shell\/(?:app|app-shell|app-dashboard|app-fallback|router|offline-gate|boot-modal-queue|banner-mgr)\.js$/,
    /^src\/core\/(?:storage|storage-keys|state|entity-store|store-fields|exam-context|paths)\.js$/,
    /^src\/ui-utils\.js$/,
    /^tools\/check\/(?:run|steps|step_runner|push_gate|autoderive)\.js$/,
    /^tools\/build\/build_command_reference\.js$/,
    /^tests\/e2e\//,                 // 사용자 시나리오 계약
    /^(index\.template\.html|style\.css|manifest\.webmanifest|vercel\.json|package(-lock)?\.json|jsconfig\.json|eslint\.config\.mjs|vitest\.config\.mjs|playwright\.config\.js|serve\.js|feature-plan\.json)$/,
];

// 트리거보다 우선 평가되는 제외 경로 — 자동 스탬프·생성물·독립 파이프라인·문서 자체
const EXEMPT = [
    /^sw\.js$/,              // deploy 스탬프 자동 커밋 대상
    /^data\//,               // 빌드·스탬프 산출물
    /^docs\//,               // 문서 자체
    /^AGENTS\.md$/, /^README\.md$/,
    /^content\//,            // 콘텐츠는 check:content 파이프라인이 검증
    /^ref-pipeline\//,       // 독립 도구함 — 자체 README
    /^vendor\//,             // 서드파티 자산
];

// 문서 갱신으로 인정하는 경로
const DOCS = [
    /^docs\//,
    /^AGENTS\.md$/,
    /(^|\/)README\.md$/,
];

const BYPASS_MARK = '[no-docs]';
const BYPASS_LOG = path.join(__dirname, '..', 'state', 'gate_bypasses.jsonl');

function appendBypass(records) {
    try {
        fs.mkdirSync(path.dirname(BYPASS_LOG), { recursive: true });
        fs.appendFileSync(BYPASS_LOG, records.map((r) => JSON.stringify(r)).join('\n') + '\n');
    } catch { /* 텔레메트리 실패는 게이트 판정과 무관 */ }
}

function logBypass(mechanism, detail = {}) {
    appendBypass([{ ts: new Date().toISOString(), gate: 'doc-sync', mechanism, ...detail }]);
}

/** [no-docs] 면제 커밋 우회 — 이미 기록된 sha는 재집계하지 않는다. */
function logBypassCommits(exempted) {
    try {
        const seen = new Set();
        if (fs.existsSync(BYPASS_LOG)) {
            for (const line of fs.readFileSync(BYPASS_LOG, 'utf8').split('\n')) {
                try { const r = JSON.parse(line); if (r.gate === 'doc-sync' && r.sha) seen.add(r.sha); } catch { }
            }
        }
        const fresh = exempted.filter((e) => !seen.has(e.sha));
        if (fresh.length) {
            const ts = new Date().toISOString();
            appendBypass(fresh.map((e) => ({ ts, gate: 'doc-sync', mechanism: 'commit-mark', sha: e.sha, subject: e.subject })));
        }
    } catch { /* 텔레메트리 실패는 게이트 판정과 무관 */ }
}

// 변경 경로별로 갱신 후보 문서를 안내 (점검 편의 — 정확한 매핑보다 넓게 제시)
const DOC_HINTS = [
    { re: /^tests\/e2e|^playwright\.config/, hint: 'docs/dev/reference/TESTING.md §4.14 (E2E 계층)' },
    { re: /^tests\//, hint: 'docs/dev/reference/TESTING.md §3 (파일별 테스트 수·목록)' },
    { re: /^\.github\//, hint: 'docs/dev/reference/TESTING.md §7 · DEV_ENVIRONMENT.md (CI 절차)' },
    { re: /^\.githooks\//, hint: 'docs/dev/reference/DEV_ENVIRONMENT.md (훅 설명)' },
    { re: /^package\.json$|^tools\//, hint: 'AGENTS.md · docs/dev/reference/DEV_ENVIRONMENT.md (명령 표)' },
    { re: /^src\/views\//, hint: 'docs/dev/ARCHITECTURE.md (뷰 목록) · DOM_TEST_DESIGN.md' },
    { re: /^src\/|^css\/|^index\.html|^index\.template\.html|^html\//, hint: 'docs/dev/ARCHITECTURE.md · AGENTS.md (구조·규칙)' },
    { re: /vercel\.json|manifest\.webmanifest/, hint: 'docs/dev/ARCHITECTURE.md (배포·보안·PWA)' },
];

function git(args) {
    // -c core.quotepath=false — 비ASCII(한글) 경로의 옥탈 이스케이프·인용 방지
    // Windows spawnSync는 대용량 stdout 파이프에서 ENOBUFS — 임시파일 리다이렉트로 우회
    const tmp = path.join(os.tmpdir(), `docsync-git-${process.pid}-${Math.random().toString(36).slice(2)}.txt`);
    try {
        execSync(`git -c core.quotepath=false ${args} > "${tmp}"`, { shell: true });
        return fs.readFileSync(tmp, 'utf8').trim();
    } finally { try { fs.unlinkSync(tmp); } catch {} }
}

const { GENERATED_SRC } = require('../lib/generated_files.js');
const GENERATED = new Set(GENERATED_SRC);

function isExempt(file) {
    return EXEMPT.some((re) => re.test(file)) || GENERATED.has(file);
}
function isTrigger(file) {
    return !isExempt(file) && TRIGGERS.some((re) => re.test(file));
}
function isDoc(file) {
    return DOCS.some((re) => re.test(file));
}

/** HTML 주석 제거 — 주석 전용 편집은 사용자 계약 변경이 아니다. */
function stripHtmlComments(src) {
    return String(src || '').replace(/<!--[\s\S]*?-->/g, '');
}

/** CSS 블록 주석 제거 — 문자열 내용은 보존한다. */
function stripCssComments(src) {
    const out = [];
    let st = 'code';
    for (let i = 0; i < src.length; i++) {
        const c = src[i], n = src[i + 1];
        if (st === 'code') {
            if (c === '/' && n === '*') { st = 'comment'; i++; continue; }
            if (c === "'" || c === '"') st = c;
            out.push(c);
        } else if (st === 'comment') {
            if (c === '*' && n === '/') { st = 'code'; i++; }
            else if (c === '\n') out.push(c);
        } else {
            out.push(c);
            if (c === '\\' && n !== undefined) { out.push(n); i++; }
            else if (c === st) st = 'code';
        }
    }
    return out.join('');
}

function normCommentless(src) {
    return String(src || '').split('\n').map((l) => l.trimEnd()).filter((l) => l.trim()).join('\n');
}

/** 파일 형식별 주석 전용 diff 순수 판정 — 단위 테스트 대상. */
function isDocsyncCommentOnlyDiff(oldSrc, newSrc, file) {
    if (/\.html?$/.test(file)) {
        return normCommentless(stripHtmlComments(oldSrc)) === normCommentless(stripHtmlComments(newSrc));
    }
    if (/\.css$/.test(file)) {
        return normCommentless(stripCssComments(oldSrc)) === normCommentless(stripCssComments(newSrc));
    }
    if (/\.(?:js|mjs|cjs)$/.test(file)) return isCommentOnlyDiff(oldSrc || '', newSrc || '', 'js');
    return false;
}

/** 트리거 파일의 실제 diff가 주석 전용인지 — 판정 불가(삭제·읽기 실패)는 트리거 유지. */
function isDocsyncCommentOnlyChange(file, mode, ref) {
    if (!/\.(?:html?|css|js|mjs|cjs)$/.test(file)) return false;
    const { oldSrc, newSrc } = diffTexts(file, mode, ref);
    if (newSrc === null || newSrc === undefined) return false;
    return isDocsyncCommentOnlyDiff(oldSrc || '', newSrc, file);
}

/** 파일 목록에서 트리거/문서를 분류해 위반 여부를 판정한다. */
function analyze(files) {
    const triggers = files.filter(isTrigger);
    const docs = files.filter(isDoc);
    return {
        triggers,
        docs,
        violated: triggers.length > 0 && docs.length === 0,
    };
}

function suggestDocs(files) {
    const hints = new Set(['docs/dev/CHANGES.md (변경 이력 — 항상)']);
    for (const f of files) {
        for (const { re, hint } of DOC_HINTS) {
            if (re.test(f)) hints.add(hint);
        }
    }
    return [...hints];
}

function listStaged() {
    return git('diff --cached --name-only').split('\n').filter(Boolean);
}
function listRange(ref) {
    // 커밋 단위 수집 — [no-docs]는 그 커밋의 파일만 면제한다 (범위 내 다른
    // 커밋까지 면제되던 부작용 방지). 문서 페어링은 범위 전체 합산 유지.
    const commits = git(`log --format=%H ${ref}..HEAD`).split('\n').filter(Boolean);
    const files = new Set();
    const exempted = [];
    for (const sha of commits) {
        const subject = git(`log -1 --format=%B ${sha}`);
        // 행 끝의 마크만 면제로 인정 — "… [no-docs]" 트레일러·독립 라인 허용,
        // 본문 한가운데 문법 설명으로 언급된 경우("[no-docs]는 …")는 오면제 방지
        if (/\[no-docs\]\s*$/m.test(subject)) {
            exempted.push({ sha, subject: subject.split('\n')[0] });
            continue;
        }
        // diff-tree는 머지 커밋에서 빈 목록 반환 — 본 저장소는 선형 이력이 표준
        for (const f of git(`diff-tree --no-commit-id --name-only -r ${sha}`).split('\n').filter(Boolean)) {
            files.add(f);
        }
    }
    if (exempted.length) {
        console.log(`◇ ${BYPASS_MARK} 면제 커밋 ${exempted.length}개: ${exempted.map((e) => `${e.sha.slice(0, 7)} ${e.subject}`).join(' · ')}`);
    }
    return { files: [...files], exempted };
}
function listWorkingTree() {
    // porcelain으로 신규(untracked) 파일도 포착 — diff HEAD는 미추적 파일을 놓침
    return git('status --porcelain').split('\n').filter(Boolean).map(parseStatusLine);
}
function run(mode, ref) {
    let files;
    let exempted = [];
    if (mode === 'staged') {
        files = listStaged();
    } else if (mode === 'ref') {
        try {
            git(`rev-parse --verify ${ref}`);
        } catch {
            console.warn(`⚠️  ref '${ref}' 확인 불가 — 작업 트리 기준으로 검사합니다.`);
            files = listWorkingTree();
        }
        if (!files) {
            const r = listRange(ref);
            files = r.files;
            exempted = r.exempted;
        }
    } else {
        files = listWorkingTree();
    }

    if (process.env.SKIP_DOCSYNC === '1') {
        logBypass('env', { mode });
        console.log('✅ 문서 동기화 게이트 우회 — SKIP_DOCSYNC=1');
        return 0;
    }
    if (exempted.length) logBypassCommits(exempted);
    if (!files.length) {
        console.log('✅ 문서 동기화 게이트 통과 — 분석할 변경 없음');
        return 0;
    }

    const { triggers, docs } = analyze(files);
    if (!triggers.length) {
        console.log(`✅ 문서 동기화 게이트 통과 — 문서 갱신 필요 대상 없음 (${files.length}개 파일)`);
        return 0;
    }

    // 주석 전용 diff는 사용자·운영 계약을 바꾸지 않으므로 문서 갱신 의무가 없다.
    // 코드를 주석 처리한 변경은 stripper 비교상 여전히 코드 diff로 남아 트리거된다.
    const effectiveTriggers = triggers.filter((f) => !isDocsyncCommentOnlyChange(f, mode, ref));
    const commentOnly = triggers.length - effectiveTriggers.length;
    if (!effectiveTriggers.length) {
        console.log(`✅ 문서 동기화 게이트 통과 — 주석 전용 변경 ${commentOnly}개 (문서 계약 diff 없음)`);
        return 0;
    }
    if (docs.length) {
        console.log(`✅ 문서 동기화 게이트 통과 — 소스 변경 ${effectiveTriggers.length}개 + 문서 갱신 ${docs.length}개`
            + (commentOnly ? ` (주석 전용 ${commentOnly}개 제외)` : ''));
        return 0;
    }

    console.error(`\n❌ 문서 동기화 게이트 실패 — 소스 ${effectiveTriggers.length}개가 변경됐지만 문서 갱신이 없습니다:`);
    for (const f of effectiveTriggers.slice(0, 15)) console.error(`   - ${f}`);
    if (effectiveTriggers.length > 15) console.error(`   … 외 ${effectiveTriggers.length - 15}개`);
    if (commentOnly) console.error(`   (주석 전용 ${commentOnly}개는 트리거에서 제외됨)`);
    console.error('\n   갱신 후보 문서:');
    for (const h of suggestDocs(effectiveTriggers)) console.error(`   - ${h}`);
    if (mode === 'ref') {
        console.error(`\n   문서 변경이 불필요하면 해당 커밋 메시지 행 끝에 ${BYPASS_MARK} 를 넣거나 SKIP_DOCSYNC=1로 우회하세요.`);
    } else {
        console.error('\n   문서 변경이 불필요하면 SKIP_DOCSYNC=1로 우회하세요.');
        console.error(`   (${BYPASS_MARK} 는 --ref 모드 전용 — pre-commit 단계에는 커밋 메시지가 없어 적용 불가)`);
    }
    console.error('   (커밋 단계라면 git commit --no-verify 도 가능)\n');
    return 1;
}

function main(argv = process.argv.slice(2)) {
    let mode = 'worktree';
    let ref = null;
    for (let i = 0; i < argv.length; i++) {
        if (argv[i] === '--staged') mode = 'staged';
        else if (argv[i] === '--ref') { mode = 'ref'; ref = argv[++i]; }
    }
    if (mode === 'ref' && !ref) {
        console.error('❌ --ref 뒤에 기준 ref를 지정하세요 (예: --ref origin/main)');
        return 1;
    }
    return run(mode, ref);
}

const isDirectRun = process.argv[1] && process.argv[1].replace(/\\/g, '/').endsWith('check_doc_sync.js');
if (isDirectRun) {
    process.exit(main());
}

module.exports = { TRIGGERS, EXEMPT, DOCS, BYPASS_MARK, BYPASS_LOG, isTrigger, isDoc, isExempt, analyze, parseStatusLine, run, main, logBypass, logBypassCommits, stripHtmlComments, stripCssComments, isDocsyncCommentOnlyDiff, isDocsyncCommentOnlyChange };
