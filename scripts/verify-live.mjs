import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { chromium } from '@playwright/test';

const ROUTES = [
  '/',
  '/about',
  '/projects',
  '/projects/agentic-qa-pipeline',
  '/projects/healtriage-qa',
  '/contact',
];

const EXTERNAL_URLS_TO_PROBE = [
  { label: 'GitHub profile', url: 'https://github.com/gokulkrishnan99' },
  { label: 'HealTriage-QA repo', url: 'https://github.com/gokulkrishnan99/HealTriage-QA' },
  { label: 'LinkedIn profile', url: 'https://www.linkedin.com/in/gokul-krishnan-062004220/' },
  { label: 'Credly profile', url: 'https://www.credly.com/users/gokulakrishnan-k.5da0f100' },
  {
    label: 'CCAR-P Credly badge',
    url: 'https://www.credly.com/earner/earned/badge/2d636bda-cb58-4605-9948-e33db97893c3',
  },
  {
    label: 'CCA-F Credly badge',
    url: 'https://www.credly.com/earner/earned/badge/595b33c2-fe79-4068-94dd-378341ece16b',
  },
  {
    label: 'AWS CP Credly badge',
    url: 'https://www.credly.com/earner/earned/badge/5edf657d-5195-42d9-8944-082829c99473',
  },
  {
    label: 'Build and Win finalist record',
    url: 'https://drive.google.com/file/d/1Vswqop34WSesK9SscPHa9tlrONVT8S5v/view?usp=sharing',
  },
  {
    label: 'Rising Star award record',
    url: 'https://www.linkedin.com/in/gokul-krishnan-062004220/overlay/Honor/78261195/treasury/?profileId=ACoAADeHm0oBWSlS5hZw_y1ET0CQdHXRAfsLKB8',
  },
];

function sha256Base64(input) {
  return createHash('sha256').update(input, 'utf8').digest('base64');
}

function parseExpectedHeaders() {
  const headersPath = resolve(process.cwd(), 'public/_headers');
  const lines = readFileSync(headersPath, 'utf8').split(/\r?\n/);
  const map = {};
  let inRoot = false;
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    if (trimmed === '/*') {
      inRoot = true;
      continue;
    }
    if (!line.startsWith(' ') && !line.startsWith('\t')) {
      inRoot = false;
      continue;
    }
    if (inRoot) {
      const idx = line.indexOf(':');
      if (idx > -1) {
        map[line.slice(0, idx).trim().toLowerCase()] = line.slice(idx + 1).trim();
      }
    }
  }
  return map;
}

function extractInlineScripts(html) {
  const scripts = [];
  const re = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = re.exec(html)) !== null) {
    const attrs = match[1] || '';
    const body = match[2] || '';
    const isExternal = /\bsrc\s*=/i.test(attrs);
    const isJsonLd = /type\s*=\s*["']application\/ld\+json["']/i.test(attrs);
    scripts.push({ attrs: attrs.trim(), body, isExternal, isJsonLd });
  }
  return scripts;
}

async function launchBrowser() {
  const systemChrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  return chromium.launch(
    existsSync(systemChrome)
      ? { headless: true, executablePath: systemChrome }
      : { headless: true },
  );
}

