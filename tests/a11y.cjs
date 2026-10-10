// Tes aksesibilitas WCAG 2.2 otomatis dengan @axe-core/puppeteer.
// Diwajibkan oleh Master Plan Putaran 7 Bagian 8.5:
// - Rute: /, /en, /contoh/kasir, /contoh/toko-online
// - Lebar: 390px (mobile) dan 1440px (desktop)
// - Kriteria: 0 pelanggaran berstatus 'serious' atau 'critical'

const puppeteer = require('puppeteer');
const { AxePuppeteer } = require('@axe-core/puppeteer');
const fs = require('fs');

const BASE = process.env.BASE_URL || 'http://127.0.0.1:4173';
const ROUTES = ['/', '/en', '/contoh/kasir', '/contoh/toko-online'];
const VIEWPORTS = [
  { name: 'mobile (390px)', width: 390, height: 844, isMobile: true },
  { name: 'desktop (1440px)', width: 1440, height: 900, isMobile: false },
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
  console.log(`\n================ TES AKSESIBILITAS (AXE-CORE) ================`);
  console.log(`Target: ${BASE}`);
  console.log(`Rute: ${ROUTES.join(', ')}`);

  const browser = await puppeteer.launch({
    executablePath: findChrome(),
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  let totalViolations = 0;
  const results = [];

  for (const route of ROUTES) {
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

        const url = `${BASE}${route}`;
        await page.goto(url, { waitUntil: 'networkidle0' });

        // Scroll perlahan agar elemen lazy termuat
        const totalHeight = await page.evaluate(() => document.documentElement.scrollHeight);
        for (let y = 0; y < totalHeight; y += 400) {
          await page.evaluate((yy) => window.scrollTo(0, yy), y);
          await new Promise((r) => setTimeout(r, 40));
        }
        await page.evaluate(() => window.scrollTo(0, 0));
        await new Promise((r) => setTimeout(r, 200));

        // Analisis dengan axe
        const axeResults = await new AxePuppeteer(page)
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
          .analyze();

        const severe = (axeResults.violations || []).filter(
          (v) => v.impact === 'serious' || v.impact === 'critical'
        );

        const ok = severe.length === 0;
        results.push({ route, vp: vp.name, ok, count: severe.length, violations: severe });

        if (ok) {
          console.log(`LULUS  ${route} (${vp.name}) -> 0 pelanggaran serius/kritis`);
        } else {
          console.log(`GAGAL  ${route} (${vp.name}) -> ${severe.length} pelanggaran serius/kritis:`);
          for (const v of severe) {
            console.log(`  - [${v.impact.toUpperCase()}] ${v.id}: ${v.help}`);
            for (const node of v.nodes.slice(0, 3)) {
              console.log(`    Target: ${node.target.join(' ')}`);
              console.log(`    Ringkasan: ${node.failureSummary}`);
            }
          }
          totalViolations += severe.length;
        }
      } catch (err) {
        console.error(`ERROR pada ${route} (${vp.name}):`, err.message);
        results.push({ route, vp: vp.name, ok: false, count: 1, error: err.message });
        totalViolations++;
      } finally {
        await page.close();
      }
    }
  }

  await browser.close();

  console.log(`\n================ HASIL AKHIR A11Y ================`);
  console.log(`Total pengujian: ${results.length}`);
  console.log(`Pelanggaran serius/kritis: ${totalViolations}`);

  if (totalViolations > 0) {
    console.error(`Tes a11y GAGAL: Ada ${totalViolations} pelanggaran serius/kritis.`);
    process.exit(1);
  } else {
    console.log(`SEMUA TES AKSESIBILITAS LULUS 100%!`);
    process.exit(0);
  }
})();
