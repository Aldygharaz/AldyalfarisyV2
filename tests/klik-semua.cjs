// Tes "klik semua": setiap tombol dan tautan yang terlihat diklik satu per satu (halaman dimuat ulang tiap klik),
// lalu dicek apakah ada reaksi nyata. Ini yang menangkap "tombol tidak berfungsi" yang lolos dari tes biasa.
//
// Pakai (preview harus menyala): BASE_URL=http://127.0.0.1:4173 node tests/klik-semua.cjs
// Opsi: KLIK_ROUTES (default '/,/contoh/kasir,/en'), KLIK_WIDTHS (default '1440,390'), OUT_DIR
// Keluar 1 kalau ada kontrol mati, tautan ke halaman 404, nomor WA salah, atau error JavaScript.
//
// Reaksi yang dihitung SAH: pindah URL, gulir halaman, dialog terbuka/tertutup, aria-expanded/selected/pressed/checked
// berubah, isi teks berubah, tab baru terbuka. Perubahan kelas/style saja TIDAK dihitung sebagai reaksi.

const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');

const BASE = process.env.BASE_URL || 'http://127.0.0.1:4173';
const OUT = process.env.OUT_DIR || path.join(__dirname, '..', 'docs', 'klik-semua');
const ROUTES = (process.env.KLIK_ROUTES || '/,/contoh/kasir,/en').split(',');
const WIDTHS = (process.env.KLIK_WIDTHS || '1440,390').split(',').map(Number);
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
  await sleep(200);
  await page.evaluate(async () => { const H = document.documentElement.scrollHeight; for (let y = 0; y < H; y += 800) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 20)); } scrollTo(0, 0); });
  // tunggu bagian lazy selesai dirender (jumlah section stabil)
  let last = -1;
  for (let k = 0; k < 10; k++) { const n = await page.evaluate(() => document.querySelectorAll('section, footer').length); if (n === last) break; last = n; await sleep(100); }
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
      sec: (el.closest('section[id]') || {}).id || (el.closest('footer') ? 'footer' : el.closest('header, nav') ? 'nav' : ''),
    });
  }
  return out;
});

const snap = (page) => page.evaluate(() => ({
  url: location.href, y: Math.round(scrollY), opened: window.__opened.length,
  dialogs: [...document.querySelectorAll('[role=dialog],dialog[open],[aria-modal=true]')].filter((d) => d.getBoundingClientRect().height > 0).length,
  aria: [...document.querySelectorAll('[aria-expanded="true"],[aria-pressed="true"],[aria-selected="true"],[aria-checked="true"],details[open]')].length,
  text: (() => { let h = 0; const s = document.body.innerText; for (let k = 0; k < s.length; k += 5) h = (h * 31 + s.charCodeAt(k)) | 0; return h; })(),
  is404: /^404$|tidak ditemukan|does not exist/i.test((document.querySelector('h1') || {}).innerText || ''),
}));

