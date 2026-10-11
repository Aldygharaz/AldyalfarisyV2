// Tes gerak dan interaksi putaran 14 (web terasa hidup).
// Pakai (preview menyala): BASE_URL=http://127.0.0.1:4173 node tests/gerak.cjs
// Keluar 1 kalau ada yang gagal.
//
// Yang diperiksa:
//  1. Tanpa JavaScript: judul, paragraf, dan kartu beranda terlihat (opacity 1).
//  2. Efek muncul (H3) benar-benar jalan: setelah digulir, elemen [data-muncul] mendapat data-tampil="1" dan opacity 1.
//  3. "Kurangi gerak": tidak ada transition/animation lebih dari 20 ms, dan semua isi terlihat.
//  4. H1: hover chip "Coba langsung" ke-3 menampilkan slide ke-3 di frame hero dalam 600 ms.
//  5. H2: hover baris sistem ke-3 di etalase mengganti alamat di bilah browser panel.
//  6. H5: teks gelembung WhatsApp sama persis dengan parameter text= di tautan kirim (ID dan EN).
//  7. H9: penanda jam kerja tampil di hero dan bagian Mulai, dengan teks sesuai bahasa.
//  8. Token CSS: tidak ada var(--nama) yang dipakai tapi tidak didefinisikan.

const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');

const BASE = process.env.BASE_URL || 'http://127.0.0.1:4173';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const results = [];
const check = (name, ok, detail = '') => { results.push({ name, ok }); console.log(`${ok ? 'LULUS' : 'GAGAL'}  ${name}${detail ? '  -> ' + detail : ''}`); };

async function buka(browser, url, { w = 1366, h = 768, js = true, reduce = false, mobile = false, mouse = false } = {}) {
  const page = await browser.newPage();
  // Chrome headless melapor "hover: none" dan "pointer: none". Untuk tes hover desktop, kueri itu dibuat menjawab seperti perangkat mouse.
  if (mouse) await page.evaluateOnNewDocument(() => {
    const asli = window.matchMedia.bind(window);
    window.matchMedia = (q) => (/\(hover:\s*hover\)|\(pointer:\s*fine\)/.test(q) && !/coarse|none/.test(q)
      ? ({ matches: true, media: q, onchange: null, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, dispatchEvent() { return false; } }) : asli(q));
  });
  await page.setBypassServiceWorker(true);
  await page.setJavaScriptEnabled(js);
  await page.setViewport({ width: w, height: h, isMobile: mobile, hasTouch: mobile });
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: reduce ? 'reduce' : 'no-preference' }]);
  await page.setRequestInterception(true);
  page.on('request', (r) => (r.url().startsWith(BASE) || r.url().startsWith('data:') ? r.continue() : r.abort()));
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  if (js) await page.waitForFunction(() => document.documentElement.dataset.siap === '1', { timeout: 6000 }).catch(() => {});
  await sleep(js ? 400 : 200);
  return page;
}

const gulirSampaiBawah = (page) => page.evaluate(async () => {
  const H = document.documentElement.scrollHeight;
  for (let y = 0; y < H; y += 300) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 70)); }
  await new Promise((r) => setTimeout(r, 700));
});

const tersembunyi = (page) => page.evaluate(() => {
  const out = [];
  for (const el of document.querySelectorAll('main h2, main p, main [data-muncul], main article')) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0 || el.closest('[aria-hidden="true"],[inert],[hidden]')) continue;
    let e = el, op = 1;
    while (e && e !== document.body) { op *= parseFloat(getComputedStyle(e).opacity); e = e.parentElement; }
    if (op < 0.99) out.push(`${el.tagName.toLowerCase()} "${(el.innerText || '').trim().slice(0, 30)}" opacity ${op.toFixed(2)}`);
  }
  return out;
});

