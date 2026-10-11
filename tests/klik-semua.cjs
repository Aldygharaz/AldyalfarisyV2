// Tes "klik semua": tombol dan tautan yang terlihat diklik, lalu dicek apakah ada reaksi nyata.
// Ini yang menangkap "tombol tidak berfungsi" yang lolos dari tes biasa.
// Putaran 12: halaman dimuat sekali per rute dan lebar layar (dimuat ulang hanya kalau klik memindahkan halaman,
// mengganti bahasa, atau membuka dialog yang tidak mau tertutup). Kontrol kembar diuji yang pertama dan terakhir saja.
// Tautan keluar tetap diperiksa semua (atributnya saja, tanpa diklik). Target: mode cepat di bawah 60 detik.
//
// Pakai (preview harus menyala): BASE_URL=http://127.0.0.1:4173 node tests/klik-semua.cjs
// Opsi: KLIK_KETAT=1, KLIK_ROUTES, KLIK_WIDTHS, OUT_DIR
// Keluar 1 kalau ada kontrol mati, tautan ke halaman 404, nomor WA salah, atau error JavaScript.
//
// Reaksi yang dihitung SAH: pindah URL, gulir halaman, dialog terbuka/tertutup, aria-expanded/selected/pressed/checked
// berubah, isi teks berubah, tab baru terbuka. Perubahan kelas/style saja TIDAK dihitung sebagai reaksi.

const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');

const BASE = process.env.BASE_URL || 'http://127.0.0.1:4173';
const OUT = process.env.OUT_DIR || path.join(__dirname, '..', 'docs', 'klik-semua');
// Mode cepat (bawaan): beranda di 1366 dan 390, plus /contoh/kasir di 1366.
// Mode ketat (KLIK_KETAT=1): beranda, /contoh/kasir, dan /en, masing-masing di 1366 dan 390.
// KLIK_ROUTES dan KLIK_WIDTHS tetap bisa dipakai untuk memilih sendiri.
const KETAT = process.env.KLIK_KETAT === '1';
const PASANGAN = (process.env.KLIK_ROUTES || process.env.KLIK_WIDTHS)
  ? (process.env.KLIK_ROUTES || '/').split(',').flatMap((r) => (process.env.KLIK_WIDTHS || '1366,390').split(',').map((w) => [r, Number(w)]))
  : KETAT
    ? ['/', '/contoh/kasir', '/en'].flatMap((r) => [[r, 1366], [r, 390]])
    : [['/', 1366], ['/', 390], ['/contoh/kasir', 1366]];
const WA_NUMBER = '6281410538887';
const log_siap = {};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const T = (pr, ms, tag) => Promise.race([pr, sleep(ms).then(() => { throw new Error(tag); })]);
fs.mkdirSync(OUT, { recursive: true });

function findChrome() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  for (const p of ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/usr/bin/chromium']) if (fs.existsSync(p)) return p;
  return undefined;
}

async function newPage(browser, w, log) {
  const page = await browser.newPage();
  await page.setBypassServiceWorker(true);
  const mobile = w < 768;
  await page.setViewport({ width: w, height: mobile ? 844 : 900, isMobile: mobile, hasTouch: mobile });
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
  await page.evaluateOnNewDocument(() => {
    window.__opened = [];
    window.open = (u) => { window.__opened.push(String(u)); return null; };
  });
  await page.setRequestInterception(true);
  page.on('request', (r) => { const u = r.url(); if (u.startsWith(BASE) || u.startsWith('data:') || u.startsWith('blob:')) r.continue(); else { log.ext.push(u); r.abort(); } });
  page.on('popup', (pp) => { log.ext.push('tab:' + pp.url()); pp.close().catch(() => {}); });
  page.on('dialog', (d) => d.dismiss().catch(() => {}));
  page.on('pageerror', (e) => log.js.push(String(e.message || e).slice(0, 200)));
  page.on('console', (m) => { if (m.type() === 'error') log.js.push('console: ' + m.text().slice(0, 200)); });
  return page;
}

