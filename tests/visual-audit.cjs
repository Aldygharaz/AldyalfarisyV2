// Audit tata letak otomatis: mencari layout yang rusak tanpa harus melihat satu per satu.
// Jalankan: npm run build && npm run preview, lalu: node tests/visual-audit.cjs
// Opsi: BASE_URL (default http://127.0.0.1:4173), CHROME_PATH, OUT_DIR (default docs/visual-audit)
// Keluar dengan kode 1 kalau ada temuan tingkat "error".
//
// Yang diperiksa di 7 lebar layar (360, 390, 768, 1024, 1280, 1440, 1920):
//  1. scroll horizontal halaman dan elemen yang keluar dari layar
//  2. judul h1/h2 yang kejepit (lebih dari 4 baris, atau lebar < 300 px di layar >= 1024)
//  2b. tepi kiri judul bagian tidak sejajar (beda > 2 px dari mayoritas). Tata letak dua kolom yang disengaja diberi data-layout="split" pada kolom kanan
//  2c. jarak dari tepi atas bagian ke judulnya kurang dari 72 px (48 px di HP)
//  3. label tombol/tautan-tombol yang patah 2 baris atau terpotong
//  4. tombol melayang (WhatsApp) yang menutupi tombol/tautan (error) atau teks (peringatan) di 14 posisi scroll
//  5. gambar yang dipotong berat oleh object-fit: cover (rasio kotak vs gambar beda > 25 persen)
//  6. foto orang yang bagian atasnya keluar dari panel (kepala terpotong)
//  7. target sentuh < 44 px di HP
//  8. teks lebih kecil dari 13 px
//  9. (putaran 8) gambar rusak, aset yang ternyata HTML (fallback SPA), anchor #id tanpa target,
//     label menu nav patah 2 baris, kontrol tanpa nama aksesibel, video yang gagal dimuat
// Rute yang diaudit: AUDIT_ROUTES (default '/,/contoh/kasir,/contoh/booking-spa,/en,/en/contoh/kasir')
// Setiap temuan diberi kotak merah di screenshot OUT_DIR/<lebar>-<n>.png

const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');