async function job(browser, route, w) {
  const log = { ext: [], js: [] };
  let page = await newPage(browser, w, log);
  const url = BASE + route;
  await prime(page, url, log);
  const controls = await listControls(page);
  const res = [];
  for (const c of controls) {
    const r = { ...c };
    try {
      // Tautan eksternal dan mailto: cukup diperiksa atributnya, tidak diklik
      if (c.href && /^(https?:)?\/\//.test(c.href) && !c.href.startsWith(BASE)) {
        if (c.target !== '_blank') r.masalah = 'tautan eksternal tanpa target="_blank"';
        if (/whatsapp|wa\.me/.test(c.href) && !c.href.includes(WA_NUMBER)) r.masalah = `NOMOR WA SALAH: ${c.href.slice(0, 80)}`;
        r.hasil = 'eksternal'; res.push(r); continue;
      }
      if (c.href && /^(mailto|tel):/.test(c.href)) { r.hasil = 'mailto/tel'; res.push(r); continue; }
      if (c.disabled) { r.hasil = 'nonaktif'; res.push(r); continue; }
      await prime(page, url, log);
      const again = await listControls(page);
      const m = again.find((x) => x.text === c.text && x.href === c.href && Math.abs(x.y - c.y) < 300) || again.find((x) => x.text === c.text && x.href === c.href);
      if (!m) { r.hasil = 'hilang-setelah-muat-ulang'; res.push(r); continue; }
      const el = await page.$(`[data-klik="${m.i}"]`);
      await el.evaluate((e) => e.scrollIntoView({ block: 'center' }));
      await sleep(300);
      const covered = await el.evaluate((e) => { const b = e.getBoundingClientRect(); const t = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); return !t || e.contains(t) || t.contains(e) ? null : `${t.tagName.toLowerCase()}.${String(t.className).split(' ')[0]} "${(t.innerText || '').trim().slice(0, 30)}"`; });
      const before = await T(snap(page), 5000, 'snap');
      log.ext.length = 0;
      await T(el.click({ delay: 15 }), 5000, 'click-timeout').catch((e) => { r.err = e.message; });
      await sleep(900);
      let after; try { after = await T(snap(page), 5000, 'snap'); } catch (e) { after = { url: page.url(), y: before.y, opened: 0, dialogs: 0, aria: 0, text: 0, is404: false }; }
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
      else if (!ch.length && !c.active && !(c.href && (c.href === route || c.href === route + '/'))) r.masalah = covered ? `TOMBOL MATI (tertutup oleh ${covered})` : 'TOMBOL MATI';
    } catch (e) {
      r.hasil = 'error-skrip'; r.err = e.message.slice(0, 80);
      try { await page.close(); } catch (e2) {}
      page = await newPage(browser, w, log);
    }
    res.push(r);
  }
  try { await page.close(); } catch (e) {}
  log_siap[`${route}@${w}`] = log.siap || 0;
  return { route, w, res, js: [...new Set(log.js)] };
}

(async () => {
  const browser = await puppeteer.launch({ executablePath: findChrome(), headless: 'new', args: ['--no-sandbox'] });
  // dijalankan berurutan supaya hasil tidak dipengaruhi beban mesin
  const results = [];
  for (const r of ROUTES) {
    for (const w of WIDTHS) {
      console.log(`Menguji ${r}@${w}...`);
      const item = await job(browser, r, w);
      results.push(item);
      const bad = item.res.filter((x) => x.masalah);
      console.log(`Selesai ${r}@${w}: ${item.res.length} kontrol, ${bad.length} bermasalah, ${item.js.length} error JS`);
    }
  }
  let fail = 0;
  const report = {};
  for (const { route, w, res, js } of results) {
    const bad = res.filter((x) => x.masalah);
    fail += bad.length + js.length;
    report[`${route}@${w}`] = { kontrol: res.length, masalah: bad, js, semua: res };
    console.log(`\n== ${route}@${w}: ${res.length} kontrol, ${bad.length} bermasalah, ${js.length} error JS`);
    if (log_siap[`${route}@${w}`]) console.log(`  CATATAN: <html data-siap="1"> tidak muncul dalam 4 detik pada ${log_siap[`${route}@${w}`]} kali muat. Pasang penanda ini setelah hidrasi (lihat master plan 8, R6).`);
    for (const b of bad) console.log(`  GAGAL [${b.sec}] "${b.text}" ${b.href ? '(' + b.href.slice(0, 60) + ')' : ''} -> ${b.masalah}`);
    for (const j of js) console.log(`  JS    ${j}`);
  }
  fs.writeFileSync(path.join(OUT, 'laporan.json'), JSON.stringify(report, null, 1));
  console.log(`\nklik-semua: ${fail} masalah. Laporan: ${path.join(OUT, 'laporan.json')}`);
  await browser.close();
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
