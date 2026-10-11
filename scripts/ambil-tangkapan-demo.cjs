// Ambil tangkapan layar ASLI dari 7 demo yang sudah live, untuk hero, ubin Keahlian, dan halaman studi kasus.
// Dijalankan di laptop (butuh internet). Hasil di-commit, build tidak bergantung pada skrip ini.
//
// Pakai: node scripts/ambil-tangkapan-demo.cjs            (semua demo)
//        node scripts/ambil-tangkapan-demo.cjs kasir      (satu demo)
//
// Keluaran per demo (slug dari src/lib/demos.ts):
//   public/images/kasus/<slug>/utama.webp      1600x1000 (dari viewport 1440x900, deviceScaleFactor 1.111)
//   public/images/kasus/<slug>/utama-800.webp  800 lebar, untuk HP (srcset)
//   public/images/kasus/<slug>/panjang.webp    1600 lebar, tinggi sampai 3000 (halaman penuh, untuk efek geser H4; dilewati kalau halaman tidak lebih tinggi dari layar)
//   public/images/kasus/<slug>/layar-2.webp, layar-3.webp (kalau LANGKAH diisi)
//   public/images/kasus/<slug>/hp.webp         tangkapan viewport HP 390x844
//
// ATURAN: tangkapan layar login dianggap GAGAL. Jangan mengedit gambar untuk mengganti angka atau teks. Kalau demo masih dolar/Inggris,
// tetap ambil, lalu catat di status bahwa gambar diganti setelah demo dilokalkan (fase repo demo).

const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');
const sharp = require('sharp');

const ROOT = path.join(__dirname, '..');
const demosSrc = fs.readFileSync(path.join(ROOT, 'src', 'lib', 'demos.ts'), 'utf8');
const DEMOS = [...demosSrc.matchAll(/slug:\s*'([^']+)'[\s\S]*?url:\s*'([^']+)'/g)].map((m) => ({ slug: m[1], url: m[2] }));

// Langkah khusus per demo untuk masuk ke antarmuka utama sistem (W1 Putaran 12)
const LANGKAH_MASUK = {
  pelanggan: async (page) => {
    await page.evaluate(() => {
      const b = [...document.querySelectorAll('button, a, [role="button"]')].find((el) =>
        /Alex Mercer/i.test(el.innerText || '')
      );
      if (b) b.click();
    });
    await sleep(2500);
  },
  'kelas-online': async (page) => {
    await page.evaluate(() => {
      const b = [...document.querySelectorAll('button, a, [role="button"]')].find((el) =>
        /Buka Dashboard Admin/i.test(el.innerText || '')
      );
      if (b) b.click();
    });
    await sleep(2500);
  },
  'booking-spa': async (page) => {
    await page.evaluate(() => {
      const b = [...document.querySelectorAll('button, a, [role="button"]')].find((el) =>
        /RESERVE YOUR SANCTUARY/i.test(el.innerText || '')
      );
      if (b) b.click();
    });
    await sleep(2500);
  },
  'absensi-gaji': async (page) => {
    await sleep(2000);
    await page.addStyleTag({
      content: '.fixed.top-4, [class*="slide-in-from-top"] { display: none !important; }',
    }).catch(() => {});
    await page.evaluate(() => {
      [...document.querySelectorAll('*')].forEach((el) => {
        if ((el.innerText || '').includes('Selamat Datang di Demo')) {
          const p = el.closest('[class*="fixed"]') || el;
          p.remove();
        }
      });
    });
    await sleep(500);
  },
};