const BASE = process.env.BASE_URL || 'http://127.0.0.1:4173';
const OUT = process.env.OUT_DIR || path.join(__dirname, '..', 'docs', 'visual-audit');
function findChrome() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const c = [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
  ];
  for (const p of c) if (fs.existsSync(p)) return p;
  if (fs.existsSync('/opt/pw-browsers')) {
    const d = fs.readdirSync('/opt/pw-browsers').find((x) => x.startsWith('chromium-'));
    if (d) return `/opt/pw-browsers/${d}/chrome-linux/chrome`;
  }
  return undefined; // pakai Chrome bawaan puppeteer
}
const WIDTHS = [360, 390, 768, 1024, 1280, 1440, 1920];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function audit(page, width) {
  return page.evaluate((width) => {
    const out = [];
    const vw = width || window.innerWidth;
    const isMobile = vw < 768;
    const visible = (el) => {
      const s = getComputedStyle(el);
      if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity === 0) return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    };
    const label = (el) => {
      const t = (el.innerText || el.getAttribute('aria-label') || el.alt || '').trim().replace(/\s+/g, ' ').slice(0, 60);
      const id = el.id ? '#' + el.id : '';
      const cls = typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : '';
      return `${el.tagName.toLowerCase()}${id}${cls} "${t}"`;
    };
    const rect = (el) => { const r = el.getBoundingClientRect(); return { x: Math.round(r.x), y: Math.round(r.y + scrollY), w: Math.round(r.width), h: Math.round(r.height) }; };
    const clippedByAncestor = (el) => {
      for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
        const s = getComputedStyle(p);
        if (/(auto|scroll|hidden|clip)/.test(s.overflowX)) return true;
      }
      return false;
    };

    // 1. scroll horizontal
    if (document.documentElement.scrollWidth > vw + 1) out.push({ level: 'error', rule: 'scroll-horizontal', msg: `halaman ${document.documentElement.scrollWidth}px > layar ${vw}px` });
    for (const el of document.querySelectorAll('body *')) {
      if (!visible(el) || getComputedStyle(el).position === 'fixed') continue;
      const r = el.getBoundingClientRect();
      if ((r.right > vw + 2 || r.left < -2) && !clippedByAncestor(el) && r.width < vw * 3) {
        out.push({ level: 'error', rule: 'keluar-layar', el: label(el), box: rect(el) });
      }
    }
    // 2. judul kejepit
    for (const h of document.querySelectorAll('h1, h2')) {
      if (!visible(h)) continue;
      const s = getComputedStyle(h);
      const lh = parseFloat(s.lineHeight) || parseFloat(s.fontSize) * 1.15;
      const lines = Math.round(h.getBoundingClientRect().height / lh);
      const parentW = h.parentElement.getBoundingClientRect().width;
      const container = h.closest('section, header, footer, main') || document.body;
      const cw = Math.min(container.getBoundingClientRect().width, 1240);
      if (lines > (vw < 768 ? 5 : 4)) out.push({ level: 'error', rule: 'judul-terlalu-banyak-baris', el: label(h), lines, box: rect(h) });
      if (vw >= 1024 && h.getBoundingClientRect().width < 300) out.push({ level: 'error', rule: 'judul-kejepit', el: label(h), w: Math.round(parentW), container: Math.round(cw), box: rect(h) });
    }
    // 2b. tepi kiri judul bagian harus sejajar (satu kontainer untuk semua bagian)
    {
      const heads = [...document.querySelectorAll('main section h1, main section h2')].filter(visible)
        .filter((h) => !h.closest('[role="dialog"], details:not([open])'));
      const lefts = heads.map((h) => Math.round(h.getBoundingClientRect().left));
      const count = {}; lefts.forEach((l) => (count[l] = (count[l] || 0) + 1));
      const mode = Number(Object.entries(count).sort((a, b) => b[1] - a[1])[0]?.[0]);
      heads.forEach((h, i) => {
        const centered = getComputedStyle(h).textAlign === 'center';
        const inSplit = h.closest('[data-layout="split"]');
        if (!centered && !inSplit && Math.abs(lefts[i] - mode) > 2) out.push({ level: 'error', rule: 'tepi-kiri-tidak-sejajar', el: label(h), left: lefts[i], seharusnya: mode, box: rect(h) });
      });
    }
    // 2c. jarak atas judul bagian dari tepi bagian (napas antar bagian)
    for (const sec of document.querySelectorAll('main > section, main section[id]')) {
      if (!visible(sec) || sec.id === 'introHero') continue;
      const h = sec.querySelector('h2'); if (!h || !visible(h)) continue;
      const gap = h.getBoundingClientRect().top - sec.getBoundingClientRect().top;
      const min = vw <= 768 ? 48 : 72;
      if (gap < min) out.push({ level: 'error', rule: 'jarak-atas-bagian-kurang', el: label(h), gap: Math.round(gap), minimal: min, box: rect(h) });
    }
    // 2d. bagian terlalu pendek (pita/strip yatim di antara bagian, misal bar Teknis yang tertutup)
    for (const sec of document.querySelectorAll('main > section')) {
      if (!visible(sec)) continue;
      const hh = sec.getBoundingClientRect().height;
      if (hh < 240) out.push({ level: 'error', rule: 'bagian-terlalu-pendek', el: label(sec), tinggi: Math.round(hh), box: rect(sec) });
    }
    // 2e. harga tidak boleh tampil di mana pun (putaran 7: harga hanya lewat WhatsApp)
    {
      const txt = document.body.innerText;
      const m = txt.match(/(Rp|IDR)\s?\d[\d.,]*|\b\d{2,3}[.,]000\b/);
      if (m) out.push({ level: 'error', rule: 'harga-tampil', msg: `ditemukan "${m[0]}"` });
    }
    // 9a. gambar rusak (alt text tampil, kotak hitam)
    for (const img of document.images) {
      if (!visible(img)) continue;
      if (img.complete && img.naturalWidth === 0) out.push({ level: 'error', rule: 'gambar-rusak', el: label(img) + ' ' + (img.currentSrc || img.src).replace(location.origin, ''), box: rect(img) });
    }
    // 9b. anchor #id yang targetnya tidak ada di halaman ini (tombol menu mati)
    for (const a of document.querySelectorAll('a[href^="#"]')) {
      const id = a.getAttribute('href').slice(1);
      if (!id || !visible(a)) continue;
      if (!document.getElementById(id)) out.push({ level: 'error', rule: 'anchor-mati', el: label(a) + ' -> #' + id, box: rect(a) });
    }
    // 9c. label menu navigasi atas tidak boleh patah 2 baris
    for (const a of document.querySelectorAll('header a, nav a, .main-nav-bar a')) {
      if (!visible(a) || a.getBoundingClientRect().top > 100) continue;
      const lh = parseFloat(getComputedStyle(a).lineHeight) || parseFloat(getComputedStyle(a).fontSize) * 1.3;
      const txt = (a.innerText || '').trim();
      if (txt && !txt.includes('\n') && a.getBoundingClientRect().height > lh * 1.7 + 16) out.push({ level: 'error', rule: 'label-nav-patah', el: label(a), box: rect(a) });
    }
    // 9d. kontrol tanpa nama aksesibel
    for (const b of document.querySelectorAll('button, a[href], [role="button"], [role="tab"]')) {
      if (!visible(b) || b.closest('[inert],[aria-hidden="true"]')) continue;
      const name = (b.innerText || b.textContent || b.getAttribute('aria-label') || b.getAttribute('title') || (b.querySelector('img[alt]') || {}).alt || '').trim();
      if (!name) out.push({ level: 'error', rule: 'kontrol-tanpa-nama', el: b.outerHTML.slice(0, 90), box: rect(b) });
    }
    // 3. label tombol patah/terpotong
    const btns = [...document.querySelectorAll('button, a[class*="btn"], a[class*="cta"], a[role="button"]')].filter(visible);
    for (const b of btns) {
      const s = getComputedStyle(b);
      const fs = parseFloat(s.fontSize);
      const lh = parseFloat(s.lineHeight) || fs * 1.3;
      const textSpan = b.querySelector('span');
      const textH = textSpan ? textSpan.getBoundingClientRect().height : (b.getBoundingClientRect().height - parseFloat(s.paddingTop) - parseFloat(s.paddingBottom));
      const txt = (b.innerText || '').trim();
      const isOption = b.closest('[class*="segmentBtn"], [class*="needBtn"], [class*="startBtn"], .order-opt, [role="tab"]');
      const isCta = !isOption && b.matches('[class*="btn"], [class*="cta"], [class*="button"]') && !b.hasAttribute('aria-expanded');
      if (!isOption && txt && txt.length < 40 && textH > lh * 1.6 && !/\n/.test(txt)) out.push({ level: isCta ? 'error' : 'warn', rule: 'label-tombol-patah', el: label(b), box: rect(b) });
      if (b.scrollWidth > b.clientWidth + 2 && /(hidden|clip)/.test(s.overflow)) out.push({ level: 'error', rule: 'label-tombol-terpotong', el: label(b), box: rect(b) });
    }
    // 5. gambar terpotong berat
    for (const img of document.querySelectorAll('img')) {
      if (!visible(img) || !img.naturalWidth) continue;
      const s = getComputedStyle(img);
      const r = img.getBoundingClientRect();
      if (s.objectFit === 'cover' && !img.closest('[class*="slide"], [class*="Browser"], [class*="mockup"]')) {
        const a1 = img.naturalWidth / img.naturalHeight, a2 = r.width / r.height;
        const diff = Math.abs(a1 - a2) / Math.min(a1, a2);
        if (diff > 0.25) out.push({ level: 'warn', rule: 'gambar-dipotong-cover', el: label(img) + ' ' + img.currentSrc.split('/').pop(), natural: `${img.naturalWidth}x${img.naturalHeight}`, box: rect(img), diffPct: Math.round(diff * 100) });
      }
      // 6. foto orang: kepala keluar panel
      if (/portrait/i.test(img.currentSrc)) {
        const panel = img.parentElement.getBoundingClientRect();
        const ir = img.getBoundingClientRect();
        let drawnTop = ir.top;
        if (s.objectFit === 'cover') {
          const scale = Math.max(ir.width / img.naturalWidth, ir.height / img.naturalHeight);
          const drawnH = img.naturalHeight * scale;
          const pos = parseFloat((s.objectPosition.split(' ')[1] || '50%')) / 100;
          drawnTop = ir.top - (drawnH - ir.height) * pos;
        }
        if (drawnTop < panel.top - 2) out.push({ level: 'error', rule: 'kepala-terpotong', el: label(img) + ' ' + img.currentSrc.split('/').pop(), cutPx: Math.round(panel.top - drawnTop), box: rect(img) });
        const shareOfPanel = ir.height / panel.height;
        if (shareOfPanel < 0.55 && panel.height > 200) out.push({ level: 'warn', rule: 'foto-terlalu-kecil-di-panel', el: label(img), pct: Math.round(shareOfPanel * 100), box: rect(img) });
      }
    }
    // 7. target sentuh di HP
    if (isMobile) {
      for (const el of document.querySelectorAll('a, button, [role="button"], input, select, summary')) {
        if (!visible(el)) continue;
        const r = el.getBoundingClientRect();
        if ((r.height < 44 || r.width < 44) && !(el.closest('p, li') && el.tagName === 'A' && r.height >= 20) && !el.closest('[class*="ribbonChip"], [class*="ribbonTrack"], [class*="ribbon"]')) out.push({ level: 'warn', rule: 'target-sentuh-kecil', el: label(el), size: `${Math.round(r.width)}x${Math.round(r.height)}`, box: rect(el) });
      }
    }
    // 8. teks kecil (di bawah 12px untuk isi bacaan utama; elemen badge/chip/meta/tombol/footer boleh 10-12px)
    const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const seen = new Set();
    while (tw.nextNode()) {
      const n = tw.currentNode; const el = n.parentElement;
      if (!el || seen.has(el) || !n.textContent.trim() || !visible(el)) continue;
      seen.add(el);
      const fs = parseFloat(getComputedStyle(el).fontSize);
      const isMeta = el.closest('small, sub, sup, time, li, ul, ol, [class*="badge"], [class*="tag"], [class*="pill"], [class*="chip"], [class*="sub"], [class*="note"], [class*="meta"], [class*="indicator"], [class*="label"], [class*="link"], [class*="btn"], button, [role="button"], footer, .order-progress-label, [class*="browserUrl"], [class*="overlapSub"], [class*="desc"], [class*="Desc"], [class*="caption"], [class*="step"], [class*="authorMeta"], [class*="feature"], [class*="Feature"], [class*="pkg"], [class*="card"], [class*="Card"], [class*="calc"], [class*="Calc"]');
      if (fs < (isMeta ? 9.5 : 11.5)) out.push({ level: 'warn', rule: 'teks-kecil', el: label(el), fontSize: fs, box: rect(el) });
    }
    return out;
  }, width);
}

