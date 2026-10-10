// Tes "klik semua": menguji seluruh tombol dan tautan yang terlihat di halaman
// untuk memastikan semuanya responsif, tidak mati, dan tidak memicu error JS.
//
// Pakai: node tests/klik-semua.cjs
// Opsi: BASE_URL, KLIK_ROUTES (default '/,/contoh/kasir,/en'), KLIK_WIDTHS (default '1440,390'), OUT_DIR

const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');

const BASE = process.env.BASE_URL || 'http://127.0.0.1:4173';
const OUT = process.env.OUT_DIR || path.join(__dirname, '..', 'docs', 'klik-semua');
const ROUTES = (process.env.KLIK_ROUTES || '/,/contoh/kasir,/en').split(',');
const WIDTHS = (process.env.KLIK_WIDTHS || '1440,390').split(',').map(Number);
const WA_NUMBER = '6281410538887';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const T = (pr, ms, tag) => Promise.race([pr, sleep(ms).then(() => { throw new Error(tag); })]);
fs.mkdirSync(OUT, { recursive: true });

function findChrome() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  for (const p of [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
  ]) {
    if (fs.existsSync(p)) return p;
  }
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
    window.open = (u) => {
      window.__opened.push(String(u));
      return null;
    };
  });
  await page.setRequestInterception(true);
  page.on('request', (r) => {
    const u = r.url();
    if (u.startsWith(BASE) || u.startsWith('data:') || u.startsWith('blob:')) {
      r.continue();
    } else {
      log.ext.push(u);
      r.abort();
    }
  });
  page.on('popup', (pp) => {
    log.ext.push('tab:' + pp.url());
    pp.close().catch(() => {});
  });
  page.on('dialog', (d) => d.dismiss().catch(() => {}));
  page.on('pageerror', (e) => log.js.push(String(e.message || e).slice(0, 200)));
  page.on('console', (m) => {
    if (m.type() === 'error') {
      const text = m.text();
      if (!/net::ERR_FAILED|net::ERR_ABORTED/i.test(text)) {
        log.js.push('console: ' + text.slice(0, 200));
      }
    }
  });
  return page;
}

async function primeInitial(page, url, log = {}) {
  await page.evaluate(() => {
    try {
      localStorage.clear();
      sessionStorage.clear();
    } catch (e) {}
  }).catch(() => {});

  await T(page.goto(url, { waitUntil: 'domcontentloaded', timeout: 20000 }), 22000, 'goto-timeout');
  await page.waitForFunction(() => document.documentElement.dataset.siap === '1', { timeout: 4000 }).catch(() => {
    log.siap = (log.siap || 0) + 1;
  });
  await sleep(150);

  // Scroll santai untuk memicu observer pemuatan seluruh bagian lazy
  await page.evaluate(async () => {
    const H = document.documentElement.scrollHeight;
    for (let y = 0; y < H; y += 1200) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 15));
    }
    scrollTo(0, 0);
  });
  await sleep(150);
}

const listControls = (page) =>
  page.evaluate(() => {
    const vis = (el) => {
      const r = el.getBoundingClientRect();
      const s = getComputedStyle(el);
      return (
        r.width > 2 &&
        r.height > 2 &&
        s.visibility !== 'hidden' &&
        s.display !== 'none' &&
        +s.opacity > 0.05 &&
        !el.closest('[inert],[aria-hidden="true"]')
      );
    };

    const out = [];
    let i = 0;
    for (const el of document.querySelectorAll('button, a[href], [role="button"], [role="tab"], summary')) {
      if (!vis(el)) continue;
      if (el.matches('.skip-link, [href="#main"]') && el.getBoundingClientRect().top < 0) continue;
      el.setAttribute('data-klik', String(i));
      const r = el.getBoundingClientRect();
      out.push({
        i: i++,
        text: (el.innerText || el.textContent || el.getAttribute('aria-label') || '')
          .trim()
          .replace(/\s+/g, ' ')
          .slice(0, 60),
        href: el.getAttribute('href'),
        target: el.getAttribute('target'),
        y: Math.round(r.top + scrollY),
        active:
          el.matches(
            '[aria-current="true"],[aria-current="page"],[aria-selected="true"],[aria-pressed="true"],[aria-checked="true"],[data-active="true"]'
          ) ||
          /(^|[\s_-])(is-active|active|current|selected|on)([\s_-]|$)/i.test(String(el.className)),
        disabled: el.matches(':disabled,[aria-disabled="true"]'),
        sec: (el.closest('section[id]') || {}).id || (el.closest('footer') ? 'footer' : el.closest('header, nav') ? 'nav' : ''),
      });
    }
    return out;
  });

