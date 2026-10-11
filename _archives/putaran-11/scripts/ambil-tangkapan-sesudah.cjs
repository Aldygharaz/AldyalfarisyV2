// _archives/putaran-11/scripts/ambil-tangkapan-sesudah.cjs
const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');
const http = require('http');

const ROOT = path.resolve(__dirname, '../../..');
const OUT_DIR = path.join(ROOT, 'docs', 'audit-putaran-12', 'sesudah');
const PORT = 4174;
const BASE_URL = `http://127.0.0.1:${PORT}`;

fs.mkdirSync(OUT_DIR, { recursive: true });

const SECTIONS = [
  { id: 'introHero', selector: '#introHero', name: 'introHero' },
  { id: 'masalah', selector: '#masalah', name: 'masalah' },
  { id: 'work', selector: '#work', name: 'work' },
  { id: 'process', selector: '#process', name: 'process' },
  { id: 'about', selector: '#about', name: 'about' },
  { id: 'paket', selector: '#paket', name: 'paket' },
  { id: 'faq', selector: '#faq', name: 'faq' },
  { id: 'pesan', selector: '#pesan', name: 'pesan' },
  { id: 'footer', selector: 'footer', name: 'footer' },
];

function serveStatic(distDir, port) {
  const mime = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.webp': 'image/webp',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.woff2': 'font/woff2',
    '.json': 'application/json',
  };

  const server = http.createServer((req, res) => {
    let reqPath = decodeURIComponent(req.url.split('?')[0]);
    if (reqPath.endsWith('/')) reqPath += 'index.html';
    let filePath = path.join(distDir, reqPath);

    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, 'index.html');
    }

    if (!fs.existsSync(filePath)) {
      filePath = path.join(distDir, 'index.html');
    }

    const ext = path.extname(filePath);
    res.writeHead(200, { 'Content-Type': mime[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  });

  return new Promise((resolve) => {
    server.listen(port, '127.0.0.1', () => resolve(server));
  });
}

async function capture() {
  console.log('Membuka static server di port', PORT);
  const server = await serveStatic(path.join(ROOT, 'dist'), PORT);

  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  // 1. Desktop 1366x768
  console.log('Mengambil tangkapan layar desktop (1366x768)...');
  const desktopPage = await browser.newPage();
  await desktopPage.setViewport({ width: 1366, height: 768, deviceScaleFactor: 1 });
  await desktopPage.goto(BASE_URL, { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 1000));

  for (const s of SECTIONS) {
    const el = await desktopPage.$(s.selector);
    if (el) {
      const outPath = path.join(OUT_DIR, `1366-${s.name}.jpg`);
      await el.screenshot({ path: outPath, type: 'jpeg', quality: 90 });
      console.log('  ✓', path.basename(outPath));
    } else {
      console.warn('  ! Elemen tidak ditemukan:', s.selector);
    }
  }
  await desktopPage.close();

  // 2. Mobile 390x844
  console.log('Mengambil tangkapan layar mobile (390x844)...');
  const mobilePage = await browser.newPage();
  await mobilePage.setViewport({
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  await mobilePage.goto(BASE_URL, { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 1000));

  for (const s of SECTIONS) {
    const el = await mobilePage.$(s.selector);
    if (el) {
      const outPath = path.join(OUT_DIR, `m-${s.name}.jpg`);
      await el.screenshot({ path: outPath, type: 'jpeg', quality: 90 });
      console.log('  ✓', path.basename(outPath));
    } else {
      console.warn('  ! Elemen tidak ditemukan:', s.selector);
    }
  }
  await mobilePage.close();

  await browser.close();
  server.close();
  console.log('Selesai! Seluruh tangkapan layar tersimpan di docs/audit-putaran-11/sesudah/');
}

capture().catch((err) => {
  console.error(err);
  process.exit(1);
});