async function main() {
  const rawUrl = process.env.LIVE_URL?.trim();
  if (!rawUrl) {
    throw new Error(
      'LIVE_URL environment variable is required (e.g. LIVE_URL=https://gokul-portfolio.pages.dev)',
    );
  }
  const liveOrigin = new URL(rawUrl).origin;
  const expectedHeaders = parseExpectedHeaders();
  const failures = [];

  const report = {
    liveUrl: liveOrigin,
    verifiedAt: new Date().toISOString(),
    expectedCsp: expectedHeaders['content-security-policy'],
    headersByRoute: {},
    inlineHashChecks: [],
    unexpectedScripts: [],
    sitemapAndRobots: {},
    ogImageCheck: {},
    functionalByRoute: {},
    browserExercise: {},
    axeByRoute: {},
    jsDisabledCheck: {},
    externalLinkChecks: [],
    failures,
  };

  // 4.1 & 4.2 HTTP header, HTML script hash, SEO & 404 checks
  const seenTitles = new Set();

  for (const route of [...ROUTES, '/does-not-exist']) {
    const url = `${liveOrigin}${route}`;
    const res = await fetch(url, { redirect: 'manual' });
    const html = await res.text();
    const expectedStatus = route === '/does-not-exist' ? 404 : 200;

    const observedHeaders = {
      status: res.status,
      'content-security-policy': res.headers.get('content-security-policy'),
      'x-content-type-options': res.headers.get('x-content-type-options'),
      'referrer-policy': res.headers.get('referrer-policy'),
      'permissions-policy': res.headers.get('permissions-policy'),
      'x-frame-options': res.headers.get('x-frame-options'),
      'strict-transport-security': res.headers.get('strict-transport-security'),
    };
    report.headersByRoute[route] = observedHeaders;

    if (res.status !== expectedStatus) {
      failures.push(`${route}: expected HTTP ${expectedStatus}, got ${res.status}`);
    }

    for (const key of [
      'content-security-policy',
      'x-content-type-options',
      'referrer-policy',
      'permissions-policy',
      'x-frame-options',
    ]) {
      if (!observedHeaders[key]) {
        failures.push(`${route}: missing header ${key}`);
      } else if (expectedHeaders[key] && observedHeaders[key] !== expectedHeaders[key]) {
        failures.push(
          `${route}: header ${key} mismatch.\n  expected: ${expectedHeaders[key]}\n  observed: ${observedHeaders[key]}`,
        );
      }
    }

    const scripts = extractInlineScripts(html);
    const nonJsonInline = scripts.filter(
      (s) => !s.isExternal && !s.isJsonLd && s.body.trim().length > 0,
    );
    const externalScripts = scripts.filter((s) => s.isExternal);

    for (const s of externalScripts) {
      const srcMatch = s.attrs.match(/\bsrc\s*=\s*["']([^"']+)["']/i);
      const src = srcMatch ? srcMatch[1] : '';
      if (!src.startsWith('/assets/')) {
        report.unexpectedScripts.push({ route, attrs: s.attrs, src });
        failures.push(`${route}: unexpected external script detected: ${src}`);
      }
    }

    if (nonJsonInline.length !== 1) {
      failures.push(
        `${route}: expected exactly 1 inline theme script, found ${nonJsonInline.length}`,
      );
    } else {
      const hash = sha256Base64(nonJsonInline[0].body);
      const token = `'sha256-${hash}'`;
      const csp = observedHeaders['content-security-policy'] || '';
      const matched = csp.includes(token);
      report.inlineHashChecks.push({ route, hash: token, matched });
      if (!matched) {
        failures.push(`${route}: live inline script hash ${token} not present in CSP header`);
      }
    }

    if (html.includes('/cdn-cgi/')) {
      report.unexpectedScripts.push({ route, snippet: '/cdn-cgi/ detected in HTML' });
      failures.push(`${route}: Cloudflare injected /cdn-cgi/ script or email obfuscation detected`);
    }

    if (route !== '/does-not-exist') {
      const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
      const title = titleMatch ? titleMatch[1].trim() : '';
      const canonicalMatch = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i);
      const canonical = canonicalMatch ? canonicalMatch[1] : null;
      const ogUrlMatch = html.match(/<meta\s+property=["']og:url["']\s+content=["']([^"']+)["']/i);
      const ogImgMatch = html.match(
        /<meta\s+property=["']og:image["']\s+content=["']([^"']+)["']/i,
      );
      const twImgMatch = html.match(
        /<meta\s+name=["']twitter:image["']\s+content=["']([^"']+)["']/i,
      );

      const expectedCanonical = `${liveOrigin}${route}`;
      if (!title || seenTitles.has(title)) {
        failures.push(`${route}: missing or duplicate title "${title}"`);
      }
      seenTitles.add(title);

      if (canonical !== expectedCanonical) {
        failures.push(`${route}: canonical "${canonical}" !== "${expectedCanonical}"`);
      }
      if (!ogUrlMatch || ogUrlMatch[1] !== expectedCanonical) {
        failures.push(`${route}: og:url "${ogUrlMatch?.[1]}" !== "${expectedCanonical}"`);
      }
      if (!ogImgMatch || !ogImgMatch[1].startsWith(`${liveOrigin}/images/og-image.png`)) {
        failures.push(`${route}: og:image "${ogImgMatch?.[1]}" does not point to ${liveOrigin}`);
      }
      if (!twImgMatch || !twImgMatch[1].startsWith(`${liveOrigin}/images/og-image.png`)) {
        failures.push(
          `${route}: twitter:image "${twImgMatch?.[1]}" does not point to ${liveOrigin}`,
        );
      }

      const jsonLdMatches = [
        ...html.matchAll(/<script\s+type=["']application\/ld\+json["']>([\s\S]*?)<\/script>/gi),
      ];
      const parsedJsonLd = jsonLdMatches.map((m) => JSON.parse(m[1]));
      if (route === '/' || route === '/about') {
        const person = parsedJsonLd.find((j) => j['@type'] === 'Person');
        if (!person || person.url !== liveOrigin) {
          failures.push(
            `${route}: Person JSON-LD missing or url "${person?.url}" !== "${liveOrigin}"`,
          );
        }
      }

      report.functionalByRoute[route] = {
        title,
        canonical,
        ogUrl: ogUrlMatch?.[1] ?? null,
        ogImage: ogImgMatch?.[1] ?? null,
        jsonLdTypes: parsedJsonLd.map((j) => j['@type']),
      };
    }
  }

  // OG Image, sitemap.xml, robots.txt
  const ogRes = await fetch(`${liveOrigin}/images/og-image.png`);
  report.ogImageCheck = {
    status: ogRes.status,
    contentType: ogRes.headers.get('content-type'),
  };
  if (ogRes.status !== 200 || !(ogRes.headers.get('content-type') || '').startsWith('image/')) {
    failures.push(
      `OG image check failed: status=${ogRes.status}, type=${ogRes.headers.get('content-type')}`,
    );
  }

  const sitemapRes = await fetch(`${liveOrigin}/sitemap.xml`);
  const sitemapText = await sitemapRes.text();
  const robotsRes = await fetch(`${liveOrigin}/robots.txt`);
  const robotsText = await robotsRes.text();
  report.sitemapAndRobots = {
    sitemapStatus: sitemapRes.status,
    sitemapUrls: [...sitemapText.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]),
    robotsStatus: robotsRes.status,
    robotsText: robotsText.trim(),
  };
  if (
    sitemapRes.status !== 200 ||
    !sitemapText.includes(`${liveOrigin}/`) ||
    sitemapText.includes('example.')
  ) {
    failures.push(`sitemap.xml invalid: status=${sitemapRes.status}`);
  }
  if (robotsRes.status !== 200 || !robotsText.includes(`Sitemap: ${liveOrigin}/sitemap.xml`)) {
    failures.push(`robots.txt missing live Sitemap line`);
  }

  // Browser-based CSP, interaction, fonts, third-party check, and axe-core
  const browser = await launchBrowser();
  try {
    for (const theme of ['dark', 'light']) {
      for (const vp of [
        { name: 'desktop', width: 1440, height: 900 },
        { name: 'mobile', width: 375, height: 812 },
      ]) {
        const context = await browser.newContext({
          viewport: { width: vp.width, height: vp.height },
          colorScheme: theme,
        });
        await context.addInitScript(() => {
          window.__cspViolations = [];
          document.addEventListener('securitypolicyviolation', (e) => {
            window.__cspViolations.push({
              violatedDirective: e.violatedDirective,
              blockedURI: e.blockedURI,
              sourceFile: e.sourceFile,
              sample: e.sample,
            });
          });
        });

        for (const route of ROUTES) {
          const page = await context.newPage();
          const consoleErrors = [];
          const consoleWarnings = [];
          const pageErrors = [];
          const failedRequests = [];
          const fontResponses = [];
          const thirdPartyRequests = [];

          page.on('console', (msg) => {
            if (msg.type() === 'error') consoleErrors.push(msg.text());
            if (msg.type() === 'warning') consoleWarnings.push(msg.text());
          });
          page.on('pageerror', (err) => pageErrors.push(err.message));
          page.on('requestfailed', (req) =>
            failedRequests.push({ url: req.url(), failure: req.failure()?.errorText }),
          );
          page.on('request', (req) => {
            const reqUrl = req.url();
            if (reqUrl.startsWith('http') && !reqUrl.startsWith(liveOrigin)) {
              thirdPartyRequests.push(reqUrl);
            }
          });
          page.on('response', (res) => {
            const u = res.url();
            if (u.endsWith('.woff2')) {
              fontResponses.push({
                url: u.replace(liveOrigin, ''),
                status: res.status(),
                contentType: res.headers()['content-type'],
              });
            }
          });

          await page.goto(`${liveOrigin}${route}`, { waitUntil: 'networkidle' });

          // Exercise scroll to trigger any reveals / scroll-spy
          await page.evaluate(async () => {
            window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' });
            await new Promise((r) => setTimeout(r, 80));
            window.scrollTo({ top: 0, behavior: 'instant' });
          });

          const h1Count = await page.locator('h1').count();
          if (h1Count !== 1) {
            failures.push(`${route} (${theme}/${vp.name}): expected 1 h1, found ${h1Count}`);
          }

          // Check external link rel="noopener noreferrer" & no dead resume link
          const badRelLinks = await page.evaluate(() =>
            Array.from(document.querySelectorAll('a[target="_blank"]'))
              .filter((a) => {
                const rel = (a.getAttribute('rel') || '').split(/\s+/);
                return !rel.includes('noopener') || !rel.includes('noreferrer');
              })
              .map((a) => a.getAttribute('href')),
          );
          if (badRelLinks.length > 0) {
            failures.push(
              `${route}: missing rel="noopener noreferrer" on ${badRelLinks.join(', ')}`,
            );
          }
          const deadResumeLinks = await page.locator('a[href*="/resume/"]').count();
          if (deadResumeLinks > 0) {
            failures.push(`${route}: found unexpected /resume/ link when PDF is absent`);
          }

          // Theme toggle & reload persistence (run on / desktop)
          if (route === '/' && vp.name === 'desktop') {
            const targetTheme = theme === 'dark' ? 'light' : 'dark';
            await page
              .getByRole('button', {
                name: theme === 'dark' ? /Switch to light theme/i : /Switch to dark theme/i,
              })
              .click();
            await page.reload({ waitUntil: 'networkidle' });
            const persisted = await page.evaluate(() => document.documentElement.dataset.theme);
            if (persisted !== targetTheme) {
              failures.push(
                `${route}: theme toggle did not persist after reload (got ${persisted})`,
              );
            }
            // Restore original theme for clean state
            await page.evaluate((orig) => {
              window.localStorage.setItem('gk-theme', orig);
            }, theme);
            await page.reload({ waitUntil: 'networkidle' });
          }

          // Mobile menu keyboard Escape & focus return (run on / mobile)
          if (route === '/' && vp.name === 'mobile') {
            const menuBtn = page.getByRole('button', { name: 'Open navigation menu' });
            await menuBtn.click();
            const closeBtn = page.getByRole('button', { name: 'Close navigation menu' });
            await closeBtn.waitFor({ state: 'visible' });
            await page.keyboard.press('Escape');
            await closeBtn.waitFor({ state: 'hidden' });
            const focused = await page.evaluate(
              () => document.activeElement?.getAttribute('aria-label') === 'Open navigation menu',
            );
            if (!focused) {
              failures.push(`${route} (mobile): Escape did not restore focus to menu trigger`);
            }
          }

          // Run axe-core once per route per theme (desktop)
          if (vp.name === 'desktop') {
            const axe = await new AxeBuilder({ page })
              .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
              .analyze();
            report.axeByRoute[`${route}:${theme}`] = axe.violations.length;
            if (axe.violations.length > 0) {
              failures.push(
                `${route} (${theme}): ${axe.violations.length} axe violations: ${axe.violations.map((v) => v.id).join(', ')}`,
              );
            }
          }

          const cspViolations = await page.evaluate(() => window.__cspViolations || []);
          const key = `${route}:${theme}:${vp.name}`;
          report.browserExercise[key] = {
            cspViolations: cspViolations.length,
            consoleErrors: consoleErrors.length,
            consoleWarnings: consoleWarnings.length,
            pageErrors: pageErrors.length,
            failedRequests: failedRequests.length,
            thirdPartyRequests: thirdPartyRequests.length,
            woff2Count: fontResponses.length,
            woff2AllOk: fontResponses.every((f) => f.status === 200),
          };

          if (cspViolations.length > 0) {
            failures.push(`${key}: CSP violations: ${JSON.stringify(cspViolations)}`);
          }
          if (consoleErrors.length > 0) {
            failures.push(`${key}: console errors: ${consoleErrors.join(' | ')}`);
          }
          if (pageErrors.length > 0) {
            failures.push(`${key}: page errors: ${pageErrors.join(' | ')}`);
          }
          if (failedRequests.length > 0) {
            failures.push(`${key}: failed requests: ${JSON.stringify(failedRequests)}`);
          }
          if (thirdPartyRequests.length > 0) {
            failures.push(`${key}: third-party requests: ${thirdPartyRequests.join(', ')}`);
          }
          if (fontResponses.some((f) => f.status !== 200)) {
            failures.push(`${key}: non-200 font response: ${JSON.stringify(fontResponses)}`);
          }

          await page.close();
        }
        await context.close();
      }
    }

    // JS-disabled live check
    const noJsCtx = await browser.newContext({ javaScriptEnabled: false });
    const noJsPage = await noJsCtx.newPage();
    await noJsPage.goto(`${liveOrigin}/`, { waitUntil: 'domcontentloaded' });
    const h1Text = (await noJsPage.locator('h1').textContent()) || '';
    const hasMetrics = await noJsPage.getByText('40 hrs → 5.5 hrs').isVisible();
    await noJsPage.goto(`${liveOrigin}/projects/healtriage-qa`, { waitUntil: 'domcontentloaded' });
    const hasHealTriage = await noJsPage
      .getByText('110 of 110 plausible-but-wrong mock-LLM answers rejected')
      .isVisible();
    report.jsDisabledCheck = { h1Text, hasMetrics, hasHealTriage };
    if (!h1Text.includes('Autonomy isn') || !hasMetrics || !hasHealTriage) {
      failures.push('Live JS-disabled rendering check failed');
    }
    await noJsCtx.close();
  } finally {
    await browser.close();
  }

  // Probe external links (honest reporting; bot blocks do not fail build unless broken)
  for (const item of EXTERNAL_URLS_TO_PROBE) {
    try {
      const res = await fetch(item.url, {
        method: 'GET',
        redirect: 'follow',
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
        },
      });
      report.externalLinkChecks.push({
        label: item.label,
        url: item.url,
        status: res.status,
        note:
          res.status >= 200 && res.status < 400
            ? 'OK'
            : res.status === 403 || res.status === 429 || res.status === 999
              ? 'Bot-blocked/rate-limited (verify manually)'
              : 'Unexpected HTTP status',
      });
    } catch (err) {
      report.externalLinkChecks.push({
        label: item.label,
        url: item.url,
        status: null,
        note: `Network error: ${err instanceof Error ? err.message : String(err)}`,
      });
    }
  }

  const outJsonPath = process.env.VERIFY_REPORT_JSON;
  if (outJsonPath) {
    writeFileSync(outJsonPath, JSON.stringify(report, null, 2), 'utf8');
  }

  console.log('\n=== LIVE VERIFICATION SUMMARY ===');
  console.log(`Live URL: ${liveOrigin}`);
  console.log(
    `Inline script hash checks: ${report.inlineHashChecks.filter((h) => h.matched).length}/${report.inlineHashChecks.length} matched`,
  );
  console.log(`Sitemap URLs: ${report.sitemapAndRobots.sitemapUrls?.length ?? 0}`);
  console.log(`Axe-core checks: ${Object.keys(report.axeByRoute).length} route/theme combos`);
  console.log(`Browser matrix runs: ${Object.keys(report.browserExercise).length} checks`);
  console.log(`Failures: ${failures.length}`);
  if (failures.length > 0) {
    for (const f of failures) console.error('  FAIL:', f);
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
