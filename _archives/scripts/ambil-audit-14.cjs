const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');
const { spawn, spawnSync } = require('child_process');
const http = require('http');

const PORT = 4173;
const BASE = `http://127.0.0.1:${PORT}`;
const OUT_DIR = path.join(__dirname, '..', 'docs', 'audit-putaran-14');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function waitForServer(url, timeoutMs = 20000) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    const check = () => {
      http.get(url, (res) => {
        res.resume();
        resolve();
      }).on('error', () => {
        if (Date.now() - start > timeoutMs) reject(new Error('Server timeout'));
        else setTimeout(check, 300);
      });
    };
    check();
  });
}

(async () => {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  let server;
  let serverStartedByUs = false;
  try {
    await waitForServer(BASE, 1000);
  } catch {
    console.log('Menyalakan preview server...');
    const npx = process.platform === 'win32' ? 'npx.cmd' : 'npx';
    server = spawn(npx, ['vite', 'preview', '--host', '127.0.0.1', '--port', String(PORT), '--strictPort'], {
      cwd: path.join(__dirname, '..'),
      stdio: 'ignore',
      shell: process.platform === 'win32',
    });
    serverStartedByUs = true;
    await waitForServer(BASE, 30000);
  }

  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-gpu'],
  });

  try {
    // 1. Audit Desktop 1366x768
    const page = await browser.newPage();
    await page.setViewport({ width: 1366, height: 768 });
    await page.goto(BASE + '/', { waitUntil: 'networkidle0' });
    await sleep(1000);

    // H1 Default (Hero)
    await page.screenshot({ path: path.join(OUT_DIR, 'h1-hero-default.png') });
    console.log('✓ h1-hero-default.png');

    // H1 Hover pada chip "Pembukuan"
    const chips = await page.$$('[class*="ribbonChip"]');
    if (chips.length >= 3) {
      await chips[2].hover(); // Chip ke-3: Pembukuan
      await sleep(500);
      await page.screenshot({ path: path.join(OUT_DIR, 'h1-hero-hover-pembukuan.png') });
      console.log('✓ h1-hero-hover-pembukuan.png');
    }

    // H9 Hero Status Jam Kerja
    const heroStatus = await page.$('[class*="heroReassuranceNote"]');
    if (heroStatus) {
      await heroStatus.screenshot({ path: path.join(OUT_DIR, 'h9-hero-status-jam-kerja.png') });
      console.log('✓ h9-hero-status-jam-kerja.png');
    }

    // H2 Etalase Default & Hover
    await page.evaluate(() => document.getElementById('work')?.scrollIntoView());
    await sleep(500);
    await page.screenshot({ path: path.join(OUT_DIR, 'h2-etalase-default.png') });
    console.log('✓ h2-etalase-default.png');

    const systemRows = await page.$$('[role="tab"]');
    if (systemRows.length >= 6) {
      await systemRows[5].hover(); // Spa & Salon
      await sleep(600);
      await page.screenshot({ path: path.join(OUT_DIR, 'h2-etalase-hover-spa.png') });
      console.log('✓ h2-etalase-hover-spa.png');
    }

    // H4 Etalase Scroll Gambar Panjang
    if (systemRows.length >= 2) {
      await systemRows[1].click(); // Toko Online (memiliki panjang.webp 4567px)
      await sleep(800);
      const frameScreen = await page.$('.browser-screen');
      if (frameScreen) {
        await frameScreen.hover();
        await sleep(1500); // Gerakan gulir mulai berjalan
        await page.screenshot({ path: path.join(OUT_DIR, 'h4-etalase-panjang-scroll.png') });
        console.log('✓ h4-etalase-panjang-scroll.png');
      }
    }

    // H5 & H9 OrderFlow (Langkah 1)
    await page.evaluate(() => document.getElementById('pesan')?.scrollIntoView());
    await sleep(500);
    await page.screenshot({ path: path.join(OUT_DIR, 'h5-orderflow-step1-gelembung.png') });
    console.log('✓ h5-orderflow-step1-gelembung.png');

    // H5 OrderFlow (Langkah 4)
    const opts = await page.$$('.order-opt');
    if (opts.length >= 2) {
      await opts[1].click(); // Kafe resto
      await sleep(400);
      const needOpts = await page.$$('.order-opt');
      if (needOpts.length >= 1) await needOpts[0].click();
      const nextBtn = await page.$('.order-next');
      if (nextBtn) await nextBtn.click();
      await sleep(400);
      const timingOpts = await page.$$('.order-pkg');
      if (timingOpts.length >= 2) await timingOpts[1].click();
      await sleep(400);
      const noteInput = await page.$('.order-textarea');
      if (noteInput) await noteInput.type('Kasir sering offline pas jam ramai.');
      await sleep(500);
      await page.screenshot({ path: path.join(OUT_DIR, 'h5-orderflow-step4-gelembung.png') });
      console.log('✓ h5-orderflow-step4-gelembung.png');
    }

    await page.close();

    // 2. Audit Mobile 390x844
    const mobilePage = await browser.newPage();
    await mobilePage.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
    await mobilePage.goto(BASE + '/', { waitUntil: 'networkidle0' });
    await sleep(800);

    await mobilePage.evaluate(() => document.getElementById('pesan')?.scrollIntoView());
    await sleep(500);
    const toggleBtn = await mobilePage.$('[class*="btnToggleBubble"]');
    if (toggleBtn) {
      await toggleBtn.click();
      await sleep(400);
      await mobilePage.screenshot({ path: path.join(OUT_DIR, 'h5-orderflow-mobile-bubble.png') });
      console.log('✓ h5-orderflow-mobile-bubble.png');
    }
    await mobilePage.close();

  } finally {
    await browser.close();
    if (serverStartedByUs && server) {
      if (process.platform === 'win32') {
        spawnSync('taskkill', ['/pid', String(server.pid), '/t', '/f'], { stdio: 'ignore' });
      } else {
        server.kill();
      }
    }
  }
  console.log('Semua bukti audit Putaran 14 tersimpan di docs/audit-putaran-14/');
})();
