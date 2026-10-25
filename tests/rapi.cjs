// Putaran 19 (ditulis Claude). Tes kerapian: bug tampilan yang ditemukan di audit putaran 19 tidak boleh kembali.
// Jalankan setelah preview menyala: BASE_URL=http://127.0.0.1:4173 node tests/rapi.cjs
//
//  1. FAQ: jawaban yang tertutup benar-benar setinggi 0 (dulu baris pertamanya mengintip 16px).
//  2. Kejadian: chip jenis usaha yang dipilih tampil beda (dulu semua chip putih).
//  3. Kejadian: tiga kejadian tampil sekaligus, dan tiap tautan menyebut nama contohnya.
//  4. Menu atas tidak saling menumpuk di 910x512 dan 1024x576 (dulu menumpuk di 910).
//  5. Tidak ada tombol WhatsApp hijau (semua tombol memakai biru merek).
//  6. Tautan "Contoh sistem" di footer tidak memakai ikon panah keluar (tautannya internal).
//  7. Foto kecil berlatar transparan (avatar) punya latar, tidak melayang di latar gelap.
//  8. Hero laptop: kartu nama tidak menutupi bagian tengah bingkai demo.

const puppeteer = require('puppeteer');

const BASE = process.env.BASE_URL || 'http://127.0.0.1:4173';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let gagal = 0;
const check = (nama, ok, detail = '') => {
  if (!ok) gagal += 1;
  console.log(`${ok ? 'LULUS' : 'GAGAL'}  ${nama}${detail ? '  -> ' + detail : ''}`);
};

async function buka(browser, w, h, path = '/') {
  const p = await browser.newPage();
  await p.setViewport({ width: w, height: h });
  await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await p.goto(BASE + path, { waitUntil: 'networkidle0' });
  await p.waitForFunction(() => document.documentElement.dataset.siap === '1', { timeout: 8000 }).catch(() => {});
  await sleep(300);
  return p;
}

