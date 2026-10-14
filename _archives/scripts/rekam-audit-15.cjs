// scripts/rekam-audit-15.cjs
// Merekam 4 GIF audit interaksi untuk docs/audit-putaran-15/ menggunakan Puppeteer dan Sharp
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');
const sharp = require('sharp');
const { spawn } = require('child_process');

const OUT = path.join(__dirname, '..', 'docs', 'audit-putaran-15');
fs.mkdirSync(OUT, { recursive: true });

async function createGifFromFrames(frames, width, height, delays, outFile) {
  const rawBuffers = [];
  for (const f of frames) {
    const raw = await sharp(f)
      .resize(width, height)
      .ensureAlpha()
      .raw()
      .toBuffer();
    rawBuffers.push(raw);
  }
  const joined = Buffer.concat(rawBuffers);
  await sharp(joined, {
    raw: { width, height: height * frames.length, channels: 4 }
  })
    .gif({ pageHeight: height, delay: delays, loop: 0 })
    .toFile(outFile);
  console.log(`✓ Selesai ${path.basename(outFile)} (${frames.length} frame)`);
}

async function main() {
  // Nyalakan preview server
  console.log('Menyalakan preview server...');
  const srv = spawn('npx', ['vite', 'preview', '--host', '127.0.0.1', '--port', '4173'], {
    shell: true,
    stdio: 'ignore'
  });

  // Tunggu server siap
  await new Promise((r) => setTimeout(r, 2500));

  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  try {
    const page = await browser.newPage();
    const W = 1024;
    const H = 640;
    await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });

    // Enable fine pointer / hover simulation
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'no-preference' }]);

    // 1. Rekaman Gulir Beranda dari Atas ke Bawah
    console.log('1/4 Merekam gulir beranda normal...');
    await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle0' });
    await new Promise((r) => setTimeout(r, 500));

    const totalHeight = await page.evaluate(() => document.body.scrollHeight - window.innerHeight);
    const scrollFrames = [];
    const scrollDelays = [];
    const steps = 18;
    for (let i = 0; i <= steps; i++) {
      const y = Math.round((totalHeight / steps) * i);
      await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y);
      await new Promise((r) => setTimeout(r, 120));
      const buf = await page.screenshot({ type: 'png' });
      scrollFrames.push(buf);
      scrollDelays.push(280);
    }
    await createGifFromFrames(scrollFrames, Math.round(W * 0.7), Math.round(H * 0.7), scrollDelays, path.join(OUT, 'gulir-beranda-normal.gif'));

    // 2. Rekaman Hover Chip Coba Langsung di Hero
    console.log('2/4 Merekam hover chip coba langsung di hero...');
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await new Promise((r) => setTimeout(r, 400));

    const chipFrames = [];
    const chipDelays = [];
    // Frame awal
    chipFrames.push(await page.screenshot({ type: 'png' }));
    chipDelays.push(500);

    const chipIndices = [1, 2, 3, 5]; // Toko online, Pembukuan, Absensi, Booking spa
    for (const idx of chipIndices) {
      const chipSelector = `[class*="ribbonChip"]:nth-of-type(${idx + 1})`;
      await page.hover(chipSelector);
      await new Promise((r) => setTimeout(r, 250)); // Jeda lebih dari 120ms debounce
      chipFrames.push(await page.screenshot({ type: 'png' }));
      chipDelays.push(700);
    }
    await createGifFromFrames(chipFrames, Math.round(W * 0.7), Math.round(H * 0.7), chipDelays, path.join(OUT, 'hover-chip-hero.gif'));

    // 3. Rekaman Hover Etalase & Gambar Panjang Bergulir
    console.log('3/4 Merekam hover etalase dan gambar panjang...');
    await page.evaluate(() => {
      const el = document.getElementById('work');
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
    });
    await new Promise((r) => setTimeout(r, 400));

    const etalaseFrames = [];
    const etalaseDelays = [];
    etalaseFrames.push(await page.screenshot({ type: 'png' }));
    etalaseDelays.push(600);

    // Hover baris Toko Online (index 1)
    const rowSelector = '[class*="systemRow"]:nth-child(2)';
    const rowExists = await page.$(rowSelector);
    if (rowExists) {
      await page.hover(rowSelector);
      await new Promise((r) => setTimeout(r, 300));
      etalaseFrames.push(await page.screenshot({ type: 'png' }));
      etalaseDelays.push(800);

      // Hover frame mockup gambar panjang untuk memicu scroll translateY
      const frameImg = await page.$('[class*="browserFrame"]');
      if (frameImg) {
        await frameImg.hover();
        for (let s = 1; s <= 6; s++) {
          await new Promise((r) => setTimeout(r, 500));
          etalaseFrames.push(await page.screenshot({ type: 'png' }));
          etalaseDelays.push(500);
        }
      }
    }
    await createGifFromFrames(etalaseFrames, Math.round(W * 0.7), Math.round(H * 0.7), etalaseDelays, path.join(OUT, 'hover-etalase-scroll.gif'));

    // 4. Rekaman Formulir Pesan Langkah 1 sampai 4 & Gelembung WA
    console.log('4/4 Merekam formulir pesan dan gelembung WhatsApp...');
    await page.evaluate(() => {
      const el = document.getElementById('pesan');
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
    });
    await new Promise((r) => setTimeout(r, 500));

    const formFrames = [];
    const formDelays = [];
    // Langkah 1
    formFrames.push(await page.screenshot({ type: 'png' }));
    formDelays.push(1000);

    // Pilih jenis usaha (Langkah 1)
    const btnSegmen = await page.$('.order-opt');
    if (btnSegmen) {
      await btnSegmen.click();
      await new Promise((r) => setTimeout(r, 400));
      // Langkah 2
      formFrames.push(await page.screenshot({ type: 'png' }));
      formDelays.push(1200);

      // Pilih kebutuhan
      const btnKebutuhan = await page.$('.order-opt');
      if (btnKebutuhan) {
        await btnKebutuhan.click();
        await new Promise((r) => setTimeout(r, 300));

        // Klik tombol lanjut ke Langkah 3
        await page.evaluate(() => {
          const btns = [...document.querySelectorAll('button')];
          const b = btns.find((el) => el.innerText.includes('Lanjut'));
          if (b) b.click();
        });
        await new Promise((r) => setTimeout(r, 400));
        // Langkah 3
        formFrames.push(await page.screenshot({ type: 'png' }));
        formDelays.push(1200);

        // Pilih waktu mulai
        const btnWaktu = await page.$('.order-pkg');
        if (btnWaktu) {
          await btnWaktu.click();
          await new Promise((r) => setTimeout(r, 500));
          // Langkah 4: Siap kirim & Gelembung WA
          formFrames.push(await page.screenshot({ type: 'png' }));
          formDelays.push(2000);
        }
      }
    }
    await createGifFromFrames(formFrames, Math.round(W * 0.7), Math.round(H * 0.7), formDelays, path.join(OUT, 'formulir-pesan-dan-gelembung.gif'));

    console.log('Semua 4 rekaman GIF berhasil dibuat di docs/audit-putaran-15/!');
  } finally {
    await browser.close();
    srv.kill();
  }
}

main().catch((err) => {
  console.error('Gagal merekam audit:', err);
  process.exit(1);
});
