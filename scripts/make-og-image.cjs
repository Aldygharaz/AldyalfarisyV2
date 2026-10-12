// scripts/make-og-image.cjs - Membuat gambar pratinjau OG untuk beranda dan 7 demo
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');
const sharp = require('sharp');

const root = path.resolve(__dirname, '..');
const b64 = (p) => {
  const full = path.join(root, p);
  if (!fs.existsSync(full)) return '';
  return fs.readFileSync(full).toString('base64');
};

const jost = b64('node_modules/@fontsource-variable/jost/files/jost-latin-wght-normal.woff2');
const inter = b64('node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2');
const portrait = b64('public/portrait.webp');

const DEMOS_DATA = [
  {
    slug: 'kasir',
    title: 'Kasir yang tetap jalan walau internet mati',
    role: 'Sistem Kasir Offline-First untuk Toko & Minimarket',
    poster: 'public/images/work/pos-hero.webp',
  },
  {
    slug: 'toko-online',
    title: 'Toko online dengan harga pesanan yang terkunci',
    role: 'Platform E-Commerce Lengkap sampai Nomor Resi',
    poster: 'public/images/work/kavana-hero.webp',
  },
  {
    slug: 'pembukuan',
    title: 'Pembukuan yang menolak catatan tidak seimbang',
    role: 'Sistem Buku Besar & Jurnal untuk Distributor',
    poster: 'public/images/work/accounting-hero.webp',
  },
  {
    slug: 'absensi-gaji',
    title: 'Absensi dan gaji dalam satu sistem terpadu',
    role: 'Manajemen Shift & Penggajian Karyawan',
    poster: 'public/images/work/hrms-hero.webp',
  },
  {
    slug: 'pelanggan',
    title: 'Data pelanggan dan tindak lanjut penjualan rapi',
    role: 'Pipeline Penjualan & CRM Bisnis B2B',
    poster: 'public/images/work/crm-hero.webp',
  },
  {
    slug: 'booking-spa',
    title: 'Booking yang memeriksa terapis, ruangan, dan antrean',
    role: 'Sistem Reservasi & Antrean untuk Klinik & Spa',
    poster: 'public/images/work/sanctuary-hero.webp',
  },
  {
    slug: 'kelas-online',
    title: 'Kelas online untuk sekolah, pelatihan, dan kursus',
    role: 'Learning Management System & Ujian Aman',
    poster: 'public/images/work/lms-hero.webp',
  },
];

