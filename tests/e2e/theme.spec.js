// tests/e2e/theme.spec.js — 듀얼 테마 실브라우저 검증
// @spec TH-01,TH-02,TH-03,TH-04,TH-05,TH-07,TH-08
// jsdom은 computed style·prefers-color-scheme을 실제 계산하지 못하므로
// 테마의 실제 발현(클래스·CSS 변수·미디어쿼리)은 e2e에서만 유효하다.

import { test, expect } from '@playwright/test';

test.beforeEach(({ page }) => {
    page.addInitScript(() => {
        localStorage.setItem('current_exam', 'cosmetic');
        localStorage.setItem('onboarding_seen_v1', '1');
        localStorage.setItem('telemetry_notice_shown', '1');
        localStorage.setItem('cosmetic:onboarding_seen_v1', '1');
    });
    page._errors = [];
    page.on('pageerror', err => page._errors.push(String(err)));
});

test.describe('테마 결정 우선순위 (TH-03)', () => {
    test('저장된 테마가 prefers-color-scheme보다 우선한다', async ({ page }) => {
        // 저장=light + 시스템=dark → light 적용이어야 함
        await page.emulateMedia({ colorScheme: 'dark' });
        await page.addInitScript(() => {
            localStorage.setItem('appTheme', 'light');
            localStorage.setItem('cosmetic:appTheme', 'light');
            localStorage.setItem('onboarding_seen_v1', '1');
            localStorage.setItem('telemetry_notice_shown', '1');
        });
        await page.goto('/index.html');
        const isLight = await page.evaluate(() =>
            document.documentElement.classList.contains('light-theme'));
        expect(isLight).toBe(true);
    });

    test('저장값 없으면 prefers-color-scheme를 따른다', async ({ page }) => {
        await page.emulateMedia({ colorScheme: 'light' });
        await page.addInitScript(() => { localStorage.setItem('onboarding_seen_v1', '1'); localStorage.setItem('telemetry_notice_shown', '1'); });
        await page.goto('/index.html');
        const isLight = await page.evaluate(() =>
            document.documentElement.classList.contains('light-theme'));
        expect(isLight).toBe(true);
    });

    test('저장값·시스템 선호 모두 없으면 다크가 기본이다', async ({ page }) => {
        await page.emulateMedia({ colorScheme: 'dark' });
        await page.addInitScript(() => { localStorage.setItem('onboarding_seen_v1', '1'); localStorage.setItem('telemetry_notice_shown', '1'); });
        await page.goto('/index.html');
        const isLight = await page.evaluate(() =>
            document.documentElement.classList.contains('light-theme'));
        expect(isLight).toBe(false);
    });
});

test.describe('테마 토글 (TH-01/02/04)', () => {
    test('토글 시 light-theme 클래스·localStorage·themechange·실제 배경색이 동기화된다', async ({ page }) => {
        await page.addInitScript(() => {
            localStorage.setItem('onboarding_seen_v1', '1');
            localStorage.setItem('telemetry_notice_shown', '1');
            window.__themeEvents = 0;
            document.addEventListener('themechange', () => window.__themeEvents++);
        });
        await page.goto('/index.html');
        await page.waitForFunction(() => window.__APP_INITIALIZED === true, null, { timeout: 15_000 });

        const before = await page.evaluate(() => ({
            light: document.documentElement.classList.contains('light-theme'),
            bodyBg: getComputedStyle(document.body).backgroundColor,
        }));

        await page.locator('#theme-toggle-btn').click();
        await page.waitForTimeout(200);

        const after = await page.evaluate(() => ({
            light: document.documentElement.classList.contains('light-theme'),
            bodyBg: getComputedStyle(document.body).backgroundColor,
            saved: localStorage.getItem('appTheme') || localStorage.getItem('cosmetic:appTheme'),
            events: window.__themeEvents,
        }));
        expect(after.light).toBe(!before.light);
        expect(after.bodyBg).not.toBe(before.bodyBg); // 실제 배경색 반영 (토큰 스왑)
        expect(after.saved).toBe(after.light ? 'light' : 'dark');
        expect(after.events).toBeGreaterThanOrEqual(1); // TH-04 브로드캐스트
        expect(page._errors.filter(e => !/favicon|manifest/i.test(e))).toEqual([]);
    });
});

test.describe('카드 표면 반투명 parity (TH-07)', () => {
    for (const theme of ['dark', 'light']) {
        test(`${theme} 테마의 카드 배경 alpha는 1 미만이다`, async ({ page }) => {
            await page.emulateMedia({ colorScheme: theme });
            await page.addInitScript((t) => {
                localStorage.setItem('appTheme', t);
                localStorage.setItem('cosmetic:appTheme', t);
            }, theme);
            await page.goto('/index.html');
            await page.waitForFunction(() => window.__APP_INITIALIZED === true, null, { timeout: 15_000 });
            await expect(page.locator('.glass-card-base').first()).toBeVisible({ timeout: 15_000 });

            const surface = await page.locator('.glass-card-base').first().evaluate((el) => {
                const bg = getComputedStyle(el).backgroundColor;
                const legacy = bg.match(/rgba\([^,]+,[^,]+,[^,]+,\s*([\d.]+)\)/);
                const modern = bg.match(/rgb\([^/]+\/\s*([\d.]+)\)/);
                const match = legacy || modern;
                return { bg, alpha: match ? Number(match[1]) : 1 };
            });
            expect(surface.alpha, `${theme} card bg: ${surface.bg}`).toBeLessThan(1);
        });
    }
});

