// Satu perintah untuk memeriksa web sebelum melapor "selesai". Ada tiga tingkat:
//
//   node scripts/verify.cjs --cepat   (npm run cek)       target 1 menit   dipakai setiap selesai satu kelompok perubahan
//   node scripts/verify.cjs           (npm run verify)    target 3 menit   dipakai sebelum menulis laporan status
//   node scripts/verify.cjs --ketat   (npm run verify:ketat) target 8 menit dipakai SEKALI di akhir putaran
//
// Isi tiap tingkat:
//   cepat : cek-aset, teks-p18, teks-p19, teks-p20, tsc, eslint, build, smoke, alur pesan, gerak, sumber, rapi
//   biasa : cepat + rute, embed, a11y, layar (4 ukuran), audit tata letak (3 lebar), klik-semua (mode cepat)
//   ketat : biasa + layar 10 ukuran, audit tata letak 7 lebar (mode ketat), klik-semua lengkap, kecepatan (Lighthouse beranda:
//           HP simulasi, HP nyata dengan TBT, desktop)
// Opsi: --regresi menambahkan tests/visual-regression.cjs (baru dipakai setelah Bos menyetujui tampilan akhir dan baseline dibuat).
//
// Build dilewati kalau dist/ lebih baru dari semua berkas di src/, public/, index.html, dan scripts/prerender.mjs.
// Tes yang memakai browser dijalankan 2 sekaligus ke satu server preview.
// Ringkasan akhir mencetak waktu tiap langkah dan total. Kode keluar 0 hanya kalau semuanya lulus.

const { spawn, spawnSync } = require('child_process');
const fs = require('fs');
const http = require('http');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const PORT = process.env.VERIFY_PORT || '4173';
const BASE = `http://127.0.0.1:${PORT}`;
const isWin = process.platform === 'win32';
const KETAT = process.argv.includes('--ketat');
const CEPAT = !KETAT && process.argv.includes('--cepat');
const REGRESI = process.argv.includes('--regresi');
const TINGKAT = KETAT ? 'ketat' : CEPAT ? 'cepat' : 'biasa';
const TARGET_DETIK = { cepat: 60, biasa: 180, ketat: 480 }[TINGKAT];
const npx = isWin ? 'npx.cmd' : 'npx';
const T0 = Date.now();
const results = [];
let preview;

function finish(code, msg) {
  if (preview && !preview.killed) {
    if (isWin) spawnSync('taskkill', ['/pid', String(preview.pid), '/t', '/f'], { stdio: 'ignore' });
    else { try { process.kill(-preview.pid); } catch (e) { try { preview.kill(); } catch (e2) {} } }
  }
  const total = (Date.now() - T0) / 1000;
  console.log(`\n================ RINGKASAN VERIFY (${TINGKAT}) ================`);
  for (const r of results) console.log(`${r.ok ? 'LULUS' : 'GAGAL'}  ${r.label}  (${(r.ms / 1000).toFixed(1)} detik)`);
  console.log(`Total waktu: ${total.toFixed(0)} detik (target ${TARGET_DETIK} detik)`);
  if (total > TARGET_DETIK) console.log(`PERINGATAN: lebih lama dari target. Ini bukan kegagalan, tapi sebutkan di laporan.`);
  console.log(msg || (code ? 'ADA YANG GAGAL' : 'SEMUA LULUS'));
  process.exit(code);
}

function run(label, cmd, args, env = {}) {
  const t0 = Date.now();
  process.stdout.write(`\n>>> ${label}\n`);
  const r = spawnSync(cmd, args, { cwd: ROOT, stdio: 'inherit', shell: isWin, env: { ...process.env, ...env } });
  results.push({ label, ok: r.status === 0, ms: Date.now() - t0 });
  if (r.status !== 0) finish(1, `${label} GAGAL`);
}

// jalankan beberapa tes browser bersamaan; keluaran tiap tes ditampung lalu dicetak utuh setelah selesai
function runPar(jobs, n = 3) {
  return new Promise((resolve) => {
    const antre = [...jobs];
    let jalan = 0;
    const next = () => {
      if (!antre.length && !jalan) return resolve();
      while (jalan < n && antre.length) {
        const j = antre.shift();
        jalan++;
        const t0 = Date.now();
        let out = '';
        const p = spawn('node', j.args, { cwd: ROOT, shell: isWin, env: { ...process.env, ...j.env } });
        p.stdout.on('data', (d) => { out += d; });
        p.stderr.on('data', (d) => { out += d; });
        p.on('close', (code) => {
          jalan--;
          const ms = Date.now() - t0;
          const LOG_DIR = path.join(ROOT, 'docs', 'verify-log', process.env.VERIFY_LOG_TAG || 'terakhir');
          fs.mkdirSync(LOG_DIR, { recursive: true });
          fs.writeFileSync(path.join(LOG_DIR, j.label.replace(/[^\w-]+/g, '_') + '.txt'), out);
          process.stdout.write(`\n>>> ${j.label} (${(ms / 1000).toFixed(1)} detik)\n${out.split('\n').slice(-40).join('\n')}\n`);
          results.push({ label: j.label, ok: code === 0, ms });
          next();
        });
      }
    };
    next();
  });
}

function waitFor(url, ms) {
  const until = Date.now() + ms;
  return new Promise((resolve, reject) => {
    const tick = () => {
      http.get(url, (res) => { res.resume(); resolve(); }).on('error', () => {
        if (Date.now() > until) reject(new Error('preview tidak menyala'));
        else setTimeout(tick, 300);
      });
    };
    tick();
  });
}