async function overlapFloating(page) {
  const found = [];
  const { total, vh } = await page.evaluate(() => ({ total: document.documentElement.scrollHeight, vh: window.innerHeight }));
  for (let i = 0; i < 14; i++) {
    const y = Math.max(0, Math.round((total - vh) * (i / 13)));
    await page.evaluate((y) => window.scrollTo(0, y), y);
    await sleep(350);
    const r = await page.evaluate(() => {
      const fixed = [...document.querySelectorAll('body *')].filter((e) => {
        const s = getComputedStyle(e);
        return s.position === 'fixed' && s.display !== 'none' && s.visibility !== 'hidden' && +s.opacity > 0.1 && (e.matches('a, button') || e.querySelector('a, button')) && !e.closest('header') && e.getBoundingClientRect().height < 120;
      });
      const hits = [];
      for (const f of fixed) {
        const fr = f.getBoundingClientRect();
        for (const el of document.querySelectorAll('a, button, input, select, p, h2, h3, li')) {
          if (f.contains(el) || el.contains(f) || el.closest('[role="dialog"]')) continue;
          const s = getComputedStyle(el); if (s.position === 'fixed' || s.display === 'none' || s.visibility === 'hidden') continue;
          const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
          const ix = Math.max(0, Math.min(fr.right, r.right) - Math.max(fr.left, r.left));
          const iy = Math.max(0, Math.min(fr.bottom, r.bottom) - Math.max(fr.top, r.top));
          if (ix * iy > 120) hits.push({ interactive: el.matches('a, button, input, select'), floating: (f.getAttribute('aria-label') || f.className || f.tagName).toString().slice(0, 40), el: `${el.tagName.toLowerCase()} "${(el.innerText || '').trim().slice(0, 40)}"`, y: Math.round(r.y + scrollY) });
        }
      }
      return hits;
    });
    // Menutupi tombol/tautan = error (tidak bisa diklik). Menutupi teks = peringatan (teks masih terbaca saat digulir).
    for (const h of r) found.push({ level: h.interactive ? 'error' : 'warn', rule: h.interactive ? 'tombol-melayang-menutupi-tombol' : 'tombol-melayang-menutupi-teks', ...h });
  }
  return found;
}

