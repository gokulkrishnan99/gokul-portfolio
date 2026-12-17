# Deployment Guide (Cloudflare Pages — Free Tier)

> **Deployed Live URL:** `https://gokul-portfolio.pages.dev` (via **Path A — Git-connected Cloudflare Pages**)

## 1. Path Used: Git-Connected Cloudflare Pages (Path A)

The project is connected directly to `https://github.com/gokulkrishnan99/gokul-portfolio` in Cloudflare Pages (`dash.cloudflare.com → Workers & Pages → Pages`), so every push to `main` automatically builds and deploys.

### Configured Build Settings

- **Project name**: `gokul-portfolio`
- **Production branch**: `main`
- **Framework preset**: `None`
- **Build command**: `npm run build`
- **Build output directory**: `dist`

### Production Environment Variables Set

| Variable        | Value                               | Purpose                                                                                                                 |
| --------------- | ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `NODE_VERSION`  | `24`                                | Matches `.nvmrc`                                                                                                        |
| `VITE_SITE_URL` | `https://gokul-portfolio.pages.dev` | Emits `<link rel="canonical">`, absolute `og:url` / `og:image`, `dist/sitemap.xml`, and `Sitemap:` in `dist/robots.txt` |

_(Optional: you can also set `REQUIRE_SITE_URL=true` in Production variables to fail builds if `VITE_SITE_URL` is ever cleared.)_

## 2. How to Redeploy

- **Automatic**: Push any commit to `main` on GitHub; Cloudflare Pages triggers a fresh build and deployment automatically.
- **Manual**: In Cloudflare Dashboard → **Workers & Pages** → **`gokul-portfolio` (Pages)** → **Deployments** → open the `...` menu on the latest deployment → **Retry deployment**.

## 3. Clean URLs, Real 404 & Security Headers

- `scripts/prerender.mjs` outputs flat static files (`dist/about.html`, `dist/projects.html`, `dist/projects/agentic-qa-pipeline.html`, `dist/projects/healtriage-qa.html`, `dist/contact.html`) so Cloudflare Pages returns HTTP `200` directly without `308` directory redirects.
- Unknown routes fall through to `dist/404.html` with HTTP `404` (no `/* /index.html 200` SPA fallback).
- Security headers and the SHA-256 hashed Content Security Policy are served from `dist/_headers`.

## 4. Custom Domain (Optional Future Upgrade)

1. Open **`gokul-portfolio` (Pages)** → **Custom domains** → **Set up a domain** and follow the DNS steps.
2. Update `VITE_SITE_URL` in **Settings → Environment variables → Production** to `https://yourdomain.com`.
3. Trigger a redeploy so canonical URLs, Open Graph tags, and `sitemap.xml` update to the new domain, then re-run `LIVE_URL=https://yourdomain.com npm run verify:live`.

_(Cleanup note: an unused `gokul-portfolio` Worker entry created before connecting Pages can be safely deleted under **Workers & Pages → gokul-portfolio (Workers) → Settings → Danger zone → Delete**.)_
