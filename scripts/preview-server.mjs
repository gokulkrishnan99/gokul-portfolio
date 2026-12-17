import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';
import { brotliCompressSync, constants, gzipSync } from 'node:zlib';

const DIST_DIR = resolve(process.cwd(), 'dist');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.pdf': 'application/pdf',
};

function parseHeadersFile() {
  const headersPath = resolve(DIST_DIR, '_headers');
  if (!existsSync(headersPath)) return [];
  const lines = readFileSync(headersPath, 'utf8').split(/\r?\n/);
  const rules = [];
  let current = null;

  for (const rawLine of lines) {
    if (!rawLine.trim() || rawLine.trim().startsWith('#')) continue;
    if (!rawLine.startsWith(' ') && !rawLine.startsWith('\t')) {
      current = { pattern: rawLine.trim(), headers: {} };
      rules.push(current);
    } else if (current) {
      const idx = rawLine.indexOf(':');
      if (idx > -1) {
        const key = rawLine.slice(0, idx).trim();
        const val = rawLine.slice(idx + 1).trim();
        current.headers[key] = val;
      }
    }
  }
  return rules;
}

function matchPattern(pattern, pathname) {
  if (pattern === '/*') return true;
  if (pattern.endsWith('/*')) {
    const prefix = pattern.slice(0, -1);
    return pathname.startsWith(prefix);
  }
  return pattern === pathname;
}

function resolveFile(pathname) {
  const decoded = decodeURIComponent(pathname);
  const safePath = normalize(decoded).replace(/^(\.\.(\/|\\|$))+/, '');
  const trimmed = safePath === '/' || safePath === '\\' ? '' : safePath.replace(/^[/\\]+/, '');

  const candidates = [];
  if (trimmed === '') {
    candidates.push(join(DIST_DIR, 'index.html'));
  } else {
    candidates.push(join(DIST_DIR, trimmed));
    candidates.push(join(DIST_DIR, trimmed, 'index.html'));
    candidates.push(join(DIST_DIR, `${trimmed}.html`));
  }

  for (const candidate of candidates) {
    if (!candidate.startsWith(DIST_DIR)) continue;
    if (existsSync(candidate) && statSync(candidate).isFile()) {
      return { status: 200, filePath: candidate };
    }
  }

  const notFound = resolve(DIST_DIR, '404.html');
  return { status: 404, filePath: existsSync(notFound) ? notFound : null };
}

function parsePort() {
  const idx = process.argv.indexOf('--port');
  if (idx !== -1 && process.argv[idx + 1]) {
    return Number(process.argv[idx + 1]);
  }
  return Number(process.env.PORT || 4173);
}

const port = parsePort();
const headerRules = parseHeadersFile();

const server = createServer((req, res) => {
  const url = new URL(req.url || '/', `http://127.0.0.1:${port}`);
  const { status, filePath } = resolveFile(url.pathname);

  const appliedHeaders = {};
  for (const rule of headerRules) {
    if (matchPattern(rule.pattern, url.pathname)) {
      Object.assign(appliedHeaders, rule.headers);
    }
  }

  if (!filePath) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', ...appliedHeaders });
    res.end('404 Not Found');
    return;
  }

  const ext = extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const rawBody = readFileSync(filePath);
  const compressible = ['.html', '.js', '.css', '.svg', '.json', '.xml', '.txt'].includes(ext);
  const acceptEnc = String(req.headers['accept-encoding'] || '');
  const useBr = compressible && acceptEnc.includes('br');
  const useGzip = !useBr && compressible && acceptEnc.includes('gzip');
  const body = useBr
    ? brotliCompressSync(rawBody, { params: { [constants.BROTLI_PARAM_QUALITY]: 4 } })
    : useGzip
      ? gzipSync(rawBody)
      : rawBody;
  const encoding = useBr ? 'br' : useGzip ? 'gzip' : null;

  res.writeHead(status, {
    'Content-Type': contentType,
    'Content-Length': body.length,
    ...(encoding ? { 'Content-Encoding': encoding, Vary: 'Accept-Encoding' } : {}),
    ...appliedHeaders,
  });
  if (req.method === 'HEAD') {
    res.end();
    return;
  }
  res.end(body);
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Preview server listening at http://127.0.0.1:${port}`);
});

for (const sig of ['SIGINT', 'SIGTERM']) {
  process.on(sig, () => {
    server.closeAllConnections?.();
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(0), 250).unref();
  });
}
