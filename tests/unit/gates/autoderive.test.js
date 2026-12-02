// tests/unit/gates/autoderive.test.js — GT-01 파생물 자동 재생성 계획
// @spec GT-01

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { planDerives, traceTouched } = require('../../../tools/check/autoderive.js');

test('GT-01: html 파셜·템플릿 변경은 build:html만 계획', () => {
    assert.deepEqual(planDerives(['html/views/reader.html'], ''), ['build:html']);
    assert.deepEqual(planDerives(['html/exams/carework/care-log.html'], ''), ['build:html']);
    assert.deepEqual(planDerives(['index.template.html'], ''), ['build:html']);
});

test('GT-01: landing 입력 변경은 build:landing, exams.json은 data와 함께 갱신', () => {
    assert.deepEqual(planDerives(['landing.template.html'], ''), ['build:landing']);
    assert.deepEqual(planDerives(['content/exams.json'], ''), ['build:landing', 'build:data']);
});

test('GT-01: 교재·문제은행·manifest 변경은 build:data 계획', () => {
    assert.deepEqual(planDerives(['content/exams/cosmetic/교재/과목1.md'], ''), ['build:data']);
    assert.deepEqual(planDerives(['content/exams/cosmetic/문제은행/과목1_문제은행.md'], ''), ['build:data']);
    assert.deepEqual(planDerives(['content/exams/cosmetic/manifest.json'], ''), ['build:data']);
});

test('GT-01: 순수 src 변경은 매핑 없음 — no-op', () => {
    assert.deepEqual(planDerives(['src/shell/app.js'], ''), []);
});

test('GT-01: SPEC 변경은 build:trace 계획', () => {
    assert.deepEqual(planDerives(['docs/dev/SPEC.md'], ''), ['build:trace']);
});

test('GT-01: @spec·문서 헤더가 바뀌는 diff만 trace 대상으로 인식', () => {
    const specDiff = [
        'diff --git a/src/x.js b/src/x.js',
        '+++ b/src/x.js',
        '@@ -1,2 +1,3 @@',
        '+// @' + 'spec GT-01',
    ].join('\n');
    assert.equal(traceTouched(['src/x.js'], specDiff), true);

    const docDiff = '+> **관련 SPEC ID**: GT-01\n';
    assert.equal(traceTouched(['docs/dev/design/X.md'], docDiff), true);

    const plainDiff = '+const answer = 42;\n';
    assert.equal(traceTouched(['src/x.js'], plainDiff), false);
});

test('GT-01: 복합 변경은 결정적 순서로 필요한 빌드만 계획', () => {
    const diff = '+// @' + 'spec GT-01' + String.fromCharCode(10);
    assert.deepEqual(
        planDerives(['index.template.html', 'content/exams.json', 'src/x.js'], diff),
        ['build:html', 'build:landing', 'build:data', 'build:trace'],
    );
});
