// tests/unit/gates/docs-misc.test.js — docs:misc 통합 래퍼 (GT-06)
// @spec GT-06

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { CHECKS, runAll } = require('../../../tools/check/check_docs_misc.js');

test('GT-06: 래퍼는 저신호 문서 체커 6종을 선언한다', () => {
    assert.deepEqual(CHECKS.map((c) => c.id), [
        'featflags', 'seedkeys', 'notes', 'ciparity', 'runbooks', 'webp',
    ]);
});

test('GT-06: 내부 체커 실패 시 체커명을 보고하고 나머지도 계속 실행한다', () => {
    const seen = [];
    const r = runAll({
        cwd: process.cwd(),
        spawnSyncFn: (cmd, args) => {
            seen.push(args[0]);
            const id = CHECKS.find((c) => c.script === args[0])?.id;
            return {
                status: id === 'ciparity' ? 1 : 0,
                stdout: `${id} 출력`,
                stderr: '',
            };
        },
    });
    assert.equal(seen.length, CHECKS.length);
    assert.equal(r.status, 1);
    assert.deepEqual(r.failed, ['ciparity']);
    assert.match(r.output, /❌ ciparity/);
    assert.match(r.output, /실패 체커: ciparity/);
});

test('GT-06: 전부 통과하면 status 0과 통과 요약을 반환한다', () => {
    const r = runAll({
        cwd: process.cwd(),
        spawnSyncFn: () => ({ status: 0, stdout: 'ok', stderr: '' }),
    });
    assert.equal(r.status, 0);
    assert.deepEqual(r.failed, []);
    assert.match(r.output, /6개 통합 체커 통과/);
});
