// _archives/putaran-11/scripts/ambil-tangkapan-putaran-13.cjs
const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');
const http = require('http');

const ROOT = path.resolve(__dirname, '../../..');
const OUT_DIR = path.join(ROOT, 'docs', 'audit-putaran-13');
const PORT = 4178;
const BASE_URL = `http://127.0.0.1:${PORT}`;

fs.mkdirSync(OUT_DIR, { recursive: true });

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

  // 1. Mobile 390x844: Etalase
  console.log('Mengambil tangkapan layar etalase mobile (390x844)...');
  const page390 = await browser.newPage();
  await page390.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await page390.goto(BASE_URL, { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 1000));

  const elWork390 = await page390.$('#work');
  if (elWork390) {
    const outPath = path.join(OUT_DIR, 'etalase-390x844.jpg');
    await elWork390.screenshot({ path: outPath, type: 'jpeg', quality: 90 });
    console.log('  ✓', path.basename(outPath));
  }
  await page390.close();

  // 2. Mobile 360x780: Etalase
  console.log('Mengambil tangkapan layar etalase mobile (360x780)...');
  const page360 = await browser.newPage();
  await page360.setViewport({ width: 360, height: 780, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await page360.goto(BASE_URL, { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 1000));

  const elWork360 = await page360.$('#work');
  if (elWork360) {
    const outPath = path.join(OUT_DIR, 'etalase-360x780.jpg');
    await elWork360.screenshot({ path: outPath, type: 'jpeg', quality: 90 });
    console.log('  ✓', path.basename(outPath));
  }
  await page360.close();

  await browser.close();
  server.close();
  console.log('Selesai! Seluruh tangkapan layar tersimpan di docs/audit-putaran-13/');
}

capture().catch((err) => {
  console.error('Error saat capture:', err);
  process.exit(1);
});