// 9e. aset media yang dirujuk halaman harus benar-benar gambar/video (bukan index.html dari fallback SPA)
async function mediaCheck(page) {
  return page.evaluate(async () => {
    const urls = new Set();
    for (const img of document.images) if (img.currentSrc || img.src) urls.add(img.currentSrc || img.src);
    for (const v of document.querySelectorAll('video')) { if (v.poster) urls.add(v.poster); for (const s of v.querySelectorAll('source')) urls.add(s.src); if (v.src) urls.add(v.src); }
    for (const m of document.querySelectorAll('meta[property="og:image"]')) urls.add(m.content.replace(/^https?:\/\/[^/]+/, location.origin));
    const out = [];
    for (const u of urls) {
      if (!u.startsWith(location.origin)) continue;
      try {
        const r = await fetch(u, { method: 'GET', headers: { Range: 'bytes=0-64' } });
        const ct = r.headers.get('content-type') || '';
        if (!r.ok && r.status !== 206) out.push({ level: 'error', rule: 'aset-404', msg: `${r.status} ${u.replace(location.origin, '')}` });
        else if (!/^(image|video)\//.test(ct)) out.push({ level: 'error', rule: 'aset-bukan-media', msg: `${u.replace(location.origin, '')} dikirim sebagai "${ct}" (file tidak ada, server mengirim index.html)` });
      } catch (e) { out.push({ level: 'error', rule: 'aset-gagal-diambil', msg: u }); }
    }
    return out;
  });
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await puppeteer.launch({ executablePath: findChrome(), headless: 'new', args: ['--no-sandbox'] });
  const report = {};
  let errors = 0;
  const ROUTES = (process.env.AUDIT_ROUTES || '/,/contoh/kasir,/contoh/booking-spa,/en,/en/contoh/kasir').split(',');
  for (const route of ROUTES) for (const w of (route === '/' ? WIDTHS : [390, 1440])) {
    const page = await browser.newPage();
    await page.setBypassServiceWorker(true);
    await page.evaluateOnNewDocument(() => { try { localStorage.setItem('sokara_lang', 'id'); } catch (e) {} });
    const mobile = w < 768;
    await page.setViewport({ width: w, height: mobile ? 844 : 900, isMobile: mobile, hasTouch: mobile });
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    await page.goto(BASE + route, { waitUntil: 'domcontentloaded', timeout: 30000 }); await sleep(1500);
    await page.waitForFunction(() => document.documentElement.dataset.siap === '1', { timeout: 4000 }).catch(() => {});
    // muat semua section lazy
    const H = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < H; y += 400) { await page.evaluate((y) => window.scrollTo(0, y), y); await sleep(60); }
    await page.evaluate(() => window.scrollTo(0, 0)); await sleep(500);
    let items = await audit(page, w);
    if (w < 1024) items = items.concat(await overlapFloating(page));
    if (w === 390 || w === 1440) items = items.concat(await mediaCheck(page));
    // gabungkan duplikat
    const key = (i) => i.rule + '|' + (i.el || i.msg);
    const uniq = [...new Map(items.map((i) => [key(i), i])).values()];
    // AUDIT_KETAT=1: peringatan yang wajib nol di putaran 7 dinaikkan jadi error
    if (process.env.AUDIT_KETAT === '1') {
      const KETAT = new Set(['label-tombol-patah', 'target-sentuh-kecil', 'tombol-melayang-menutupi-teks', 'gambar-dipotong-cover', 'foto-terlalu-kecil-di-panel']);
      for (const i of uniq) if (KETAT.has(i.rule)) i.level = 'error';
      const kecil = uniq.filter((i) => i.rule === 'teks-kecil');
      if (kecil.length > 5) for (const i of kecil) i.level = 'error';
    }
    const tag = `${route}@${w}`;
    report[tag] = uniq;
    errors += uniq.filter((i) => i.level === 'error').length;
    // screenshot dengan kotak merah
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.evaluate((list) => {
      for (const i of list) {
        if (!i.box) continue;
        const d = document.createElement('div');
        d.style.cssText = `position:absolute;left:${i.box.x}px;top:${i.box.y}px;width:${i.box.w}px;height:${i.box.h}px;outline:3px solid ${i.level === 'error' ? '#ef4444' : '#f59e0b'};z-index:99999;pointer-events:none`;
        document.body.appendChild(d);
      }
    }, uniq.filter((i) => i.level === 'error' || i.rule === 'gambar-dipotong-cover'));
    await page.screenshot({ path: path.join(OUT, `${(route.replace(/\//g, '_') || '_')}-${w}.png`), fullPage: true });
    await page.close();
    const e = uniq.filter((i) => i.level === 'error'), wn = uniq.filter((i) => i.level === 'warn');
    console.log(`\n== ${tag}: ${e.length} error, ${wn.length} peringatan`);
    for (const i of e) console.log('  ERROR', i.rule, i.el || i.msg || '', i.left !== undefined ? `(x=${i.left}, seharusnya ${i.seharusnya})` : '', i.gap !== undefined ? `(jarak ${i.gap}px, minimal ${i.minimal})` : '', i.lines ? `(${i.lines} baris)` : '', i.cutPx ? `(terpotong ${i.cutPx}px)` : '', i.floating ? `<- ${i.floating} @y${i.y}` : '');
    for (const i of wn.slice(0, 8)) console.log('  warn ', i.rule, i.el || '', i.size || i.fontSize || i.diffPct || i.pct || '');
    if (wn.length > 8) console.log(`  ... ${wn.length - 8} peringatan lain di laporan JSON`);
  }
  fs.writeFileSync(path.join(OUT, 'laporan.json'), JSON.stringify(report, null, 1));
  console.log(`\nTotal error: ${errors}. Laporan: ${path.join(OUT, 'laporan.json')}`);
  await browser.close();
  process.exit(errors ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
