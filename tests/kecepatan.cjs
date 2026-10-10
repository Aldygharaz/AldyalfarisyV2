// Tes kecepatan dan SEO dengan Lighthouse (mode HP dan desktop).
// Persiapan sekali: npm i -D lighthouse@12
// Pakai (preview menyala): BASE_URL=http://127.0.0.1:4173 node tests/kecepatan.cjs
// Keluar 1 kalau ada angka di bawah target.

const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const BASE = process.env.BASE_URL || 'http://127.0.0.1:4173';
const OUT = process.env.OUT_DIR || path.join(__dirname, '..', 'docs', 'kecepatan');
fs.mkdirSync(OUT, { recursive: true });
const isWin = process.platform === 'win32';
const RUTE = (process.env.KECEPATAN_ROUTES || '/,/contoh/kasir').split(',');

const TARGET = {
  mobile: { performance: 90, accessibility: 100, 'best-practices': 100, seo: 100, lcp: 3300, tbt: 200, cls: 0.05 },
  desktop: { performance: 97, accessibility: 100, 'best-practices': 100, seo: 100, lcp: 1200, tbt: 100, cls: 0.05 },
};

let fail = 0;
for (const rute of RUTE) {
  for (const mode of ['mobile', 'desktop']) {
    const file = path.join(OUT, `${(rute.replace(/\//g, '_') || '_')}-${mode}.json`);
    const relFile = path.relative('.', file);
    const args = ['lighthouse', BASE + rute, '--output=json', `--output-path=${relFile}`, '--quiet',
      '--only-categories=performance,accessibility,best-practices,seo', '--chrome-flags=--headless=new --no-sandbox'];
    if (mode === 'desktop') args.push('--preset=desktop');
    const r = spawnSync(isWin ? 'npx.cmd' : 'npx', args, { stdio: 'inherit', shell: isWin });
    if (r.status !== 0 || !fs.existsSync(file)) { console.log(`GAGAL menjalankan Lighthouse untuk ${rute} ${mode}`); fail++; continue; }
    const d = JSON.parse(fs.readFileSync(file, 'utf8'));
    const t = TARGET[mode];
    const skor = Object.fromEntries(Object.entries(d.categories).map(([k, v]) => [k, Math.round((v.score || 0) * 100)]));
    const lcp = d.audits['largest-contentful-paint'].numericValue;
    const tbt = d.audits['total-blocking-time'].numericValue;
    const cls = d.audits['cumulative-layout-shift'].numericValue;
    const masalah = [];
    for (const k of ['performance', 'accessibility', 'best-practices', 'seo']) if (skor[k] < t[k]) masalah.push(`${k} ${skor[k]} (target ${t[k]})`);
    if (lcp > t.lcp) masalah.push(`LCP ${Math.round(lcp)} ms (target ${t.lcp})`);
    if (tbt > t.tbt) masalah.push(`TBT ${Math.round(tbt)} ms (target ${t.tbt})`);
    if (cls > t.cls) masalah.push(`CLS ${cls.toFixed(3)} (target ${t.cls})`);
    console.log(`\n== ${rute} ${mode}: ${JSON.stringify(skor)} LCP ${Math.round(lcp)}ms TBT ${Math.round(tbt)}ms CLS ${cls.toFixed(3)}`);
    for (const m of masalah) console.log('   GAGAL ' + m);
    fail += masalah.length;
  }
}
console.log(`\nkecepatan: ${fail} di bawah target. Laporan JSON di ${OUT}`);
process.exit(fail ? 1 : 0);
