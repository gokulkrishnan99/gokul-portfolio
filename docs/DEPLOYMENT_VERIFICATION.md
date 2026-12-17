# Live Deployment Verification Report

- **Live URL**: `https://gokul-portfolio.pages.dev`
- **Deployment Platform**: Cloudflare Pages (Free Tier, Git-connected Path A)
- **Verified Commit SHA**: `d8f1e3758a99ce5bb82a80cf6432dbbc4b4a8684` (`d8f1e37`)
- **Verification Timestamp**: `2026-12-17T21:21:37.516Z` UTC (`2026-12-18 02:51 IST`)

---

## 1. Commands Executed Against the Live URL

```powershell
$env:LIVE_URL = 'https://gokul-portfolio.pages.dev'
npm run verify:live
```

```powershell
$env:CHROME_PATH = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
npx lhci collect `
  --url=https://gokul-portfolio.pages.dev/ `
  --url=https://gokul-portfolio.pages.dev/about `
  --url=https://gokul-portfolio.pages.dev/projects `
  --url=https://gokul-portfolio.pages.dev/projects/agentic-qa-pipeline `
  --url=https://gokul-portfolio.pages.dev/projects/healtriage-qa `
  --url=https://gokul-portfolio.pages.dev/contact `
  --numberOfRuns=1 `
  --settings.chromeFlags="--headless=new --no-sandbox --disable-gpu"
```

---

## 2. Observed Security Headers & Content Security Policy (Live)

Verified identically on `/`, `/about`, `/projects`, `/projects/agentic-qa-pipeline`, `/projects/healtriage-qa`, `/contact`, and `/does-not-exist`:

- **Content-Security-Policy**:
  ```text
  default-src 'self'; script-src 'self' 'sha256-Swvaal/eVWrnbm49l8sWRANUumnzMrec/OU2FOSs9Dc='; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'none'
  ```
- **X-Content-Type-Options**: `nosniff`
- **Referrer-Policy**: `strict-origin-when-cross-origin`
- **Permissions-Policy**: `camera=(), microphone=(), geolocation=(), payment=()`
- **X-Frame-Options**: `DENY`
- **Strict-Transport-Security**: `max-age=31536000; includeSubDomains`

### Inline Script Hash & Injection Checks

- **Inline `<script>` SHA-256 verification**: `7/7` routes matched `'sha256-Swvaal/eVWrnbm49l8sWRANUumnzMrec/OU2FOSs9Dc='` in the live CSP header.
- **Cloudflare-injected scripts**: None detected (`0` `/cdn-cgi/` scripts, `0` unexpected external scripts).

---

## 3. Per-Route Live Verification Results

### 3.1 HTTP Status, Metadata, CSP, Console & Assets

| Route                           | HTTP Status (no redirect) | Inline Hash Match | CSP Violations | Console Errors / Warnings | Third-Party Requests | `.woff2` Fonts (`200`) | Axe Violations (Dark / Light) |
| ------------------------------- | ------------------------- | ----------------- | -------------- | ------------------------- | -------------------- | ---------------------- | ----------------------------- |
| `/`                             | `200`                     | Matched           | `0`            | `0 / 0`                   | `0`                  | All `200`              | `0 / 0`                       |
| `/about`                        | `200`                     | Matched           | `0`            | `0 / 0`                   | `0`                  | All `200`              | `0 / 0`                       |
| `/projects`                     | `200`                     | Matched           | `0`            | `0 / 0`                   | `0`                  | All `200`              | `0 / 0`                       |
| `/projects/agentic-qa-pipeline` | `200`                     | Matched           | `0`            | `0 / 0`                   | `0`                  | All `200`              | `0 / 0`                       |
| `/projects/healtriage-qa`       | `200`                     | Matched           | `0`            | `0 / 0`                   | `0`                  | All `200`              | `0 / 0`                       |
| `/contact`                      | `200`                     | Matched           | `0`            | `0 / 0`                   | `0`                  | All `200`              | `0 / 0`                       |
| `/does-not-exist`               | `404`                     | Matched           | —              | —                         | —                    | —                      | —                             |

### 3.2 Issue Found & Fixed During Live Verification

- **Initial finding**: On the first deployment, Cloudflare Pages returned `308 Permanent Redirect` (`/about` → `/about/`) because `scripts/prerender.mjs` emitted directory index files (`dist/<route>/index.html`).
- **Fix applied (`d8f1e37`)**: Updated `scripts/prerender.mjs` to emit flat HTML files (`dist/about.html`, `dist/projects.html`, `dist/projects/agentic-qa-pipeline.html`, `dist/projects/healtriage-qa.html`, `dist/contact.html`). Re-verified after redeploy: all 6 canonical routes now return direct HTTP `200` with zero `308` redirects, matching `<link rel="canonical">`, `og:url`, and `sitemap.xml`.

### 3.3 SEO, Sitemap, OG Image & JS-Disabled Checks