async function prime(page, url, log = {}) {
  // bersihkan pilihan bahasa/segmen yang tersimpan dari klik sebelumnya supaya setiap klik mulai dari keadaan sama
  await page.evaluate(() => { try { localStorage.clear(); sessionStorage.clear(); } catch (e) {} }).catch(() => {});
  await T(page.goto(url, { waitUntil: 'domcontentloaded', timeout: 25000 }), 27000, 'goto-timeout');
  await page.waitForFunction(() => document.readyState === 'complete', { timeout: 20000 }).catch(() => {});
  // Kontrak dengan aplikasi: setelah hidrasi React dan bagian lazy selesai, aplikasi memasang <html data-siap="1">.
  // Tanpa ini tes bisa mengklik HTML prerender yang belum hidup (dan pengunjung asli juga mengalami itu).
  await page.waitForFunction(() => document.documentElement.dataset.siap === '1', { timeout: 4000 }).catch(() => { log.siap = (log.siap || 0) + 1; });
  await sleep(250);
  await page.evaluate(async () => { const H = document.documentElement.scrollHeight; for (let y = 0; y < H; y += 800) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 25)); } scrollTo(0, 0); });
  // tunggu bagian lazy selesai dirender (jumlah section stabil)
  let last = -1;
  for (let k = 0; k < 10; k++) { const n = await page.evaluate(() => document.querySelectorAll('section, footer').length); if (n === last) break; last = n; await sleep(200); }
}

const listControls = (page) => page.evaluate(() => {
  const vis = (el) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 2 && r.height > 2 && s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > 0.05 && !el.closest('[inert],[aria-hidden="true"]'); };
  const out = []; let i = 0;
  for (const el of document.querySelectorAll('button, a[href], [role="button"], [role="tab"], summary')) {
    if (!vis(el)) continue;
    if (el.matches('.skip-link, [href="#main"]') && el.getBoundingClientRect().top < 0) continue;
    el.setAttribute('data-klik', String(i));
    const r = el.getBoundingClientRect();
    out.push({
      i: i++, text: (el.innerText || el.textContent || el.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 60),
      href: el.getAttribute('href'), target: el.getAttribute('target'), y: Math.round(r.top + scrollY),
      active: el.matches('[aria-current="true"],[aria-current="page"],[aria-selected="true"],[aria-pressed="true"],[aria-checked="true"],[data-active="true"]') || /(^|[\s_-])(is-active|active|current|selected|on)([\s_-]|$)/i.test(String(el.className)),
      disabled: el.matches(':disabled,[aria-disabled="true"]'),
      tag: el.getAttribute('role') || el.tagName.toLowerCase(),
      wadah: String((el.parentElement || {}).className || '').split(' ')[0].replace(/_[a-z0-9]{5}_\d+$/i, ''),
      sec: (el.closest('section[id]') || {}).id || (el.closest('footer') ? 'footer' : el.closest('header, nav') ? 'nav' : ''),
    });
  }
  return out;
});

const snap = (page) => page.evaluate(() => ({
  url: location.href, y: Math.round(scrollY), opened: window.__opened.length, lang: document.documentElement.lang,
  dialogs: [...document.querySelectorAll('[role=dialog],dialog[open],[aria-modal=true]')].filter((d) => d.getBoundingClientRect().height > 0).length,
  aria: [...document.querySelectorAll('[aria-expanded="true"],[aria-pressed="true"],[aria-selected="true"],[aria-checked="true"],details[open]')].length,
  text: (() => { let h = 0; const s = document.body.innerText; for (let k = 0; k < s.length; k++) h = (h * 31 + s.charCodeAt(k)) | 0; return h + ':' + s.length; })(),
  is404: /^404$|tidak ditemukan|does not exist/i.test((document.querySelector('h1') || {}).innerText || ''),
}));

// Kunci kelompok: kontrol dengan pola sama (mis. 7 tautan demo di footer, 6 chip jenis usaha) cukup diuji yang pertama dan terakhir.
const kelompok = (c) => `${c.sec}|${c.tag}|${c.wadah}|${c.href ? c.href.replace(/[?#].*$/, '').replace(/\/[^/]+$/, '/*') : 'tombol'}`;

