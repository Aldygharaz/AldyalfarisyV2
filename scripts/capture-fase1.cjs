const fs = require('fs');
const path = require('path');
const http = require('http');
const { spawn, spawnSync } = require('child_process');
const puppeteer = require('puppeteer');

const ROOT = path.join(__dirname, '..');
const PORT = '4173';
const BASE = `http://127.0.0.1:${PORT}`;
const OUT = path.join(ROOT, 'docs', 'hasil-putaran-6');
const isWin = process.platform === 'win32';
const npx = isWin ? 'npx.cmd' : 'npx';

function findChrome() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const c = [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
  ];
  for (const p of c) if (fs.existsSync(p)) return p;
  return undefined;
}

function waitFor(url, ms) {
  const until = Date.now() + ms;
  return new Promise((resolve, reject) => {
    const tick = () => {
      http.get(url, (res) => { res.resume(); resolve(); }).on('error', () => {
        if (Date.now() > until) reject(new Error('preview tidak menyala'));
        else setTimeout(tick, 400);
      });
    };
    tick();
  });
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const preview = spawn(npx, ['vite', 'preview', '--host', '127.0.0.1', '--port', PORT, '--strictPort'], {
    cwd: ROOT, shell: isWin, stdio: 'ignore',
  });

  try {
    await waitFor(BASE, 30000);
    const browser = await puppeteer.launch({ executablePath: findChrome(), headless: 'new', args: ['--no-sandbox'] });

    for (const w of [390, 1440]) {
      const page = await browser.newPage();
      await page.setViewport({ width: w, height: w === 390 ? 844 : 900, deviceScaleFactor: 1 });
      await page.goto(BASE, { waitUntil: 'networkidle0', timeout: 30000 });
      await new Promise((r) => setTimeout(r, 1000));
      await page.screenshot({ path: path.join(OUT, `fase-1-${w}.png`), fullPage: true });
      await page.close();
      console.log(`Captured: docs/hasil-putaran-6/fase-1-${w}.png`);
    }

    await browser.close();
  } finally {
    if (preview && !preview.killed) {
      if (isWin) spawnSync('taskkill', ['/pid', String(preview.pid), '/t', '/f'], { stdio: 'ignore' });
      else { try { preview.kill(); } catch (e) {} }
    }
  }
})();
