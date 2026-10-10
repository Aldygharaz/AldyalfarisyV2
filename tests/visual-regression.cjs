// Tes regresi visual per bagian menggunakan pixelmatch & pngjs.
// Sesuai Master Plan Putaran 7 Bagian 8.5:
// - Screenshot per bagian (bukan satu halaman penuh) di 390px dan 1440px
// - Animasi dimatikan (prefers-reduced-motion)
// - Ambang perbedaan maksimal 0.5% piksel per bagian
// - Opsi --perbarui untuk memperbarui baseline di tests/__baseline__/

const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');
const pixelmatchRaw = require('pixelmatch');
const pixelmatch = pixelmatchRaw.default || pixelmatchRaw;
const { PNG } = require('pngjs');

const BASE = process.env.BASE_URL || 'http://127.0.0.1:4173';
const BASELINE_DIR = path.join(__dirname, '__baseline__');
const DIFF_DIR = path.join(__dirname, '__diff__');
const UPDATE_BASELINE = process.argv.includes('--perbarui') || process.argv.includes('--init');

const SECTIONS = ['introHero', 'masalah', 'work', 'keahlian', 'prinsip', 'process', 'about', 'paket', 'faq'];
const VIEWPORTS = [
  { name: '390', width: 390, height: 844, isMobile: true },
  { name: '1440', width: 1440, height: 900, isMobile: false },
];

function findChrome() {
  const cands = [
    process.env.CHROME_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    process.env.LOCALAPPDATA + '\\Google\\Chrome\\Application\\chrome.exe',
  ].filter(Boolean);
  for (const c of cands) {
    if (fs.existsSync(c)) return c;
  }
  return undefined;
}

(async () => {
  console.log(`\n================ TES REGRESI VISUAL (PIXELMATCH) ================`);
  console.log(`Target: ${BASE}`);
  console.log(`Mode: ${UPDATE_BASELINE ? 'PERBARUI BASELINE (--perbarui)' : 'VERIFIKASI REGRESI'}`);

  fs.mkdirSync(BASELINE_DIR, { recursive: true });
  fs.mkdirSync(DIFF_DIR, { recursive: true });

  const browser = await puppeteer.launch({
    executablePath: findChrome(),
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  let totalDiffErrors = 0;
  const results = [];

  for (const vp of VIEWPORTS) {
    const page = await browser.newPage();
    try {
      await page.setViewport({
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: 1,
        isMobile: vp.isMobile,
        hasTouch: vp.isMobile,
      });
      await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
      await page.evaluateOnNewDocument(() => {
        try { localStorage.setItem('sokara_lang', 'id'); } catch (e) {}
      });

      await page.goto(BASE + '/', { waitUntil: 'networkidle0' });

      // Scroll bertahap untuk memuat semua Suspense lazy modules
      const docHeight = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < docHeight; y += 350) {
        await page.evaluate((yy) => window.scrollTo(0, yy), y);
        await new Promise((r) => setTimeout(r, 60));
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      await new Promise((r) => setTimeout(r, 800));

      for (const sectionId of SECTIONS) {
        const el = await page.$(`#${sectionId}`);
        if (!el) {
          console.log(`SKIP  #${sectionId} (${vp.name}px) -> elemen tidak ditemukan`);
          continue;
        }

        // Scroll elemen ke viewport dan tunggu render selesai
        await page.evaluate((id) => {
          const s = document.getElementById(id);
          if (s) {
            s.scrollIntoView({ behavior: 'instant', block: 'start' });
          }
        }, sectionId);
        await new Promise((r) => setTimeout(r, 400));

        const box = await el.boundingBox();
        if (!box || box.width <= 0 || box.height <= 0) {
          console.log(`SKIP  #${sectionId} (${vp.name}px) -> ukuran bounding box kosong`);
          continue;
        }

        const rawShot = await el.screenshot();
        const imgBuffer = Buffer.from(rawShot);
        const currentPng = PNG.sync.read(imgBuffer);
        const baselinePath = path.join(BASELINE_DIR, `${sectionId}_${vp.name}.png`);

        if (UPDATE_BASELINE || !fs.existsSync(baselinePath)) {
          if (!UPDATE_BASELINE) {
            console.log(`LEWATI    #${sectionId} (${vp.name}px) -> baseline belum dibuat (menunggu persetujuan Bos di Fase 6)`);
            results.push({ section: sectionId, vp: vp.name, ok: true, note: 'menunggu izin Bos' });
            continue;
          }
          fs.writeFileSync(baselinePath, imgBuffer);
          console.log(`BASELINE  #${sectionId} (${vp.name}px) -> disimpan ke ${path.basename(baselinePath)}`);
          results.push({ section: sectionId, vp: vp.name, ok: true, note: 'baseline disimpan' });
          continue;
        }

        const baselineBuffer = fs.readFileSync(baselinePath);
        const baselinePng = PNG.sync.read(baselineBuffer);

        const width = Math.min(currentPng.width, baselinePng.width);
        const height = Math.min(currentPng.height, baselinePng.height);
        const diffPng = new PNG({ width, height });

        const numDiffPixels = pixelmatch(
          currentPng.data,
          baselinePng.data,
          diffPng.data,
          width,
          height,
          { threshold: 0.1 }
        );

        const totalPixels = width * height;
        const diffPct = (numDiffPixels / totalPixels) * 100;
        const maxThreshold = 0.5; // 0.5% toleransi

        if (diffPct <= maxThreshold) {
          console.log(`LULUS  #${sectionId} (${vp.name}px) -> diff ${diffPct.toFixed(3)}% (ambang 0.500%)`);
          results.push({ section: sectionId, vp: vp.name, ok: true, diffPct });
        } else {
          console.log(`GAGAL  #${sectionId} (${vp.name}px) -> diff ${diffPct.toFixed(3)}% MELEBIHI 0.500% (${numDiffPixels} piksel beda)`);
          const diffPath = path.join(DIFF_DIR, `diff_${sectionId}_${vp.name}.png`);
          fs.writeFileSync(diffPath, PNG.sync.write(diffPng));
          totalDiffErrors++;
          results.push({ section: sectionId, vp: vp.name, ok: false, diffPct });
        }
      }
    } catch (err) {
      console.error(`ERROR pada viewport ${vp.name}px:`, err.message);
      totalDiffErrors++;
    } finally {
      await page.close();
    }
  }

  await browser.close();

  console.log(`\n================ HASIL AKHIR REGRESI VISUAL ================`);
  console.log(`Total bagian diuji: ${results.length}`);
  console.log(`Gagal regresi: ${totalDiffErrors}`);

  if (totalDiffErrors > 0) {
    console.error(`Tes regresi visual GAGAL: Ada ${totalDiffErrors} bagian yang berbeda lebih dari 0.5%.`);
    process.exit(1);
  } else {
    console.log(`SEMUA TES REGRESI VISUAL LULUS!`);
    process.exit(0);
  }
})();
