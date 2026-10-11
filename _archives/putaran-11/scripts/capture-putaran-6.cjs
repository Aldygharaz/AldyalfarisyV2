const { spawn, spawnSync } = require('child_process');
const http = require('http');
const path = require('path');
const fs = require('fs');
const puppeteer = require('puppeteer');

const ROOT = path.join(__dirname, '..');
const PORT = process.env.CAPTURE_PORT || '4174';
const BASE = `http://127.0.0.1:${PORT}`;
const OUT_DIR = path.join(ROOT, 'docs', 'hasil-putaran-6');
const isWin = process.platform === 'win32';
const npx = isWin ? 'npx.cmd' : 'npx';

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
  fs.mkdirSync(OUT_DIR, { recursive: true });
  console.log(`Menyalakan preview di ${BASE}...`);
  const preview = spawn(npx, ['vite', 'preview', '--host', '127.0.0.1', '--port', PORT, '--strictPort'], {
    cwd: ROOT, shell: isWin, detached: !isWin, stdio: 'ignore',
  });

  try {
    await waitFor(BASE, 20000);
    console.log('Preview siap. Membuka Puppeteer...');

    const browser = await puppeteer.launch({
      executablePath: process.env.CHROME_PATH || undefined,
      headless: 'new',
      args: ['--no-sandbox', '--disable-gpu'],
    });

    const targets = [
      { width: 1440, height: 900, tag: '1440' },
      { width: 390, height: 844, isMobile: true, tag: '390' }
    ];

    const sections = ['masalah', 'work', 'prinsip', 'process', 'about', 'teknis'];

    for (const vp of targets) {
      console.log(`\nMengambil gambar untuk lebar ${vp.width}px...`);
      const page = await browser.newPage();
      await page.setViewport({ width: vp.width, height: vp.height, deviceScaleFactor: 1, isMobile: !!vp.isMobile });
      await page.goto(`${BASE}/`, { waitUntil: 'networkidle0' });
      await new Promise(r => setTimeout(r, 1000));

      // Ambil gambar full page
      await page.screenshot({
        path: path.join(OUT_DIR, `full-${vp.tag}.png`),
        fullPage: true,
      });
      console.log(`✓ full-${vp.tag}.png tersimpan`);

      // Ambil gambar masing-masing section
      for (const sId of sections) {
        const el = await page.$(`#${sId}`);
        if (el) {
          await page.evaluate((id) => {
            const node = document.getElementById(id);
            if (node) node.scrollIntoView();
          }, sId);
          await new Promise(r => setTimeout(r, 600));

          await el.screenshot({
            path: path.join(OUT_DIR, `${sId}-${vp.tag}.png`),
          });
          console.log(`✓ ${sId}-${vp.tag}.png tersimpan`);
        } else {
          console.log(`- #${sId} tidak ditemukan`);
        }
      }

      await page.close();
    }

    await browser.close();
    console.log('\nSemua tangkapan layar selesai diambil.');
  } finally {
    if (preview && !preview.killed) {
      if (isWin) spawnSync('taskkill', ['/pid', String(preview.pid), '/t', '/f'], { stdio: 'ignore' });
      else { try { process.kill(-preview.pid); } catch (e) { try { preview.kill(); } catch (e2) {} } }
    }
  }
})();
