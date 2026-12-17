# K Gokulakrishnan — Portfolio

[![Portfolio Quality Gate](https://github.com/gokulkrishnan99/gokul-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/gokulkrishnan99/gokul-portfolio/actions/workflows/ci.yml)

Personal portfolio for **K Gokulakrishnan** (_SDET & AI-Augmented Test Automation Engineer_), built with React, TypeScript (strict), Tailwind CSS v4, Motion (`LazyMotion` + `domAnimation`), and Vite SSR static prerendering for Cloudflare Pages.

## Key Engineering Highlights

- **Evidence-Backed Metrics (`EvidenceBadge` & `EvidenceLegend`)**: Every metric and claim carries an explicit evidence badge (`Production releases`, `Client-delivered`, `Saved-page`, `Live-site`, `Simulated`, `Mock LLM`, `Real model`, `In progress`, `CI result`) and clear team vs. individual attribution.
- **Prerendered Static Output (SSG)**: Every route (`/`, `/about`, `/projects`, `/projects/agentic-qa-pipeline`, `/projects/healtriage-qa`, `/contact`) is prerendered to static HTML with per-route `<title>`, meta description, Open Graph/Twitter cards, JSON-LD, and a real `404.html`.
- **Zero-FOUC Theme & Strict CSP**: Inline `<head>` theme script respects `prefers-color-scheme` and `localStorage` safely, paired with an exact SHA-256 hash in `public/_headers` / `dist/_headers`.
- **Self-Hosted Typography**: Latin subsets of Manrope and JetBrains Mono bundled via Fontsource (zero Google Fonts requests).
- **Privacy Boundary**: `private/` and `*resume-source.pdf` are gitignored; missing public resume PDFs gracefully fall back to a LinkedIn profile CTA.

## Scripts

```bash
npm run dev          # Local Vite development server
npm run build        # Client build + SSR bundle + static prerender to dist/
npm run preview      # Serve dist/ locally with Cloudflare Pages clean-URL & 404 semantics
npm run typecheck    # Strict TypeScript check
npm run lint         # ESLint + jsx-a11y
npm run format:check # Prettier check
npm run test         # Vitest unit & content-integrity tests
npm run test:e2e     # Playwright E2E + @axe-core/playwright WCAG 2.2 AA suite
npm run check:links  # Internal link & asset check against dist/
npm run lhci         # Lighthouse CI audit across all 6 routes
```

## Documentation

- [docs/DECISIONS.md](docs/DECISIONS.md) — Design system, SSG rationale, CSP, and architecture decisions
- [docs/TEST_REPORT.md](docs/TEST_REPORT.md) — Executed verification results, bundle sizes, and Lighthouse scores
- [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md) — Updating typed content, supplying the public resume PDF, and toggles
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) — Cloudflare Pages free-tier deployment checklist
