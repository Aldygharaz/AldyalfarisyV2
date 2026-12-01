// Putaran 20: memastikan percepatan verifikasi tidak menghilangkan satu pun cek.
// Pakai: node scripts/banding-cek.cjs docs/verify-log/sebelum docs/verify-log/terakhir
const fs = require('fs');
const path = require('path');

const [, , A, B] = process.argv;
const ambil = (dir) => {
  const s = new Set();
  for (const f of fs.readdirSync(dir)) {
    for (const baris of fs.readFileSync(path.join(dir, f), 'utf8').split(/\r?\n/)) {
      const m = baris.match(/^\s*(LULUS|GAGAL)\s+(.+?)(\s+->.*)?$/);
      if (m) s.add(m[2].replace(/\(\d+(\.\d+)? detik\)/g, '').replace(/\d+ ?ms/g, 'N ms').trim());
    }
  }
  return s;
};
const sebelum = ambil(A);
const sesudah = ambil(B);
const ganti = fs.existsSync('docs/putaran-20/cek-diganti.json') ? JSON.parse(fs.readFileSync('docs/putaran-20/cek-diganti.json', 'utf8')) : {};
const hilang = [...sebelum].filter((n) => !sesudah.has(n) && !(ganti[n] && sesudah.has(ganti[n].jadi)));
console.log(`cek sebelum: ${sebelum.size}, sesudah: ${sesudah.size}, hilang: ${hilang.length}`);
for (const h of hilang) console.log('  HILANG  ' + h);
process.exit(hilang.length ? 1 : 0);