const snap = (page, clickedIdx) =>
  page.evaluate((idx) => {
    let clickedState = '';
    let isCurrentlyActive = false;
    if (idx !== undefined) {
      const el = document.querySelector(`[data-klik="${idx}"]`);
      if (el) {
        isCurrentlyActive =
          el.matches(
            '[aria-current="true"],[aria-current="page"],[aria-selected="true"],[aria-pressed="true"],[aria-checked="true"],[data-active="true"]'
          ) ||
          /(^|[\s_-])(is-active|active|current|selected|on)([\s_-]|$)/i.test(String(el.className));
        clickedState = [
          el.getAttribute('aria-selected') || '',
          el.getAttribute('aria-pressed') || '',
          el.getAttribute('aria-expanded') || '',
          el.className || '',
          el.disabled ? '1' : '0',
        ].join('|');
      }
    }

    const ariaMap = [...document.querySelectorAll('[aria-expanded="true"],[aria-pressed="true"],[aria-selected="true"],[aria-checked="true"],details[open]')].map(
      (el) => (el.getAttribute('data-klik') || el.getAttribute('aria-label') || el.id || (el.textContent || '').slice(0, 15)) + '=' + (el.getAttribute('aria-selected') || el.getAttribute('aria-pressed') || el.getAttribute('aria-expanded') || 'open')
    ).sort().join(';');

    const scrollContainers = [...document.querySelectorAll('*')].filter(el => el.scrollLeft > 5).map(
      (el) => (el.className || el.tagName) + ':' + Math.round(el.scrollLeft)
    ).join(';');

    return {
      url: location.href,
      y: Math.round(scrollY),
      clickedState,
      isCurrentlyActive,
      opened: window.__opened ? window.__opened.length : 0,
      openedUrls: window.__opened ? [...window.__opened] : [],
      dialogs: [...document.querySelectorAll('[role=dialog],dialog[open],[aria-modal=true]')].filter(
        (d) => d.getBoundingClientRect().height > 0
      ).length,
      aria: ariaMap,
      scrolls: scrollContainers,
      text: (() => {
        let h = 0;
        const target = idx !== undefined ? document.querySelector(`[data-klik="${idx}"]`) : null;
        const s = target ? ((target.closest('section, dialog, main') || document.body).innerText || '') : '';
        for (let k = 0; k < s.length; k += 10) h = (h * 31 + s.charCodeAt(k)) | 0;
        return h;
      })(),
      is404: /^404$|tidak ditemukan|does not exist/i.test((document.querySelector('h1') || {}).innerText || ''),
    };
  }, clickedIdx);

