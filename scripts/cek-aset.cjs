// Pemeriksaan statis cepat (tanpa browser) yang WAJIB lulus sebelum build.
// Kenapa ada: di Windows nama file tidak peka huruf besar kecil, jadi "/videos/Sokara-hrms-poster.webp"
// tetap tampil di laptop walau file aslinya "Sokara-HRMS-poster.webp". Di Vercel (Linux) gambar itu RUSAK.
// Skrip ini membandingkan nama persis, huruf demi huruf, jadi masalah itu ketahuan di laptop juga.
//
// Pakai: node scripts/cek-aset.cjs
// Keluar 1 kalau ada temuan error.

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'src');
const PUB = path.join(ROOT, 'public');
const errors = [];
const warns = [];

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/\.(tsx?|jsx?|css|html|json)$/.test(e.name)) out.push(p);
  }
  return out;
}

// Cek keberadaan file dengan nama PERSIS (peka huruf besar kecil) di semua OS.
function existsExact(rel) {
  const parts = rel.replace(/^\//, '').split('/').filter(Boolean);
  let dir = PUB;
  for (let i = 0; i < parts.length; i++) {
    let names;
    try { names = fs.readdirSync(dir); } catch (e) { return false; }
    if (!names.includes(parts[i])) return false;
    dir = path.join(dir, parts[i]);
  }
  return true;
}

const files = walk(SRC).concat([path.join(ROOT, 'index.html')]);
const rel = (f) => path.relative(ROOT, f).replace(/\\/g, '/');
const lineOf = (txt, idx) => txt.slice(0, idx).split('\n').length;

// 1. Aset statis yang dirujuk harus ada dengan nama persis
const ASSET = /["'`](\/(?:images|videos|og|contoh|fonts|icons)?\/?[\w\-./]+\.(?:webp|png|jpe?g|svg|gif|avif|mp4|webm|woff2?|ico|pdf))["'`]/g;
for (const f of files) {
  const txt = fs.readFileSync(f, 'utf8');
  for (const m of txt.matchAll(ASSET)) {
    const p = m[1];
    if (!p.startsWith('/')) continue;
    if (!existsExact(p)) {
      const loose = (() => { try { const d = path.join(PUB, path.dirname(p)); return fs.readdirSync(d).find((n) => n.toLowerCase() === path.basename(p).toLowerCase()); } catch (e) { return null; } })();
      errors.push(`ASET-HILANG ${p}  (${rel(f)}:${lineOf(txt, m.index)})${loose ? `  -> yang ada: ${path.dirname(p)}/${loose} (beda huruf besar/kecil, RUSAK di Vercel)` : '  -> file tidak ada sama sekali'}`);
    }
  }
}

// 2. Slug studi kasus di tautan harus terdaftar di src/lib/demos.ts
let slugs = [];
try {
  const demos = fs.readFileSync(path.join(SRC, 'lib', 'demos.ts'), 'utf8');
  slugs = [...demos.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]);
} catch (e) { errors.push('demos.ts tidak terbaca'); }
const SLUG = /\/contoh\/([a-z0-9-]+)/g;
for (const f of files) {
  const txt = fs.readFileSync(f, 'utf8');
  for (const m of txt.matchAll(SLUG)) {
    const s = m[1];
    if (s === 'kedai-kopi') continue; // contoh website statis di public/
    if (!slugs.includes(s) && !txt.slice(m.index - 5, m.index).includes('$')) errors.push(`SLUG-TIDAK-TERDAFTAR /contoh/${s}  (${rel(f)}:${lineOf(txt, m.index)})  slug sah: ${slugs.join(', ')}`);
  }
}

// 2b. Nilai slug yang ditulis manual di luar demos.ts (mis. daftar tautan footer) juga harus sah
for (const f of files) {
  if (/lib\/demos\.ts$/.test(rel(f))) continue;
  const txt = fs.readFileSync(f, 'utf8');
  for (const m of txt.matchAll(/slug:\s*['"]([a-z0-9-]+)['"]/g)) {
    if (!slugs.includes(m[1])) errors.push(`SLUG-TIDAK-TERDAFTAR slug '${m[1]}'  (${rel(f)}:${lineOf(txt, m.index)})  slug sah: ${slugs.join(', ')}`);
  }
}

// 3. Satu nomor WhatsApp dan satu email di seluruh situs
const phones = new Map();
const emails = new Map();
for (const f of files) {
  const txt = fs.readFileSync(f, 'utf8');
  for (const m of txt.matchAll(/\b62\d{9,12}\b/g)) phones.set(m[0], (phones.get(m[0]) || []).concat(`${rel(f)}:${lineOf(txt, m.index)}`));
  for (const m of txt.matchAll(/[\w.+-]+@[\w-]+\.[\w.]+/g)) if (!/noreply|example|anthropic/.test(m[0])) emails.set(m[0], (emails.get(m[0]) || []).concat(`${rel(f)}:${lineOf(txt, m.index)}`));
}
if (phones.size > 1) errors.push(`NOMOR-WA-GANDA ${[...phones].map(([k, v]) => `${k} (${v.length}x, mis. ${v[0]})`).join(' vs ')}`);
if (emails.size > 1) errors.push(`EMAIL-GANDA ${[...emails].map(([k, v]) => `${k} (${v.length}x, mis. ${v[0]})`).join(' vs ')}`);

// 4. Domain demo harus satu sumber (src/lib/demos.ts)
const hosts = new Map();
for (const f of files) {
  const txt = fs.readFileSync(f, 'utf8');
  for (const m of txt.matchAll(/https:\/\/([a-z0-9-]+\.(?:aldyalfarisy\.my\.id|netlify\.app|vercel\.app))/g)) {
    if (m[1].startsWith('www.')) continue;
    hosts.set(m[1], (hosts.get(m[1]) || new Set()).add(rel(f)));
  }
}
const demoHostFiles = [...hosts].filter(([, v]) => [...v].some((x) => !x.endsWith('lib/demos.ts')));
if (demoHostFiles.length) warns.push(`DOMAIN-DEMO-DI-LUAR-demos.ts: ${demoHostFiles.map(([k, v]) => `${k} di ${[...v].join(', ')}`).join(' ; ')}`);

// 5. Tanda pisah panjang (semua file) dan klaim mutlak (hanya file teks konten)
const DASH = /[\u2013\u2014]/g;
const CLAIM = /\b100 ?%|\b100 ?persen|\bdijamin\b|\bterbaik\b|\bmutlak\b|\bsempurna\b|\bguarantee(d)?\b|\bzero\b|\b\d{1,3}[.,]?\d{3}\+/gi;
for (const f of files) {
  const txt = fs.readFileSync(f, 'utf8');
  const isContent = /locales\/content\.ts|lib\/caseStudies\.ts/.test(rel(f));
  const checks = isContent ? [DASH, CLAIM] : [DASH];
  if (isContent) for (const m of txt.matchAll(/\binstan(t)?\b|\breal-time\b|\bseamless\b|\bmulus\b/gi)) warns.push(`KLAIM-LEMBUT "${m[0]}" (${rel(f)}:${lineOf(txt, m.index)}) pertimbangkan diganti kalimat yang bisa dibuktikan`);
  for (const re of checks) for (const m of txt.matchAll(re)) {
    const ln = txt.split('\n')[lineOf(txt, m.index) - 1];
    if (/^\s*(\/\/|\*|\/\*)/.test(ln)) continue;
    errors.push(`TEKS-TERLARANG "${m[0]}"  (${rel(f)}:${lineOf(txt, m.index)})  ${ln.trim().slice(0, 100)}`);
  }
}

// 6. Komponen yang tidak diimpor di mana pun (kode mati)
const all = files.map((f) => fs.readFileSync(f, 'utf8')).join('\n');
for (const f of walk(path.join(SRC, 'sections')).concat(walk(path.join(SRC, 'components')))) {
  if (!/\.tsx$/.test(f)) continue;
  const name = path.basename(f, '.tsx');
  const re = new RegExp(`(import\\s+${name}\\b|from\\s+['"][./\\w-]*/${name}['"]|import\\(['"][./\\w-]*/${name}['"]\\))`);
  if (!re.test(all)) warns.push(`KODE-MATI ${rel(f)} tidak diimpor di mana pun, hapus`);
}

for (const w of warns) console.log('PERINGATAN', w);
for (const e of errors) console.log('ERROR', e);
console.log(`\ncek-aset: ${errors.length} error, ${warns.length} peringatan`);
process.exit(errors.length ? 1 : 0);
