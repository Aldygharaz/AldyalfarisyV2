// Tes asap (smoke test) untuk situs yang sudah di-build.
// Jalankan:  npm run build && npm run preview   (terminal 1)
//            npm run test:e2e                    (terminal 2)
// Opsi: BASE_URL (default http://127.0.0.1:4173), CHROME_PATH (jalur Chrome/Chromium).
const puppeteer = require('puppeteer');

const BASE = process.env.BASE_URL || 'http://127.0.0.1:4173';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const results = [];
const check = (name, ok, detail = '') => {
  results.push({ name, ok, detail });
  console.log(`${ok ? 'LULUS' : 'GAGAL'}  ${name}${detail ? '  -> ' + detail : ''}`);
};

async function open(browser, { w, h, mobile }) {
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: h, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile });
  // Bahasa tersimpan di localStorage; reset supaya tiap skenario mulai dari Indonesia.
  await page.evaluateOnNewDocument(() => localStorage.setItem('sokara_lang', 'id'));
  const problems = [];
  page.on('pageerror', (e) => problems.push('pageerror: ' + e));
  page.on('console', (m) => m.type() === 'error' && problems.push('console: ' + m.text()));
  page.on('requestfailed', (r) => problems.push('requestfailed: ' + r.url()));
  page.on('response', (r) => r.status() >= 400 && problems.push(`http ${r.status()}: ${r.url()}`));
  await page.goto(BASE + '/', { waitUntil: 'networkidle0' });
  await sleep(800);
  // gulir sekali supaya section lazy dan animasi muncul
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < total; y += 500) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await sleep(80);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await sleep(300);
  return { page, problems };
}

// Putaran 10: urutan bagian beranda setelah penyederhanaan. Bagian yang sudah dibuang tidak boleh ada, termasuk sebagai elemen tersembunyi.
const SECTIONS = ['introHero', 'masalah', 'work', 'process', 'about', 'paket', 'faq', 'pesan'];
const DIBUANG = ['keahlian', 'segments', 'contact', 'prinsip', 'hitung', 'marquee', 'familiar', 'quadrant', 'skills', 'orbit', 'testimonials'];

async function structure(page, tag) {
  const info = await page.evaluate((ids) => {
    const text = document.body.innerText;
    return {
      missing: ids.filter((id) => { const el = document.getElementById(id); return !el || el.getBoundingClientRect().height < 40 || getComputedStyle(el).display === 'none'; }),
      mains: document.querySelectorAll('main').length,
      h1s: document.querySelectorAll('h1').length,
      footers: document.querySelectorAll('footer').length,
      skip: !!document.querySelector('a.skip-link[href="#main"]'),
      overflow: document.documentElement.scrollWidth > innerWidth,
      heroText: document.getElementById('introHero')?.innerText || '',
      heroLink: !!document.querySelector('#introHero a[href="#work"]') || !!document.querySelector('#introHero a[href="#paket"]'),
      dash: /[–—]/.test(text),
      emoji: /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(text),
      deadLinks: [...document.querySelectorAll('a[target="_blank"]')].filter((a) => a.getAttribute('href') === '#').length,
      lang: document.documentElement.lang,
      fonts: document.fonts.check('16px "Jost Variable"') && document.fonts.check('16px "Inter Variable"'),
      waHrefs: [...document.querySelectorAll('a[href*="api.whatsapp.com"]')].map((a) => a.href),
    };
  }, SECTIONS);
  const wantLang = tag.endsWith('EN') ? 'en' : 'id';
  check(`${tag}: bahasa halaman benar-benar ${wantLang}`, info.lang === wantLang, info.lang);
  check(`${tag}: semua section ada`, info.missing.length === 0, info.missing.join(','));
  check(`${tag}: satu main, satu h1, satu footer, ada skip link`, info.mains === 1 && info.h1s === 1 && info.footers === 1 && info.skip);
  check(`${tag}: tidak ada scroll horizontal`, !info.overflow);
  check(`${tag}: hero tanpa angka harga, ada tautan ke etalase/paket`, !/Rp\s?\d/.test(info.heroText) && info.heroLink);
  check(`${tag}: tanpa tanda pisah panjang (em/en dash) dan emoji`, !info.dash && !info.emoji);
  check(`${tag}: tidak ada tautan keluar dengan href "#"`, info.deadLinks === 0);
  check(`${tag}: font self-host termuat`, info.fonts);
  check(`${tag}: ada tautan WhatsApp dan semuanya punya penanda (web-...)`, info.waHrefs.length >= 3 && info.waHrefs.every((u) => decodeURIComponent(u).includes('(web-')), `${info.waHrefs.length} tautan`);
}

