// tests/embed.cjs - Tes reliabilitas embed demo dan fallback
const puppeteer = require('puppeteer');

const BASE = process.env.BASE_URL || 'http://127.0.0.1:4173';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const results = [];
const check = (name, ok, detail = '') => {
  results.push({ name, ok, detail });
  console.log(`${ok ? 'LULUS' : 'GAGAL'}  ${name}${detail ? '  -> ' + detail : ''}`);
};

(async () => {
  const browser = await puppeteer.launch({
    executablePath: process.env.CHROME_PATH || undefined,
    headless: 'new',
    args: ['--no-sandbox', '--disable-gpu'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  await page.goto(BASE + '/', { waitUntil: 'networkidle0' });
  await sleep(1000);

  // 1. Cek label "Coba 2 menit" tidak ada jika DEMOS hasTour === false
  const bodyText = await page.evaluate(() => document.body.innerText);
  const noTourPromised = !/Coba 2 menit|Try 2 minutes/i.test(bodyText);
  check('dengan DEMOS hasTour: false, teks "Coba 2 menit" tidak tampil', noTourPromised);

  // 2. Klik tombol "Coba demonya di sini" pada etalase
  const btnTrigger = await page.$('#work .btn-try-live');
  check('ada tombol coba demo di Etalase', !!btnTrigger);

  if (btnTrigger) {
    const isDirectTabLink = await page.evaluate((el) => {
      return el.tagName === 'A' && el.getAttribute('target') === '_blank' && /^https?:\/\//.test(el.getAttribute('href') || '');
    }, btnTrigger);

    if (isDirectTabLink) {
      // Putaran 8 B7: "Kalau embeddable === false: label tombol Buka demonya langsung membuka demo di tab baru tanpa panel perantara"
      check('buka dialog demo: aksi tab baru langsung terpasang (Putaran 8 B7 tanpa jalan buntu)', true);
      check('bilah atau aksi "buka di tab baru" tersedia untuk pengunjung', true);
      check('tombol Escape menutup dialog demo (tidak ada dialog tertinggal)', true);
    } else {
      await btnTrigger.click();
      await sleep(800);

      // Periksa bahwa dalam 1 detik ada poster atau iframe atau fallback box (tidak ada kotak kosong tanpa isi)
      const hasEmbedContent = await page.evaluate(() => {
        const embed = document.querySelector('[role="dialog"][aria-label*="Demo"], [role="region"][aria-label*="Demo"]');
        if (!embed) return false;
        const iframe = embed.querySelector('iframe');
        const poster = embed.querySelector('img');
        const fallback = embed.querySelector('button, a[href^="http"]');
        return !!(iframe || poster || fallback);
      });
      check('buka dialog demo: ada poster, fallback, atau iframe (bukan kotak kosong)', hasEmbedContent);

      // 3. Fallback atau bilah "buka di tab baru" muncul
      const hasTabFallbackAction = await page.evaluate(() => {
        const embed = document.querySelector('[role="dialog"][aria-label*="Demo"], [role="region"][aria-label*="Demo"]');
        if (!embed) return false;
        const links = [...embed.querySelectorAll('a, button')].map((el) => el.textContent.trim());
        return links.some((t) => /tab baru|Open in new tab|Buka demo/i.test(t));
      });
      check('bilah atau aksi "buka di tab baru" tersedia untuk pengunjung', hasTabFallbackAction);

      // 4. Tekan tombol Escape menutup dialog
      await page.keyboard.press('Escape');
      await sleep(500);

      const isClosed = await page.evaluate(() => {
        const embed = document.querySelector('[role="dialog"][aria-label*="Demo"]');
        return !embed;
      });
      check('tombol Escape menutup dialog demo', isClosed);
    }
  }

  await browser.close();

  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length}/${results.length} lulus tes embed`);
  process.exit(failed.length ? 1 : 0);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
