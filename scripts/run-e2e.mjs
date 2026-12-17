import { spawn } from 'node:child_process';

const PORT = Number(process.env.PLAYWRIGHT_PORT || 4183);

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
    child.stderr.on('data', (chunk) => process.stderr.write(chunk));
    child.on('exit', (code) => {
      clearTimeout(timer);
      if (code !== null && code !== 0) {
        reject(new Error(`Preview server exited with code ${code}`));
      }
    });
  });
}

function runPlaywright() {
  return new Promise((resolve, reject) => {
    const cliPath = 'node_modules/@playwright/test/cli.js';
    const child = spawn(process.execPath, [cliPath, 'test', ...process.argv.slice(2)], {
      stdio: 'inherit',
      env: {
        ...process.env,
        PLAYWRIGHT_EXTERNAL_SERVER: '1',
        PLAYWRIGHT_BASE_URL: `http://127.0.0.1:${PORT}`,
      },
    });
    child.on('error', reject);
    child.on('exit', (code) => resolve(code ?? 1));
  });
}

async function main() {
  const serverProc = await startPreviewServer();
  try {
    const code = await runPlaywright();
    process.exitCode = code;
  } finally {
    serverProc.kill('SIGTERM');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
