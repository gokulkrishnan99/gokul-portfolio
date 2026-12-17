import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { gzipSync } from 'node:zlib';

const ROOT = process.cwd();
const DIST_DIR = resolve(ROOT, 'dist');
const SSR_ENTRY = resolve(ROOT, 'dist-ssr/entry-server.js');
const PUBLIC_HEADERS_PATH = resolve(ROOT, 'public/_headers');
const DIST_HEADERS_PATH = resolve(DIST_DIR, '_headers');

function sha256Base64(input) {
  return createHash('sha256').update(input, 'utf8').digest('base64');
}

function buildHeadersFileContent(scriptHash) {
  return `/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  Content-Security-Policy: default-src 'self'; script-src 'self' 'sha256-${scriptHash}'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'none'

/assets/*
  Cache-Control: public, max-age=31536000, immutable

/images/*
  Cache-Control: public, max-age=86400
`;
}

function routeToOutputFile(route) {
  if (route === '/') return resolve(DIST_DIR, 'index.html');
  if (route === '/404') return resolve(DIST_DIR, '404.html');
  const clean = route.replace(/^\/+/, '');
  return resolve(DIST_DIR, clean, 'index.html');
}

function findCriticalFontPreloads() {
  const assetsDir = resolve(DIST_DIR, 'assets');
  if (!existsSync(assetsDir)) return '';
  const files = readdirSync(assetsDir).filter(
    (f) =>
      f.endsWith('.woff2') &&
      (f.startsWith('manrope-latin-400-normal') || f.startsWith('manrope-latin-700-normal')),
  );
  return files
    .sort()
    .map(
      (f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`,
    )
    .join('\n    ');
}

function reportBundles() {
  const assetsDir = resolve(DIST_DIR, 'assets');
  if (!existsSync(assetsDir)) return;
  const files = readdirSync(assetsDir).filter((f) => f.endsWith('.js') || f.endsWith('.css'));
  console.log('\n[BUNDLE SIZES]');
  for (const file of files.sort()) {
    const full = join(assetsDir, file);
    const buf = readFileSync(full);
    const rawKb = (statSync(full).size / 1024).toFixed(2);
    const gzKb = (gzipSync(buf).length / 1024).toFixed(2);
    console.log(`  - assets/${file}: ${rawKb} kB (${gzKb} kB gzip)`);
  }
}

async function run() {
  const templatePath = resolve(DIST_DIR, 'index.html');
  if (!existsSync(templatePath)) {
    throw new Error('dist/index.html missing. Run `vite build` first.');
  }
  if (!existsSync(SSR_ENTRY)) {
    throw new Error('dist-ssr/entry-server.js missing. Run `vite build --ssr` first.');
  }

  const template = readFileSync(templatePath, 'utf8');
  const ssrModule = await import(pathToFileURL(SSR_ENTRY).href);
  const { renderRoute, STATIC_ROUTES, siteConfig, THEME_INIT_SCRIPT, buildSitemapXml } = ssrModule;

  const scriptHash = sha256Base64(THEME_INIT_SCRIPT);
  const inlineThemeTag = `<script>${THEME_INIT_SCRIPT}</script>`;
  const fontPreloads = findCriticalFontPreloads();

  const routesToRender = [
    ...STATIC_ROUTES.filter((r) =>
      siteConfig.features.enterpriseCaseStudy ? true : r !== '/projects/agentic-qa-pipeline',
    ),
    '/404',
  ];

  console.log('\n[PRERENDER]');
  for (const route of routesToRender) {
    const { appHtml, headHtml } = renderRoute(route, siteConfig.siteUrl);
    const combinedHead = fontPreloads ? `${fontPreloads}\n    ${headHtml}` : headHtml;
    const finalHtml = template
      .replace('<!--app-head-->', combinedHead)
      .replace('<!--theme-init-->', inlineThemeTag)
      .replace('<!--app-html-->', appHtml);

    const outPath = routeToOutputFile(route);
    mkdirSync(dirname(outPath), { recursive: true });
    writeFileSync(outPath, finalHtml, 'utf8');
    console.log(`  -> ${route} => ${outPath.replace(ROOT, '')}`);
  }

  const headersContent = buildHeadersFileContent(scriptHash);
  writeFileSync(PUBLIC_HEADERS_PATH, headersContent, 'utf8');
  writeFileSync(DIST_HEADERS_PATH, headersContent, 'utf8');
  console.log(`  -> Updated _headers with CSP script hash sha256-${scriptHash}`);

  const sitemapXml = buildSitemapXml(siteConfig.siteUrl, siteConfig.buildDate);
  if (sitemapXml) {
    writeFileSync(resolve(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
    const robotsPath = resolve(DIST_DIR, 'robots.txt');
    const robotsBase = existsSync(robotsPath)
      ? readFileSync(robotsPath, 'utf8')
      : 'User-agent: *\nAllow: /\n';
    if (!robotsBase.includes('Sitemap:')) {
      writeFileSync(
        robotsPath,
        `${robotsBase.trimEnd()}\nSitemap: ${siteConfig.siteUrl}/sitemap.xml\n`,
        'utf8',
      );
    }
    console.log(`  -> Generated dist/sitemap.xml for ${siteConfig.siteUrl}`);
  } else {
    console.log('  -> Skipped dist/sitemap.xml (VITE_SITE_URL unset)');
  }

  reportBundles();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
