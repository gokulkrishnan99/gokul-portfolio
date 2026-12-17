import { existsSync } from 'node:fs';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { chromium } from '@playwright/test';

const OUTPUT_PATH = resolve(process.cwd(), 'public/images/og-image.png');

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      width: 1200px;
      height: 630px;
      background: #090B0F;
      color: #F4F6F8;
      font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 56px 64px;
      position: relative;
      overflow: hidden;
    }
    .grid-bg {
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px);
      background-size: 60px 60px;
      pointer-events: none;
    }
    .top-bar {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid rgba(255,255,255,0.1);
      padding-bottom: 22px;
    }
    .identity {
      display: flex;
      align-items: center;
      gap: 14px;
    }
    .mono-mark {
      width: 42px;
      height: 42px;
      border-radius: 10px;
      border: 1px solid rgba(229, 169, 92, 0.55);
      background: #11151C;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: Consolas, monospace;
      font-weight: 700;
      font-size: 16px;
      letter-spacing: 0.06em;
      color: #E5A95C;
    }
    .name {
      font-size: 20px;
      font-weight: 700;
      letter-spacing: -0.01em;
    }
    .role {
      font-size: 14px;
      color: #A0AAB8;
      margin-top: 2px;
    }
    .status-pill {
      font-family: Consolas, monospace;
      font-size: 13px;
      color: #4ADE80;
      border: 1px solid rgba(74, 222, 128, 0.35);
      background: rgba(74, 222, 128, 0.08);
      padding: 8px 14px;
      border-radius: 999px;
      letter-spacing: 0.04em;
    }
    .center {
      position: relative;
      margin: 28px 0;
    }
    .kicker {
      font-family: Consolas, monospace;
      font-size: 13px;
      text-transform: uppercase;
      letter-spacing: 0.14em;
      color: #E5A95C;
      margin-bottom: 18px;
    }
    h1 {
      font-size: 62px;
      line-height: 1.06;
      letter-spacing: -0.03em;
      font-weight: 700;
      max-width: 920px;
    }
    h1 span {
      color: #E5A95C;
    }
    .sub {
      margin-top: 20px;
      font-size: 21px;
      line-height: 1.45;
      color: #A0AAB8;
      max-width: 820px;
    }
    .gates {
      position: relative;
      display: grid;
      grid-template-columns: repeat(6, 1fr);
      gap: 10px;
      padding-top: 24px;
      border-top: 1px solid rgba(255,255,255,0.1);
    }
    .gate {
      background: #11151C;
      border: 1px solid rgba(255,255,255,0.09);
      border-radius: 10px;
      padding: 12px 14px;
    }
    .gate-idx {
      font-family: Consolas, monospace;
      font-size: 11px;
      color: #4ADE80;
      letter-spacing: 0.08em;
      margin-bottom: 4px;
    }
    .gate-label {
      font-size: 13px;
      font-weight: 600;
      color: #F4F6F8;
    }
  </style>
</head>
<body>
  <div class="grid-bg"></div>
  <div class="top-bar">
    <div class="identity">
      <div class="mono-mark">GK</div>
      <div>
        <div class="name">K Gokulakrishnan</div>
        <div class="role">SDET &amp; AI-Augmented Test Automation Engineer · Bengaluru, India</div>
      </div>
    </div>
    <div class="status-pill">VERDICT: EVIDENCE-BACKED</div>
  </div>
  <div class="center">
    <div class="kicker">Quality Engineering · Governed Agentic QA · Deterministic Gates</div>
    <h1>Autonomy isn’t a prompt —<br /><span>it’s an architecture.</span></h1>
    <p class="sub">AI-assisted QA frameworks with governed autonomy: runtime-verified suites, self-healing gates, and bad AI output blocked before PR.</p>
  </div>
  <div class="gates">
    <div class="gate"><div class="gate-idx">CHECK 01 · PASS</div><div class="gate-label">Single match</div></div>
    <div class="gate"><div class="gate-idx">CHECK 02 · PASS</div><div class="gate-label">Visible</div></div>
    <div class="gate"><div class="gate-idx">CHECK 03 · PASS</div><div class="gate-label">Enabled</div></div>
    <div class="gate"><div class="gate-idx">CHECK 04 · PASS</div><div class="gate-label">Clickable</div></div>
    <div class="gate"><div class="gate-idx">CHECK 05 · PASS</div><div class="gate-label">Action works</div></div>
    <div class="gate"><div class="gate-idx">CHECK 06 · PASS</div><div class="gate-label">Page state</div></div>
  </div>
</body>
</html>`;

async function run() {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  const systemChrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const browser = await chromium.launch(
    existsSync(systemChrome)
      ? { headless: true, executablePath: systemChrome }
      : { headless: true },
  );
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
    await page.setContent(html, { waitUntil: 'load' });
    await page.screenshot({ path: OUTPUT_PATH, type: 'png' });
    console.log(`Generated static OG image at ${OUTPUT_PATH}`);
  } finally {
    await browser.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
