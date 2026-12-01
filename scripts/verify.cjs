// Satu perintah untuk memeriksa web sebelum melapor "selesai". Ada tiga tingkat + mode berubah:
//
//   node scripts/verify.cjs --cepat            (npm run cek)          target 40 detik   dipakai setiap selesai satu kelompok perubahan
//   node scripts/verify.cjs --cepat --berubah  (npm run cek:berubah)  target 25 detik   hanya memeriksa tes yang relevan dengan berkas berubah
//   node scripts/verify.cjs                    (npm run verify)       target 100 detik  dipakai sebelum menulis laporan status
//   node scripts/verify.cjs --ketat            (npm run verify:ketat) target 150 detik  dipakai SEKALI di akhir putaran
//
// Isi tiap tingkat:
//   cepat : cek-aset, teks-p18, teks-p19, teks-p20, tsc, eslint (--cache), build, smoke, alur pesan, gerak, sumber, rapi
//   biasa : cepat + rute, embed, a11y, layar (4 ukuran), audit tata letak (3 lebar), klik-semua (cepat, sendirian)
//   ketat : biasa + layar 10 ukuran, audit tata letak 7 lebar (mode ketat), klik-semua lengkap (sendirian),
//           kecepatan (Lighthouse beranda: HP simulasi, HP nyata dengan TBT, desktop)
// Opsi: --regresi menambahkan tests/visual-regression.cjs (baru dipakai setelah Bos menyetujui tampilan akhir dan baseline dibuat).
//       --build memaksa build ulang meski dist/ masih baru.
//
// Putaran 20: tes browser ringan memakai satu Chrome bersama (terisolasi per BrowserContext), paralel bawaan VERIFY_PARALEL=3.
// Klik-semua dan Lighthouse dijalankan terakhir secara sendirian agar tidak saling berebut CPU/fokus.
// Build dilewati kalau dist/ lebih baru dari semua berkas di src/, public/, index.html, dan scripts/prerender.mjs.
// Log lengkap tiap tes disimpan di docs/verify-log/<VERIFY_LOG_TAG|terakhir>/ untuk pembanding banding-cek.cjs.

const { spawn, spawnSync } = require('child_process');
const crypto = require('crypto');
const fs = require('fs');
const http = require('http');
const path = require('path');
const puppeteer = require('puppeteer');
const { cariChrome } = require(path.join(__dirname, '..', 'tests', '_browser.cjs'));

const ROOT = path.join(__dirname, '..');
const PORT = process.env.VERIFY_PORT || '4173';
const BASE = `http://127.0.0.1:${PORT}`;
const isWin = process.platform === 'win32';
const KETAT = process.argv.includes('--ketat');
const CEPAT = !KETAT && process.argv.includes('--cepat');
const BERUBAH = !KETAT && process.argv.includes('--berubah');
const REGRESI = process.argv.includes('--regresi');
const TINGKAT = KETAT ? 'ketat' : CEPAT ? 'cepat' : 'biasa';
const TARGET_DETIK = BERUBAH ? 25 : { cepat: 40, biasa: 100, ketat: 150 }[TINGKAT];
const CACHE_DIR = path.join(ROOT, 'node_modules', '.cache');
const CACHE_LULUS = path.join(CACHE_DIR, 'verify-lulus.json');
const LOG_DIR = path.join(ROOT, 'docs', 'verify-log', process.env.VERIFY_LOG_TAG || 'terakhir');
const npx = isWin ? 'npx.cmd' : 'npx';
const T0 = Date.now();
const results = [];
let preview;
let chromeBersama;

function sidikJari() {
  const peta = {};
  const kunjungi = (rel) => {
    const abs = path.join(ROOT, rel);
    if (!fs.existsSync(abs)) return;
    const st = fs.statSync(abs);
    if (st.isDirectory()) {
      for (const f of fs.readdirSync(abs)) kunjungi(rel ? `${rel}/${f}` : f);
    } else {
      const k = rel.replace(/\\/g, '/');
      peta[k] = crypto.createHash('sha1').update(fs.readFileSync(abs)).digest('hex');
    }
  };
  for (const target of ['src', 'public', 'scripts', 'tests', 'index.html', 'package.json']) kunjungi(target);
  return peta;
}

