#!/usr/bin/env node
'use strict';
/**
 * autoderive.js — pre-commit 파생물 자동 재생성 (GT-01)
 *
 * staged 변경을 보고 필요한 생성 빌드만 실행한다.
 *   html 파셜·index.template → build:html
 *   landing.template·content/exams.json → build:landing
 *   교재·문제은행·manifest·exams.json → build:data
 *   SPEC·@spec·문서 헤더 변경 → build:trace
 *
 * 생성 후 추적 중인 파생물 변경만 같은 커밋에 스테이징한다. gitignore된
 * 생성물(index.html·landing.html·data/ 번들 등)은 커밋 대상이 아니므로
 * 로컬 신선도만 갱신한다. 우회: SKIP_AUTODERIVE=1 (gate_bypasses.jsonl 기록)
 *
 * // @spec GT-01
 */
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const { fileTags } = require('./path_tags.js');

const ROOT = path.resolve(__dirname, '..', '..');
const TRACE_RE = /@spec|관련 SPEC ID|문서 ID/;
const ORDER = ['build:html', 'build:landing', 'build:data', 'build:trace'];

const ACTIONS = {
    'build:html': {
        desc: 'index.html 조립',
        cmd: 'node', args: ['tools/build/build_html.js'],
        scopes: ['index.html'],
    },
    'build:landing': {
        desc: 'landing.html 조립',
        cmd: 'node', args: ['tools/build/build_landing.js'],
        scopes: ['landing.html'],
    },
    'build:data': {
        desc: '콘텐츠 데이터 번들',
        cmd: process.platform === 'win32' ? 'npm.cmd' : 'npm', args: ['run', 'build:data'], shell: true,
        scopes: ['data', 'src/keyword-index.js', 'sw.js', 'manifest.webmanifest', 'manifests'],
    },
    'build:trace': {
        desc: 'TRACE_MATRIX 재생성',
        cmd: 'node', args: ['tools/build/build_trace_matrix.js'],
        scopes: ['docs/dev/TRACE_MATRIX.md'],
    },
};

