// Putaran 20 (ditulis Claude). Memasang berkas REFERENSI putaran 20 dengan aman.
// Jalankan dari folder app:  node docs/putaran-20/pasang.cjs
//
// 1. Mencocokkan SHA-256 tiap berkas dengan "sebelum" di manifest.json (hasil putaran 19).
//    "sebelum": null artinya berkas baru dan belum boleh ada.
//    Kalau ada satu saja yang beda, skrip BERHENTI dan tidak menyalin apa pun.
// 2. Kalau semua cocok, menyalin berkas dari docs/putaran-20/berkas/ ke tempatnya, lalu memeriksa "sesudah".
// Berkas disalin byte demi byte, jadi akhir baris (CRLF atau LF) tetap seperti di laptop.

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
  const ada = fs.existsSync(p);
  if (ada && sha(p) === m.sesudah) continue; // sudah terpasang
  if (m.sebelum === null) { if (ada) beda.push(`${m.berkas} (seharusnya belum ada)`); continue; }
  if (!ada) { beda.push(`${m.berkas} (tidak ada)`); continue; }
  if (sha(p) !== m.sebelum) beda.push(m.berkas);
}
if (beda.length) {
  console.log('BERHENTI. Berkas berikut sudah berubah sejak putaran 19, jadi tidak ditimpa:');
  for (const b of beda) console.log('  - ' + b);
  console.log('Laporkan daftar ini ke Claude. Jangan menyalin manual.');
  process.exit(1);
}
let salin = 0;
for (const m of man) {
  const tujuan = path.join(ROOT, m.berkas);
  if (fs.existsSync(tujuan) && sha(tujuan) === m.sesudah) continue;
  fs.mkdirSync(path.dirname(tujuan), { recursive: true });
  fs.copyFileSync(path.join(DIR, 'berkas', m.berkas), tujuan);
  if (sha(tujuan) !== m.sesudah) { console.log('GAGAL memeriksa hasil salinan: ' + m.berkas); process.exit(1); }
  salin++;
}
console.log(`Selesai: ${salin} berkas dipasang, ${man.length - salin} sudah terpasang sebelumnya. Lanjutkan dengan: npm run cek`);