function tulisLog(label, out) {
  fs.mkdirSync(LOG_DIR, { recursive: true });
  fs.writeFileSync(path.join(LOG_DIR, label.replace(/[^\w-]+/g, '_') + '.txt'), out);
}

async function tutupBrowserBersama() {
  if (chromeBersama) {
    const b = chromeBersama;
    chromeBersama = null;
    try { await b.close(); } catch { /* abaikan saat keluar */ }
  }
}

async function finish(code, msg) {
  await tutupBrowserBersama();
  if (preview && !preview.killed) {
    if (isWin) spawnSync('taskkill', ['/pid', String(preview.pid), '/t', '/f'], { stdio: 'ignore' });
    else { try { process.kill(-preview.pid); } catch { try { preview.kill(); } catch { /* ignore */ } } }
  }
  if (code === 0) {
    try {
      fs.mkdirSync(CACHE_DIR, { recursive: true });
      fs.writeFileSync(CACHE_LULUS, JSON.stringify(sidikJari(), null, 2));
    } catch { /* abaikan kegagalan tulis cache */ }
  }
  const total = (Date.now() - T0) / 1000;
  console.log(`\n================ RINGKASAN VERIFY (${TINGKAT}${BERUBAH ? '+berubah' : ''}) ================`);
  for (const r of results) console.log(`${r.ok ? 'LULUS' : 'GAGAL'}  ${r.label}  (${(r.ms / 1000).toFixed(1)} detik)`);
  console.log(`Total waktu: ${total.toFixed(0)} detik (target ${TARGET_DETIK} detik)`);
  if (total > TARGET_DETIK) console.log(`PERINGATAN: lebih lama dari target. Ini bukan kegagalan, tapi sebutkan di laporan.`);
  console.log(msg || (code ? 'ADA YANG GAGAL' : 'SEMUA LULUS'));
  process.exit(code);
}

async function run(label, cmd, args, env = {}) {
  const t0 = Date.now();
  process.stdout.write(`\n>>> ${label}\n`);
  const r = spawnSync(cmd, args, { cwd: ROOT, stdio: 'inherit', shell: isWin, env: { ...process.env, ...env } });
  results.push({ label, ok: r.status === 0, ms: Date.now() - t0 });
  if (r.status !== 0) await finish(1, `${label} GAGAL`);
}

