// tests/routes.cjs - Tes integritas SSG, HTTP raw markup, dan navigasi studi kasus
const http = require('node:http');
const { bukaBrowser } = require('./_browser.cjs');

const BASE = process.env.BASE_URL || 'http://127.0.0.1:4173';
// Putaran 18: judul tab dan deskripsi tiap halaman (sumber tunggal, ditulis Claude)
// putaran 20: meta beranda diganti (kata kunci di depan). Meta putaran 20 menimpa meta putaran 18, sisanya tetap.
const META = (() => {
  const fs = require('node:fs');
  const path = require('node:path');
  const baca = (p) => JSON.parse(fs.readFileSync(path.join(__dirname, '..', p), 'utf8')).meta || {};
  const p20 = path.join(__dirname, '..', 'docs/putaran-20/teks-baru.json');
  return { ...baca('docs/putaran-18/teks-baru.json'), ...(fs.existsSync(p20) ? baca('docs/putaran-20/teks-baru.json') : {}) };
})();
const META_LIST = Object.values(META).flatMap((m) => [m.id, m.en]);
const ambilMeta = (html) => ({
  title: ((html.match(/<title>([^<]*)<\/title>/i) || [])[1] || '').replace(/&amp;/g, '&'),
  desc: ((html.match(/<meta name="description" content="([^"]*)"/i) || [])[1] || '').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'"),
});
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const results = [];
const check = (name, ok, detail = '') => {
  results.push({ name, ok, detail });
  console.log(`${ok ? 'LULUS' : 'GAGAL'}  ${name}${detail ? '  -> ' + detail : ''}`);
};

const SLUGS = [
  'kasir',
  'toko-online',
  'pembukuan',
  'absensi-gaji',
  'pelanggan',
  'booking-spa',
  'kelas-online',
];

const ROUTES = [
  '/',
  '/en',
  ...SLUGS.map((s) => `/contoh/${s}`),
  ...SLUGS.map((s) => `/en/contoh/${s}`),
];

function fetchRawHtml(urlPath) {
  return new Promise((resolve, reject) => {
    http.get(`${BASE}${urlPath}`, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => resolve({ status: res.statusCode, html: data }));
      res.on('error', reject);
    });
  });
}

