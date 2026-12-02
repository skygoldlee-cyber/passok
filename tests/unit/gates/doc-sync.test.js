// tests/unit/doc-sync.test.js — 문서 동기화 게이트(tools/check/check_doc_sync.js) 분류 로직 검증
// @spec GT-04
import test from 'node:test';
import assert from 'node:assert/strict';
import checker from '../../../tools/check/check_doc_sync.js';

const { isTrigger, isDoc, analyze, parseStatusLine, stripCssComments, isDocsyncCommentOnlyDiff } = checker;

test('GT-04: 뷰·라우팅·저장소 계약 변경은 문서 갱신 트리거다', () => {
    for (const f of [
        'src/views/quiz/quiz.js',
        'src/exams/carework/views/care-log.js',
        'src/shell/router.js',
        'src/shell/app.js',
        'src/core/storage.js',
        'src/core/storage-keys.js',
        'src/core/state.js',
        'src/ui-utils.js',
    ]) {
        assert.ok(isTrigger(f), f);
    }
});

test('GT-04: 일반 로직·내부 체커·유닛 테스트만으로는 docsync가 발화하지 않는다', () => {
    for (const f of [
        'src/study/smart-review.js',
        'src/search/search-index.js',
        'src/exams/carework/care-calc.js',
        'tools/check/check_doc_sync.js',
        'tools/audit/audit_gate_utility.js',
        'tools/build/index.js',
        'tests/unit/x.test.js',
        'index.html',                         // gitignore 생성물 — 추적 입력이 아님
    ]) {
        assert.ok(!isTrigger(f), f);
    }
});

test('운영 계약·사용자 마크업·게이트 진입점 변경은 여전히 트리거다', () => {
    for (const f of [
        'html/views/quiz.html', 'css/base.css', 'index.template.html',
        'package.json', 'playwright.config.js', '.github/workflows/ci.yml',
        '.githooks/pre-commit', 'manifest.webmanifest', 'vercel.json',
        'tools/check/steps.js', 'tools/check/run.js', 'tools/check/push_gate.js',
        'tools/check/autoderive.js', 'tools/build/build_command_reference.js',
        'tests/e2e/quiz.spec.js',
    ]) {
        assert.ok(isTrigger(f), f);
    }
});

test('자동 스탬프·생성물·독립 파이프라인은 트리거에서 제외된다', () => {
    for (const f of [
        'sw.js',                          // deploy 스탬프 자동 커밋
        'data/version.js', 'data/exams.js',
        'content/exams/cosmetic/교재/x.md',
        'ref-pipeline/pdf2md.py', 'vendor/fonts/x.woff2',
        'docs/dev/CHANGES.md', 'AGENTS.md', 'README.md',
        '.gitignore',
    ]) {
        assert.ok(!isTrigger(f), f);
    }
});

test('문서 경로는 갱신으로 인정된다', () => {
    for (const f of ['docs/dev/TESTING.md', 'AGENTS.md', 'README.md', 'ref-pipeline/README.md']) {
        assert.ok(isDoc(f), f);
    }
    assert.ok(!isDoc('src/shell/app.js'));
    assert.ok(!isDoc('index.html'));
});

test('analyze: 계약 소스만 변경 → 위반', () => {
    const r = analyze(['src/shell/router.js', 'src/core/storage.js']);
    assert.equal(r.violated, true);
    assert.deepEqual(r.triggers, ['src/shell/router.js', 'src/core/storage.js']);
    assert.deepEqual(r.docs, []);
});

test('analyze: 일반 로직만 변경 → 트리거 없음', () => {
    const r = analyze(['src/study/smart-review.js', 'tests/unit/x.test.js']);
    assert.equal(r.triggers.length, 0);
    assert.equal(r.violated, false);
});

test('analyze: 계약 소스 + 문서 동반 변경 → 통과', () => {
    const r = analyze(['src/shell/router.js', 'docs/dev/CHANGES.md']);
    assert.equal(r.violated, false);
});

test('analyze: 면제 경로만 변경 → 트리거 없음', () => {
    const r = analyze(['sw.js', 'data/version.js', 'content/exams/cosmetic/교재/x.md']);
    assert.equal(r.triggers.length, 0);
    assert.equal(r.violated, false);
});

test('GT-04: JS 주석만 바뀐 diff는 문서 갱신 의무가 없다', () => {
    assert.equal(isDocsyncCommentOnlyDiff(
        'function go() { return 1; } // old',
        'function go() { return 1; } // new',
        'src/shell/router.js',
    ), true);
    assert.equal(isDocsyncCommentOnlyDiff(
        'function go() { return 1; }',
        'function go() { return 2; } // new',
        'src/shell/router.js',
    ), false);
    assert.equal(isDocsyncCommentOnlyDiff(
        'function go() { return 1; }',
        '// function go() { return 1; }',
        'src/shell/router.js',
    ), false);
});

test('GT-04: HTML·CSS 주석만 바뀐 diff는 문서 갱신 의무가 없다', () => {
    assert.equal(isDocsyncCommentOnlyDiff(
        '<section><!-- old --><h2>문제</h2></section>',
        '<section><!-- new --><h2>문제</h2></section>',
        'html/views/quiz.html',
    ), true);
    assert.equal(isDocsyncCommentOnlyDiff(
        '.a { color: red; } /* old */',
        '.a { color: red; } /* new */',
        'css/base.css',
    ), true);
    assert.equal(isDocsyncCommentOnlyDiff(
        '.a { color: red; }',
        '.a { color: blue; } /* new */',
        'css/base.css',
    ), false);
});

test('stripCssComments: 문자열 내부의 주석 유사 문자열은 보존한다', () => {
    assert.equal(stripCssComments('.a::before { content: "/*"; } /* x */'), '.a::before { content: "/*"; } ');
});

test('parseStatusLine: porcelain 상태 열(1~2글자) 제거 — trim된 첫 줄 포함', () => {
    assert.equal(parseStatusLine(' M docs/dev/CHANGES.md'), 'docs/dev/CHANGES.md');
    assert.equal(parseStatusLine('M docs/dev/CHANGES.md'), 'docs/dev/CHANGES.md'); // 출력 trim으로 선행 공백 제거된 첫 줄
    assert.equal(parseStatusLine('?? tools/new.js'), 'tools/new.js');
    assert.equal(parseStatusLine('A  index.html'), 'index.html');
    assert.equal(parseStatusLine('R  old.js -> src/new.js'), 'src/new.js');
    assert.equal(parseStatusLine('M  "docs/한글 파일.md"'), 'docs/한글 파일.md');
});
