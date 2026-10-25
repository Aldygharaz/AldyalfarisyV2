// Putaran 18 (ditulis Claude). Penanda sumber chat WhatsApp.
//
// Tujuan: setiap chat yang masuk ke WhatsApp Bos membawa kode kecil yang menjawab dua pertanyaan:
//   1. Pengunjung menekan tombol yang mana?            -> (web-hero), (web-paket-website), (web-kasus-kasir), ...
//   2. Pengunjung datang dari mana (kalau diketahui)?   -> akhiran -tiktok, -instagram, ... dari ?dari= atau ?utm_source=
// Contoh: pengunjung membuka aldyalfarisy.my.id/?dari=tiktok lalu menekan tombol di hero -> "(web-hero-tiktok)".
//
// Aturan format: hanya huruf kecil a-z dan tanda minus, tanpa garis bawah, tanpa kata "belum".
// Jalankan setelah preview menyala: BASE_URL=http://127.0.0.1:4173 node tests/sumber.cjs

const puppeteer = require('puppeteer');

const BASE = process.env.BASE_URL || 'http://127.0.0.1:4173';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let gagal = 0;
const check = (nama, ok, detail = '') => {
  if (!ok) gagal += 1;
  console.log(`${ok ? 'LULUS' : 'GAGAL'}  ${nama}${detail ? '  -> ' + detail : ''}`);
};
const POLA = /^\(web-[a-z]+(-[a-z]+)*\)$/;

async function siap(page) {
  await page.waitForFunction(() => document.documentElement.dataset.siap === '1', { timeout: 8000 }).catch(() => {});
  await sleep(400);
}
const ambilTag = (href) => (decodeURIComponent((href || '').split('text=')[1] || '').match(/\(web-[^)]*\)/) || [''])[0];

async function semuaTag(page) {
  const hrefs = await page.$$eval('a[href*="api.whatsapp.com"]', (as) => as.map((a) => a.href));
  return hrefs.map(ambilTag);
}

