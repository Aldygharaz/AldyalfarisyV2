// Putaran 19 (ditulis Claude). Memasang berkas tampilan putaran 19 dengan aman.
// Jalankan dari folder app:  node docs/putaran-19/pasang.cjs
//
// 1. Mencocokkan SHA-256 tiap berkas di src/ dengan "sebelum" di manifest.json.
//    Kalau ada satu saja yang beda (berkas sudah diubah sejak 25 Oktober), skrip BERHENTI dan tidak menyalin apa pun.
// 2. Kalau semua cocok, menyalin berkas dari docs/putaran-19/berkas/ ke tempatnya, lalu memeriksa "sesudah".
// Berkas disalin byte demi byte, jadi akhir baris (CRLF atau LF) tetap seperti yang diuji Claude.

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.join(__dirname, '..', '..');
const DIR = __dirname;
const man = JSON.parse(fs.readFileSync(path.join(DIR, 'manifest.json'), 'utf8')).berkas;
const sha = (p) => crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');

const beda = [];
for (const m of man) {
  const p = path.join(ROOT, m.berkas);
  if (!fs.existsSync(p)) { beda.push(`${m.berkas} (tidak ada)`); continue; }
  const h = sha(p);
  if (h === m.sesudah) continue; // sudah terpasang
  if (h !== m.sebelum) beda.push(m.berkas);
}
if (beda.length) {
  console.log('BERHENTI. Berkas berikut sudah berubah sejak putaran 18, jadi tidak ditimpa:');
  for (const b of beda) console.log('  - ' + b);
  console.log('Laporkan daftar ini ke Claude. Jangan menyalin manual.');
  process.exit(1);
}
let salin = 0;
for (const m of man) {
  const tujuan = path.join(ROOT, m.berkas);
  if (sha(tujuan) === m.sesudah) continue;
  fs.copyFileSync(path.join(DIR, 'berkas', m.berkas), tujuan);
  if (sha(tujuan) !== m.sesudah) { console.log('GAGAL memeriksa hasil salinan: ' + m.berkas); process.exit(1); }
  salin++;
}
console.log(`Selesai: ${salin} berkas dipasang, ${man.length - salin} sudah terpasang sebelumnya. Lanjutkan dengan: npm run cek`);