const LANGKAH = {
  // kasir: [
  //   { nama: 'layar-2', aksi: async (page) => { await page.click('[data-nav="stok"]'); } },
  //   { nama: 'layar-3', aksi: async (page) => { await page.click('[data-nav="laporan"]'); } },
  // ],
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Putaran 11: banyak demo membuka layar login dulu. Tangkapan layar login tidak menunjukkan apa-apa ke calon klien,
// jadi skrip mencoba masuk lewat tombol demo, lalu memastikan layar yang diambil BUKAN layar login.
const POLA_TOMBOL_DEMO = /masuk sebagai demo|login instan|login demo|coba demo|akun demo|demo login|try demo|enter demo|guest|tamu/i;
async function masukDemo(page, slug) {
  const diklik = await page.evaluate((src) => {
    const re = new RegExp(src, 'i');
    const el = [...document.querySelectorAll('button, a, [role="button"]')].find((b) => re.test((b.innerText || '') + ' ' + (b.getAttribute('aria-label') || '')));
    if (el) { el.click(); return (el.innerText || '').trim(); }
    return null;
  }, POLA_TOMBOL_DEMO.source);
  if (diklik) {
    await sleep(600);
    await page.evaluate(() => {
      const sub = [...document.querySelectorAll('button, input[type="submit"]')].find((b) => /^(masuk|login|sign in)$/i.test((b.innerText || b.value || '').trim()));
      if (sub) sub.click();
    });
    await page.waitForNetworkIdle({ idleTime: 800, timeout: 15000 }).catch(() => {});
    await sleep(2500);
  }
  if (slug && LANGKAH_MASUK[slug]) {
    await LANGKAH_MASUK[slug](page);
  }
  return diklik;
}
async function masihLogin(page) {
  return page.evaluate(() => [...document.querySelectorAll('input[type="password"]')].some((i) => i.getBoundingClientRect().width > 0));
}
const only = process.argv[2];

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  for (const d of DEMOS) {
    if (only && d.slug !== only) continue;
    const dir = path.join(ROOT, 'public', 'images', 'kasus', d.slug);
    fs.mkdirSync(dir, { recursive: true });
    const page = await browser.newPage();
    try {
      await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1600 / 1440 });
      const res = await page.goto(d.url, { waitUntil: 'networkidle2', timeout: 60000 });
      if (!res || !res.ok()) throw new Error(`status ${res && res.status()}`);
      await sleep(2500);
      const tombol = await masukDemo(page, d.slug);
      if (await masihLogin(page)) throw new Error(`masih layar login${tombol ? ` setelah klik "${tombol}"` : ', tombol demo tidak ketemu'}. Isi LANGKAH untuk demo ini (cara masuknya) lalu ulangi`);
      const buf = await page.screenshot({ type: 'png' });
      await sharp(buf).resize(1600).webp({ quality: 80 }).toFile(path.join(dir, 'utama.webp'));
      await sharp(buf).resize(800).webp({ quality: 78 }).toFile(path.join(dir, 'utama-800.webp'));
      // Putaran 14 (H4): tangkapan halaman penuh untuk efek geser di etalase. Banyak dasbor menggulir di dalam panelnya
      // sendiri, jadi halaman penuh bisa sama tinggi dengan layar. Kalau tidak lebih tinggi dari 1,3 kali layar, berkas tidak dibuat.
      try {
        const tinggi = await page.evaluate(() => Math.max(document.documentElement.scrollHeight, document.body.scrollHeight));
        if (tinggi > 900 * 1.3) {
          const penuh = await page.screenshot({ type: 'png', fullPage: true });
          const meta = await sharp(penuh).metadata();
          const potong = Math.min(meta.height, Math.round(meta.width * 3000 / 1600));
          await sharp(penuh).extract({ left: 0, top: 0, width: meta.width, height: potong }).resize(1600).webp({ quality: 76 }).toFile(path.join(dir, 'panjang.webp'));
          console.log(`     panjang.webp dibuat (${tinggi}px)`);
        } else {
          try { fs.unlinkSync(path.join(dir, 'panjang.webp')); } catch (e) {}
          console.log(`     panjang.webp dilewati: halaman ${d.slug} tidak lebih tinggi dari layar (isi digulir di dalam panel)`);
        }
        await page.evaluate(() => scrollTo(0, 0));
      } catch (e) { console.log(`     panjang.webp gagal: ${e.message}`); }
      for (const l of LANGKAH[d.slug] || []) {
        await l.aksi(page); await sleep(1500);
        const b2 = await page.screenshot({ type: 'png' });
        await sharp(b2).resize(1600).webp({ quality: 80 }).toFile(path.join(dir, `${l.nama}.webp`));
      }
      await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
      await page.goto(d.url, { waitUntil: 'networkidle2', timeout: 60000 }); await sleep(2000);
      await masukDemo(page, d.slug);
      if (await masihLogin(page)) throw new Error('versi HP masih layar login');
      const b3 = await page.screenshot({ type: 'png' });
      await sharp(b3).resize(780).webp({ quality: 78 }).toFile(path.join(dir, 'hp.webp'));
      console.log(`OK   ${d.slug}  <- ${d.url}`);
    } catch (e) {
      console.log(`GAGAL ${d.slug}  <- ${d.url}  (${e.message}). Cek apakah URL demo ini benar dan sedang online.`);
    }
    await page.close();
  }
  await browser.close();
})();
