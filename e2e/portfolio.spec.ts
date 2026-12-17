import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const ROUTES = [
  '/',
  '/about',
  '/projects',
  '/projects/agentic-qa-pipeline',
  '/projects/healtriage-qa',
  '/contact',
];

const VIEWPORTS = [320, 375, 768, 1024, 1440, 1920];

test.describe('Portfolio prerendered quality gate', () => {
  test('every route returns HTTP 200, unique title, single h1, OG tags, and zero console/CSP errors', async ({
    page,
  }) => {
    const seenTitles = new Set<string>();

    for (const route of ROUTES) {
      const errors: string[] = [];
      page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
      page.on('console', (msg) => {
        if (msg.type() === 'error') {
          errors.push(`console.error: ${msg.text()}`);
        }
      });

      const response = await page.goto(route, { waitUntil: 'networkidle' });
      expect(response?.status(), `${route} status`).toBe(200);

      const title = await page.title();
      expect(title.length).toBeGreaterThan(5);
      expect(seenTitles.has(title), `Duplicate title on ${route}: ${title}`).toBe(false);
      seenTitles.add(title);

      await expect(page.locator('h1')).toHaveCount(1);

      const metaDesc = await page.locator('meta[name="description"]').getAttribute('content');
      expect(metaDesc && metaDesc.length > 20, `Meta description missing on ${route}`).toBe(true);

      const ogTitle = await page.locator('meta[property="og:title"]').getAttribute('content');
      expect(ogTitle).toBe(title);

      const ogImage = await page.locator('meta[property="og:image"]').getAttribute('content');
      expect(ogImage).toContain('/images/og-image.png');

      expect(errors, `Console/Page errors on ${route}`).toEqual([]);
      page.removeAllListeners('pageerror');
      page.removeAllListeners('console');
    }
  });

  test('unknown URLs return a real HTTP 404 and render custom 404 page', async ({ page }) => {
    for (const badRoute of ['/does-not-exist', '/projects/nonexistent']) {
      const response = await page.goto(badRoute, { waitUntil: 'domcontentloaded' });
      expect(response?.status(), `${badRoute} must return HTTP 404`).toBe(404);
      await expect(page.getByRole('heading', { name: /Page not found/i })).toBeVisible();
      await expect(page.getByRole('link', { name: /Return Home/i })).toHaveAttribute('href', '/');
    }
  });

  test('passes axe-core WCAG 2.2 AA audit on every route in dark and light themes', async ({
    page,
  }) => {
    test.setTimeout(60000);
    for (const theme of ['dark', 'light'] as const) {
      await page.addInitScript((mode) => {
        window.localStorage.setItem('gk-theme', mode);
      }, theme);

      for (const route of ROUTES) {
        await page.goto(route, { waitUntil: 'networkidle' });
        const attr = await page.evaluate(() => document.documentElement.dataset.theme);
        expect(attr).toBe(theme);

        const results = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
          .analyze();

        expect(
          results.violations,
          `Axe violations on ${route} (${theme}): ${JSON.stringify(results.violations, null, 2)}`,
        ).toEqual([]);
      }
    }
  });

  test('has zero horizontal overflow across key viewports (320px to 1920px)', async ({ page }) => {
    for (const width of VIEWPORTS) {
      await page.setViewportSize({ width, height: 800 });
      for (const route of ['/', '/projects/healtriage-qa', '/about']) {
        await page.goto(route, { waitUntil: 'domcontentloaded' });
        const overflow = await page.evaluate(() => {
          return document.documentElement.scrollWidth > window.innerWidth;
        });
        expect(overflow, `Horizontal overflow at ${width}px on ${route}`).toBe(false);
      }
    }
  });

  test('theme toggle switches theme and persists across reload', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/', { waitUntil: 'networkidle' });
    const initial = await page.evaluate(() => document.documentElement.dataset.theme);
    expect(initial).toBe('dark');

    await page.getByRole('button', { name: /Switch to light theme/i }).click();
    expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe('light');

    await page.reload({ waitUntil: 'networkidle' });
    expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe('light');
  });

  test('respects prefers-color-scheme when no stored preference exists', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('/', { waitUntil: 'networkidle' });
    expect(await page.evaluate(() => document.documentElement.dataset.theme)).toBe('light');
  });

  test('mobile menu supports keyboard open, focus trap, Escape close, and 44px targets', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 740 });
    await page.goto('/', { waitUntil: 'networkidle' });

    const menuButton = page.getByRole('button', { name: 'Open navigation menu' });
    const box = await menuButton.boundingBox();
    expect(box && box.width >= 44 && box.height >= 44).toBe(true);
    await expect(menuButton).toHaveAttribute('aria-expanded', 'false');

    await menuButton.click();
    await expect(menuButton).toHaveAttribute('aria-expanded', 'true');
    const closeBtn = page.getByRole('button', { name: 'Close navigation menu' });
    await expect(closeBtn).toBeFocused();

    const drawerMetrics = await page.locator('#mobile-drawer-panel').evaluate((el) => {
      const rect = el.getBoundingClientRect();
      const bg = getComputedStyle(el).backgroundColor;
      return { height: rect.height, bg };
    });
    expect(drawerMetrics.height).toBeGreaterThanOrEqual(700);
    expect(drawerMetrics.bg).not.toBe('rgba(0, 0, 0, 0)');
    expect(drawerMetrics.bg).toMatch(/^rgb\(/);

    await page.keyboard.press('Escape');
    await expect(closeBtn).toBeHidden();
    await expect(menuButton).toBeFocused();
  });

  test('skip link navigates keyboard focus to main content', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.keyboard.press('Tab');
    const skip = page.getByRole('link', { name: 'Skip to main content' });
    await expect(skip).toBeFocused();
    await page.keyboard.press('Enter');
    const activeId = await page.evaluate(() => document.activeElement?.id);
    expect(activeId).toBe('main-content');
  });

  test('all external links have rel="noopener noreferrer" and no dead resume link exists', async ({
    page,
  }) => {
    for (const route of ROUTES) {
      await page.goto(route, { waitUntil: 'domcontentloaded' });
      const badLinks = await page.evaluate(() => {
        const anchors = Array.from(document.querySelectorAll('a[target="_blank"]'));
        return anchors
          .filter((a) => {
            const rel = (a.getAttribute('rel') || '').split(/\s+/);
            return !rel.includes('noopener') || !rel.includes('noreferrer');
          })
          .map((a) => a.getAttribute('href'));
      });
      expect(badLinks, `Missing rel="noopener noreferrer" on ${route}`).toEqual([]);
    }

    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(page.getByRole('link', { name: /View LinkedIn profile/i })).toBeVisible();
    await expect(page.locator('a[href*="/resume/"]')).toHaveCount(0);
  });

  test('header avatar loads and homepage scroll-spy tracks scrolling up and down', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/', { waitUntil: 'networkidle' });

    const avatar = page.locator('header img');
    await expect(avatar).toHaveCount(1);
    const loaded = await avatar.evaluate(
      (img: HTMLImageElement) => img.complete && img.naturalWidth > 0,
    );
    expect(loaded).toBe(true);

    const nav = page.getByRole('navigation', { name: 'Primary' });
    await expect(nav.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page');

    const sections: Array<[string, string]> = [
      ['about', 'About'],
      ['experience', 'Experience'],
      ['projects', 'Projects'],
      ['certifications', 'Certifications'],
      ['contact-cta', 'Contact'],
    ];

    for (const [sectionId, expectedLabel] of sections) {
      await page.evaluate((id) => {
        const el = document.getElementById(id);
        if (!el) throw new Error(`Missing section #${id}`);
        const y = el.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: y, behavior: 'instant' });
      }, sectionId);
      await expect(nav.getByRole('link', { name: expectedLabel })).toHaveAttribute(
        'aria-current',
        'page',
      );
    }

    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await expect(nav.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page');
  });

  test('respects prefers-reduced-motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/', { waitUntil: 'networkidle' });
    const transitionDuration = await page.evaluate(() => {
      const h1 = document.querySelector('h1');
      return h1 ? getComputedStyle(h1).transitionDuration : '';
    });
    expect(transitionDuration).toBe('0s');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });
});

test.describe('JavaScript-disabled static HTML readability', () => {
  test.use({ javaScriptEnabled: false });

  test('renders key content cleanly without client JavaScript', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(page.getByRole('heading', { level: 1 })).toContainText(
      'Autonomy isn’t a prompt — it’s an architecture.',
    );
    await expect(page.getByText(/Bengaluru · Coimbatore · Kochi · Chennai/).first()).toBeVisible();
    await expect(page.getByText('40 hrs → 5.5 hrs')).toBeVisible();
    await expect(page.getByText('5 days → 1.5 days')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Evidence Legend' })).toBeVisible();

    await page.goto('/projects/healtriage-qa', { waitUntil: 'domcontentloaded' });
    await expect(
      page.getByText('110 of 110 plausible-but-wrong mock-LLM answers rejected'),
    ).toBeVisible();

    await page.goto('/projects/agentic-qa-pipeline', { waitUntil: 'domcontentloaded' });
    await expect(page.getByText(/No client code is sent to an LLM/)).toBeVisible();

    await page.goto('/contact', { waitUntil: 'domcontentloaded' });
    await expect(page.getByText('k.gokul.krishnan.1999@gmail.com')).toBeVisible();
  });
});