(async () => {
  const browser = await puppeteer.launch({
    executablePath: process.env.CHROME_PATH || undefined,
    headless: 'new',
    args: ['--no-sandbox', '--disable-gpu'],
  });
  const ctx = await browser.createBrowserContext();
  const page = await ctx.newPage();
  await page.setViewport({ width: 1366, height: 768 });
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  const masalah = [];
  page.on('pageerror', (e) => masalah.push(String(e)));
  page.on('console', (m) => m.type() === 'error' && masalah.push(m.text()));

  // 1. Format penanda di beranda dan halaman contoh, tanpa ?dari
  await page.goto(BASE + '/', { waitUntil: 'networkidle0' });
  await siap(page);
  const tagBeranda = await semuaTag(page);
  const tidakRapi = tagBeranda.filter((t) => !POLA.test(t));
  check('beranda: semua penanda WhatsApp berformat rapi (a-z dan minus saja)', tagBeranda.length >= 6 && tidakRapi.length === 0, tidakRapi.join(' ') || `${tagBeranda.length} tautan`);
  const wajib = ['(web-nav)', '(web-hero)', '(web-paket-website)', '(web-paket-aplikasi)', '(web-paket-lengkap)', '(web-klien-pertama)', '(web-faq)', '(web-pesan-langsung)', '(web-footer)'];
  const kurang = wajib.filter((t) => !tagBeranda.includes(t));
  check('beranda: setiap lokasi tombol punya penanda sendiri', kurang.length === 0, kurang.length ? 'belum ada: ' + kurang.join(' ') : tagBeranda.join(' '));

  await page.goto(BASE + '/contoh/kasir', { waitUntil: 'networkidle0' });
  await siap(page);
  const tagKasus = await semuaTag(page);
  check('halaman contoh: penanda (web-kasus-kasir) dan (web-kasus-kasir-bawah)', tagKasus.includes('(web-kasus-kasir)') && tagKasus.includes('(web-kasus-kasir-bawah)'), tagKasus.join(' '));
  check('halaman contoh: semua penanda berformat rapi', tagKasus.every((t) => POLA.test(t)), tagKasus.filter((t) => !POLA.test(t)).join(' '));

  // 2. Datang dari ?dari=tiktok (tab baru = sessionStorage baru)
  const p2 = await ctx.newPage();
  await p2.setViewport({ width: 1366, height: 768 });
  await p2.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  p2.on('pageerror', (e) => masalah.push(String(e)));
  await p2.goto(BASE + '/?dari=tiktok', { waitUntil: 'networkidle0' });
  await siap(p2);
  const disimpan = await p2.evaluate(() => { try { return sessionStorage.getItem('sokara_dari'); } catch { return null; } });
  check('?dari=tiktok disimpan di sessionStorage "sokara_dari"', disimpan === 'tiktok', String(disimpan));

  // klik tombol hero tanpa benar-benar membuka WhatsApp
  await p2.evaluate(() => window.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('a[href*="api.whatsapp.com"]')) e.preventDefault(); }));
  const klikHero = async () => {
    await p2.$eval('#introHero a[href*="api.whatsapp.com"]', (a) => a.scrollIntoView({ block: 'center' }));
    await p2.click('#introHero a[href*="api.whatsapp.com"]');
    await sleep(150);
    return ambilTag(await p2.$eval('#introHero a[href*="api.whatsapp.com"]', (a) => a.href));
  };
  const t1 = await klikHero();
  check('klik tombol hero membawa akhiran sumber -> (web-hero-tiktok)', t1 === '(web-hero-tiktok)', t1);
  const t2 = await klikHero();
  check('klik kedua kali tidak menggandakan akhiran', t2 === '(web-hero-tiktok)', t2);

  // alur pesan: penanda di tautan kirim dan gelembung sama, membawa sumber, tanpa "belum"
  await p2.evaluate(() => document.getElementById('pesan')?.scrollIntoView());
  await p2.waitForSelector('.order-opt', { timeout: 8000 });
  const GEL = '#pesan [data-gelembung-wa], #pesan [class*="gelembung" i], #pesan [class*="bubble" i]';
  const teksGelembung = () => p2.evaluate((sel) => { const c = [...document.querySelectorAll(sel)]; const g = c.find((el) => /\(web-/.test(el.innerText)) || c[0]; return g ? g.innerText : ''; }, GEL);
  const awal = await teksGelembung();
  check('gelembung langkah 1 tidak memuat kata "belum" atau "lain-belum"', !!awal && !/belum/.test(awal), (awal.match(/\(web-[^)]*\)/) || [''])[0]);
  await (await p2.$$('.order-opt'))[1].click();
  await sleep(400);
  const kebutuhan = await p2.$$('.order-opt');
  await kebutuhan[0].click();
  await sleep(150);
  await (await p2.$('.order-next')).click();
  await sleep(400);
  await (await p2.$$('.order-pkg'))[1].click();
  await sleep(400);
  const kirim = ambilTag(await p2.$eval('a.order-send', (a) => a.href));
  check('alur pesan: penanda (web-pesan-<usaha>[-<paket>]-tiktok)', /^\(web-pesan-[a-z]+(-[a-z]+)*-tiktok\)$/.test(kirim) && !/belum/.test(kirim), kirim);
  const gelembung = await teksGelembung();
  check('alur pesan: gelembung memuat penanda yang sama dengan tautan kirim', !!kirim && gelembung.includes(kirim), (gelembung.match(/\(web-[^)]*\)/) || [''])[0]);

  // 3. utm_source juga diterima, nilai dibersihkan
  const p3 = await ctx.newPage();
  await p3.goto(BASE + '/?utm_source=Insta_Gram%3Cb%3E9', { waitUntil: 'networkidle0' });
  await siap(p3);
  const bersih = await p3.evaluate(() => { try { return sessionStorage.getItem('sokara_dari'); } catch { return null; } });
  check('utm_source diterima dan dibersihkan (hanya a-z dan minus, maksimal 20 huruf)', /^[a-z-]{1,20}$/.test(bersih || '') && bersih.startsWith('instagram'), String(bersih));

  // 4. tanpa ?dari tidak ada akhiran
  const p4 = await ctx.newPage();
  await p4.goto(BASE + '/', { waitUntil: 'networkidle0' });
  await siap(p4);
  await p4.evaluate(() => window.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('a[href*="api.whatsapp.com"]')) e.preventDefault(); }));
  await p4.$eval('#introHero a[href*="api.whatsapp.com"]', (a) => a.scrollIntoView({ block: 'center' }));
  await p4.click('#introHero a[href*="api.whatsapp.com"]');
  await sleep(150);
  const t4 = ambilTag(await p4.$eval('#introHero a[href*="api.whatsapp.com"]', (a) => a.href));
  check('tanpa ?dari, penanda tetap (web-hero)', t4 === '(web-hero)', t4);

  check('tanpa error konsol atau hydration mismatch', masalah.length === 0, masalah.slice(0, 2).join(' | '));
  await browser.close();
  console.log(`\nsumber: ${gagal ? gagal + ' gagal' : 'semua lulus'}`);
  process.exit(gagal ? 1 : 0);
})();
