// scripts/prerender.mjs - Static Site Generation (SSG) prerender script
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execSync } from 'node:child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

const SLUGS = [
  'kasir',
  'toko-online',
  'pembukuan',
  'absensi-gaji',
  'pelanggan',
  'booking-spa',
  'kelas-online',
];

const ROUTES = [
  '/',
  '/en',
  ...SLUGS.map((s) => `/contoh/${s}`),
  ...SLUGS.map((s) => `/en/contoh/${s}`),
];

console.log('🚀 Memulai proses Prerender SSG...');

// 1. Build Client Bundle
console.log('📦 1/3 Membangun Client Bundle (vite build)...');
execSync('npx vite build --outDir dist', { stdio: 'inherit', cwd: root });

// 2. Build Server SSR Bundle
console.log('📦 2/3 Membangun Server SSR Bundle (vite build --ssr)...');
execSync('npx vite build --ssr src/entry-server.tsx --outDir dist-ssr', {
  stdio: 'inherit',
  cwd: root,
});

// 3. Render Setiap Rute ke HTML Statis
console.log('📄 3/3 Merender halaman statis untuk 16 rute...');
const template = fs.readFileSync(path.join(root, 'dist/index.html'), 'utf-8');
const serverEntryUrl = pathToFileURL(path.join(root, 'dist-ssr/entry-server.js')).href;
const { render } = await import(serverEntryUrl);

for (const url of ROUTES) {
  const isEn = url === '/en' || url.startsWith('/en/');
  const rendered = render(url, isEn ? 'en' : 'id');

  let pageHtml = template;

  // Atur lang attribute
  pageHtml = pageHtml.replace('<html lang="id">', `<html lang="${rendered.lang}">`);

  // Sisipkan konten SSR ke dalam #root
  pageHtml = pageHtml.replace(
    '<div id="root"></div>',
    `<div id="root">${rendered.html}</div>`
  );

  // Perbarui tag metadata head
  if (rendered.head) {
    // Hapus title & meta default agar tidak duplikat
    pageHtml = pageHtml.replace(/<title>[\s\S]*?<\/title>/i, '');
    pageHtml = pageHtml.replace(/<meta name="description"[\s\S]*?>/i, '');
    pageHtml = pageHtml.replace(/<link rel="canonical"[\s\S]*?>/i, '');
    pageHtml = pageHtml.replace(/<meta property="og:title"[\s\S]*?>/i, '');
    pageHtml = pageHtml.replace(/<meta property="og:description"[\s\S]*?>/i, '');
    pageHtml = pageHtml.replace(/<meta property="og:image"[\s\S]*?>/i, '');
    pageHtml = pageHtml.replace(/<meta property="og:url"[\s\S]*?>/i, '');
    pageHtml = pageHtml.replace(/<meta property="twitter:title"[\s\S]*?>/i, '');
    pageHtml = pageHtml.replace(/<meta property="twitter:description"[\s\S]*?>/i, '');
    pageHtml = pageHtml.replace(/<meta property="twitter:image"[\s\S]*?>/i, '');

    // Sisipkan metadata baru sebelum </head>
    pageHtml = pageHtml.replace('</head>', `${rendered.head}\n</head>`);
  }

  // Tentukan path output
  let outDir;
  if (url === '/') {
    outDir = path.join(root, 'dist');
  } else {
    outDir = path.join(root, 'dist', url.replace(/^\//, ''));
  }

  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, 'index.html');
  fs.writeFileSync(outFile, pageHtml, 'utf-8');
  console.log(`  ✓ ${url} -> ${outFile}`);
}

// 4. Generate sitemap.xml
console.log('🗺️ Membuat dist/sitemap.xml...');
const today = new Date().toISOString().split('T')[0];
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${ROUTES.map((r) => {
  const loc = `https://www.aldyalfarisy.my.id${r === '/' ? '' : r}`;
  return `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${r === '/' ? '1.0' : r.startsWith('/contoh') ? '0.8' : '0.6'}</priority>
  </url>`;
}).join('\n')}
</urlset>`;

fs.writeFileSync(path.join(root, 'dist/sitemap.xml'), sitemapXml, 'utf-8');
console.log('  ✓ dist/sitemap.xml dibuat');

// 5. Buat 404 fallback page
const notFoundHtml = template
  .replace('<title>.*?</title>', '<title>Halaman Tidak Ditemukan — Aldy Alfarisy</title>')
  .replace(
    '<div id="root"></div>',
    '<div id="root"><main style="min-height:80vh;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:40px 20px"><h1 style="font-size:36px;font-weight:700">404</h1><p style="color:#64748B;margin:12px 0 24px">Halaman yang Anda cari tidak ditemukan.</p><a href="/" style="background:#2563EB;color:#fff;padding:10px 20px;border-radius:8px;text-decoration:none;font-weight:600">Kembali ke Beranda</a></main></div>'
  );
fs.writeFileSync(path.join(root, 'dist/404.html'), notFoundHtml, 'utf-8');
const notFoundDir = path.join(root, 'dist/contoh/tidak-ada');
fs.mkdirSync(notFoundDir, { recursive: true });
fs.writeFileSync(path.join(notFoundDir, 'index.html'), notFoundHtml, 'utf-8');
console.log('  ✓ dist/404.html & dist/contoh/tidak-ada dibuat');

console.log('✨ Prerender SSG Selesai 100%!');
