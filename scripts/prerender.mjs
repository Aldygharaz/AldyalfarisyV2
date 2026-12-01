import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execSync } from 'node:child_process';
import Beasties from 'beasties';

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

const assetFiles = fs.readdirSync(path.join(root, 'dist/assets'));
const jostFont = assetFiles.find((f) => f.startsWith('jost-latin-wght-normal-') && f.endsWith('.woff2'));
const interFont = assetFiles.find((f) => f.startsWith('inter-latin-wght-normal-') && f.endsWith('.woff2'));
const jostFontPreload = jostFont ? `<link rel="preload" href="/assets/${jostFont}" as="font" type="font/woff2" crossorigin>` : '';
const interFontPreload = interFont ? `<link rel="preload" href="/assets/${interFont}" as="font" type="font/woff2" crossorigin>` : '';

const vendorCssFile = assetFiles.find((f) => f.startsWith('vendor-') && f.endsWith('.css'));
const vendorCssContent = vendorCssFile ? fs.readFileSync(path.join(root, 'dist/assets', vendorCssFile), 'utf-8') : '';

const beasties = new Beasties({
  path: path.join(root, 'dist'),
  preload: 'swap',
  pruneSource: false,
  reduceInlineStyles: false,
});

for (const url of ROUTES) {
  const isEn = url === '/en' || url.startsWith('/en/');
  const rendered = render(url, isEn ? 'en' : 'id');

  let pageHtml = template;

  // Atur lang attribute
  pageHtml = pageHtml.replace('<html lang="id">', `<html lang="${rendered.lang}">`);

  // Preload gambar LCP spesifik dan font judul (Jost) di bagian paling atas <head>
  let lcpImagePreload = '';
  if (url === '/' || url === '/en') {
    lcpImagePreload = '<link rel="preload" as="image" href="/images/kasus/kasir/utama-800.webp" imagesrcset="/images/kasus/kasir/utama-800.webp 800w, /images/kasus/kasir/utama.webp 1600w" imagesizes="(max-width: 768px) 100vw, 600px" fetchpriority="high">';
  } else if (url.includes('/contoh/')) {
    const slug = url.replace(/^\/(en\/)?contoh\//, '');
    lcpImagePreload = `<link rel="preload" as="image" href="/images/kasus/${slug}/utama-800.webp" fetchpriority="high">`;
  }

  // Sisipkan inline vendor CSS (@font-face) agar definisi font tersedia seketika tanpa menanti asynchronous stylesheet
  if (vendorCssContent && vendorCssFile) {
    const vendorLinkRegex = new RegExp(`<link[^>]+href="[^"]*${vendorCssFile}"[^>]*>`, 'g');
    pageHtml = pageHtml.replace(vendorLinkRegex, '');
    pageHtml = pageHtml.replace('</head>', `    <style id="font-definitions">${vendorCssContent}</style>\n  </head>`);
  }

  const topHeadPreloads = [lcpImagePreload, jostFontPreload, interFontPreload].filter(Boolean).join('\n    ');
  if (topHeadPreloads) {
    pageHtml = pageHtml.replace(
      '<meta name="viewport" content="width=device-width, initial-scale=1.0" />',
      `<meta name="viewport" content="width=device-width, initial-scale=1.0" />\n    ${topHeadPreloads}`
    );
  }

  // React 19 hoists <link rel="preload"> to the start of renderToString output.
  // Bersihkan tag link tersebut dari #root agar bersih dimulai dari elemen komponen anak.
  let rootHtml = rendered.html;
  let hoistedLinks = '';
  const matchLinks = rootHtml.match(/^(<link [^>]+>)+/);
  if (matchLinks) {
    const rawLinks = matchLinks[0].match(/<link [^>]+>/g) || [];
    hoistedLinks = rawLinks.filter((l) => l.includes('rel="canonical"') || l.includes('rel="stylesheet"')).join('\n');
    rootHtml = rootHtml.slice(matchLinks[0].length);
  }

  // Ekstrak module scripts & modulepreload dari head dan pindahkan ke akhir body agar tidak memblokir unduhan CSS & gambar LCP
  const moduleTags = [];
  pageHtml = pageHtml.replace(/<script type="module"[^>]*><\/script>\s*/g, (m) => {
    moduleTags.push(m.trim());
    return '';
  });
  pageHtml = pageHtml.replace(/<link rel="modulepreload"[^>]*>\s*/g, '');

  // Sisipkan konten SSR ke dalam #root
  pageHtml = pageHtml.replace(
    '<div id="root"></div>',
    `<div id="root">${rootHtml}</div>`
  );

  // Perbarui tag metadata head
  if (rendered.head || hoistedLinks) {
    // Hapus title & meta default agar tidak duplikat
    if (rendered.head) {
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
    }

    // Sisipkan metadata sebelum </head>
    const headInjection = [hoistedLinks, rendered.head].filter(Boolean).join('\n');
    pageHtml = pageHtml.replace('</head>', `${headInjection}\n</head>`);
  }

  if (moduleTags.length > 0) {
    pageHtml = pageHtml.replace('</body>', `  ${moduleTags.join('\n  ')}\n  </body>`);
  }

  // H0: Inlining critical CSS dengan Beasties
  let processedHtml = pageHtml;
  try {
    processedHtml = await beasties.process(pageHtml);
  } catch (err) {
    console.warn(`  ! Beasties gagal pada ${url}:`, err.message);
  }

  // Tentukan path output
  let outDir;
  if (url === '/') {
    outDir = path.join(root, 'dist');
    fs.mkdirSync(outDir, { recursive: true });
    const outFile = path.join(outDir, 'index.html');
    fs.writeFileSync(outFile, processedHtml, 'utf-8');
    console.log(`  ✓ ${url} -> ${outFile}`);
  } else {
    const cleanRelative = url.replace(/^\//, '');
    outDir = path.join(root, 'dist', cleanRelative);
    fs.mkdirSync(outDir, { recursive: true });
    const outFile = path.join(outDir, 'index.html');
    fs.writeFileSync(outFile, processedHtml, 'utf-8');

    // Buat juga file clean URL tanpa trailing slash agar vite preview & CDN tidak jatuh ke SPA fallback
    const cleanHtmlFile = path.join(root, 'dist', `${cleanRelative}.html`);
    fs.mkdirSync(path.dirname(cleanHtmlFile), { recursive: true });
    fs.writeFileSync(cleanHtmlFile, processedHtml, 'utf-8');
    console.log(`  ✓ ${url} -> ${outFile} & ${cleanHtmlFile}`);
  }
}

// 4. Generate sitemap.xml
console.log('🗺️ Membuat dist/sitemap.xml...');
const today = new Date().toISOString().split('T')[0];
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${ROUTES.map((r) => {
  const loc = `https://www.aldyalfarisy.my.id${r}`; // putaran 20: beranda pakai garis miring akhir, sama dengan canonical
  const slug = r.replace(/^\/(en\/)?contoh\//, '');
  const isCaseStudy = r.includes('/contoh/');
  const locId = isCaseStudy ? `https://www.aldyalfarisy.my.id/contoh/${slug}` : 'https://www.aldyalfarisy.my.id/';
  const locEn = isCaseStudy ? `https://www.aldyalfarisy.my.id/en/contoh/${slug}` : 'https://www.aldyalfarisy.my.id/en';
  return `  <url>
    <loc>${loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${r === '/' ? '1.0' : r.startsWith('/contoh') ? '0.8' : '0.6'}</priority>
    <xhtml:link rel="alternate" hreflang="id" href="${locId}" />
    <xhtml:link rel="alternate" hreflang="en" href="${locEn}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${locId}" />
  </url>`;
}).join('\n')}
</urlset>`;

fs.writeFileSync(path.join(root, 'dist/sitemap.xml'), sitemapXml, 'utf-8');
console.log('  ✓ dist/sitemap.xml dibuat');

// 5. Buat 404 fallback page
const notFoundRendered = render('/contoh/tidak-ada', 'id');
let notFoundRoot = notFoundRendered.html;
let notFoundLinks = '';
const match404Links = notFoundRoot.match(/^(<link [^>]+>)+/);
if (match404Links) {
  notFoundLinks = match404Links[0];
  notFoundRoot = notFoundRoot.slice(notFoundLinks.length);
}

let notFoundHtml = template
  .replace('<html lang="id">', `<html lang="${notFoundRendered.lang}">`)
  .replace('<div id="root"></div>', `<div id="root">${notFoundRoot}</div>`);
if (notFoundRendered.head || notFoundLinks) {
  if (notFoundRendered.head) {
    notFoundHtml = notFoundHtml.replace(/<title>[\s\S]*?<\/title>/i, '');
  }
  const notFoundHead = [notFoundLinks, notFoundRendered.head].filter(Boolean).join('\n');
  notFoundHtml = notFoundHtml.replace('</head>', `${notFoundHead}\n</head>`);
}
fs.writeFileSync(path.join(root, 'dist/404.html'), notFoundHtml, 'utf-8');
const notFoundDir = path.join(root, 'dist/contoh/tidak-ada');
fs.mkdirSync(notFoundDir, { recursive: true });
fs.writeFileSync(path.join(notFoundDir, 'index.html'), notFoundHtml, 'utf-8');
fs.writeFileSync(path.join(root, 'dist/contoh/tidak-ada.html'), notFoundHtml, 'utf-8');
console.log('  ✓ dist/404.html & dist/contoh/tidak-ada dibuat');

console.log('✨ Prerender SSG Selesai 100%!');
