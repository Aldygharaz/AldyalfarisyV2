// Tes aksesibilitas WCAG 2.2 otomatis dengan @axe-core/puppeteer.
// Diwajibkan oleh Master Plan Putaran 7 Bagian 8.5:
// - Rute: /, /en, /contoh/kasir, /contoh/toko-online
// - Lebar: 390px (mobile) dan 1440px (desktop)
// - Kriteria: 0 pelanggaran berstatus 'serious' atau 'critical'

const { AxePuppeteer } = require('@axe-core/puppeteer');
const { bukaBrowser } = require('./_browser.cjs');

const BASE = process.env.BASE_URL || 'http://127.0.0.1:4173';
const ROUTES = ['/', '/en', '/contoh/kasir', '/contoh/toko-online'];
const VIEWPORTS = [
  { name: 'mobile (390px)', width: 390, height: 844, isMobile: true },
  { name: 'desktop (1440px)', width: 1440, height: 900, isMobile: false },
];

(async () => {
  console.log(`\n================ TES AKSESIBILITAS (AXE-CORE) ================`);
  console.log(`Target: ${BASE}`);
  console.log(`Rute: ${ROUTES.join(', ')}`);

  const browser = await bukaBrowser();

  let totalViolations = 0;
  const results = [];

  const pairs = ROUTES.flatMap((route) => VIEWPORTS.map((vp) => ({ route, vp })));
  const periksa = async ({ route, vp }) => {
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
      await page.goto(url, { waitUntil: 'domcontentloaded' });
      await page.waitForFunction(() => document.documentElement.dataset.siap === '1', { timeout: 6000 }).catch(() => {});
      await page.evaluate(() => document.fonts.ready).catch(() => {});

      // Scroll perlahan agar elemen lazy termuat
      const totalHeight = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < totalHeight; y += 500) {
        await page.evaluate((yy) => window.scrollTo(0, yy), y);
        await new Promise((r) => setTimeout(r, 30));
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      await new Promise((r) => setTimeout(r, 120));

      // Analisis dengan axe
      const axeResults = await new AxePuppeteer(page)
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();

      const severe = (axeResults.violations || []).filter(
        (v) => v.impact === 'serious' || v.impact === 'critical'
      );

      return { route, vp: vp.name, ok: severe.length === 0, count: severe.length, violations: severe };
    } catch (err) {
      return { route, vp: vp.name, ok: false, count: 1, error: err.message };
    } finally {
      await page.close();
    }
  };
  const out = new Array(pairs.length);
  const antre = pairs.map((p, idx) => ({ p, idx }));
  const par = Math.max(1, Number(process.env.A11Y_PARALEL || 2));
  await Promise.all(Array.from({ length: par }, async () => {
    while (antre.length) {
      const { p, idx } = antre.shift();
      out[idx] = await periksa(p);
    }
  }));
  for (const item of out) {
    results.push(item);
    if (item.error) {
      console.error(`ERROR pada ${item.route} (${item.vp}):`, item.error);
      totalViolations++;
    } else if (item.ok) {
      console.log(`LULUS  ${item.route} (${item.vp}) -> 0 pelanggaran serius/kritis`);
    } else {
      console.log(`GAGAL  ${item.route} (${item.vp}) -> ${item.count} pelanggaran serius/kritis:`);
      for (const v of item.violations) {
        console.log(`  - [${v.impact.toUpperCase()}] ${v.id}: ${v.help}`);
        for (const node of v.nodes.slice(0, 3)) {
          console.log(`    Target: ${node.target.join(' ')}`);
          console.log(`    Ringkasan: ${node.failureSummary}`);
        }
      }
      totalViolations += item.count;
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