function buildHomeHtml() {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:'JostV';src:url(data:font/woff2;base64,${jost}) format('woff2');font-weight:100 900}
@font-face{font-family:'InterV';src:url(data:font/woff2;base64,${inter}) format('woff2');font-weight:100 900}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;overflow:hidden;font-family:'InterV',sans-serif;color:#fff;
 background:radial-gradient(900px 500px at 85% 20%,#1D4ED8 0%,rgba(29,78,216,0) 70%),#0F1B3D;position:relative}
.brand{position:absolute;left:72px;top:60px;font:800 34px 'JostV';letter-spacing:-0.02em}
.brand span{display:inline-block;width:14px;height:14px;border-radius:50%;background:#60A5FA;margin-right:12px}
.copy{position:absolute;left:72px;top:160px;width:620px}
.eyebrow{font:600 20px 'InterV';letter-spacing:.12em;color:#93C5FD;margin-bottom:22px}
h1{font:800 58px/1.08 'JostV';letter-spacing:-0.03em;margin-bottom:26px;text-wrap:balance}
p{font:500 26px/1.4 'InterV';color:#CBD5E1;text-wrap:balance}
.name{position:absolute;left:72px;bottom:56px;font:600 26px 'InterV';color:#fff}
.card{position:absolute;right:72px;top:72px;width:400px;height:486px;border-radius:28px;overflow:hidden;
 box-shadow:0 30px 60px -20px rgba(0,0,0,.55);border:1px solid rgba(255,255,255,.18);background:#fff}
.card img{width:100%;height:100%;object-fit:cover;object-position:50% 10%}
</style></head><body>
<div class="brand"><span></span>Sokara</div>
<div class="copy">
 <div class="eyebrow">APLIKASI DAN WEBSITE UNTUK USAHA</div>
 <h1>Masih nyatet di buku dan ngitung kas tiap malam? Biar sistem yang kerjain.</h1>
 <p>Rancangan alur dan sistem dibuat pas untuk cara kerja Anda.</p>
</div>
<div class="name">Aldy Alfarisy, pembuat Sokara</div>
<div class="card"><img src="data:image/webp;base64,${portrait}"></div>
</body></html>`;
}

function buildDemoHtml(demo) {
  const posterB64 = b64(demo.poster);
  return `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:'JostV';src:url(data:font/woff2;base64,${jost}) format('woff2');font-weight:100 900}
@font-face{font-family:'InterV';src:url(data:font/woff2;base64,${inter}) format('woff2');font-weight:100 900}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;overflow:hidden;font-family:'InterV',sans-serif;color:#fff;
 background:radial-gradient(900px 500px at 80% 25%,rgba(37,99,235,0.4) 0%,rgba(15,27,61,0) 70%),#070F24;position:relative}
.brand{position:absolute;left:72px;top:56px;font:700 28px 'JostV';letter-spacing:-0.02em;color:#fff;display:flex;align-items:center;gap:12px}
.brand-mark{width:12px;height:12px;border-radius:50%;background:#3B82F6}
.copy{position:absolute;left:72px;top:140px;width:560px}
.eyebrow{font:600 16px 'InterV';letter-spacing:.08em;color:#93C5FD;margin-bottom:18px;text-transform:uppercase}
h1{font:700 48px/1.12 'JostV';letter-spacing:-0.02em;margin-bottom:20px;color:#fff;text-wrap:balance}
p{font:400 20px/1.5 'InterV';color:#AFC0DF;text-wrap:balance}
.subline{position:absolute;left:72px;bottom:56px;font:500 20px 'InterV';color:#94A3B8}
.frame-box{position:absolute;right:64px;top:90px;width:490px;height:440px;border-radius:18px;overflow:hidden;
 box-shadow:0 30px 70px -15px rgba(0,0,0,.7);border:1px solid rgba(255,255,255,.14);background:#0B1736;display:flex;flex-direction:column}
.frame-header{height:36px;background:rgba(255,255,255,0.06);display:flex;align-items:center;padding:0 14px;gap:8px;border-bottom:1px solid rgba(255,255,255,0.08)}
.frame-dot{width:10px;height:10px;border-radius:50%;background:rgba(255,255,255,0.2)}
.frame-img{flex:1;width:100%;object-fit:cover;background:#000}
</style></head><body>
<div class="brand"><div class="brand-mark"></div>Sokara</div>
<div class="copy">
 <div class="eyebrow">${demo.role}</div>
 <h1>${demo.title}</h1>
 <p>Contoh sistem oleh Aldy Alfarisy. Bisa dicoba langsung sekarang.</p>
</div>
<div class="subline">aldyalfarisy.my.id/contoh/${demo.slug}</div>
<div class="frame-box">
 <div class="frame-header">
   <div class="frame-dot"></div>
   <div class="frame-dot"></div>
   <div class="frame-dot"></div>
 </div>
 ${posterB64 ? `<img class="frame-img" src="data:image/webp;base64,${posterB64}">` : '<div class="frame-img"></div>'}
</div>
</body></html>`;
}

(async () => {
  const ogDir = path.join(root, 'public/og');
  if (!fs.existsSync(ogDir)) {
    fs.mkdirSync(ogDir, { recursive: true });
  }

  const browser = await puppeteer.launch({
    executablePath: process.env.CHROME_PATH || undefined,
    headless: 'new',
    args: ['--no-sandbox', '--disable-gpu'],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });

  // 1. Render Beranda OG Image
  console.log('Rendering beranda OG image...');
  await page.setContent(buildHomeHtml(), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const homePng = await page.screenshot({ type: 'png' });

  // Simpan public/og-image.jpg untuk legacy meta test
  const legacyOut = path.join(root, 'public/og-image.jpg');
  await sharp(homePng).jpeg({ quality: 86, mozjpeg: true }).toFile(legacyOut);
  console.log('Ditulis:', legacyOut, fs.statSync(legacyOut).size, 'bytes');

  // Simpan public/og/beranda.png
  const berandaOut = path.join(ogDir, 'beranda.png');
  await sharp(homePng).png({ compressionLevel: 8 }).toFile(berandaOut);
  console.log('Ditulis:', berandaOut, fs.statSync(berandaOut).size, 'bytes');

  // 2. Render 7 Demo Case Studies
  for (const demo of DEMOS_DATA) {
    console.log(`Rendering OG image: ${demo.slug}...`);
    await page.setContent(buildDemoHtml(demo), { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const demoPng = await page.screenshot({ type: 'png' });
    const targetFile = path.join(ogDir, `${demo.slug}.png`);
    await sharp(demoPng).png({ compressionLevel: 8 }).toFile(targetFile);
    console.log('Ditulis:', targetFile, fs.statSync(targetFile).size, 'bytes');
  }

  await browser.close();
  console.log('Semua OG images berhasil dibuat!');
})();