- **Sitemap (`https://gokul-portfolio.pages.dev/sitemap.xml`)**: HTTP `200`, lists all 6 live URLs under `https://gokul-portfolio.pages.dev` only.
- **Robots (`https://gokul-portfolio.pages.dev/robots.txt`)**: HTTP `200`, includes `Sitemap: https://gokul-portfolio.pages.dev/sitemap.xml`.
- **OG Image (`https://gokul-portfolio.pages.dev/images/og-image.png`)**: HTTP `200`, `Content-Type: image/png`; referenced by absolute URLs in `og:image` and `twitter:image` on all 6 routes.
- **JSON-LD**: Valid `Person` JSON-LD with `"url": "https://gokul-portfolio.pages.dev"` on `/` and `/about`; `CreativeWork` on `/projects/agentic-qa-pipeline`; `SoftwareSourceCode` on `/projects/healtriage-qa`.
- **JavaScript-Disabled Live Check**: Verified `<h1>`, core metrics (`40 hrs → 5.5 hrs`), and HealTriage-QA results render cleanly on live pages with JavaScript disabled.
- **Resume CTA**: Public PDF not supplied; `"View LinkedIn profile"` fallback renders with zero dead `/resume/` links.

---

## 4. Live Lighthouse Results (Mobile Preset)

Measured against `https://gokul-portfolio.pages.dev` (real Cloudflare edge CDN + TLS + Brotli; scores differ slightly from local preview because real HTTPS network latency replaces loopback):

| Live URL                        | Performance | Accessibility | Best Practices | SEO | FCP   | LCP   | TBT   | CLS   |
| ------------------------------- | ----------- | ------------- | -------------- | --- | ----- | ----- | ----- | ----- |
| `/`                             | 92          | 100           | 100            | 100 | 2.6 s | 2.7 s | 80 ms | 0.001 |
| `/about`                        | 97          | 100           | 100            | 100 | 2.0 s | 2.3 s | 30 ms | 0     |
| `/projects`                     | 94          | 100           | 100            | 100 | 2.3 s | 2.5 s | 20 ms | 0     |
| `/projects/agentic-qa-pipeline` | 96          | 100           | 100            | 100 | 2.0 s | 2.4 s | 60 ms | 0     |
| `/projects/healtriage-qa`       | 96          | 100           | 100            | 100 | 2.0 s | 2.4 s | 50 ms | 0     |
| `/contact`                      | 97          | 100           | 100            | 100 | 2.0 s | 2.3 s | 20 ms | 0     |

---

## 5. Outbound Link Probe & HealTriage-QA Cross-Check

| Target                        | URL                                                                                                                                       | HTTP Status | Outcome                       |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ----------- | ----------------------------- |
| GitHub profile                | `https://github.com/gokulkrishnan99`                                                                                                      | `200`       | OK                            |
| HealTriage-QA repo            | `https://github.com/gokulkrishnan99/HealTriage-QA`                                                                                        | `200`       | OK                            |
| Credly profile                | `https://www.credly.com/users/gokulakrishnan-k.5da0f100`                                                                                  | `200`       | OK                            |
| CCAR-P Credly badge           | `https://www.credly.com/earner/earned/badge/2d636bda-cb58-4605-9948-e33db97893c3`                                                         | `200`       | OK                            |
| CCA-F Credly badge            | `https://www.credly.com/earner/earned/badge/595b33c2-fe79-4068-94dd-378341ece16b`                                                         | `200`       | OK                            |
| AWS CP Credly badge           | `https://www.credly.com/earner/earned/badge/5edf657d-5195-42d9-8944-082829c99473`                                                         | `200`       | OK                            |
| Build and Win finalist record | `https://drive.google.com/file/d/1Vswqop34WSesK9SscPHa9tlrONVT8S5v/view?usp=sharing`                                                      | `200`       | OK                            |
| LinkedIn profile              | `https://www.linkedin.com/in/gokul-krishnan-062004220/`                                                                                   | `999`       | Bot-blocked (verify manually) |
| Rising Star award record      | `https://www.linkedin.com/in/gokul-krishnan-062004220/overlay/Honor/78261195/treasury/?profileId=ACoAADeHm0oBWSlS5hZw_y1ET0CQdHXRAfsLKB8` | `999`       | Bot-blocked (verify manually) |

- **HealTriage-QA README cross-check**: Fetched via `https://api.github.com/repos/gokulkrishnan99/HealTriage-QA/readme` (HTTP `200`); all 13 benchmark figures (`86.7`, `120`, `110`, `92.9`, `61.9`, `71.4`, `94.3`, `97.6`, `73.1`, `94`, `86.5`, `15`, `16`) matched the portfolio values.

---

## 6. Not Verified by Automation (Owner Manual Checks)

1. **LinkedIn links (`HTTP 999` anti-bot)**: LinkedIn blocks non-logged-in automated requests; owner must click both LinkedIn links manually in a browser.
2. **LinkedIn Post Inspector**: Needs manual inspection at `https://www.linkedin.com/post-inspector/` to verify how LinkedIn's bot renders the OG preview card.
3. **Physical mobile & desktop visual pass**: Owner check on personal phone and laptop in both themes.