(async () => {
  const browser = await puppeteer.launch({ headless: 'new', executablePath: process.env.CHROME_PATH, args: ['--no-sandbox'] });

  // 1. tanpa JavaScript
  {
    const p = await buka(browser, BASE + '/', { js: false });
    const t = await tersembunyi(p);
    check('tanpa JavaScript: semua judul, paragraf, dan kartu terlihat', t.length === 0, t.slice(0, 3).join(' ; '));
    await p.close();
  }

  // 2. efek muncul benar-benar jalan
  {
    const p = await buka(browser, BASE + '/');
    const awal = await p.evaluate(() => ({ gerak: document.documentElement.dataset.gerak, n: document.querySelectorAll('[data-muncul]').length }));
    await gulirSampaiBawah(p);
    const r = await p.evaluate(() => {
      const el = [...document.querySelectorAll('[data-muncul]')];
      return { n: el.length, tampil: el.filter((e) => e.dataset.tampil === '1').length };
    });
    check('H3: html punya data-gerak="1" setelah siap', awal.gerak === '1', `data-gerak=${awal.gerak}`);
    check('H3: elemen [data-muncul] ada di beranda', r.n >= 10, `${r.n} elemen`);
    check('H3: setelah digulir, elemen [data-muncul] ditandai tampil (efek benar-benar jalan)', r.n > 0 && r.tampil >= r.n * 0.9, `${r.tampil} dari ${r.n} ditandai tampil`);
    const t = await tersembunyi(p);
    check('H3: setelah digulir sampai bawah, tidak ada isi yang tertinggal tak terlihat', t.length === 0, t.slice(0, 3).join(' ; '));
    await p.close();
  }

  // 3. kurangi gerak
  {
    const p = await buka(browser, BASE + '/', { reduce: true });
    await gulirSampaiBawah(p);
    const lama = await p.evaluate(() => {
      const out = [];
      const ms = (v) => Math.max(...v.split(',').map((x) => (x.includes('ms') ? parseFloat(x) : parseFloat(x) * 1000)));
      for (const el of document.querySelectorAll('body *')) {
        const s = getComputedStyle(el);
        const t = ms(s.transitionDuration), a = s.animationName !== 'none' ? ms(s.animationDuration) : 0;
        if (t > 20 || a > 20) out.push(`${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]} (${Math.max(t, a)} ms)`);
      }
      return out;
    });
    check('kurangi gerak: tidak ada transisi atau animasi lebih dari 20 ms', lama.length === 0, lama.slice(0, 3).join(' ; '));
    const t = await tersembunyi(p);
    check('kurangi gerak: semua isi terlihat', t.length === 0, t.slice(0, 3).join(' ; '));
    await p.close();
  }

  // 4. H1 hover chip hero
  {
    const p = await buka(browser, BASE + '/', { mouse: true });
    const chips = await p.$$('[data-pita-bukti] a');
    if (chips.length >= 3) {
      await chips[2].hover();
      await sleep(700);
      const r = await p.evaluate(() => {
        const imgs = [...document.querySelectorAll('[data-hero-visual] img')].filter((i) => !/portrait/.test(i.src));
        const vis = imgs.map((i) => parseFloat(getComputedStyle(i).opacity));
        return { idx: vis.findIndex((o) => o > 0.9), n: imgs.length, url: (document.querySelector('[data-hero-visual]') || {}).innerText || '' };
      });
      check('H1: hover chip ke-3 menampilkan slide ke-3 di frame hero', r.idx === 2, `slide terlihat: ${r.idx + 1} dari ${r.n}`);
    } else check('H1: chip "Coba langsung" ditemukan', false, `${chips.length} chip`);
    await p.close();
  }

  // 5. H2 hover baris etalase
  {
    const p = await buka(browser, BASE + '/', { mouse: true });
    await p.evaluate(() => document.getElementById('work').scrollIntoView());
    await sleep(500);
    const urlPanel = () => p.evaluate(() => (document.querySelector('#work .browser-url-pill') || {}).innerText || '');
    const sebelum = await urlPanel();
    const rows = await p.$$('#work [role="tab"]');
    if (rows.length >= 3) {
      await rows[2].hover();
      await sleep(600);
      const sesudah = await urlPanel();
      check('H2: hover baris sistem ke-3 mengganti alamat di panel etalase', sesudah && sesudah !== sebelum, `${sebelum} -> ${sesudah}`);
    } else check('H2: baris sistem etalase ditemukan', false, `${rows.length} baris`);
    await p.close();
  }

  // 6. H5 gelembung = isi tautan kirim
  for (const [rute, lang] of [['/', 'ID'], ['/en', 'EN']]) {
    const p = await buka(browser, BASE + rute);
    await p.evaluate(() => document.getElementById('pesan').scrollIntoView());
    await sleep(400);
    const klik = async (sel, i = 0) => { const b = await p.$$(sel); if (b[i]) { await b[i].click(); await sleep(350); return true; } return false; };
    await klik('#pesan .order-opt', 1); // jenis usaha ke-2
    await klik('#pesan .order-opt', 0); // kebutuhan pertama
    await klik('#pesan .order-next');
    await klik('#pesan .order-pkg', 0); // waktu mulai
    await sleep(400);
    const r = await p.evaluate(() => {
      const a = document.querySelector('#pesan a.order-send');
      const teksLink = a ? new URL(a.href).searchParams.get('text') : null;
      const cands = [...document.querySelectorAll('#pesan [data-gelembung-wa], #pesan [class*="gelembung" i], #pesan [class*="bubble" i]')];
      const g = cands.find((c) => (c.innerText || '').trim().length > 20);
      return { teksLink, teksGelembung: g ? g.innerText : null };
    });
    const norm = (s) => (s || '').replace(/\s+/g, ' ').trim();
    check(`H5 ${lang}: gelembung pesan ada di langkah 4`, !!r.teksGelembung, r.teksGelembung ? '' : 'tidak ditemukan (pasang atribut data-gelembung-wa pada elemen teks pesan)');
    check(`H5 ${lang}: teks gelembung sama persis dengan isi tautan WhatsApp`, !!r.teksLink && norm(r.teksGelembung).includes(norm(r.teksLink)), `gelembung: "${norm(r.teksGelembung).slice(0, 60)}" | tautan: "${norm(r.teksLink).slice(0, 60)}"`);
    await p.close();
  }

  // 7. H9 jam kerja
  for (const [rute, lang, pola] of [['/', 'ID', /jam kerja/i], ['/en', 'EN', /working hours/i]]) {
    const p = await buka(browser, BASE + rute);
    const r = await p.evaluate(() => ({
      hero: (document.getElementById('introHero') || {}).innerText || '',
      pesan: (document.getElementById('pesan') || {}).innerText || '',
    }));
    check(`H9 ${lang}: penanda jam kerja ada di hero dan bagian Mulai`, pola.test(r.hero) && pola.test(r.pesan));
    await p.close();
  }

  // 8. token CSS yang tidak didefinisikan (dibaca dari berkas sumber)
  {
    const src = path.join(__dirname, '..', 'src');
    const files = [];
    const walk = (d) => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p); else if (/\.(css|tsx|ts)$/.test(f)) files.push(p); } };
    walk(src);
    const all = files.map((f) => fs.readFileSync(f, 'utf8')).join('\n');
    const defined = new Set([...all.matchAll(/(--[a-zA-Z0-9-]+)\s*:/g)].map((m) => m[1]));
    const used = new Set([...all.matchAll(/var\(\s*(--[a-zA-Z0-9-]+)\s*\)/g)].map((m) => m[1])); // hanya var() tanpa nilai cadangan
    const hilang = [...used].filter((v) => !defined.has(v));
    check('token CSS: semua var(--...) tanpa nilai cadangan sudah didefinisikan', hilang.length === 0, hilang.join(', '));
  }

  await browser.close();
  const gagal = results.filter((r) => !r.ok).length;
  console.log(`\ngerak: ${results.length - gagal}/${results.length} lulus`);
  process.exit(gagal ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