function runSyncLog(label, args, extraEnv = {}, fullPrint = false) {
  const t0 = Date.now();
  process.stdout.write(`\n>>> ${label}\n`);
  const r = spawnSync('node', args, { cwd: ROOT, stdio: ['ignore', 'pipe', 'pipe'], encoding: 'utf8', shell: isWin, env: { ...process.env, ...extraEnv } });
  const ms = Date.now() - t0;
  const out = (r.stdout || '') + (r.stderr || '');
  tulisLog(label, out);
  const printed = fullPrint ? out : out.split('\n').slice(-40).join('\n') + '\n';
  process.stdout.write(printed);
  results.push({ label, ok: r.status === 0, ms });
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
          tulisLog(j.label, out);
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

function rencanaBerubah() {
  if (!BERUBAH) return null;
  if (!fs.existsSync(CACHE_LULUS)) {
    console.log('Mode berubah: belum ada catatan lulus sebelumnya, menjalankan tingkat cepat penuh.');
    return { tipe: 'cepat' };
  }
  const lama = JSON.parse(fs.readFileSync(CACHE_LULUS, 'utf8'));
  const baru = sidikJari();
  const kunci = new Set([...Object.keys(lama), ...Object.keys(baru)]);
  const berubah = [...kunci].filter((k) => lama[k] !== baru[k]);
  if (!berubah.length) {
    console.log('Mode berubah: 0 berkas berubah, tes yang dijalankan: cek-aset, teks-p18/19/20, tsc');
    return { tipe: 'nol', statisOnly: true };
  }
  const adaScriptTes = berubah.some((f) => /^(scripts\/|tests\/|package\.json$)/.test(f));
  const contoh = berubah.slice(0, 3).join(', ');
  if (adaScriptTes) {
    console.log(`Mode berubah: ${berubah.length} berkas berubah (contoh: ${contoh}), tes yang dijalankan: tingkat biasa penuh`);
    return { tipe: 'biasa' };
  }
  const hanyaTeks = berubah.every((f) => /^src\/locales\//.test(f) || f === 'src/lib/caseStudies.ts');
  if (hanyaTeks) {
    console.log(`Mode berubah: ${berubah.length} berkas berubah (contoh: ${contoh}), tes yang dijalankan: cek-aset, teks-p18/19/20, tsc, build, smoke`);
    return { tipe: 'teks' };
  }
  const hanyaCss = berubah.every((f) => /\.css$/i.test(f));
  if (hanyaCss) {
    console.log(`Mode berubah: ${berubah.length} berkas berubah (contoh: ${contoh}), tes yang dijalankan: build, rapi, layar (4 ukuran), audit tata letak (3 lebar)`);
    return { tipe: 'css' };
  }
  const campuranTeksCss = berubah.every((f) => /^src\/locales\//.test(f) || f === 'src/lib/caseStudies.ts' || /\.css$/i.test(f));
  if (campuranTeksCss) {
    console.log(`Mode berubah: ${berubah.length} berkas berubah (contoh: ${contoh}), tes yang dijalankan: cek-aset, teks-p18/19/20, tsc, build, smoke, rapi, layar (4 ukuran), audit tata letak (3 lebar)`);
    return { tipe: 'teks+css' };
  }
  console.log(`Mode berubah: ${berubah.length} berkas berubah (contoh: ${contoh}), tes yang dijalankan: tingkat cepat penuh + klik-semua cepat`);
  return { tipe: 'kode' };
}

(async () => {
  const rencana = rencanaBerubah();
  const tipe = rencana ? rencana.tipe : (KETAT ? 'ketat' : CEPAT ? 'cepat' : 'biasa');

  const perluTeks = !['css'].includes(tipe);
  const perluTsc = !['css'].includes(tipe);
  const perluLint = ['cepat', 'biasa', 'ketat', 'kode'].includes(tipe);
  const perluBuild = tipe !== 'nol';

  if (perluTeks) {
    await run('Cek aset, slug, nomor WA, teks terlarang (cek-aset)', 'node', ['scripts/cek-aset.cjs']);
    await run('Teks putaran 18 terpasang persis (teks-p18)', 'node', ['tests/teks-p18.cjs']);
    await run('Teks putaran 19 terpasang persis (teks-p19)', 'node', ['tests/teks-p19.cjs']);
    await run('Teks putaran 20 terpasang persis dan sesuai aturan gaya (teks-p20)', 'node', ['tests/teks-p20.cjs']);
  }
  if (perluTsc) {
    await run('Typecheck (tsc -b)', npx, ['tsc', '-b']);
  }
  if (perluLint) {
    await run('Lint (eslint, peringatan dihitung gagal)', npx, ['eslint', '.', '--max-warnings=0', '--cache', '--cache-location', 'node_modules/.cache/eslint/']);
  }
  if (perluBuild) {
    if (buildMasihBaru() && !process.argv.includes('--build')) {
      results.push({ label: 'Build SSG (dilewati, dist/ masih baru; pakai --build untuk memaksa)', ok: true, ms: 0 });
    } else {
      await run('Build SSG (prerender.mjs)', 'node', ['scripts/prerender.mjs']);
    }
  }

  if (tipe === 'nol') {
    await finish(results.every((r) => r.ok) ? 0 : 1);
    return;
  }

  process.stdout.write(`\n>>> Menyalakan preview di ${BASE}\n`);
  preview = spawn(npx, ['vite', 'preview', '--host', '127.0.0.1', '--port', PORT, '--strictPort'], {
    cwd: ROOT, shell: isWin, detached: !isWin, stdio: 'ignore',
  });
  try { await waitFor(BASE, 30000); } catch (e) { await finish(1, e.message); }

  const env = { BASE_URL: BASE };
  const jobs = [];

  if (['cepat', 'biasa', 'ketat', 'kode', 'teks', 'teks+css'].includes(tipe)) {
    jobs.push({ label: 'Tes smoke', args: ['tests/smoke.cjs'], env });
  }
  if (['cepat', 'biasa', 'ketat', 'kode'].includes(tipe)) {
    jobs.push(
      { label: 'Tes alur pesan', args: ['tests/orderflow.cjs'], env },
      // putaran 15: satu-satunya tes yang memakai gerak normal (tes lain memakai "kurangi gerak"), jadi dijalankan di semua tingkat
      { label: 'Tes gerak dan interaksi', args: ['tests/gerak.cjs'], env },
      // putaran 18: penanda sumber chat WhatsApp (?dari=tiktok -> (web-hero-tiktok))
      { label: 'Tes penanda sumber WhatsApp', args: ['tests/sumber.cjs'], env },
    );
  }
  if (['cepat', 'biasa', 'ketat', 'kode', 'css', 'teks+css'].includes(tipe)) {
    // putaran 19: bug tampilan yang ditemukan di audit tidak boleh kembali
    jobs.push({ label: 'Tes kerapian tampilan', args: ['tests/rapi.cjs'], env });
  }
  if (['css', 'teks+css'].includes(tipe)) {
    jobs.push(
      { label: 'Tes layar (4 ukuran)', args: ['tests/layar.cjs'], env: { ...env, LAYAR_UKURAN: '1366x768,1093x614,390x844,360x780' } },
      { label: 'Audit tata letak (3 lebar)', args: ['tests/visual-audit.cjs'], env: { ...env, AUDIT_WIDTHS: '390,1366,1920' } },
    );
  }
  if (['biasa', 'ketat'].includes(tipe)) {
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
    );
    if (REGRESI) jobs.push({ label: 'Tes regresi visual', args: ['tests/visual-regression.cjs'], env });
  }

  if (jobs.length) {
    // Urutkan pekerjaan terlama lebih dulu supaya worker paralel selesai serempak (longest-job-first).
    const PRIORITAS = {
      'Audit tata letak (7 lebar, mode ketat)': 1,
      'Audit tata letak (3 lebar)': 2,
      'Tes layar (10 ukuran)': 3,
      'Tes aksesibilitas': 4,
      'Tes gerak dan interaksi': 5,
      'Tes smoke': 6,
      'Tes layar (4 ukuran)': 7,
      'Tes penanda sumber WhatsApp': 8,
      'Tes kerapian tampilan': 9,
      'Tes regresi visual': 10,
      'Tes alur pesan': 11,
      'Tes embed': 12,
      'Tes rute': 13,
    };
    jobs.sort((a, b) => (PRIORITAS[a.label] || 99) - (PRIORITAS[b.label] || 99));
    chromeBersama = await puppeteer.launch({
      headless: 'new',
      executablePath: cariChrome(),
      args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu', '--autoplay-policy=no-user-gesture-required'],
    });
    const envPar = { ...env, PUPPETEER_WS_ENDPOINT: chromeBersama.wsEndpoint() };
    for (const j of jobs) j.env = { ...j.env, PUPPETEER_WS_ENDPOINT: envPar.PUPPETEER_WS_ENDPOINT };
    const N = Number(process.env.VERIFY_PARALEL || 3);
    await runPar(jobs, N);
    await tutupBrowserBersama();
  }

  // Putaran 20: klik-semua dijalankan sendirian sesudah browser bersama ditutup, supaya tab dan mouse tidak berebut fokus
  if (['biasa', 'ketat', 'kode'].includes(tipe)) {
    runSyncLog(`Tes klik semua (${KETAT ? 'lengkap' : 'cepat'})`, ['tests/klik-semua.cjs'], { KLIK_KETAT: KETAT ? '1' : '', ...env });
  }

  // Lighthouse dijalankan sendirian supaya angkanya tidak terganggu tes lain
  if (tipe === 'ketat') {
    runSyncLog('Tes kecepatan (Lighthouse, beranda: HP simulasi, HP nyata, desktop)', ['tests/kecepatan.cjs'], { ...env, KECEPATAN_ROUTES: '/' }, true);
  }

  await finish(results.every((r) => r.ok) ? 0 : 1);
})();