function newest(p) {
  if (!fs.existsSync(p)) return 0;
  const st = fs.statSync(p);
  if (!st.isDirectory()) return st.mtimeMs;
  let m = 0;
  for (const f of fs.readdirSync(p)) m = Math.max(m, newest(path.join(p, f)));
  return m;
}
function buildMasihBaru() {
  const dist = path.join(ROOT, 'dist', 'index.html');
  if (!fs.existsSync(dist)) return false;
  const sumber = Math.max(...['src', 'public', 'index.html', 'scripts/prerender.mjs', 'vite.config.ts', 'package.json'].map((p) => newest(path.join(ROOT, p))));
  return fs.statSync(dist).mtimeMs > sumber;
}

(async () => {
  run('Cek aset, slug, nomor WA, teks terlarang (cek-aset)', 'node', ['scripts/cek-aset.cjs']);
  run('Teks putaran 18 terpasang persis (teks-p18)', 'node', ['tests/teks-p18.cjs']);
  run('Teks putaran 19 terpasang persis (teks-p19)', 'node', ['tests/teks-p19.cjs']);
  run('Teks putaran 20 terpasang persis dan sesuai aturan gaya (teks-p20)', 'node', ['tests/teks-p20.cjs']);
  run('Typecheck (tsc -b)', npx, ['tsc', '-b']);
  run('Lint (eslint, peringatan dihitung gagal)', npx, ['eslint', '.', '--max-warnings=0']);
  if (buildMasihBaru() && !process.argv.includes('--build')) results.push({ label: 'Build SSG (dilewati, dist/ masih baru; pakai --build untuk memaksa)', ok: true, ms: 0 });
  else run('Build SSG (prerender.mjs)', 'node', ['scripts/prerender.mjs']);

  process.stdout.write(`\n>>> Menyalakan preview di ${BASE}\n`);
  preview = spawn(npx, ['vite', 'preview', '--host', '127.0.0.1', '--port', PORT, '--strictPort'], {
    cwd: ROOT, shell: isWin, detached: !isWin, stdio: 'ignore',
  });
  try { await waitFor(BASE, 30000); } catch (e) { finish(1, e.message); }

  const env = { BASE_URL: BASE };
  const jobs = [
    { label: 'Tes smoke', args: ['tests/smoke.cjs'], env },
    { label: 'Tes alur pesan', args: ['tests/orderflow.cjs'], env },
    // putaran 15: satu-satunya tes yang memakai gerak normal (tes lain memakai "kurangi gerak"), jadi dijalankan di semua tingkat
    { label: 'Tes gerak dan interaksi', args: ['tests/gerak.cjs'], env },
    // putaran 18: penanda sumber chat WhatsApp (?dari=tiktok -> (web-hero-tiktok))
    { label: 'Tes penanda sumber WhatsApp', args: ['tests/sumber.cjs'], env },
    // putaran 19: bug tampilan yang ditemukan di audit tidak boleh kembali
    { label: 'Tes kerapian tampilan', args: ['tests/rapi.cjs'], env },
  ];
  if (!CEPAT) {
    jobs.push(
      { label: 'Tes rute', args: ['tests/routes.cjs'], env },
      { label: 'Tes embed', args: ['tests/embed.cjs'], env },
      { label: 'Tes aksesibilitas', args: ['tests/a11y.cjs'], env },
      KETAT
        ? { label: 'Tes layar (10 ukuran)', args: ['tests/layar.cjs'], env }
        : { label: 'Tes layar (4 ukuran)', args: ['tests/layar.cjs'], env: { ...env, LAYAR_UKURAN: '1366x768,1093x614,390x844,360x780' } },
      KETAT
        ? { label: 'Audit tata letak (7 lebar, mode ketat)', args: ['tests/visual-audit.cjs'], env: { ...env, AUDIT_KETAT: '1' } }
        : { label: 'Audit tata letak (3 lebar)', args: ['tests/visual-audit.cjs'], env: { ...env, AUDIT_WIDTHS: '390,1366,1920' } },
      { label: `Tes klik semua (${KETAT ? 'lengkap' : 'cepat'})`, args: ['tests/klik-semua.cjs'], env: { ...env, KLIK_KETAT: KETAT ? '1' : '' } },
    );
    if (REGRESI) jobs.push({ label: 'Tes regresi visual', args: ['tests/visual-regression.cjs'], env });
  }
  // 2 tes sekaligus: lebih dari itu, laptop mulai kehabisan tenaga dan tangkapan layar bisa time out
  await runPar(jobs, 2);
  // Lighthouse dijalankan sendirian supaya angkanya tidak terganggu tes lain
  if (KETAT) {
    const t0 = Date.now();
    const label = 'Tes kecepatan (Lighthouse, beranda: HP simulasi, HP nyata, desktop)';
    process.stdout.write(`\n>>> ${label}\n`);
    const r = spawnSync('node', ['tests/kecepatan.cjs'], { cwd: ROOT, stdio: ['ignore', 'pipe', 'pipe'], encoding: 'utf8', shell: isWin, env: { ...process.env, ...env, KECEPATAN_ROUTES: '/' } });
    const out = (r.stdout || '') + (r.stderr || '');
    process.stdout.write(out);
    const LOG_DIR = path.join(ROOT, 'docs', 'verify-log', process.env.VERIFY_LOG_TAG || 'terakhir');
    fs.mkdirSync(LOG_DIR, { recursive: true });
    fs.writeFileSync(path.join(LOG_DIR, label.replace(/[^\w-]+/g, '_') + '.txt'), out);
    results.push({ label: 'Tes kecepatan (Lighthouse, beranda)', ok: r.status === 0, ms: Date.now() - t0 });
  }
  finish(results.every((r) => r.ok) ? 0 : 1);
})();
