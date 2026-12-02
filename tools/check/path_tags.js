'use strict';
/**
 * path_tags.js — 파일 경로 → 변경 태그 분류 공용 모듈
 *
 * push_gate의 적응형 단계 선택과 pre-commit 파생물 자동 재생성이 같은
 * 경로 판정 규칙을 공유하기 위한 단일 선언부다.
 *
 * // @spec GT-01
 */

// 어떤 규칙에도 안 맞는 파일은 'unknown' → 전 단계 실행 (보수적 폴백)
const TAG_RULES = [
    ['content', /^(content|data)\//],
    ['html',    /^(html\/|index\.template\.html$)/],
    ['docs',    /(^docs\/)|\.md$/i],
    ['src',     /^(src\/|sw\.js|serve\.js)/],
    ['tools',   /^tools\//],
    ['tests',   /^tests\//],
    ['ci',      /^\.github\/workflows\//],
    ['config',  /(^|\/)(package\.json|eslint\.config\.[^.]+|jsconfig\.json|tsconfig\.json|vercel\.json|feature-plan\.json|manifest\.webmanifest)$|^\.githooks\//],
];

function fileTags(f) {
    const tags = TAG_RULES.filter(([, re]) => re.test(f)).map(([t]) => t);
    return tags.length ? tags : ['unknown'];
}

module.exports = { TAG_RULES, fileTags };