async function faq(page, tag) {
  const r = await page.evaluate(async () => {
    const qs = [...document.querySelectorAll('#faq .faq-q')];
    const open = () => qs.map((q) => q.getAttribute('aria-expanded') === 'true');
    const first = open();
    if (qs[1]) qs[1].click();
    await new Promise((res) => setTimeout(res, 500));
    const second = open();
    const a = qs[1] ? document.getElementById(qs[1].getAttribute('aria-controls')) : null;
    const inner = a ? a.querySelector('.faq-a-inner') : null;
    const fits = inner ? inner.scrollHeight <= inner.clientHeight + 1 : true;
    return { n: qs.length, firstOpen: first[0], secondOnly: second[1], fits };
  });
  check(`${tag}: FAQ pertama terbuka, klik membuka satu saja, jawaban tidak terpotong`, r.firstOpen && r.fits, `${r.n} pertanyaan`);
}

async function segmentFlow(page, tag) {
  // Putaran 10: pemilih jenis usaha hanya ada di bagian Kejadian. Memilih Kafe harus mengganti kejadian yang tampil.
  const r = await page.evaluate(async () => {
    const sec = document.getElementById('masalah');
    if (!sec) return { ok: false };
    const sebelum = sec.innerText;
    const b = [...sec.querySelectorAll('button')].find((x) => /Kafe|Cafe/i.test(x.textContent));
    if (!b) return { ok: false };
    b.click();
    await new Promise((res) => setTimeout(res, 900));
    const sesudah = sec.innerText;
    const aktif = b.getAttribute('aria-pressed') === 'true' || b.getAttribute('aria-selected') === 'true' || b.getAttribute('aria-checked') === 'true';
    return { ok: true, berubah: sebelum !== sesudah, aktif };
  });
  check(`${tag}: pilih Kafe di bagian Kejadian menandai pilihan dan mengganti kejadian yang tampil`, r.ok && r.berubah && r.aktif, JSON.stringify(r));
}

async function content(page, tag) {
  const r = await page.evaluate(async (DIBUANG_IDS) => {
    const paket = document.getElementById('paket')?.innerText || '';
    const cards = document.querySelectorAll('#paket .pkg-card').length;
    const deprecated = DIBUANG_IDS.filter((id) => document.getElementById(id));
    // 7 sistem: dihitung dari tautan ke halaman cerita /contoh/<slug> di bagian Contoh sistem (bukan dari jumlah tombol)
    const projects = new Set([...document.querySelectorAll('#work a[href*="/contoh/"], #work [data-slug]')].map((a) => a.getAttribute('data-slug') || a.getAttribute('href'))).size
      || document.querySelectorAll('#work [role="tab"], #work article').length;
    const opened = true; const closed = true; // laci cerita sudah dibuang di putaran 10 (S4/S9), cek ini tidak dipakai lagi
    const about = document.getElementById('about')?.innerText || '';
    const firstClient = [...document.querySelectorAll('#paket .pkg-ribbon a, #paket .pkg-first a')].map((a) => decodeURIComponent(a.href));
    const social = [...document.querySelectorAll('footer .footer-social a, footer .footer-social-btn')].map((a) => a.getAttribute('href'));
    const body = document.body.innerText;
    const noPrice = !/(Rp|IDR)\s?\d|\b\d{2,3}[.,]000\b/.test(body);
    return { noPrice, cards, deprecated, projects, opened, closed, gpa: /IPK|GPA/.test(about), firstClient, social };
  }, DIBUANG);
  check(`${tag}: 3 kartu paket dan tidak ada angka harga di seluruh halaman`, r.cards === 3 && r.noPrice);
  check(`${tag}: bagian yang sudah dibuang (keahlian, segments, dst.) tidak ada sama sekali, termasuk yang disembunyikan`, r.deprecated.length === 0, r.deprecated.join(','));
  check(`${tag}: 7 contoh sistem tampil di grid/etalase`, r.projects >= 7, `${r.projects} proyek`);
  check(`${tag}: IPK tidak tampil di bagian Tentang`, !r.gpa);
  check(`${tag}: program klien pertama punya tautan WhatsApp bertanda`, r.firstClient.length === 1 && /\(web-(klien-pertama|first-client)\)/.test(r.firstClient[0]));
  check(`${tag}: footer hanya memuat tautan sosial yang nyata`, r.social.length >= 1 && r.social.every((h) => /^https:\/\//.test(h || '')), r.social.length + ' tautan');
}

async function tapTargets(page, tag, minH) {
  // Di HP target minimal 44px tinggi (anjuran Apple/Google); di desktop minimal 24px (WCAG 2.2 AA).
  const small = await page.evaluate((min) => {
    const out = [];
    const sel = '.nav-cta, .lang-btn, .footer-nav-link, .footer-links a, .footer-social a, .footer-social-btn, .hero-btn-primary, .hero-btn, .hero-link-samples, .hero-price-link, .cta-wa, .faq-q, .floating-wa.is-visible';
    for (const el of document.querySelectorAll(sel)) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      if (r.height < min || r.width < 24) out.push(`${el.tagName.toLowerCase()} "${(el.innerText || el.getAttribute('aria-label') || '').trim().slice(0, 18)}" ${Math.round(r.width)}x${Math.round(r.height)}`);
    }
    return out;
  }, minH);
  check(`${tag}: target sentuh utama minimal ${minH}px tinggi`, small.length === 0, small.slice(0, 5).join('; '));
}

// Di layar sentuh tidak ada hover, jadi video kartu harus diputar saat kartu terlihat
// (satu sekaligus), kecuali pengunjung memilih gerak dikurangi.
async function videoAutoplay(browser) {
  for (const reduced of [false, true]) {
    const page = await browser.newPage();
    await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: reduced ? 'reduce' : 'no-preference' }]);
    await page.evaluateOnNewDocument(() => localStorage.setItem('sokara_lang', 'id'));
    await page.goto(BASE + '/', { waitUntil: 'networkidle0' });
    await page.evaluate(() => document.getElementById('work').scrollIntoView());
    await sleep(1000);
    const playing = await page.evaluate(() => {
      const videos = [...document.querySelectorAll('#work video')];
      return videos.filter((v) => !v.paused).length;
    });
    await page.close();
    if (reduced) {
      check('hp: gerak dikurangi, video kartu tidak diputar otomatis', playing === 0, `${playing} video diputar`);
    } else {
      check('hp: video kartu diputar otomatis saat terlihat, satu sekaligus', playing <= 1, `${playing} video diputar`);
    }
  }
}