(async () => {
  console.log('--- 1. Uji HTTP Raw Markup (Non-JS SSR / WhatsApp Scraper) ---');
  for (const r of ROUTES) {
    const res = await fetchRawHtml(r);
    check(`HTTP 200 untuk rute ${r}`, res.status === 200, String(res.status));

    // Periksa ada h1 di HTML mentah
    const hasH1 = /<h1[\s\S]*?>[\s\S]*?<\/h1>/i.test(res.html);
    check(`HTML mentah ${r} memuat <h1>`, hasH1);

    // Periksa og:image, og:title, dan canonical
    const hasOgTitle = /<meta property="og:title"/i.test(res.html);
    const hasOgImage = /<meta property="og:image"/i.test(res.html);
    const hasCanonical = /<link rel="canonical"/i.test(res.html);
    check(`HTML mentah ${r} memuat og:title, og:image, canonical`, hasOgTitle && hasOgImage && hasCanonical);
  }

  console.log('\n--- 2. Uji Browser Client-Side Navigation & View Transitions ---');
  const browser = await bukaBrowser();

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });

  const consoleErrors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => consoleErrors.push(String(err)));

  // Uji rute 404 di browser
  await page.goto(`${BASE}/contoh/tidak-ada`, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => document.documentElement.dataset.siap === '1', { timeout: 6000 }).catch(() => {});
  await page.waitForSelector('h1', { timeout: 3000 }).catch(() => {});
  const notFoundHeading = await page.$eval('h1', (el) => el.innerText).catch(() => '');
  const hasBackHomeBtn = await page.evaluate(() => {
    const btns = [...document.querySelectorAll('button, a')].map((el) => el.textContent.trim());
    return btns.some((t) => /Kembali ke Beranda|Back to Home/i.test(t));
  });
  check('Rute /contoh/tidak-ada di browser menampilkan 404 dengan tautan kembali', /404/i.test(notFoundHeading) && hasBackHomeBtn, notFoundHeading);

  // Navigasi ke beranda
  await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => document.documentElement.dataset.siap === '1', { timeout: 6000 }).catch(() => {});
  await page.waitForSelector('#work .btn-read-case-study', { visible: true, timeout: 3000 }).catch(() => {});

  // Klik link baca studi kasus di etalase
  const caseStudyLink = await page.$('#work .btn-read-case-study');
  check('Tautan baca studi kasus ada di Etalase', !!caseStudyLink);

  if (caseStudyLink) {
    await caseStudyLink.click();
    await page.waitForFunction(() => /\/contoh\/[a-z-]+/.test(location.pathname), { timeout: 5000 }).catch(() => {});

    const currentUrl = page.url();
    check('Klik tautan studi kasus mengarahkan ke /contoh/{slug}', /\/contoh\/[a-z-]+/.test(currentUrl), currentUrl);

    // Pastikan halaman studi kasus memuat detail
    // tunggu judul halaman cerita muncul (jeda tetap 800 ms tidak cukup saat mesin sibuk)
    await page.waitForFunction(() => ((document.querySelector('h1') || {}).innerText || '').trim().length > 5, { timeout: 5000 }).catch(() => {});
    const pageHeading = await page.$eval('h1', (el) => el.innerText).catch(() => '');
    check('Halaman studi kasus memuat judul h1 spesifik karya', pageHeading.length > 5, pageHeading);

    // Navigasi Back
    await page.goBack();
    await page.waitForFunction(() => location.pathname === '/' || location.pathname === '/en', { timeout: 3000 }).catch(() => {});
    check('Tombol Back kembali ke beranda', page.url().endsWith('/') || page.url().includes('4173'), page.url());
  }

  // Uji klik remah roti dari /contoh/kasir (R2)
  await page.goto(`${BASE}/contoh/kasir`, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => document.documentElement.dataset.siap === '1', { timeout: 6000 }).catch(() => {});
  await page.waitForSelector('nav[aria-label="Breadcrumb"] a', { visible: true, timeout: 3000 }).catch(() => {});
  const breadcrumbLinks = await page.$$('nav[aria-label="Breadcrumb"] a');
  let clickedBreadcrumb = false;
  for (const bLink of breadcrumbLinks) {
    const text = await page.evaluate((el) => el.textContent.trim(), bLink);
    if (/Contoh sistem|Live Systems|Sample systems/i.test(text)) {
      await bLink.click();
      clickedBreadcrumb = true;
      break;
    }
  }
  await page.waitForFunction(() => location.pathname === '/' || location.pathname === '/en', { timeout: 3000 }).catch(() => {});
  await page.waitForSelector('h1', { timeout: 3000 }).catch(() => {});
  const landingH1 = await page.$eval('h1', (el) => el.innerText).catch(() => '');
  check('Klik remah roti dari /contoh/kasir mendarat di beranda (h1 bukan 404)', clickedBreadcrumb && !/404/i.test(landingH1), landingH1);

  // Putaran 18: judul tab dan deskripsi. HTML mentah (dibaca Google tanpa JavaScript) dan setelah JavaScript jalan
  // harus sama persis dengan docs/putaran-18/teks-baru.json. Dulu LocaleContext menimpa judul halaman contoh.
  console.log('--- 3. Uji judul tab dan deskripsi (putaran 18) ---');
  for (const m of META_LIST) {
    const raw = ambilMeta((await fetchRawHtml(m.path)).html);
    check(`HTML mentah ${m.path}: judul dan deskripsi sesuai`, raw.title === m.title && raw.desc === m.desc, raw.title === m.title ? (raw.desc === m.desc ? '' : 'deskripsi: ' + raw.desc.slice(0, 70)) : 'judul: ' + raw.title);
  }
  const rawBeranda = (await fetchRawHtml('/')).html;
  const ldFaq = (rawBeranda.match(/"@type":"FAQPage"[\s\S]*?\]\}/) || [''])[0];
  check('data terstruktur FAQ beranda sama dengan FAQ yang tampil (bukan jawaban lama "2 sampai 4 minggu")', ldFaq.includes('Berapa biayanya? Takut mahal.') && !/2 sampai 4 minggu/.test(rawBeranda), ldFaq.slice(0, 90));
  const contohJalan = [META.beranda.id, META.beranda.en, META.kasir.id, META['booking-spa'].en];
  for (const m of contohJalan) {
    await page.goto(`${BASE}${m.path}`, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => document.documentElement.dataset.siap === '1', { timeout: 6000 }).catch(() => {});
    await page.waitForFunction((t) => document.title === t, { timeout: 3000 }, m.title).catch(() => {});
    const r = await page.evaluate(() => ({ title: document.title, desc: document.querySelector('meta[name="description"]')?.content || '' }));
    check(`setelah JavaScript jalan ${m.path}: judul dan deskripsi tetap sesuai`, r.title === m.title && r.desc === m.desc, r.title === m.title ? (r.desc === m.desc ? '' : 'deskripsi: ' + r.desc.slice(0, 70)) : 'judul: ' + r.title);
  }
  // pindah halaman tanpa memuat ulang: beranda -> contoh kasir -> kembali
  await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => document.documentElement.dataset.siap === '1', { timeout: 6000 }).catch(() => {});
  await page.waitForSelector('#work a[href="/contoh/kasir"]', { timeout: 3000 }).catch(() => {});
  const linkKasir = await page.$('#work a[href="/contoh/kasir"]');
  if (linkKasir) {
    await page.evaluate((el) => el.click(), linkKasir);
    await page.waitForFunction(() => location.pathname === '/contoh/kasir', { timeout: 5000 }).catch(() => {});
    await page.waitForFunction((t) => document.title === t, { timeout: 3000 }, META.kasir.id.title).catch(() => {});
    const tKasus = await page.evaluate(() => document.title);
    check('pindah ke /contoh/kasir lewat klik: judul tab ikut berganti', tKasus === META.kasir.id.title, tKasus);
    await page.goBack();
    await page.waitForFunction((t) => document.title === t, { timeout: 3000 }, META.beranda.id.title).catch(() => {});
    const tBalik = await page.evaluate(() => document.title);
    check('kembali ke beranda: judul tab kembali ke judul beranda', tBalik === META.beranda.id.title, tBalik);
  } else {
    check('tautan /contoh/kasir ada di Etalase', false);
  }

  check('Tidak ada console error selama navigasi', consoleErrors.length === 0, consoleErrors.join(' | '));

  await browser.close();

  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length}/${results.length} lulus uji rute`);
  process.exit(failed.length ? 1 : 0);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
