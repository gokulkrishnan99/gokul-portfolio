# Architecture & Design Decisions

This document records the foundational engineering, design, and rendering decisions for K Gokulakrishnan's portfolio.

## 1. Visual Design System ("Precision Instrument / Editorial Verification Ledger")

- **Default & Light Themes**:
  - Default theme is dark (`#090B0F` canvas, `#11151C` surface, `#171C25` subtle surface, `#F4F6F8` primary text, `#A0AAB8` secondary text).
  - Light theme is a warm editorial paper palette (`#F7F6F2` canvas, `#FFFFFF` surface, `#EFECE6` subtle surface, `#11151C` primary text, `#475161` secondary text) rather than a mechanical CSS inversion.
  - Signature accent is warm precision brass (`#E5A95C` in dark mode, `#874c0c` in light mode) instead of generic blue/teal/purple "AI" gradients.
  - Semantic verdict tokens (Pass / Fail / Abstain / Info / Rejected) pair color with distinct icons and explicit text labels so status is never conveyed by color alone.
- **Contrast**: Every text/background pair in both dark and light themes is chosen to meet WCAG 2.2 AA (>= 4.5:1 for normal text, >= 3:1 for large text and UI components) and verified by `@axe-core/playwright`.
- **Typography**:
  - Primary UI & editorial face: **Manrope** (self-hosted via `@fontsource/manrope`, Latin subset, weights 400, 500, 600, 700, `font-display: swap`).
  - Technical / code / metric-label face: **JetBrains Mono** (self-hosted via `@fontsource/jetbrains-mono`, Latin subset, weights 400, 500, 600, `font-display: swap`).
  - Zero external Google Fonts requests.

## 2. EvidenceBadge Specification

Every metric, benchmark, and work-in-progress claim carries an `EvidenceBadge` (`src/components/ui/EvidenceBadge.tsx`) backed by `src/data/evidence.ts`:

- Each badge renders a distinct Lucide icon + non-ambiguous text label + accessible description.
- All badge meanings are published in plain text inside `#evidence-legend` (`EvidenceLegend`) on the homepage, projects index, and case studies—nothing depends on hover alone.

## 3. Static Site Generation (SSG) & Prerendering

- **Choice**: Vite client build + Vite SSR bundle (`src/entry-server.tsx`) + `scripts/prerender.mjs` using React 19 `renderToString` and React Router v7 `StaticRouter`.
- **Why not `vite-react-ssg`**: React 19 + React Router v7 + Tailwind v4 work cleanly with first-party Vite SSR prerendering without `react-helmet-async` peer-dependency conflicts, giving deterministic per-route `<title>`, meta description, canonical URL, Open Graph/Twitter cards, JSON-LD, real `dist/404.html`, and exact CSP SHA-256 hashing of the inline no-FOUC theme script.
- **Cloudflare Pages 404 semantics**: No `/* /index.html 200` SPA fallback redirect is emitted. Every route has its own static `index.html`, and unknown routes fall through to `dist/404.html` with HTTP 404.
- **JavaScript-disabled readability**: Static HTML contains full rendered content for every route (`opacity: 1` in SSR output; animations are progressive client-only enhancements).

## 4. No-FOUC Theme Initialization & Content Security Policy

- An inline `<script>` in `<head>` reads `localStorage.getItem('gk-theme')` inside `try/catch`, falls back to `window.matchMedia('(prefers-color-scheme: light)')`, and sets `document.documentElement.dataset.theme` before first paint.
- `scripts/prerender.mjs` computes the exact SHA-256 digest of that inline script and injects `'sha256-...'` into `dist/_headers` `Content-Security-Policy` (and keeps `public/_headers` synced), eliminating `'unsafe-inline'` for scripts while keeping theme persistence and Motion working cleanly.

## 5. Motion Discipline

- Uses `motion` (`LazyMotion` + `domAnimation` + `m`) with `reducedMotion="user"`.
- Only `transform` and `opacity` transitions are animated; all elements remain visible in SSR HTML (`opacity: 1`) so JS-disabled visitors and `prefers-reduced-motion: reduce` users never encounter hidden content.

## 6. Build-Time Experience & Privacy Guardrails

- Years of experience are computed at build time from `2024-07` (`__BUILD_DATE__` injected by Vite) and rounded down to the nearest half year (`2.5+ years` in Dec 2026), keeping SSR and hydration deterministic.
- `private/` and `*resume-source.pdf` are gitignored so the raw source resume (containing phone number and notice period) is never committed or copied to `public/`.
- If `public/resume/Gokulakrishnan_K_Resume_Public.pdf` is absent at build time, the build logs a warning and replaces the download CTA with a `"View LinkedIn profile"` CTA instead of rendering a broken link.
