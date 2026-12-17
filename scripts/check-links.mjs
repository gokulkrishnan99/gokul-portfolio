import { spawn } from 'node:child_process';
import { LinkChecker } from 'linkinator';

const PORT = 4175;
const BASE_URL = `http://127.0.0.1:${PORT}`;

function startPreviewServer() {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, ['scripts/preview-server.mjs', '--port', String(PORT)], {
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    const timer = setTimeout(() => reject(new Error('Preview server startup timeout')), 15000);
    child.stdout.on('data', (chunk) => {
      if (chunk.toString().includes('Preview server listening')) {
        clearTimeout(timer);
        resolve(child);
      }
    });
    child.stderr.on('data', (chunk) => {
      process.stderr.write(chunk);
    });
    child.on('exit', (code) => {
      clearTimeout(timer);
      if (code !== null && code !== 0) {
        reject(new Error(`Preview server exited with code ${code}`));
      }
    });
  });
}

async function run() {
  const serverProc = await startPreviewServer();
  try {
    const checker = new LinkChecker();
    const result = await checker.check({
      path: BASE_URL,
      recurse: true,
      linksToSkip: ['^https?://(?!127\\.0\\.0\\.1)', '^mailto:', '^tel:'],
    });

    const broken = result.links.filter((l) => l.state === 'BROKEN');
    const okCount = result.links.filter((l) => l.state === 'OK').length;
    const skippedCount = result.links.filter((l) => l.state === 'SKIPPED').length;

    console.log(
      `[LINK CHECK] Scanned ${result.links.length} links (${okCount} OK, ${skippedCount} external/skipped, ${broken.length} broken).`,
    );

    if (broken.length > 0) {
      for (const b of broken) {
        console.error(`  BROKEN [${b.status ?? 'ERR'}]: ${b.url} (from ${b.parent})`);
      }
      process.exitCode = 1;
    }
  } finally {
    serverProc.kill('SIGTERM');
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