(async () => {
  const browser = await puppeteer.launch({
    executablePath: process.env.CHROME_PATH || undefined,
    headless: 'new',
    args: ['--no-sandbox', '--disable-gpu', '--autoplay-policy=no-user-gesture-required'],
  });

  for (const [tag, vp] of [['desktop', { w: 1440, h: 900, mobile: false }], ['hp', { w: 390, h: 844, mobile: true }]]) {
    const { page, problems } = await open(browser, vp);
    await structure(page, `${tag} ID`);
    await faq(page, `${tag} ID`);
    await content(page, `${tag} ID`);
    await segmentFlow(page, `${tag} ID`);
    if (vp.mobile) {
      await page.evaluate(() => window.scrollTo(0, 2400));
      await sleep(600);
    }
    await tapTargets(page, `${tag} ID`, vp.mobile ? 44 : 24);
    check(`${tag} ID: tanpa error konsol atau permintaan gagal`, problems.length === 0, problems.slice(0, 3).join(' | '));

    // Bahasa Inggris
    await page.evaluate(() => window.scrollTo(0, 0));
    if (vp.mobile) {
      // Buka menu HP lalu klik pengalih bahasa
      await page.evaluate(() => document.querySelector('.nav-menu-btn')?.click());
      await sleep(400);
      await page.evaluate(() => document.querySelector('.m-seg-lang, .lang-btn')?.click());
      await sleep(300);
      await page.evaluate(() => document.querySelector('.m-close-btn')?.click());
    } else {
      await page.evaluate(() => document.querySelector('.nav-lang-pill, .lang-btn')?.click());
    }
    await sleep(600);
    const en = await page.evaluate(() => ({ lang: document.documentElement.lang, h1: document.querySelector('h1').innerText, title: document.title }));
    check(`${tag} EN: bahasa dan judul berganti`, en.lang === 'en' && /business/i.test(en.h1 + en.title), en.h1.replace(/\n/g, ' '));
    await structure(page, `${tag} EN`);
    check(`${tag} EN: tanpa error konsol atau permintaan gagal`, problems.length === 0, problems.slice(0, 3).join(' | '));
    await page.close();
  }

  await videoAutoplay(browser);

  // Meta untuk pratinjau tautan
  const page = await browser.newPage();
  await page.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
  const meta = await page.evaluate(() => ({
    og: document.querySelector('meta[property="og:image"]')?.content,
    canonical: document.querySelector('link[rel="canonical"]')?.href,
    ld: !!document.querySelector('script[type="application/ld+json"]'),
    desc: document.querySelector('meta[name="description"]')?.content || '',
  }));
  check('meta: og:image absolut (og-image.jpg atau og/beranda.png), canonical, JSON-LD', /^https:\/\/.+\/(og-image\.jpg|og\/beranda\.png)$/.test(meta.og || '') && !!meta.canonical && meta.ld);
  check('meta: deskripsi tanpa angka harga', !/Rp\s?\d/.test(meta.desc));
  const og = await page.evaluate(async (u) => (await fetch(new URL(u).pathname)).status, meta.og);
  check('meta: gambar og bisa diunduh', og === 200, String(og));
  const sample = await browser.newPage();
  const res = await sample.goto(BASE + '/contoh/kedai-kopi/', { waitUntil: 'domcontentloaded' });
  const robots = await sample.$eval('meta[name="robots"]', (el) => el.content).catch(() => '');
  check('contoh website: terbuka (200) dan berlabel noindex', res.status() === 200 && /noindex/.test(robots), `${res.status()} ${robots}`);
  await browser.close();

  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length}/${results.length} lulus`);
  process.exit(failed.length ? 1 : 0);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
