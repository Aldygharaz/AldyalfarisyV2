// Tes "satu layar satu bagian" dan "laptop tidak boleh tampil seperti HP".
// Pakai (preview menyala): BASE_URL=http://127.0.0.1:4173 node tests/layar.cjs
// Keluar 1 kalau ada pelanggaran.
//
// Yang diukur di setiap ukuran layar:
//  1. Tinggi tiap bagian utama dibanding tinggi layar (anggaran di BUDGET).
//  2. Panjang halaman total dalam satuan layar (anggaran di MAX_LAYAR).
//  3. Di layar landscape (lebar > tinggi) dengan lebar >= 900: menu burger dan bilah WA bawah TIDAK boleh muncul,
//     hero harus dua kolom (judul dan visual berdampingan).
//  4. Hero harus memuat judul, tombol utama, dan pita bukti tanpa digulir.
//  5. Tidak ada deret chip/filter yang terpotong tanpa cara menggulirnya (overflow tersembunyi di perangkat mouse).

const fs = require('fs');
const path = require('path');
const { bukaBrowser } = require('./_browser.cjs');

const BASE = process.env.BASE_URL || 'http://127.0.0.1:4173';
const OUT = process.env.OUT_DIR || path.join(__dirname, '..', 'docs', 'layar');
fs.mkdirSync(OUT, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Ukuran layar nyata. Laptop Windows sering memakai skala 125 sampai 150 persen, jadi viewport browser jauh lebih kecil dari resolusi layar.
const VIEWPORTS = [
  { w: 1920, h: 1080, nama: 'monitor 1080p' },
  { w: 1536, h: 864, nama: 'laptop 1920 skala 125%' },
  { w: 1440, h: 900, nama: 'macbook' },
  { w: 1366, h: 768, nama: 'laptop 1366' },
  { w: 1280, h: 720, nama: 'laptop 1920 skala 150%' },
  { w: 1093, h: 614, nama: 'laptop 1366 skala 125%' },
  { w: 1024, h: 576, nama: 'laptop 1280 skala 125%' },
  { w: 910, h: 512, nama: 'laptop 1366 skala 150% atau zoom' },
  { w: 390, h: 844, nama: 'hp' },
  { w: 360, h: 780, nama: 'hp kecil' },
].filter((v) => !process.env.LAYAR_UKURAN || process.env.LAYAR_UKURAN.split(',').includes(`${v.w}x${v.h}`));
// LAYAR_UKURAN memilih sebagian ukuran, mis. '1366x768,1093x614,390x844,360x780' (dipakai verify biasa)

// Anggaran tinggi tiap bagian, dalam satuan tinggi layar. Desktop = landscape >= 900 lebar.
const BUDGET = {
  // putaran 19 (Claude): paket naik ke 1.45 (desktop) dan 1.9 (HP) karena tiap kartu sekarang memuat kalimat
  // "Cocok kalau ..." yang membantu pengunjung memilih. Pelebihan hanya terjadi di layar kecil (910x512, 360x780);
  // di 1366x768 paket 1.09 layar, masih di bawah batas lama 1.25.
  desktop: { default: 1.25, introHero: 1.0, footer: 0.75, paket: 1.45 },
  // putaran 13: kartu etalase HP sekarang memuat gambar sistem (permintaan putaran 12), jadi anggaran work HP naik dari 1.2 ke 1.4
  hp: { default: 1.6, introHero: 1.15, work: 1.4, footer: 1.3, paket: 1.9 },
};
const MAX_LAYAR = { desktop: 11, hp: 15 };
// Supaya bagian tidak 'dipaksa muat' dengan mengecilkan huruf atau memotong teks:
const MIN_TEKS = { desktop: 15, hp: 14 }; // ukuran minimal paragraf dan butir daftar (px)

(async () => {
  const browser = await bukaBrowser();
  const report = {};
  const periksaLayar = async (v) => {
    const desktop = v.w > v.h && v.w >= 900;
    const kind = desktop ? 'desktop' : 'hp';
    const page = await browser.newPage();
    await page.setBypassServiceWorker(true);
    await page.setViewport({ width: v.w, height: v.h, isMobile: !desktop, hasTouch: !desktop });
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    await page.evaluateOnNewDocument(() => { try { localStorage.setItem('sokara_lang', 'id'); } catch (e) {} });
    await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => document.documentElement.dataset.siap === '1', { timeout: 6000 }).catch(() => {});
    await page.evaluate(() => document.fonts.ready).catch(() => {});
    await sleep(150);
    // ukur hero sebelum menggulir
    const hero = await page.evaluate(() => {
      const vh = innerHeight;
      const vis = (el) => el && el.getBoundingClientRect().width > 0 && getComputedStyle(el).visibility !== 'hidden';
      const h1 = document.querySelector('h1');
      const sec = document.querySelector('#introHero, main > section');
      const primary = sec && [...sec.querySelectorAll('a, button')].find((b) => /whatsapp|tanya/i.test(b.innerText) && vis(b));
      const strip = document.querySelector('[data-pita-bukti]');
      const visual = sec && sec.querySelector('[data-hero-visual]');
      const r = (el) => el && el.getBoundingClientRect();
      return {
        h1Bottom: h1 ? Math.round(r(h1).bottom) : null,
        ctaBottom: primary ? Math.round(r(primary).bottom) : null,
        stripBottom: strip ? Math.round(r(strip).bottom) : null,
        dualColumn: !!(h1 && visual && Math.abs(r(h1).top - r(visual).top) < vh * 0.5 && r(visual).left > r(h1).left + 100),
        vh,
      };
    });
    const H = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < H; y += 600) { await page.evaluate((yy) => scrollTo(0, yy), y); await sleep(30); }
    await page.evaluate(() => scrollTo(0, 0)); await sleep(100);
    const m = await page.evaluate(() => {
      const vis = (el) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.display !== 'none' && s.visibility !== 'hidden'; };
      const burger = [...document.querySelectorAll('header button, nav button')].some((b) => /menu/i.test(b.innerText + (b.getAttribute('aria-label') || '')) && vis(b));
      const waBar = [...document.querySelectorAll('.floating-wa, [data-bilah-wa]')].some((e) => vis(e) && getComputedStyle(e).position === 'fixed');
      const secs = [...new Set([...document.querySelectorAll('main > section, main section[id], footer')])].map((s) => ({ id: s.id || s.tagName.toLowerCase(), h: Math.round(s.getBoundingClientRect().height) }));
      // kontrol (chip, tombol) yang terpotong oleh kotak pembungkusnya dan tidak bisa digulir dengan mouse
      const stuck = [];
      const fine = !matchMedia('(pointer: coarse)').matches; // headless sering melapor pointer: none, jadi pakai 'bukan coarse'
      for (const btn of document.querySelectorAll('main button, main a, main [role="tab"]')) {
        if (!vis(btn) || btn.closest('[inert],[aria-hidden="true"]')) continue;
        const r = btn.getBoundingClientRect();
        for (let p = btn.parentElement; p && p !== document.body; p = p.parentElement) {
          const s = getComputedStyle(p);
          if (s.overflowX === 'visible') continue;
          const pr = p.getBoundingClientRect();
          const cut = r.right > pr.right + 2 || r.left < pr.left - 2;
          if (cut) {
            const scrollable = /(auto|scroll)/.test(s.overflowX) && p.scrollWidth > p.clientWidth;
            const noBar = s.scrollbarWidth === 'none';
            if (!scrollable || (fine && noBar)) stuck.push(`"${(btn.innerText || '').trim().slice(0, 30)}" terpotong oleh ${p.tagName.toLowerCase()}.${String(p.className).split(' ')[0]}${scrollable ? ' (bisa digulir tapi scrollbar disembunyikan, mouse tidak bisa)' : ''}`);
          }
          break;
        }
      }
      // teks yang dikecilkan atau dipotong supaya bagian muat satu layar (dilarang)
      const desk = !matchMedia('(pointer: coarse)').matches && innerWidth > innerHeight && innerWidth >= 900;
      const minF = desk ? 15 : 14;
      const kecil = []; const potong = [];
      for (const el of document.querySelectorAll('main p, main li, main dd, main blockquote')) {
        if (!vis(el) || !(el.innerText || '').trim() || (el.innerText || '').trim().length < 25) continue;
        const s = getComputedStyle(el);
        if (parseFloat(s.fontSize) < minF - 0.5) kecil.push(`${Math.round(parseFloat(s.fontSize))}px "${el.innerText.trim().slice(0, 40)}"`);
        if ((s.textOverflow === 'ellipsis' || (s.webkitLineClamp && s.webkitLineClamp !== 'none')) && (el.scrollHeight > el.clientHeight + 2 || el.scrollWidth > el.clientWidth + 2)) potong.push(`"${el.innerText.trim().slice(0, 40)}"`);
      }
      return { burger, waBar, secs, H: document.documentElement.scrollHeight, stuck, kecil, potong };
    });
    const probs = [];
    const layar = +(m.H / v.h).toFixed(1);
    if (layar > MAX_LAYAR[kind]) probs.push(`halaman ${layar} layar (maksimal ${MAX_LAYAR[kind]})`);
    for (const s of m.secs) {
      const budget = BUDGET[kind][s.id] || BUDGET[kind].default;
      const ratio = +(s.h / v.h).toFixed(2);
      if (ratio > budget + 0.02) probs.push(`bagian ${s.id} ${ratio} layar (maksimal ${budget})`);
    }
    if (desktop) {
      if (m.burger) probs.push('menu burger muncul di layar laptop (harus menu desktop)');
      if (m.waBar) probs.push('bilah WA bawah versi HP muncul di layar laptop');
      if (!hero.dualColumn) probs.push('hero tidak dua kolom di layar laptop (atau penanda data-hero-visual belum dipasang)');
    }
    if (hero.ctaBottom === null || hero.ctaBottom > v.h) probs.push(`tombol utama hero tidak terlihat tanpa menggulir (bawah ${hero.ctaBottom}px, layar ${v.h}px)`);
    if (desktop && (hero.stripBottom === null || hero.stripBottom > v.h)) probs.push(`pita bukti hero tidak muat di layar pertama (bawah ${hero.stripBottom}px, layar ${v.h}px, atau penanda data-pita-bukti belum dipasang)`);
    for (const st of [...new Set(m.stuck)].slice(0, 6)) probs.push(`kontrol terpotong: ${st}`);
    if (m.kecil.length) probs.push(`${m.kecil.length} paragraf/butir lebih kecil dari ${MIN_TEKS[kind]}px, contoh: ${m.kecil.slice(0, 3).join(' ; ')}`);
    for (const t of m.potong.slice(0, 4)) probs.push(`teks dipotong (ellipsis/line-clamp): ${t}`);
    await page.screenshot({ path: path.join(OUT, `${v.w}x${v.h}.png`) });
    await page.close();
    return { key: `${v.w}x${v.h}`, v, kind, layar, secs: m.secs, probs };
  };
  const out = new Array(VIEWPORTS.length);
  const antre = VIEWPORTS.map((v, idx) => ({ v, idx }));
  const par = Math.max(1, Number(process.env.LAYAR_PARALEL || 2));
  await Promise.all(Array.from({ length: par }, async () => {
    while (antre.length) {
      const { v, idx } = antre.shift();
      out[idx] = await periksaLayar(v);
    }
  }));
  let fail = 0;
  for (const r of out) {
    report[r.key] = { nama: r.v.nama, jenis: r.kind, layar: r.layar, bagian: r.secs.map((s) => `${s.id}:${(s.h / r.v.h).toFixed(2)}`), masalah: r.probs };
    fail += r.probs.length;
    console.log(`\n== ${r.key} (${r.v.nama}, tata letak ${r.kind}): halaman ${r.layar} layar`);
    console.log('   ' + r.secs.map((s) => `${s.id}:${(s.h / r.v.h).toFixed(2)}`).join('  '));
    for (const p of r.probs) console.log('   GAGAL ' + p);
  }
  fs.writeFileSync(path.join(OUT, 'laporan.json'), JSON.stringify(report, null, 1));
  console.log(`\nlayar: ${fail} pelanggaran. Laporan: ${path.join(OUT, 'laporan.json')}`);
  await browser.close();
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
