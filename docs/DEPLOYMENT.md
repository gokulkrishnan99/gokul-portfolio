# Deployment Guide (Cloudflare Pages — Free Tier)

> **Status:** Deployment has **not** been executed. No cloud resources or credentials were created.

## 1. Cloudflare Pages Build Settings

Connect the Git repository in the Cloudflare Pages dashboard and configure:

- **Framework preset**: None (Custom)
- **Production branch**: `main`
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Node.js version**: `24` (matches `.nvmrc`; set `NODE_VERSION=24` in Pages environment variables if needed)

## 2. Environment Variables

Set these in **Settings → Environment variables → Production**:

| Variable           | Required         | Value                     | Purpose                                                                                                                     |
| ------------------ | ---------------- | ------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `VITE_SITE_URL`    | Yes (Production) | `https://your-domain.com` | Generates `<link rel="canonical">`, absolute `og:url` / `og:image`, `dist/sitemap.xml`, and `Sitemap:` in `dist/robots.txt` |
| `REQUIRE_SITE_URL` | Recommended      | `true`                    | Fails the production build if `VITE_SITE_URL` is missing instead of emitting incomplete SEO tags                            |

## 3. Custom Domain & Routing Behavior

1. Attach your custom domain in **Custom domains** inside the Cloudflare Pages project.
2. Cloudflare Pages automatically serves:
   - Clean static HTML routes (`/about` → `dist/about/index.html`, `/projects/healtriage-qa` → `dist/projects/healtriage-qa/index.html`, etc.) with HTTP `200`.
   - `dist/404.html` with HTTP **`404`** for unknown URLs (because there is intentionally no `/* /index.html 200` SPA fallback).
   - Security headers and Content Security Policy from `dist/_headers`.

## 4. Post-Deploy Verification Checklist

1. **Real 404 status**:
   - Request `https://your-domain.com/this-route-does-not-exist` and confirm HTTP status `404` (not `200`).
2. **Social preview / Open Graph**:
   - Inspect `https://your-domain.com/` and `https://your-domain.com/projects/healtriage-qa` in LinkedIn Post Inspector or via `curl -s` to verify `<title>`, `og:title`, `og:description`, `og:image` (`/images/og-image.png`), and `canonical`.
3. **Sitemap & Robots**:
   - Open `https://your-domain.com/sitemap.xml` and `https://your-domain.com/robots.txt` and verify all static routes are listed with your production origin.
4. **Security headers**:
   - Confirm `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Strict-Transport-Security` appear in response headers and no console CSP errors occur.
5. **Optional Privacy-Friendly Analytics (Off by Default)**:
   - Cloudflare Web Analytics (cookieless) can be enabled only with explicit owner approval.
