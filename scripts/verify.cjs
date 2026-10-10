// Satu perintah untuk memeriksa semuanya sebelum melapor "selesai".
// Pakai: node scripts/verify.cjs   (atau npm run verify)
// Putaran 7: node scripts/verify.cjs --ketat   (audit tata letak memakai AUDIT_KETAT=1, wajib lulus sebelum lapor selesai)
// Urutan: tsc, lint, build, nyalakan preview, tes smoke, tes alur pesan, audit tata letak, matikan preview.
// Berhenti di langkah pertama yang gagal. Kode keluar 0 hanya kalau semuanya lulus.

const { spawn, spawnSync } = require('child_process');
const http = require('http');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const PORT = process.env.VERIFY_PORT || '4173';
const BASE = `http://127.0.0.1:${PORT}`;
const isWin = process.platform === 'win32';
const KETAT = process.argv.includes('--ketat');
const npx = isWin ? 'npx.cmd' : 'npx';

function run(label, cmd, args, env = {}) {
  const t0 = Date.now();
  process.stdout.write(`\n>>> ${label}\n`);
  const r = spawnSync(cmd, args, { cwd: ROOT, stdio: 'inherit', shell: isWin, env: { ...process.env, ...env } });
  const ok = r.status === 0;
  results.push({ label, ok, ms: Date.now() - t0 });
  if (!ok) { finish(1, `${label} GAGAL`); }
}

function waitFor(url, ms) {
  const until = Date.now() + ms;
  return new Promise((resolve, reject) => {
    const tick = () => {
      http.get(url, (res) => { res.resume(); resolve(); }).on('error', () => {
        if (Date.now() > until) reject(new Error('preview tidak menyala'));
        else setTimeout(tick, 400);
      });
    };
    tick();
  });
}

const results = [];
let preview;
function finish(code, msg) {
  if (preview && !preview.killed) {
    if (isWin) spawnSync('taskkill', ['/pid', String(preview.pid), '/t', '/f'], { stdio: 'ignore' });
    else { try { process.kill(-preview.pid); } catch (e) { try { preview.kill(); } catch (e2) {} } }
  }
  console.log('\n================ RINGKASAN VERIFY ================');
  for (const r of results) console.log(`${r.ok ? 'LULUS' : 'GAGAL'}  ${r.label}  (${(r.ms / 1000).toFixed(1)} detik)`);
  console.log(msg || (code ? 'ADA YANG GAGAL' : 'SEMUA LULUS'));
  process.exit(code);
}

(async () => {
  run('Cek aset, slug, nomor WA, teks terlarang (cek-aset)', 'node', ['scripts/cek-aset.cjs']);
  run('Typecheck (tsc -b)', npx, ['tsc', '-b']);
  run('Lint (eslint, peringatan dihitung gagal)', npx, ['eslint', '.', '--max-warnings=0']);
  run('Build SSG (prerender.mjs)', 'node', ['scripts/prerender.mjs']);

  process.stdout.write(`\n>>> Menyalakan preview di ${BASE}\n`);
  preview = spawn(npx, ['vite', 'preview', '--host', '127.0.0.1', '--port', PORT, '--strictPort'], {
    cwd: ROOT, shell: isWin, detached: !isWin, stdio: 'ignore',
  });
  try { await waitFor(BASE, 30000); } catch (e) { finish(1, e.message); }

  const env = { BASE_URL: BASE };
  run('Tes smoke', 'node', ['tests/smoke.cjs'], env);
  run('Tes alur pesan', 'node', ['tests/orderflow.cjs'], env);
  run(`Audit tata letak (7 lebar layar${KETAT ? ', mode ketat' : ''})`, 'node', ['tests/visual-audit.cjs'], { ...env, AUDIT_KETAT: KETAT ? '1' : '' });
  if (KETAT) {
    const fs = require('fs');
    for (const extra of ['tests/a11y.cjs', 'tests/routes.cjs', 'tests/embed.cjs', 'tests/klik-semua.cjs', 'tests/layar.cjs', 'tests/kecepatan.cjs', 'tests/visual-regression.cjs']) {
      if (fs.existsSync(path.join(ROOT, extra))) run(`Tes ${extra}`, 'node', [extra], env);
      else { results.push({ label: `Tes ${extra} (BELUM ADA)`, ok: false, ms: 0 }); finish(1, `${extra} wajib ada di putaran 7`); }
    }
  }
  finish(0);
})();