const norm = (f) => String(f).split(String.fromCharCode(92)).join('/').replace(/^\.\//, '');

function traceTouched(files, diffText = '') {
    if ((files || []).map(norm).includes('docs/dev/SPEC.md')) return true;
    for (const line of String(diffText).split(/\r?\n/)) {
        if (/^(?:\+\+\+|---)\s/.test(line)) continue;
        if ((line.startsWith('+') || line.startsWith('-')) && TRACE_RE.test(line.slice(1))) return true;
    }
    return false;
}

/** staged 파일 목록 + cached diff → 필요한 빌드 id 배열(결정적 순서) */
function planDerives(files, diffText = '') {
    const fsNorm = (files || []).map(norm).filter(Boolean);
    const tagged = fsNorm.map((file) => ({ file, tags: fileTags(file) }));
    const wanted = new Set();
    const hasPath = (re) => tagged.some(({ file }) => re.test(file));
    const hasTagged = (tag, re) => tagged.some(({ file, tags }) => tags.includes(tag) && re.test(file));

    if (hasTagged('html', /^html\//) || hasPath(/^index\.template\.html$/)) wanted.add('build:html');
    if (hasPath(/^landing\.template\.html$/) || hasTagged('content', /^content\/exams\.json$/)) wanted.add('build:landing');
    if (
        hasTagged('content', /^content\/exams\.json$/) ||
        hasTagged('content', /^content\/exams\/[^/]+\/(?:교재|문제은행)(?:\/|$)/) ||
        hasTagged('content', /^content\/exams\/[^/]+\/manifest\.json$/)
    ) wanted.add('build:data');
    if (traceTouched(fsNorm, diffText)) wanted.add('build:trace');

    return ORDER.filter((id) => wanted.has(id));
}

function git(args, opts = {}) {
    return spawnSync('git', args, {
        cwd: ROOT,
        encoding: 'utf8',
        maxBuffer: 128 * 1024 * 1024,
        ...opts,
    });
}

function stagedFiles() {
    const r = git(['diff', '--cached', '--name-only', '-z']);
    if (r.status !== 0) throw new Error(r.stderr || 'git diff --cached 실패');
    return r.stdout.split('\0').filter(Boolean);
}

function stagedDiff() {
    const r = git(['diff', '--cached', '-U0', '--no-color']);
    if (r.status !== 0) throw new Error(r.stderr || 'git diff --cached 실패');
    return r.stdout;
}

function logBypass() {
    const file = path.join(ROOT, 'tools', 'state', 'gate_bypasses.jsonl');
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.appendFileSync(file, JSON.stringify({
        ts: new Date().toISOString(), gate: 'autoderive', mechanism: 'env',
    }) + '\n');
}

function runAction(id) {
    const a = ACTIONS[id];
    const r = spawnSync(a.cmd, a.args, {
        cwd: ROOT,
        encoding: 'utf8',
        shell: !!a.shell,
        stdio: ['ignore', 'pipe', 'pipe'],
    });
    const out = `${r.stdout || ''}${r.stderr || ''}`.trim();
    if (out) console.log(out.split('\n').slice(-12).join('\n'));
    if (r.status !== 0) {
        console.error(`❌ ${id} 실패 — 수동 복구: ${a.cmd} ${a.args.join(' ')}`);
        process.exit(1);
    }
}

function unstagedFiles() {
    const r = git(['diff', '--name-only', '-z']);
    return r.status === 0 ? new Set(r.stdout.split('\0').filter(Boolean)) : new Set();
}

function inScope(file, scope) {
    const base = scope.replace(/\/$/, '');
    return file === base || file.startsWith(base + '/');
}

/** 빌드 후 추적 중인 파생물/입력 파일의 기계적 변경만 스테이징한다.
 *  빌드 전부터 unstaged였던 입력 파일은 사용자의 부분 스테이징일 수 있으므로 제외한다. */
function stageGenerated(ids, originalFiles, preUnstaged) {
    const derivedScopes = new Set();
    for (const id of ids) for (const scope of ACTIONS[id].scopes) derivedScopes.add(scope);
    const triggered = new Set(originalFiles.map(norm));
    const scopes = new Set([...derivedScopes, ...triggered]);
    const r = git(['diff', '--name-only', '-z', '--', ...scopes]);
    if (r.status !== 0) return [];
    const changed = r.stdout.split('\0').filter(Boolean).filter((f) => {
        const derived = [...derivedScopes].some((scope) => inScope(f, scope));
        return derived || (triggered.has(f) && !preUnstaged.has(f));
    });
    if (!changed.length) return [];
    const add = git(['add', '--', ...changed]);
    if (add.status !== 0) {
        console.error(`❌ 생성물 스테이징 실패: ${add.stderr || add.stdout}`);
        process.exit(1);
    }
    return changed;
}

function main() {
    if (process.env.SKIP_AUTODERIVE === '1') {
        logBypass();
        console.log('⚠ SKIP_AUTODERIVE=1 — 파생물 자동 재생성 건너뜀 (gate_bypasses.jsonl 기록)');
        return;
    }
    const files = stagedFiles();
    if (!files.length) return;
    const diff = stagedDiff();
    const ids = planDerives(files, diff);
    if (!ids.length) {
        console.log('✓ 파생물 자동 재생성: 매핑되는 입력 없음');
        return;
    }
    console.log(`▶ 파생물 자동 재생성: ${ids.join(' → ')}`);
    const preUnstaged = unstagedFiles();
    for (const id of ids) {
        console.log(`  · ${ACTIONS[id].desc}`);
        runAction(id);
    }
    const staged = stageGenerated(ids, files, preUnstaged);
    if (staged.length) {
        console.log(`✓ 추적 파생물 ${staged.length}개를 커밋에 동승: ${staged.slice(0, 8).join(', ')}${staged.length > 8 ? ` …외 ${staged.length - 8}개` : ''}`);
    } else {
        console.log('✓ 추적 파생물 변경 없음 (gitignore 생성물은 로컬만 갱신)');
    }
}

if (require.main === module) {
    try { main(); } catch (err) {
        console.error(`❌ 파생물 자동 재생성 실패: ${err.message}`);
        process.exit(1);
    }
}

module.exports = { planDerives, traceTouched, ACTIONS };