(async () => {
  const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || undefined, headless: 'new', args: ['--no-sandbox', '--disable-gpu'] });

  for (const [w, h, tag] of [[1366, 768, 'laptop'], [390, 844, 'hp']]) {
    const p = await buka(browser, w, h);

    // 1. FAQ tertutup
    const faq = await p.evaluate(() => [...document.querySelectorAll('#faq [id^="faq-a-"]')].map((el) => ({ buka: el.getAttribute('data-buka'), h: Math.round(el.getBoundingClientRect().height) })));
    const bocor = faq.filter((f) => f.buka !== '1' && f.h > 0);
    check(`${tag}: jawaban FAQ yang tertutup setinggi 0`, faq.length >= 5 && bocor.length === 0, bocor.length ? bocor.map((b) => b.h + 'px').join(', ') : `${faq.length} pertanyaan`);

    // 2 dan 3. Kejadian
    const kej = await p.evaluate(() => {
      const chips = [...document.querySelectorAll('#masalah [role="tab"]')];
      const pilih = chips.find((c) => c.getAttribute('aria-selected') === 'true');
      const lain = chips.find((c) => c.getAttribute('aria-selected') !== 'true');
      const bg = (el) => (el ? getComputedStyle(el).backgroundColor : '');
      const baris = [...document.querySelectorAll('#masalah-papan li')];
      const tautan = [...document.querySelectorAll('#masalah-papan a')].map((a) => a.innerText.trim());
      return { jumlahChip: chips.length, bgPilih: bg(pilih), bgLain: bg(lain), baris: baris.length, tautan };
    });
    check(`${tag}: chip jenis usaha yang dipilih tampil beda dari yang lain`, kej.jumlahChip >= 6 && kej.bgPilih && kej.bgPilih !== kej.bgLain, `${kej.bgPilih} vs ${kej.bgLain}`);
    check(`${tag}: tiga kejadian tampil sekaligus`, kej.baris === 3, `${kej.baris} baris`);
    check(`${tag}: tiap tautan kejadian menyebut nama contohnya`, kej.tautan.length === 3 && kej.tautan.every((t) => /:\s*\S/.test(t)), kej.tautan.join(' | '));

    // 5. warna tombol WhatsApp
    const hijau = await p.evaluate(() => [...document.querySelectorAll('a[href*="api.whatsapp.com"]')].filter((a) => {
      const c = getComputedStyle(a).backgroundColor;
      const m = c.match(/\d+/g);
      if (!m) return false;
      const [r, g, b] = m.map(Number);
      return g > 100 && g > r + 40 && g > b + 20; // dominan hijau
    }).map((a) => a.innerText.trim().slice(0, 24)));
    check(`${tag}: tidak ada tombol WhatsApp hijau`, hijau.length === 0, hijau.join(', '));

    // 6. footer
    const panah = await p.evaluate(() => [...document.querySelectorAll('footer a[href*="/contoh/"]')].filter((a) => a.querySelector('svg')).length);
    check(`${tag}: tautan Contoh sistem di footer tanpa ikon panah keluar`, panah === 0, `${panah} tautan berpanah`);

    // 7. avatar berlatar
    const melayang = await p.evaluate(() => [...document.querySelectorAll('img[src*="portrait-avatar"]')].filter((img) => {
      if (img.getBoundingClientRect().width === 0) return false;
      const bgImg = getComputedStyle(img).backgroundColor;
      const bgInduk = getComputedStyle(img.parentElement).backgroundColor;
      const kosong = (c) => c === 'rgba(0, 0, 0, 0)' || c === 'transparent';
      return kosong(bgImg) && kosong(bgInduk);
    }).length);
    check(`${tag}: foto kecil berlatar transparan punya latar`, melayang === 0, `${melayang} foto tanpa latar`);

    // 8. kartu nama hero (laptop saja)
    if (tag === 'laptop') {
      const tutup = await p.evaluate(() => {
        const kartu = document.querySelector('#introHero [class*="overlapCard"]');
        const kanvas = document.querySelector('#introHero [class*="browserCanvas"]');
        if (!kartu || !kanvas) return null;
        const a = kartu.getBoundingClientRect(); const k = kanvas.getBoundingClientRect();
        const ox = Math.max(0, Math.min(a.right, k.right) - Math.max(a.left, k.left));
        const oy = Math.max(0, Math.min(a.bottom, k.bottom) - Math.max(a.top, k.top));
        return Math.round((ox * oy) / (k.width * k.height) * 100);
      });
      check('laptop: kartu nama hero menutupi paling banyak 3% isi bingkai demo', tutup !== null && tutup <= 3, tutup === null ? 'kartu atau bingkai tidak ditemukan' : `${tutup}%`);
    }
    await p.close();
  }

  // 5b. warna tombol WhatsApp di halaman contoh (dulu hijau di sini)
  {
    const p = await buka(browser, 1366, 768, '/contoh/kasir');
    const hijau = await p.evaluate(() => [...document.querySelectorAll('a[href*="api.whatsapp.com"]')].filter((a) => {
      const m = getComputedStyle(a).backgroundColor.match(/\d+/g);
      if (!m) return false;
      const [r, g, b] = m.map(Number);
      return g > 100 && g > r + 40 && g > b + 20;
    }).map((a) => a.innerText.trim().slice(0, 24)));
    check('halaman contoh: tidak ada tombol WhatsApp hijau', hijau.length === 0, hijau.join(', '));
    await p.close();
  }

  // 4. menu atas di laptop sempit
  for (const [w, h] of [[910, 512], [1024, 576]]) {
    const p = await buka(browser, w, h);
    const tumpang = await p.evaluate(() => {
      const els = [...document.querySelectorAll('[class*="mainNavBar"] a, [class*="mainNavBar"] button')].filter((e) => e.getBoundingClientRect().width > 0);
      const out = [];
      for (let i = 0; i < els.length; i++) for (let j = i + 1; j < els.length; j++) {
        if (els[i].contains(els[j]) || els[j].contains(els[i])) continue;
        const a = els[i].getBoundingClientRect(); const c = els[j].getBoundingClientRect();
        const ox = Math.min(a.right, c.right) - Math.max(a.left, c.left); const oy = Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top);
        if (ox > 2 && oy > 2) out.push(`${els[i].innerText.trim().slice(0, 14)} x ${els[j].innerText.trim().slice(0, 14)}`);
      }
      return out;
    });
    check(`${w}x${h}: menu atas tidak saling menumpuk`, tumpang.length === 0, tumpang.join(', '));
    await p.close();
  }

  await browser.close();
  console.log(`\nrapi: ${gagal ? gagal + ' gagal' : 'semua lulus'}`);
  process.exit(gagal ? 1 : 0);
})();
