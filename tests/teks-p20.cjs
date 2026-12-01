// Putaran 20 (ditulis Claude). Memeriksa teks baru dipasang PERSIS dan teks lama sudah hilang.
// Sumber tunggal: docs/putaran-20/teks-baru.json. Tanpa browser, selesai dalam 1 detik.
// Jalankan: node tests/teks-p20.cjs
//
// Cara cek: isi berkas dibaca sebagai teks, lalu tanda kutip yang di-escape (\' dan \") dikembalikan
// supaya kalimat seperti "don't" tetap cocok walau ditulis 'don\'t' di kode.

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/putaran-20/teks-baru.json'), 'utf8'));
const cache = {};
const baca = (f) => {
  if (!cache[f]) cache[f] = fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\\'/g, "'").replace(/\\"/g, '"');
  return cache[f];
};

let gagal = 0;
let lulus = 0;
const salah = [];
// putaran 20: entri yang sengaja diganti di putaran lebih baru dilewati (lihat tests/_teks-diganti.cjs)
const diganti = require('./_teks-diganti.cjs').sudahDiganti(19);
for (const g of data.ganti) {
  const isi = baca(g.file);
  const nama = `${g.file}${g.kasus ? ' [' + g.kasus + ']' : ''} ${g.kolom}${g.bahasa ? ' (' + g.bahasa + ')' : ''}`;
  if (g.baru != null) {
    if (isi.includes(g.baru)) lulus++;
    else { gagal++; salah.push(`BELUM ADA  ${nama}: "${g.baru}"`); }
  }
  if (g.lama != null) {
    if (!isi.includes(g.lama)) lulus++;
    else { gagal++; salah.push(`MASIH ADA  ${nama}: "${g.lama}"`); }
  }
}

// Aturan gaya untuk semua teks baru putaran 20: tanpa tanda pisah panjang, tanpa emoji, tanpa "100%",
// sapaan Anda/saya (bukan kita, kami, kamu), dan EN tanpa we/our/us.
const ATURAN = [
  [/[–—]/, 'tanda pisah panjang'],
  [/\p{Extended_Pictographic}/u, 'emoji'],
  [/100\s?%/, '100%'],
  [/\b(kita|kami|kamu)\b/i, 'kita/kami/kamu'],
  [/\b(we|our|us)\b/i, 'we/our/us'],
];
for (const g of data.ganti) {
  if (g.baru == null) continue;
  for (const [pola, nama] of ATURAN) {
    if (pola.test(g.baru)) { gagal++; salah.push(`ATURAN    ${nama}: "${g.baru}"`); }
    else lulus++;
  }
}

for (const s of salah) console.log('GAGAL  ' + s);
console.log(`\nteks-p20: ${lulus} lulus, ${gagal} gagal (dari ${data.ganti.length} penggantian teks)`);
process.exit(gagal ? 1 : 0);
