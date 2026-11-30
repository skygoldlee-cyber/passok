// src/exams/carework/views/care-finder.js — 요양기관 찾기 뷰
// @spec none — 시험 전용 실무 뷰 (DA-13)
import { loadFacilities, searchFacilities } from '../care-finder.js';
import { setLocalOrgName, getOrgName } from '../facility.js';
import { showToast } from '../../../ui-utils.js';

const $ = (/** @type {string} */ id) => document.getElementById(id);
const esc = (/** @type {*} */ s) => String(s).replace(/[&<>"]/g, (/** @type {string} */ c) => (/** @type {Object.<string,string>} */ ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}))[c] || c);
/** @type {*[]} */
let _items = [];
const MAX_RENDER = 100;

function render() {
    const host = $('find-list');
    if (!host) return;
    const q = /** @type {HTMLInputElement|null} */ ($('find-q'))?.value || '';
    const region = /** @type {HTMLSelectElement|null} */ ($('find-region'))?.value || '';
    const hits = searchFacilities(_items, { q, region });
    const cur = getOrgName();
    const hint = $('find-hint');
    if (hint) hint.classList.toggle('is-hidden', !!cur);
    if (cur) hits.sort((a, b) => (a.name === cur ? -1 : 0) - (b.name === cur ? -1 : 0));
    host.innerHTML = hits.length
        ? hits.slice(0, MAX_RENDER).map(f => `<div class="care-finder-item">
            <strong class="care-finder-name">${esc(f.name)}</strong>
            <span class="care-finder-meta">${esc(f.region)} · ${esc(f.type || '')}${f.phone ? esc(' · ' + f.phone) : ''}${f.capacity ? esc(' · 정원 ' + f.capacity + '명') : ''}${f.careWorkers ? esc(' · 요양보호사 ' + f.careWorkers + '명') : ''}</span>
            ${f.address ? `<span class="care-finder-addr">${esc(f.address)}</span>` : ''}
            ${cur === f.name
                ? '<span class="care-finder-set">✓ 설정됨</span>'
                : `<button data-click="careFinderUseOrg" data-arg="${esc(f.name)}" class="btn btn-secondary care-finder-btn">이 기관으로 설정</button>`}
            <span class="care-finder-links">
                <a href="https://map.kakao.com/link/search/${encodeURIComponent(f.address || f.region || f.name)}" target="_blank" rel="noopener" class="btn btn-secondary care-finder-btn">카카오맵</a>
            </span>
          </div>`).join('')
            + (hits.length > MAX_RENDER ? `<p class="care-log-hint">전체 ${hits.length}건 중 상위 ${MAX_RENDER}건 표시 — 검색어·지역으로 좁혀주세요.</p>` : '')
        : '<p class="care-log-empty">검색 결과가 없습니다.</p>';
}

export function careFinderSearch() { render(); }

/** @param {string} name */
export function careFinderUseOrg(name) {
    if (!name) return;
    setLocalOrgName(name);
    showToast(`기관명 "${name}" 설정 — 출력물에 표기됩니다.`);
    render();
}

export async function initCareFinderView() {
    const host = $('find-list');
    try {
        const d = await loadFacilities();
        if (!d) return;
        _items = d.items || [];
        const sel = /** @type {HTMLSelectElement|null} */ ($('find-region'));
        if (sel && sel.children.length <= 1)
            sel.innerHTML = '<option value="">전체 지역</option>' + (d.regions || []).map((/** @type {string} */ r) => `<option value="${r}">${r}</option>`).join('');
        render();
        const src = $('find-source');
        if (src && d.source) {
            const [pre, url, post] = d.source.split(/(https?:\/\/\S+)/);
            src.innerHTML = url
                ? `출처: ${esc(pre)}<a href="${esc(url)}" target="_blank" rel="noopener">${esc(url)}</a>${esc(post || '')}`
                : `출처: ${esc(d.source)}`;
        }
    } catch (e) {
        if (host) host.innerHTML = '<p class="care-calc-err">시설 목록을 불러오지 못했습니다.</p>';
    }
    const q = $('find-q');
    if (q && !q.dataset.wired) {
        q.dataset.wired = '1';
        q.addEventListener('input', render);
        $('find-region')?.addEventListener('change', render);
    }
}
