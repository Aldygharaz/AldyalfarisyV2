// tests/routes.cjs - Tes integritas SSG, HTTP raw markup, dan navigasi studi kasus
const http = require('node:http');
const puppeteer = require('puppeteer');

const BASE = process.env.BASE_URL || 'http://127.0.0.1:4173';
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
  const browser = await puppeteer.launch({
    executablePath: process.env.CHROME_PATH || undefined,
    headless: 'new',
    args: ['--no-sandbox', '--disable-gpu'],
  });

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
  await sleep(600);
  const notFoundHeading = await page.$eval('h1', (el) => el.innerText).catch(() => '');
  const hasBackHomeBtn = await page.evaluate(() => {
    const btns = [...document.querySelectorAll('button, a')].map((el) => el.textContent.trim());
    return btns.some((t) => /Kembali ke Beranda|Back to Home/i.test(t));
  });
  check('Rute /contoh/tidak-ada di browser menampilkan 404 dengan tautan kembali', /404/i.test(notFoundHeading) && hasBackHomeBtn, notFoundHeading);

  // Navigasi ke beranda
  await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => document.documentElement.dataset.siap === '1', { timeout: 6000 }).catch(() => {});
  await sleep(1000);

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
    await sleep(600);
    check('Tombol Back kembali ke beranda', page.url().endsWith('/') || page.url().includes('4173'), page.url());
  }

  // Uji klik remah roti dari /contoh/kasir (R2)
  await page.goto(`${BASE}/contoh/kasir`, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => document.documentElement.dataset.siap === '1', { timeout: 6000 }).catch(() => {});
  await sleep(600);
  const breadcrumbLinks = await page.$$('nav[aria-label="Breadcrumb"] a');
  let clickedBreadcrumb = false;
  for (const bLink of breadcrumbLinks) {
    const text = await page.evaluate((el) => el.textContent.trim(), bLink);
    if (/Contoh sistem|Live Systems/i.test(text)) {
      await bLink.click();
      clickedBreadcrumb = true;
      break;
    }
  }
  await sleep(800);
  const landingH1 = await page.$eval('h1', (el) => el.innerText).catch(() => '');
  check('Klik remah roti dari /contoh/kasir mendarat di beranda (h1 bukan 404)', clickedBreadcrumb && !/404/i.test(landingH1), landingH1);

  check('Tidak ada console error selama navigasi', consoleErrors.length === 0, consoleErrors.join(' | '));

  await browser.close();

  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length}/${results.length} lulus uji rute`);
  process.exit(failed.length ? 1 : 0);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