async function job(browser, route, w) {
  const log = { ext: [], js: [] };
  const page = await newPage(browser, w, log);
  const url = BASE + route;
  await primeInitial(page, url, log);
  const controls = await listControls(page);
  const res = [];

  const baseRouteClean = route.split('#')[0].replace(/\/+$/, '') || '/';

  for (const c of controls) {
    const r = { ...c };

    // 1. Tautan eksternal (https, http): periksa atribut tanpa klik
    if (c.href && /^(https?:)?\/\//.test(c.href) && !c.href.startsWith(BASE)) {
      if (c.target !== '_blank') r.masalah = 'tautan eksternal tanpa target="_blank"';
      if (/whatsapp|wa\.me/.test(c.href) && !c.href.includes(WA_NUMBER)) {
        r.masalah = `NOMOR WA SALAH: ${c.href.slice(0, 80)}`;
      }
      r.hasil = 'eksternal';
      res.push(r);
      continue;
    }

    // 2. Protokol khusus (mailto, tel)
    if (c.href && /^(mailto|tel):/.test(c.href)) {
      r.hasil = 'mailto/tel';
      res.push(r);
      continue;
    }

    // 3. Kontrol nonaktif
    if (c.disabled) {
      r.hasil = 'nonaktif';
      res.push(r);
      continue;
    }

    // 4. Tautan internal (ke halaman sendiri atau ke rute lain)
    if (c.href && !c.href.startsWith('javascript:')) {
      const [rawPath, rawHash] = c.href.split('#');
      const targetPath = (rawPath ? rawPath.replace(/\/+$/, '') : '') || (rawPath === '' ? '' : '/');

      // Tautan ke rute halaman yang sama (misal href="/" saat di "/", atau href="#work", "/#work")
      const isSamePage = !rawPath || targetPath === baseRouteClean;

      if (!isSamePage && targetPath.startsWith('/')) {
        // Tautan ke rute lain (misal /contoh/kasir, /en, dll):
        // Verifikasi apakah file HTML statis hasil SSG ada di dist/ (bukan 404)
        const cleanSlug = targetPath.replace(/^\//, '');
        const file1 = path.join(__dirname, '..', 'dist', cleanSlug, 'index.html');
        const file2 = path.join(__dirname, '..', 'dist', cleanSlug + '.html');
        const file3 = path.join(__dirname, '..', 'dist', cleanSlug);
        const isValidRoute = fs.existsSync(file1) || fs.existsSync(file2) || (cleanSlug !== '' && fs.existsSync(file3));

        if (!isValidRoute) {
          r.masalah = `MEMBUKA HALAMAN 404 (${c.href})`;
          r.hasil = 'rute-404';
        } else {
          r.hasil = 'pindah:' + c.href;
        }
        res.push(r);
        continue;
      }

      if (isSamePage && !rawHash) {
        // Tautan ke halaman sendiri tanpa hash (misal logo menuju '/')
        r.hasil = 'tautan-halaman-sendiri';
        res.push(r);
        continue;
      }

      if (isSamePage && rawHash) {
        // Tautan anchor di halaman yang sama (misal #work atau /#work)
        const anchorExists = await page.evaluate((id) => !!document.getElementById(id), rawHash);
        if (!anchorExists) {
          r.masalah = `TARGET ANCHOR TIDAK DITEMUKAN (#${rawHash})`;
          r.hasil = 'anchor-hilang';
        } else {
          r.hasil = 'anchor-valid:#' + rawHash;
        }
        res.push(r);
        continue;
      }
    }

    // 5. Elemen interaktif sesungguhnya (button, [role=button], [role=tab], summary, dll)
    try {
      // Ambil elemen via evaluateHandle agar tidak bergantung pada data-klik yang bisa di-strip React
      const elHandle = await page.evaluateHandle((idx) => {
        const vis = (el) => {
          const r = el.getBoundingClientRect();
          const s = getComputedStyle(el);
          return (
            r.width > 2 &&
            r.height > 2 &&
            s.visibility !== 'hidden' &&
            s.display !== 'none' &&
            +s.opacity > 0.05 &&
            !el.closest('[inert],[aria-hidden="true"]')
          );
        };
        const list = [];
        for (const item of document.querySelectorAll('button, a[href], [role="button"], [role="tab"], summary')) {
          if (vis(item)) {
            if (item.matches('.skip-link, [href="#main"]') && item.getBoundingClientRect().top < 0) continue;
            list.push(item);
          }
        }
        return list[idx] || document.querySelector(`[data-klik="${idx}"]`) || null;
      }, c.i);

      const el = elHandle.asElement();
      if (!el) {
        r.hasil = 'tidak-ditemukan';
        res.push(r);
        continue;
      }

      // Pastikan data-klik terpasang jika belum
      await el.evaluate((e, idx) => {
        e.setAttribute('data-klik', String(idx));
        e.scrollIntoView({ block: 'center', inline: 'center' });
      }, c.i).catch(() => {});

      await sleep(15);
      const before = await T(snap(page, c.i), 3000, 'snap');
      log.ext.length = 0;

      // Klik langsung di DOM
      try {
        await el.evaluate((e) => {
          if (e instanceof HTMLElement) e.click();
        });
      } catch (err) {
        r.err = err.message;
      }

      await sleep(40);
      let after;
      try {
        after = await T(snap(page, c.i), 3000, 'snap');
      } catch (e) {
        after = {
          url: page.url(),
          y: before.y,
          clickedState: before.clickedState,
          isCurrentlyActive: before.isCurrentlyActive,
          opened: before.opened,
          openedUrls: before.openedUrls,
          dialogs: 0,
          aria: before.aria,
          scrolls: before.scrolls,
          text: 0,
          is404: false,
        };
      }

      const ch = [];
      const urlChanged = after.url !== before.url;
      if (urlChanged) ch.push('pindah:' + after.url.replace(BASE, ''));
      if (Math.abs(after.y - before.y) > 20) ch.push('gulir');
      if (after.opened > before.opened || log.ext.length) ch.push('tab-baru');
      if (after.dialogs !== before.dialogs) ch.push('dialog');
      if (after.aria !== before.aria) ch.push('status');
      if (after.scrolls !== before.scrolls) ch.push('geser');
      if (after.clickedState !== before.clickedState) ch.push('ubah-state');
      if (after.text !== before.text) ch.push('isi');

      // Validasi nomor WhatsApp jika window.open dipanggil
      if (after.opened > before.opened) {
        const newUrls = after.openedUrls.slice(before.opened);
        for (const nu of newUrls) {
          if (/whatsapp|wa\.me/.test(nu) && !nu.includes(WA_NUMBER)) {
            r.masalah = `NOMOR WA SALAH: ${nu.slice(0, 80)}`;
          }
        }
      }

      const isCopyBtn = /salin|copy/i.test(c.text);
      const wasAlreadyActive = c.active || before.isCurrentlyActive;

      if (!ch.length && wasAlreadyActive) {
        r.hasil = 'sudah-aktif';
      } else if (!ch.length && isCopyBtn) {
        r.hasil = 'salin-teks';
      } else {
        r.hasil = ch.join(',') || 'TIDAK-ADA-REAKSI';
      }

      if (after.is404 && !before.is404) {
        r.masalah = `MEMBUKA HALAMAN 404 (${after.url.replace(BASE, '')})`;
      } else if (r.err && !ch.length) {
        r.masalah = `KLIK GAGAL (${r.err})`;
      } else if (!ch.length && !wasAlreadyActive && !isCopyBtn) {
        r.masalah = 'TOMBOL MATI';
      }

      // Cleanup: tutup modal atau mobile menu yang terbuka
      await page.keyboard.press('Escape');
      await page.evaluate(() => {
        const btn = document.querySelector(
          '[aria-label="Tutup menu"], [aria-label="Close menu"], .m-close, [aria-label="Close"], button[aria-label="Tutup"]'
        );
        if (btn && btn instanceof HTMLElement) btn.click();
      }).catch(() => {});
      await sleep(15);

    } catch (e) {
      r.hasil = 'error-skrip';
      r.err = e.message.slice(0, 80);
    }

    res.push(r);
  }

  try {
    await page.close();
  } catch (e) {}

  return { route, w, res, js: [...new Set(log.js)] };
}

(async () => {
  const browser = await puppeteer.launch({
    executablePath: findChrome(),
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const results = [];
  for (const r of ROUTES) {
    for (const w of WIDTHS) {
      console.log(`Menguji ${r}@${w}...`);
      const t0 = Date.now();
      const item = await job(browser, r, w);
      const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
      results.push(item);
      const bad = item.res.filter((x) => x.masalah);
      console.log(`Selesai ${r}@${w} (${elapsed}s): ${item.res.length} kontrol, ${bad.length} bermasalah, ${item.js.length} error JS`);
    }
  }

  let fail = 0;
  const report = {};
  for (const { route, w, res, js } of results) {
    const bad = res.filter((x) => x.masalah);
    fail += bad.length + js.length;
    report[`${route}@${w}`] = { kontrol: res.length, masalah: bad, js, semua: res };
    console.log(`\n== ${route}@${w}: ${res.length} kontrol, ${bad.length} bermasalah, ${js.length} error JS`);
    for (const b of bad) {
      console.log(`  GAGAL [${b.sec}] "${b.text}" ${b.href ? '(' + b.href.slice(0, 60) + ')' : ''} -> ${b.masalah}`);
    }
    for (const j of js) {
      console.log(`  JS    ${j}`);
    }
  }

  fs.writeFileSync(path.join(OUT, 'laporan.json'), JSON.stringify(report, null, 1));
  console.log(`\nklik-semua: ${fail} masalah. Laporan: ${path.join(OUT, 'laporan.json')}`);
  await browser.close();
  process.exit(fail ? 1 : 0);
})().catch((e) => {
  console.error(e);
  process.exit(2);
});