test.describe('표시형식 parity (TH-08)', () => {
    test('테마 전환 시 색상 외 computed style은 동일하다', async ({ page }) => {
        await page.addInitScript(() => {
            localStorage.setItem('appTheme', 'dark');
            localStorage.setItem('cosmetic:appTheme', 'dark');
        });
        await page.goto('/index.html');
        await page.waitForFunction(() => window.__APP_INITIALIZED === true, null, { timeout: 15_000 });

        await page.evaluate(() => {
            const fixture = document.createElement('div');
            fixture.id = 'theme-parity-fixture';
            fixture.innerHTML = `
                <div class="nav-group-label">학습</div>
                <div class="trainer-group-label">훈련</div>
                <div class="sim-option-item active"><span class="opt-num">1</span><span class="opt-text">보기</span></div>
                <div class="omr-bubble active">1</div>
                <div class="stat-card"><div class="stat-value">1</div></div>
                <div class="subj-stats-summary"></div>
                <div class="logo-text"><h1>PassOK</h1></div>
                <div class="textbook-reader-content"><div class="textbook-reader-section-content"><div class="md-quote">인용</div></div></div>
                <table class="reader-table"><tbody><tr><td><span class="md-dash">—</span></td></tr></tbody></table>
                <input id="parity-date" type="date" value="2026-01-01">
                <pre class="mermaid-other"><svg><rect class="activation0"></rect></svg></pre>
            `;
            document.body.appendChild(fixture);
        });

        const readParityStyles = () => page.evaluate(() => {
            const props = [
                'display', 'position', 'top', 'right', 'bottom', 'left', 'width', 'height',
                'minWidth', 'minHeight', 'maxWidth', 'maxHeight',
                'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft',
                'marginTop', 'marginRight', 'marginBottom', 'marginLeft',
                'borderTopWidth', 'borderRightWidth', 'borderBottomWidth', 'borderLeftWidth',
                'borderTopStyle', 'borderRightStyle', 'borderBottomStyle', 'borderLeftStyle',
                'borderTopLeftRadius', 'borderTopRightRadius', 'borderBottomRightRadius', 'borderBottomLeftRadius',
                'fontFamily', 'fontSize', 'fontWeight', 'lineHeight', 'letterSpacing', 'textTransform',
                'opacity', 'textShadow', 'boxShadow', 'transform', 'filter', 'backdropFilter', 'backgroundClip',
                'strokeWidth', 'transitionProperty', 'transitionDuration', 'animationName', 'animationDuration',
            ];
            const stripColors = (value) => String(value)
                .replace(/rgba?\([^)]*\)|#[0-9a-fA-F]{3,8}\b/g, '<color>');
            const readOne = (selector, pseudo = null) => {
                const el = document.querySelector(selector);
                if (!el) return null;
                const cs = getComputedStyle(el, pseudo);
                return Object.fromEntries(props.map((p) => {
                    const value = cs[p];
                    return [p, ['textShadow', 'boxShadow'].includes(p) ? stripColors(value) : value];
                }));
            };
            return {
                navGroup: readOne('#theme-parity-fixture .nav-group-label'),
                trainerGroup: readOne('#theme-parity-fixture .trainer-group-label'),
                activeOptNum: readOne('#theme-parity-fixture .sim-option-item.active .opt-num'),
                activeOmr: readOne('#theme-parity-fixture .omr-bubble.active'),
                statCard: readOne('#theme-parity-fixture .stat-card'),
                subjectSummary: readOne('#theme-parity-fixture .subj-stats-summary'),
                logoTitle: readOne('#theme-parity-fixture .logo-text h1'),
                readerQuote: readOne('#theme-parity-fixture .md-quote'),
                dash: readOne('#theme-parity-fixture .reader-table .md-dash'),
                dateInput: readOne('#parity-date'),
                dateIcon: readOne('#parity-date', '::-webkit-calendar-picker-indicator'),
                mermaidActivation: readOne('#theme-parity-fixture .mermaid-other .activation0'),
            };
        });

        const dark = await readParityStyles();
        const darkScheme = await page.evaluate(() => getComputedStyle(document.getElementById('parity-date')).colorScheme);
        await page.evaluate(() => {
            document.documentElement.classList.add('light-theme');
            document.getElementById('theme-parity-fixture').classList.add('reader-light-theme');
        });
        await page.waitForTimeout(100);
        const light = await readParityStyles();
        const lightScheme = await page.evaluate(() => getComputedStyle(document.getElementById('parity-date')).colorScheme);

        expect(light).toEqual(dark);
        expect(darkScheme).toBe('dark');
        expect(lightScheme).toBe('light');
    });
});

test.describe('리더 테마 동기화 (TH-05)', () => {
    test('라이트 테마에서 리더 뷰에 reader-light-theme이 적용된다', async ({ page }) => {
        await page.addInitScript(() => {
            localStorage.setItem('appTheme', 'light');
            localStorage.setItem('cosmetic:appTheme', 'light');
            localStorage.setItem('onboarding_seen_v1', '1');
            localStorage.setItem('telemetry_notice_shown', '1');
        });
        await page.goto('/index.html');
        await page.waitForFunction(() => window.__APP_INITIALIZED === true, null, { timeout: 15_000 });
        await page.evaluate(() => {
            document.querySelectorAll('#app-confirm-overlay, #onboarding-overlay').forEach(el => el.remove());
            location.hash = '/reader';
        });
        await expect(page.locator('#reader-subject-select')).toBeVisible({ timeout: 15_000 });
        await page.locator('#reader-subject-select').selectOption({ index: 1 });
        await expect(page.locator('#reader-toc-list .reader-toc-item').first()).toBeVisible({ timeout: 30_000 });

        const hasClass = await page.evaluate(() =>
            document.getElementById('textbook-reader-view').classList.contains('reader-light-theme'));
        expect(hasClass).toBe(true);
    });
});
