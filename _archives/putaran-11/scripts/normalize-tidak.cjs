const fs = require('fs');
let fileStr = fs.readFileSync('src/locales/content.ts', 'utf8');
const idEndIndex = fileStr.indexOf('"en": {');
let idSection = fileStr.substring(0, idEndIndex);
const enSection = fileStr.substring(idEndIndex);

idSection = idSection.replace(/dan catatan yang tidak seimbang langsung ditolak/g, 'dan catatan yang nggak seimbang langsung ditolak');
idSection = idSection.replace(/Catatan yang tidak seimbang ditolak/g, 'Catatan yang nggak seimbang ditolak');
idSection = idSection.replace(/tidak hilang walau internet putus/g, 'nggak hilang walau internet putus');
idSection = idSection.replace(/jadi tidak menumpuk sampai tutup buku/g, 'jadi nggak menumpuk sampai tutup buku');
idSection = idSection.replace(/transaksi tidak bergantung pada server/g, 'transaksi nggak bergantung pada server');
idSection = idSection.replace(/tidak mengubah pesanan lama/g, 'nggak mengubah pesanan lama');
idSection = idSection.replace(/Catatan tidak seimbang langsung ditolak/g, 'Catatan nggak seimbang langsung ditolak');
idSection = idSection.replace(/Catatan tidak bisa diubah diam-diam/g, 'Catatan nggak bisa diubah diam-diam');
idSection = idSection.replace(/Jadwal tidak hilang saat internet putus/g, 'Jadwal nggak hilang saat internet putus');
idSection = idSection.replace(/tidak semuanya jatuh ke Anda/g, 'nggak semuanya jatuh ke Anda');
idSection = idSection.replace(/tidak hilang saat koneksi putus di tengah jalan/g, 'nggak hilang saat koneksi putus di tengah jalan');
idSection = idSection.replace(/merasa tidak cocok\?/g, 'merasa nggak cocok?');

fs.writeFileSync('src/locales/content.ts', idSection + enSection, 'utf8');
console.log('Normalized tidak -> nggak in ID');