async function tungguReaksi(page, before) {
  // tunggu sampai ada perubahan, paling lama 600 ms (ganti jeda tetap 900 ms)
  const t0 = Date.now();
  let after = before;
  while (Date.now() - t0 < 600) {
    await sleep(100);
    try { after = await T(snap(page), 3000, 'snap'); } catch (e) { return { url: page.url(), y: before.y, opened: 0, dialogs: 0, aria: 0, text: 0, lang: before.lang, is404: false }; }
    if (after.url !== before.url || after.opened !== before.opened || after.dialogs !== before.dialogs || after.aria !== before.aria || after.text !== before.text || Math.abs(after.y - before.y) > 40) {
      await sleep(150);
      try { after = await T(snap(page), 3000, 'snap'); } catch (e) {}
      break;
    }
  }
  return after;
}

async function job(browser, route, w) {
  const log = { ext: [], js: [] };
  let page = await newPage(browser, w, log);
  const url = BASE + route;
  await prime(page, url, log);
  const controls = await listControls(page);
  // pilih yang diuji: semua tautan keluar (cukup cek atribut), dan dari kontrol lain hanya yang pertama dan terakhir per kelompok
  const grup = new Map();
  for (const c of controls) { const k = kelompok(c); if (!grup.has(k)) grup.set(k, []); grup.get(k).push(c); }
  const dipilih = new Set();
  for (const list of grup.values()) { dipilih.add(list[0]); dipilih.add(list[list.length - 1]); }
  const res = [];
  let perluMuat = false;
  for (const c of controls) {
    const r = { ...c };
    try {
      if (c.href && /^(https?:)?\/\//.test(c.href) && !c.href.startsWith(BASE)) {
        if (c.target !== '_blank') r.masalah = 'tautan eksternal tanpa target="_blank"';
        if (/whatsapp|wa\.me/.test(c.href) && !c.href.includes(WA_NUMBER)) r.masalah = `NOMOR WA SALAH: ${c.href.slice(0, 80)}`;
        r.hasil = 'eksternal'; res.push(r); continue;
      }
      if (c.href && /^(mailto|tel):/.test(c.href)) { r.hasil = 'mailto/tel'; res.push(r); continue; }
      if (c.disabled) { r.hasil = 'nonaktif'; res.push(r); continue; }
      if (!dipilih.has(c)) { r.hasil = 'diwakili-kelompok'; res.push(r); continue; }
      if (perluMuat) { await prime(page, url, log); perluMuat = false; }
      let again = await listControls(page);
      const cari = (list) => list.find((x) => x.text === c.text && x.href === c.href && Math.abs(x.y - c.y) < 300) || list.find((x) => x.text === c.text && x.href === c.href);
      let m = cari(again);
      if (!m) { await prime(page, url, log); again = await listControls(page); m = cari(again); }
      if (!m) { r.hasil = 'hilang-setelah-muat-ulang'; res.push(r); continue; }
      const el = await page.$(`[data-klik="${m.i}"]`);
      await el.evaluate((e) => e.scrollIntoView({ block: 'center' }));
      await sleep(120);
      const covered = await el.evaluate((e) => { const b = e.getBoundingClientRect(); const t = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); return !t || e.contains(t) || t.contains(e) ? null : `${t.tagName.toLowerCase()}.${String(t.className).split(' ')[0]} "${(t.innerText || '').trim().slice(0, 30)}"`; });
      const before = await T(snap(page), 5000, 'snap');
      log.ext.length = 0;
      await T(el.click({ delay: 15 }), 5000, 'click-timeout').catch((e) => { r.err = e.message; });
      const after = await tungguReaksi(page, before);
      const ch = [];
      if (after.url !== before.url) ch.push('pindah:' + after.url.replace(BASE, ''));
      if (Math.abs(after.y - before.y) > 40) ch.push('gulir');
      if (after.opened > before.opened || log.ext.length) ch.push('tab-baru');
      if (after.dialogs !== before.dialogs) ch.push('dialog');
      if (after.aria !== before.aria) ch.push('status');
      if (after.text !== before.text) ch.push('isi');
      r.hasil = ch.join(',') || 'TIDAK-ADA-REAKSI';
      if (after.is404 && !before.is404) r.masalah = `MEMBUKA HALAMAN 404 (${after.url.replace(BASE, '')})`;
      else if (r.err && !ch.length) r.masalah = `KLIK GAGAL (${r.err})`;
      else if (!ch.length && !m.active && !(c.href && (c.href === route || c.href === route + '/'))) r.masalah = covered ? `TOMBOL MATI (tertutup oleh ${covered})` : 'TOMBOL MATI';
      // muat ulang hanya kalau perlu: pindah halaman, bahasa berganti, atau dialog tidak mau tertutup
      if (after.url.replace(/#.*$/, '') !== url.replace(/#.*$/, '') || after.lang !== before.lang) perluMuat = true;
      else if (after.dialogs > 0) {
        await page.keyboard.press('Escape'); await sleep(200);
        const d = await page.evaluate(() => [...document.querySelectorAll('[role=dialog],dialog[open],[aria-modal=true]')].filter((x) => x.getBoundingClientRect().height > 0).length).catch(() => 1);
        if (d > 0) perluMuat = true;
      }
    } catch (e) {
      r.hasil = 'error-skrip'; r.err = e.message.slice(0, 80);
      try { await page.close(); } catch (e2) {}
      page = await newPage(browser, w, log);
      perluMuat = true;
    }
    res.push(r);
  }
  try { await page.close(); } catch (e) {}
  log_siap[`${route}@${w}`] = log.siap || 0;
  return { route, w, res, js: [...new Set(log.js)] };
}

(async () => {
  const t0 = Date.now();
  // beberapa browser berjalan bersamaan (KLIK_PARALEL, bawaan 2) (bukan 3 tab di satu browser: tab di latar belakang tidak menerima klik mouse dengan benar)
  const antre = [...PASANGAN];
  const results = [];
  const nPar = Math.max(1, Math.min(Number(process.env.KLIK_PARALEL || 2), antre.length));
  await Promise.all(Array.from({ length: nPar }, async () => {
    const browser = await puppeteer.launch({ executablePath: findChrome(), headless: 'new', args: ['--no-sandbox'] });
    while (antre.length) { const [r, w] = antre.shift(); results.push(await job(browser, r, w)); }
    await browser.close();
  }));
  results.sort((x, y) => PASANGAN.findIndex(([r, w]) => r === x.route && w === x.w) - PASANGAN.findIndex(([r, w]) => r === y.route && w === y.w));
  let fail = 0;
  const report = {};
  for (const { route, w, res, js } of results) {
    const bad = res.filter((x) => x.masalah);
    fail += bad.length + js.length;
    report[`${route}@${w}`] = { kontrol: res.length, masalah: bad, js, semua: res };
    console.log(`\n== ${route}@${w}: ${res.length} kontrol (${res.filter((x) => x.hasil !== 'diwakili-kelompok').length} diuji langsung), ${bad.length} bermasalah, ${js.length} error JS`);
    if (log_siap[`${route}@${w}`]) console.log(`  CATATAN: <html data-siap="1"> tidak muncul dalam 4 detik pada ${log_siap[`${route}@${w}`]} kali muat. Pasang penanda ini setelah hidrasi (lihat master plan 8, R6).`);
    for (const b of bad) console.log(`  GAGAL [${b.sec}] "${b.text}" ${b.href ? '(' + b.href.slice(0, 60) + ')' : ''} -> ${b.masalah}`);
    for (const j of js) console.log(`  JS    ${j}`);
  }
  fs.writeFileSync(path.join(OUT, 'laporan.json'), JSON.stringify(report, null, 1));
  console.log(`\nklik-semua: ${fail} masalah, ${((Date.now() - t0) / 1000).toFixed(0)} detik. Laporan: ${path.join(OUT, 'laporan.json')}`);
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
