// Putaran 20 (ditulis Claude). Teks yang SENGAJA diganti di putaran berikutnya tidak dianggap gagal di tes putaran lama.
// Aturannya ketat: entri lama hanya dilewati kalau kalimat "baru"-nya tercatat sebagai "lama" di putaran yang lebih baru
// DAN tidak muncul lagi di "baru" putaran itu. Jadi tes lama tetap menjaga semua teks yang tidak disentuh.
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const PUTARAN_BARU = ['putaran-20'];

function sudahDiganti(putaranIni) {
  const lamaBaru = [];
  const baruBaru = [];
  for (const p of PUTARAN_BARU) {
    if (Number(p.split('-')[1]) <= putaranIni) continue;
    const f = path.join(ROOT, 'docs', p, 'teks-baru.json');
    if (!fs.existsSync(f)) continue;
    for (const g of JSON.parse(fs.readFileSync(f, 'utf8')).ganti) {
      if (g.lama) lamaBaru.push(g.lama);
      if (g.baru) baruBaru.push(g.baru);
    }
  }
  return (teks) => !!teks && lamaBaru.some((l) => l.includes(teks)) && !baruBaru.some((b) => b.includes(teks));
}

module.exports = { sudahDiganti };
