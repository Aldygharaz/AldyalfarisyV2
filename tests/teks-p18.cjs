// Putaran 18 (ditulis Claude). Memeriksa teks baru dipasang PERSIS dan teks lama sudah hilang.
// Sumber tunggal: docs/putaran-18/teks-baru.json. Tanpa browser, selesai dalam 1 detik.
// Jalankan: node tests/teks-p18.cjs
//
// Cara cek: isi berkas dibaca sebagai teks, lalu tanda kutip yang di-escape (\' dan \") dikembalikan
// supaya kalimat seperti "don't" tetap cocok walau ditulis 'don\'t' di kode.

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/putaran-18/teks-baru.json'), 'utf8'));
const cache = {};
const baca = (f) => {
  if (!cache[f]) cache[f] = fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\\'/g, "'").replace(/\\"/g, '"');
  return cache[f];
};

let gagal = 0;
let lulus = 0;
let dilewati = 0;
const salah = [];
// putaran 20: entri yang sengaja diganti di putaran lebih baru dilewati (lihat tests/_teks-diganti.cjs)
const diganti = require('./_teks-diganti.cjs').sudahDiganti(18);
for (const g of data.ganti) {
  if (diganti(g.baru)) { dilewati++; continue; }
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

// Istilah teknis tidak boleh ada di bagian yang dibaca pemilik usaha. Bagian "Untuk orang teknis"
// (techDetails, techDecision, stack) sengaja dikecualikan dengan membuang blok-blok itu dulu.
const cs = baca('src/lib/caseStudies.ts')
  .replace(/techDetails:\s*\{[\s\S]*?\},/g, '')
  .replace(/techDecision:\s*\{[\s\S]*?\},/g, '')
  .replace(/stack:\s*\[[\s\S]*?\],/g, '');
for (const kata of ['PWA', 'offline-first', 'Kanban', 'D2C', 'B2B', 'local storage', 'immutable', 'client-side', 'Live System']) {
  const ada = new RegExp(`\\b${kata.replace(/[-]/g, '\\-')}\\b`, 'i').test(cs);
  if (ada) { gagal++; salah.push(`ISTILAH TEKNIS  caseStudies.ts masih memuat "${kata}" di luar bagian teknis`); }
  else lulus++;
}

for (const s of salah) console.log('GAGAL  ' + s);
console.log(`\nteks-p18: ${lulus} lulus, ${gagal} gagal (dari ${data.ganti.length} penggantian teks, ${dilewati} sudah diganti di putaran lebih baru + cek istilah teknis)`);
process.exit(gagal ? 1 : 0);
