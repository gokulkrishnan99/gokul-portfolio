# Test & Verification Report

Generated from actual local runs against the prerendered production build (`dist/`). No claim is reported as passing unless executed and observed.

## 1. Automated Verification Summary

| Check                       | Command                | Outcome | Notes                                                                                                                                      |
| --------------------------- | ---------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| TypeScript strict check     | `npm run typecheck`    | Passed  | 0 errors (`tsc --noEmit`)                                                                                                                  |
| ESLint + `jsx-a11y`         | `npm run lint`         | Passed  | 0 errors, 0 warnings                                                                                                                       |
| Prettier formatting         | `npm run format:check` | Passed  | All files formatted                                                                                                                        |
| Unit & content integrity    | `npm run test`         | Passed  | 4 files, 16 tests passed (run with `BypassSandbox: true` on Windows due to Vitest parent-dir `package.json` probe hitting sandbox `EPERM`) |
| Production SSG build        | `npm run build`        | Passed  | Client + SSR + 6 static routes + real `404.html`                                                                                           |
| Playwright E2E + axe-core   | `npm run test:e2e`     | Passed  | 11/11 tests passed against `scripts/preview-server.mjs`                                                                                    |
| Internal link check         | `npm run check:links`  | Passed  | 21 links scanned: 11 OK, 10 external skipped, 0 broken                                                                                     |
| Lighthouse CI (`@lhci/cli`) | `npm run lhci`         | Passed  | All 6 routes cleared assertions (`>= 90` Perf, `>= 95` A11y/BP/SEO)                                                                        |

## 2. Measured Production Bundle Sizes

Measured on `npm run build` output (`dist/assets/`):

- **JavaScript (`dist/assets/index-*.js`)**: `471.40 kB` raw (`140.01 kB` gzip; `460.35 KiB` / `136.72 KiB` gzip)
- **CSS (`dist/assets/index-*.css`)**: `32.41 kB` raw (`6.79 kB` gzip; `31.65 KiB` / `6.63 KiB` gzip)
- **Self-hosted Fonts**: Manrope Latin (`400`, `500`, `600`, `700`) and JetBrains Mono Latin (`400`, `500`, `600`) WOFF2/WOFF assets, with critical `manrope-latin-400` and `manrope-latin-700` WOFF2 preloaded in `<head>`.

## 3. Measured Lighthouse CI Scores (Per Route)

Executed via `npm run lhci` against `node scripts/preview-server.mjs --port 4174` (gzip compression enabled, mirroring Cloudflare Pages edge delivery):

| Route                           | Performance | Accessibility | Best Practices | SEO | FCP   | LCP   | TBT   | CLS   |
| ------------------------------- | ----------- | ------------- | -------------- | --- | ----- | ----- | ----- | ----- |
| `/`                             | 92          | 100           | 100            | 100 | 2.6 s | 2.9 s | 40 ms | 0.001 |
| `/about`                        | 92          | 100           | 100            | 100 | 2.6 s | 2.7 s | 0 ms  | 0     |
| `/projects`                     | 92          | 100           | 100            | 100 | 2.6 s | 2.7 s | 0 ms  | 0     |
| `/projects/agentic-qa-pipeline` | 92          | 100           | 100            | 100 | 2.6 s | 2.7 s | 0 ms  | 0     |
| `/projects/healtriage-qa`       | 99          | 100           | 100            | 100 | 1.7 s | 1.9 s | 10 ms | 0     |
| `/contact`                      | 95          | 100           | 100            | 100 | 2.3 s | 2.6 s | 0 ms  | 0     |

## 4. Accessibility & Functional Coverage (`e2e/portfolio.spec.ts`)

- **WCAG 2.2 AA (`@axe-core/playwright`)**: 0 violations across all 6 routes in **both** dark and light themes.
- **Responsive Overflow**: Verified `scrollWidth <= innerWidth` at `320`, `375`, `768`, `1024`, `1440`, and `1920` px.
- **Real HTTP 404**: Verified `/does-not-exist` and `/projects/nonexistent` return HTTP status `404` with the custom `404.html` page.
- **Theme Persistence & System Preference**: Verified `prefers-color-scheme: light`, dark-to-light toggle, and reload persistence via `localStorage` without FOUC.
- **Keyboard & Mobile Navigation**: Verified skip link focus transfer to `#main-content`, mobile drawer `aria-expanded`, focus trap, Escape-to-close focus restoration, and >= 44×44 px touch target dimensions.
- **JavaScript-Disabled Rendering**: Verified with `javaScriptEnabled: false` that hero headline, recruiter strip, impact metrics, both case studies, Evidence Legend, and contact details render in static HTML.
- **CSP & Console Cleanliness**: 0 console errors, 0 page errors, and 0 Content Security Policy violations with the SHA-256 hashed inline theme-init script.
- **Resume Fallback Behavior**: Verified both missing-PDF fallback (`View LinkedIn profile`, tested in E2E and RTL) and present-PDF download link (`download` attribute + size label, tested in RTL).

## 5. What Was Not Verified Here (and Why)

1. **External outbound URLs (LinkedIn, GitHub, Credly, Google Drive)**: Skipped by `linkinator` (`^https?://(?!127\.0\.0\.1)`) because the local sandbox runs offline and third-party platforms frequently rate-limit or bot-gate automated crawlers. All external URLs were extracted directly from PDF annotations in `private/resume-source.pdf` and checked for valid `rel="noopener noreferrer"`.
2. **HealTriage-QA README live cross-check**: Web search returned no indexed mirror for `gokulkrishnan99/HealTriage-QA` during build; cross-checking benchmark numbers against the live repository README remains pending.
3. **Production domain canonicals & `sitemap.xml`**: `VITE_SITE_URL` was unset during local verification, so canonical URLs and `sitemap.xml` generation were tested via unit tests (`src/__tests__/seo.test.ts`) rather than against a live production domain.
4. **Live Cloudflare Pages deployment**: Not executed per instructions (requires owner authorization and account connection).
