# MASTER PLAN PUTARAN 20: Panduan Langkah demi Langkah untuk Antigravity (Gemini)

Ditulis Claude, 2 Desember 2026. **Gemini yang mengerjakan, Claude meninjau.**

Isi:
- Bagian 0 sampai 2: aturan dan persiapan.
- Langkah 1 sampai 8: urutan kerja.
- Lampiran A sampai D: penjelasan perubahan referensi, tabel masalah, larangan.

Kerjakan langkah **sesuai urutan**. Setiap langkah punya:
- **Perintah**: yang dijalankan.
- **Hasil yang benar**: seperti apa kalau berhasil.
- **Kalau gagal**: apa yang dilakukan.
- **Selesai kalau**: syarat untuk lanjut ke langkah berikutnya.

Semua perintah dijalankan dari folder `app` di Command Prompt Windows (`cmd`), bukan PowerShell, kecuali disebut lain.

---

## 0. Peran dan aturan

**Peran (arahan Bos, 2 Desember):**
- Claude: menulis rencana, meninjau hasil, memberi koreksi.
- Gemini: memasang, mengubah kode, menjalankan tes, menulis laporan.
- Kalau ragu atau ada yang bertentangan dengan rencana ini, **berhenti dan tulis pertanyaannya di laporan**. Jangan menebak.

**Aturan tetap:**
1. Lokal saja.
   - Boleh `git commit` di branch `revamp/etalase-hidup`.
   - Dilarang `git push`, deploy, atau menyentuh `main` (keputusan K1).
2. Jangan membuka folder "Foto diri".
3. Situs tanpa harga. Jangan mengarang angka, testimoni, klien, atau rating.
4. Aturan teks (berlaku untuk semua teks yang tampil di situs):
   - ID memakai "Anda" dan "saya". Dilarang: kita, kami, kamu.
   - EN memakai I dan you. Dilarang: we, our, us.
   - Tanpa emoji, tanpa tanda pisah panjang (– atau —), tanpa "100%", tanpa klaim mutlak ("pasti", "dijamin", "terbaik").
   - Pakai "nggak" (bukan "tidak") di kalimat santai.
5. Setiap teks ID harus punya pasangan EN, dan sebaliknya.
6. Tema terang. 7 demo asli tetap jadi bintang. Jangan membuat demo mini tiruan.
7. Video pratinjau diurus Bos sendiri. Jangan menambah atau mengganti video.

**Satu perubahan aturan khusus putaran ini (hanya untuk Langkah 5):**
- Gemini **boleh** mengubah `scripts/verify.cjs`, membuat berkas baru di `tests/` dan `scripts/`, dan mengubah bagian **cara menjalankan** tes: membuka browser, menunggu, paralel.
- Gemini **tidak boleh**:
  - mengubah apa yang diperiksa;
  - mengubah batas angka (LCP 2.500 ms, TBT 600 ms, aksesibilitas 100, budget layar, teks minimal 15 px, target sentuh 44 px);
  - menghapus cek, mengubah `check(...)` menjadi selalu lulus, atau menambah pengecualian baru.
- Semua ini dijaga skrip pembanding di Langkah 5.0.

---

## 1. Ringkasan putaran 20 (untuk konteks)

Keluhan Bos: *"banyak yang kurang terutama di card tanya harga, mau design mewah tapi simple, terlalu banyak yang bertele-tele, SEO oke, design dan animasi juga kurang"*, ditambah *"proses verifikasinya sangat lama"*.

Claude sudah membuat **referensi** untuk paket, tampilan, teks, animasi, dan SEO. Referensi itu diuji di salinan kode putaran 19. Tugas Gemini:
1. memasang referensi;
2. memeriksa hasilnya dengan mata;
3. merapikan halaman contoh, footer, dan menu yang belum disentuh;
4. mempercepat verifikasi;
5. menjalankan tes akhir;
6. melapor.

Penjelasan tiap perubahan referensi ada di Lampiran A. Baca dulu supaya paham **kenapa**, bukan hanya **apa**.

---

## 2. Persiapan (5 menit)

**Perintah:**
```
git status
git branch --show-current
git log --oneline -1
node -v
```

**Hasil yang benar:**
- Branch: `revamp/etalase-hidup`.
- Commit terakhir: `[p19] selesaikan putaran 19` (atau commit putaran 19 lain yang terakhir).
- `git status` hanya menunjukkan berkas baru di `docs/putaran-20/`, `docs/MASTER_PLAN_PUTARAN_20.md`, dan `ANTIGRAVITY_HANDOFF.md` (dikirim Claude).

**Kalau gagal:**
- Ada berkas lain di `src/`, `tests/`, atau `scripts/` yang berubah: **berhenti**. Tulis daftarnya di laporan. Jangan `git checkout` atau `git stash` tanpa izin Bos.
- Branch lain: pindah dengan `git switch revamp/etalase-hidup`. Kalau ada perubahan yang belum di-commit, berhenti dan laporkan.

**Lalu commit kiriman Claude:**
```
git add docs/putaran-20 docs/MASTER_PLAN_PUTARAN_20.md ANTIGRAVITY_HANDOFF.md
git commit -m "[p20] rencana dan referensi dari Claude"
```

---

## Langkah 1. Pasang referensi

**Perintah:**
```
node docs/putaran-20/pasang.cjs
```

**Hasil yang benar:**
```
Selesai: 25 berkas dipasang, 1 sudah terpasang sebelumnya. Lanjutkan dengan: npm run cek
```
("1 sudah terpasang" adalah `docs/putaran-20/teks-baru.json` yang sudah dikirim langsung.)

**Kalau gagal:**
- `BERHENTI. Berkas berikut sudah berubah sejak putaran 19`: berarti ada berkas yang diubah setelah 2 Desember. **Jangan menyalin manual.** Tulis daftarnya di laporan dan tunggu Claude.
- `GAGAL memeriksa hasil salinan`: kemungkinan antivirus atau sinkronisasi OneDrive mengunci berkas. Tutup editor yang membuka berkas itu, lalu jalankan ulang. Skrip aman diulang.

**Selesai kalau:** pesan "Selesai" muncul. Lalu commit:
```
git add -A src index.html scripts tests docs/putaran-20
git commit -m "[p20] pasang referensi Claude: paket, tampilan, teks, animasi, SEO"
```

---

## Langkah 2. Cek cepat

**Perintah:**
```
npm run cek
```

**Hasil yang benar:** baris terakhir `SEMUA LULUS`. Di dalamnya:
- `teks-p18`: 0 gagal.
- `teks-p19`: 0 gagal, ada keterangan "16 sudah diganti di putaran lebih baru". Itu wajar.
- `teks-p20`: 0 gagal (sekitar 430 lulus).
- `tsc`, `eslint`, build, smoke, alur pesan, gerak, sumber, rapi: lulus.

**Kalau gagal:**

| Gejala | Penyebab paling mungkin | Tindakan |
|---|---|---|
| `teks-p20 BELUM ADA` | berkas tidak terpasang penuh | ulangi Langkah 1 |
| `eslint` error di `Masalah.tsx` soal `react-hooks/refs` | versi lama tersalin | pastikan baris `const [segmenAwal] = useState(currentSegment);` ada, bukan `useRef` |
| smoke `3 kartu paket` gagal | kelas `pkg-card` hilang karena diedit | kembalikan `className={`${styles.baris} pkg-card`}` di `Packages.tsx` |
| sumber `(web-klien-pertama)` gagal | tautan klien pertama diubah | `TombolWA asLink sumber="klien-pertama"` harus ada di dalam elemen berkelas `pkg-first` |
| gerak H5 gagal | teks gelembung WA beda dengan tautan | jangan ubah isi `GelembungWA.tsx` selain gaya |

**Selesai kalau:** `SEMUA LULUS`.

---

## Langkah 3. Periksa dengan mata

Tujuan: memastikan tampilannya memang terasa "mewah tapi sederhana", bukan hanya lulus tes.

**Perintah:**
```
npm run build
npx vite preview --port 4173
```
Buka `http://localhost:4173` di Chrome. Periksa dua ukuran:
- desktop: jendela penuh, sekitar 1440 lebar;
- HP: DevTools, Toggle device toolbar, iPhone 12 Pro (390×844).

**Daftar periksa** (tulis hasil tiap butir di laporan: OK atau masalahnya):

| No | Bagian | Yang dicek | Yang benar |
|---|---|---|---|
| 1 | Hero | muat ulang halaman (Ctrl+Shift+R) | judul naik halus dua baris berurutan, lalu paragraf, tombol, fakta. Bingkai demo membesar sedikit. Tidak ada lompatan tata letak. |
| 2 | Hero | ukuran judul desktop | 3 sampai 4 baris, tidak menabrak bingkai demo |
| 3 | Kejadian | tampilan | tanpa kotak luar. Garis atas gelap, garis antarbaris tipis. Kepala kolom huruf kapital kecil. |
| 4 | Kejadian | klik "Kafe dan resto" | 3 baris baru masuk berurutan (jeda kecil), tidak berkedip |
| 5 | Cara kerja | gulir ke bagian ini | garis penghubung tergambar dari kiri ke kanan sekali. Nomor di lingkaran bergaris tipis. |
| 6 | Cara kerja | "Yang Anda terima" | 3 butir dalam satu baris (desktop), tanpa kotak |
| 7 | Paket | desktop | 3 baris: `01` nama besar + kalimat, 3 poin bergaris biru kecil, "Tanya harga" + lingkaran panah di kanan |
| 8 | Paket | arahkan kursor ke baris | latar sedikit abu, garis biru tumbuh dari kiri di bawah baris, nomor biru, nama bergeser sedikit, lingkaran panah terisi biru dan panah "lewat" |
| 9 | Paket | klik di mana saja dalam baris (bukan hanya tombol) | jendela WhatsApp terbuka dengan penanda `(web-paket-...)` |
| 10 | Paket | HP | "Tanya harga" + panah ada di bawah poin setiap baris, terlihat jelas |
| 11 | Paket | klik "Detail" | penjelasan cara bayar muncul halus di bawah, tombol berubah jadi "Tutup" |
| 12 | FAQ | tampilan | tanpa kotak per pertanyaan, hanya garis. "Lihat semua pertanyaan (15)" berupa tautan teks. |
| 13 | Pesan | gelembung WA | baris `(web-pesan-umum)` kecil rata kanan, huruf mono, terbaca jelas |
| 14 | Semua | Windows Settings, Accessibility, Visual effects, Animation effects OFF, lalu muat ulang | semua gerak mati, semua isi tetap terlihat |
| 15 | EN | buka `/en` | semua yang di atas juga benar untuk versi EN, tidak ada teks Indonesia nyasar |
| 16 | SEO | `view-source:http://localhost:4173/` | judul `Jasa Pembuatan Aplikasi dan Website Usaha | Aldy Alfarisy`, `og:locale` `id_ID`, satu blok `application/ld+json`, tidak ada kata `SoftwareApplication` |
| 17 | SEO | `view-source:http://localhost:4173/en` | judul `Custom POS, Business Apps and Websites | Aldy Alfarisy`, `og:locale` `en_US`, isi `ProfessionalService` berbahasa Inggris |
| 18 | SEO | `view-source:http://localhost:4173/contoh/kasir` | ada `"@type":"WebPage"` dan `"@type":"BreadcrumbList"`, tidak ada `SoftwareApplication` |
| 19 | SEO | buka `http://localhost:4173/sitemap.xml` | `<loc>` beranda `https://www.aldyalfarisy.my.id/` (pakai garis miring di akhir) |

**Tangkapan layar:** simpan ke `docs/audit-putaran-20/` dengan nama:
- `d-hero.png`, `d-kejadian.png`, `d-cara-kerja.png`, `d-paket.png`, `d-paket-hover.png`, `d-faq.png`, `d-pesan.png`;
- `m-hero.png`, `m-paket.png`, `m-kejadian.png`.

**Kalau ada yang janggal:** boleh disesuaikan, **asal tetap dalam arah Lampiran A**: tanpa kotak, judul weight 500, garis rambut, transform saja untuk teks hero. Catat setiap penyesuaian di laporan: berkas, alasan, sebelum dan sesudah. Setelah menyesuaikan, jalankan `npm run cek` lagi.

**Selesai kalau:** 19 butir OK atau disesuaikan, dan tangkapan layar tersimpan. Commit:
```
git add -A
git commit -m "[p20] periksa mata dan penyesuaian kecil"
```

---

## Langkah 4. Rapikan bagian yang belum disentuh (C3)

Referensi Claude belum menyentuh halaman contoh, footer, dan menu atas. Samakan dengan gaya baru.

### 4.1 Halaman contoh `src/pages/CaseStudyPage.tsx`

Halaman ini memakai gaya langsung di `style={{...}}`. Ubah **hanya** nilai berikut:

| Baris (perkiraan) | Elemen | Sekarang | Ubah jadi |
|---|---|---|---|
| sekitar 35 | h1 halaman 404 kasus | `fontWeight: 700` | `fontWeight: 500`, tambah `letterSpacing: '-0.028em'` |
| sekitar 103 sampai 110 | h1 judul contoh | `fontWeight: 700` | `fontWeight: 500`, `letterSpacing: '-0.028em'` |
| 190, 200, 211, 286 | h2 isi | `fontWeight: 600`, `fontSize: '22px'` | `fontWeight: 500`, `fontSize: '24px'`, `letterSpacing: '-0.015em'` |
| 426 | h2 "contoh lain" | `fontWeight: 600` | `fontWeight: 500` |
| 296, 327, 342 | h3 dalam kotak samping | `fontWeight: 600` | tetap 600 (judul kecil boleh tebal) |
| 295, 326, 341 | kotak samping (`background: var(--kertas)`, `border`, `borderRadius: 12px`) | kotak | ganti jadi garis rambut: `background: 'transparent'`, `border: 'none'`, `borderTop: '1px solid var(--tinta)'`, `borderRadius: 0`, `padding: '16px 0 0'` |
| 164 | bingkai video atau gambar demo | bayangan | **biarkan**. Demo boleh berbingkai. |
| 436 | kartu "contoh lain" | kotak | **biarkan**. Kartu yang bisa diklik boleh berkotak. |

Lalu cek:
- `npm run cek` lulus;
- buka `/contoh/kasir` dan `/en/contoh/kasir` di desktop dan HP, lalu bandingkan dengan beranda. Judul harus terasa satu keluarga.

### 4.2 Footer `src/sections/Footer.module.css`

- Baris 67 dan 103 (`font-weight: 700`): kalau itu judul atau nama, ubah ke 500. Kalau label tombol, ubah ke 600.
- Baris 89 dan 145 (600): biarkan kalau itu tautan atau tombol.

### 4.3 Menu atas `src/sections/Navigation.module.css`

- Baris 187 (`font-weight: 700`): kalau itu nama "Aldy Alfarisy" di samping logo, ubah ke 600.
- Sisanya (600) adalah tombol dan tautan: biarkan.

### 4.4 Teks

Langkah 4 **tidak** mengubah teks. Kalau terpaksa mengubah teks, tambahkan pasangan lama dan baru (ID dan EN) ke `docs/putaran-20/teks-baru.json` dengan format yang sama, lalu jalankan `node tests/teks-p20.cjs`.

**Selesai kalau:**
- `npm run cek` lulus;
- tangkapan `docs/audit-putaran-20/d-contoh-kasir.png` dan `m-contoh-kasir.png` tersimpan.

Commit:
```
git add -A
git commit -m "[p20] samakan tipografi halaman contoh, footer, menu"
```

---

## Langkah 5. Percepat verifikasi

### 5.0 Diagnosis: kenapa lambat

Dari kode sekarang (`scripts/verify.cjs`):

1. Tes browser dijalankan 2 sekaligus (`runPar(jobs, 2)`). Setiap tes **membuka Chrome sendiri** (`puppeteer.launch` ada di 12 berkas tes).
2. `klik-semua` ikut antrean paralel itu, padahal di dalamnya membuka **2 Chrome lagi** (`KLIK_PARALEL` bawaan 2). Saat berbarengan, ada 3 sampai 4 Chrome jalan sekaligus. Akibatnya `klik-semua` melambat dari 70 detik (sendirian) ke 259 detik, dan kadang `click-timeout` di "Back to top".
3. Keluaran tiap tes dipotong 40 baris terakhir saja, jadi saat gagal sulit dicari penyebabnya dan sering memicu jalan ulang seluruh rangkaian.
4. `eslint` tanpa cache: sekitar 9 detik setiap kali.
5. Belum ada cara menjalankan tes yang relevan saja dengan bagian yang berubah. Ubah satu kalimat pun menjalankan seluruh tingkat cepat.

Yang **sudah** benar dan jangan diubah:
- build dilewati kalau `dist` masih baru;
- Lighthouse sudah hanya mengulang kalau percobaan pertama meleset;
- `klik-semua` sudah mengelompokkan kontrol yang sama (keterangan "diwakili-kelompok").

### 5.1 Pengaman dulu: simpan keadaan sebelum diubah

**a) Tambahkan log lengkap per tes.** Hanya mencatat, tidak mengubah cek.

Di `runPar`, setelah `p.on('close', ...)` menghitung `ms`, simpan `out` utuh:
```js
const LOG_DIR = path.join(ROOT, 'docs', 'verify-log', process.env.VERIFY_LOG_TAG || 'terakhir');
fs.mkdirSync(LOG_DIR, { recursive: true });
fs.writeFileSync(path.join(LOG_DIR, j.label.replace(/[^\w-]+/g, '_') + '.txt'), out);
```
Lakukan hal yang sama untuk tes yang dijalankan `spawnSync` (Lighthouse): ubah `stdio: 'inherit'` menjadi `['ignore', 'pipe', 'pipe']` lalu tulis `r.stdout + r.stderr` ke berkas dan juga cetak ke layar.

Tambahkan `docs/verify-log/` ke `.gitignore`.

**b) Jalankan ketat sekali dan simpan sebagai pembanding:**
```
set VERIFY_LOG_TAG=sebelum
npm run verify:ketat > docs\putaran-20\waktu-sebelum.txt 2>&1
set VERIFY_LOG_TAG=
```

**c) Buat `scripts/banding-cek.cjs`:**
```js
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
```
Kalau nama cek memang harus berubah, catat di `docs/putaran-20/cek-diganti.json`:
```json
{ "nama lama": { "jadi": "nama baru", "alasan": "..." } }
```

**Selesai kalau:**
- folder `docs/verify-log/sebelum/` berisi satu berkas per tes;
- `node scripts/banding-cek.cjs docs/verify-log/sebelum docs/verify-log/sebelum` mencetak `hilang: 0`.

Commit:
```
git add -A
git commit -m "[p20] verify: log lengkap per tes dan pembanding cek"
```

### 5.2 Lint pakai cache

Di `scripts/verify.cjs`, ubah:
```js
run('Lint (eslint, peringatan dihitung gagal)', npx, ['eslint', '.', '--max-warnings=0']);
```
menjadi:
```js
run('Lint (eslint, peringatan dihitung gagal)', npx, ['eslint', '.', '--max-warnings=0', '--cache', '--cache-location', 'node_modules/.cache/eslint/']);
```
Ubah juga skrip `lint` di `package.json` dengan cara yang sama.

**Hasil yang benar:** jalan kedua `eslint` di bawah 3 detik.

### 5.3 klik-semua dan Lighthouse dijalankan terakhir, sendirian

Di `verify.cjs`:
1. Keluarkan baris job `Tes klik semua` dari array `jobs`.
2. Setelah `await runPar(jobs, ...)` dan **sebelum** Lighthouse, jalankan `klik-semua` sendirian dengan `spawnSync` (pola sama seperti Lighthouse), env `KLIK_KETAT` seperti sekarang. Jalankan juga di tingkat biasa, bukan hanya ketat.
3. Jangan ubah `KLIK_PARALEL` di dalam `klik-semua`. Dua browser miliknya sendiri boleh, karena sekarang ia tidak lagi berebut dengan tes lain.

**Hasil yang benar:** `klik-semua` lengkap kembali ke sekitar 70 detik dan tidak ada `click-timeout`.

### 5.4 Satu Chrome bersama untuk tes ringan

Buat `tests/_browser.cjs`:
```js
// Putaran 20: tes browser memakai satu Chrome bersama kalau dijalankan lewat verify.cjs,
// atau membuka Chrome sendiri kalau dijalankan langsung (node tests/x.cjs).
// Tiap tes mendapat "konteks" sendiri (cookie dan sessionStorage terpisah), jadi tes tidak saling mengganggu.
const puppeteer = require('puppeteer');

async function bukaBrowser(argsTambahan = []) {
  const ws = process.env.PUPPETEER_WS_ENDPOINT;
  if (!ws) {
    return puppeteer.launch({
      headless: 'new',
      executablePath: process.env.CHROME_PATH || undefined,
      args: ['--no-sandbox', ...argsTambahan],
    });
  }
  const induk = await puppeteer.connect({ browserWSEndpoint: ws, defaultViewport: null });
  const ctx = await induk.createBrowserContext();
  return {
    newPage: () => ctx.newPage(),
    pages: () => ctx.pages(),
    close: async () => { await ctx.close(); await induk.disconnect(); },
  };
}

module.exports = { bukaBrowser };
```

Di `verify.cjs`, sebelum `runPar`:
```js
const puppeteer = require('puppeteer');
const chromeBersama = await puppeteer.launch({ headless: 'new', executablePath: process.env.CHROME_PATH || undefined, args: ['--no-sandbox'] });
env.PUPPETEER_WS_ENDPOINT = chromeBersama.wsEndpoint();
```
Tutup dengan `await chromeBersama.close()` setelah `runPar` selesai, dan juga di `finish()` kalau gagal di tengah.

Ganti `puppeteer.launch({...})` dengan `await bukaBrowser([...])` **hanya** di tes berikut:
- `smoke`, `orderflow`, `sumber`, `rapi`, `routes`, `embed`, `a11y`, `layar`, `visual-audit`, `gerak`.

**Jangan** di tes berikut:
- `klik-semua`: butuh browser sendiri karena tab latar tidak menerima klik mouse dengan benar;
- `kecepatan`: Lighthouse membuka Chrome sendiri;
- `visual-regression`.

Perhatian per tes:
- Tes yang memanggil `browser.close()` tetap aman, karena `close` di mode bersama hanya menutup konteks.
- Tes yang memakai fitur lain dari objek browser (misalnya `browser.version()` atau `browser.on(...)`): tambahkan fungsi itu ke objek kembalian `bukaBrowser`, atau biarkan tes itu tetap `launch` sendiri dan catat di laporan.
- `gerak` menguji tanpa JavaScript (`setJavaScriptEnabled(false)`) dan "kurangi gerak" per halaman. Fitur itu per halaman, jadi aman.

Setelah itu naikkan paralel dengan hati-hati:
```js
const N = Number(process.env.VERIFY_PARALEL || 3);
await runPar(jobs, N);
```
Ukur dengan 2 dan 3 di laptop, pakai yang tercepat **tanpa** tes gagal, lalu tulis angkanya di laporan.

### 5.5 Mode `--berubah` (untuk dipakai selama bekerja)

Tujuan: setelah mengubah satu kalimat, cukup menjalankan tes yang relevan.

Di `verify.cjs`:
1. Fungsi `sidikJari()`: daftar semua berkas di `src/`, `public/`, `index.html`, `scripts/`, `tests/`, beserta SHA-1 isinya.
2. Saat **semua lulus**, simpan hasil `sidikJari()` ke `node_modules/.cache/verify-lulus.json`.
3. Dengan `--berubah`, bandingkan dengan berkas itu dan pilih tes:

| Berkas yang berubah | Tes yang dijalankan |
|---|---|
| hanya `src/locales/*` atau `src/lib/caseStudies.ts` | cek-aset, teks-p18/19/20, tsc, build, smoke |
| hanya `*.css` | build, rapi, layar 4 ukuran, audit tata letak 3 lebar |
| `*.tsx`, `*.ts` lain, atau `index.html` | tingkat cepat penuh + klik-semua cepat |
| `scripts/*` atau `tests/*` atau `package.json` | tingkat biasa penuh |
| tidak ada catatan lulus sebelumnya | tingkat cepat penuh |

4. Cetak di awal: `Mode berubah: N berkas berubah (contoh: ...), tes yang dijalankan: ...`.
5. Tambahkan di `package.json`: `"cek:berubah": "node scripts/verify.cjs --cepat --berubah"`.

**Penting:** `--berubah` hanya untuk selama bekerja. `npm run verify` dan `npm run verify:ketat` tetap menjalankan semuanya.

### 5.6 Jeda tetap (opsional, kerjakan terakhir)

Ada sekitar 60 `sleep(...)` di tes (`orderflow` 12, `routes` 9, `smoke` 8, `gerak` 7, `sumber` 7, `klik-semua` 7). Ganti **hanya** yang menunggu sesuatu yang bisa dikenali:
- menunggu halaman siap: `page.waitForFunction(() => document.documentElement.dataset.siap === '1', { timeout: 6000 })`;
- menunggu elemen muncul: `page.waitForSelector(sel, { visible: true, timeout: 3000 })`;
- menunggu langkah formulir pindah: `page.waitForFunction(teks => document.querySelector('.order-progress-label')?.innerText.includes(teks), {}, 'Langkah 2')`.

**Jangan** ganti jeda yang memang mengukur waktu animasi. Contoh di `gerak`: "slide ganti dalam 600 ms" dan efek muncul.

### 5.7 Ukur dan bandingkan

```
set VERIFY_LOG_TAG=terakhir
npm run verify:ketat > docs\putaran-20\waktu-sesudah.txt 2>&1
node scripts/banding-cek.cjs docs/verify-log/sebelum docs/verify-log/terakhir
```

**Selesai kalau:**
- `banding-cek` mencetak `hilang: 0`;
- `verify:ketat` `SEMUA LULUS`;
- `klik-semua` lulus **3 kali berturut-turut** (jalankan `node tests/klik-semua.cjs` dengan `KLIK_KETAT=1` dan preview menyala);
- target waktu di laptop tercapai, atau alasannya ditulis kalau tidak:

| Tingkat | Sebelum (putaran 19) | Target |
|---|---|---|
| `npm run cek` | sekitar 60 detik | 40 detik atau kurang |
| `npm run cek:berubah` (ubah satu teks) | belum ada | 25 detik atau kurang |
| `npm run verify` | sekitar 180 detik | 100 detik atau kurang |
| `npm run verify:ketat` | 193 detik | 150 detik atau kurang |

Perbarui komentar di kepala `scripts/verify.cjs` (tingkat, isi, target). Commit:
```
git add -A
git commit -m "[p20] verify lebih cepat: chrome bersama, klik-semua sendirian, eslint cache, mode berubah"
```

---

## Langkah 6. Tes akhir

```
npm run verify:ketat
```
- Jalankan **sekali**. Kalau satu tes gagal, perbaiki lalu ulangi tes itu saja (misalnya `node tests/a11y.cjs` dengan preview menyala), bukan seluruh rangkaian.
- Setelah semua perbaikan, jalankan `verify:ketat` sekali lagi untuk angka resmi.

**Batas yang harus lulus** (jangan diturunkan):
- Lighthouse HP nyata: LCP 2.500 ms atau kurang, TBT 600 ms atau kurang.
- Desktop: aksesibilitas 100.
- Audit tata letak ketat: 0 error.
- Layar 10 ukuran: lulus semua budget.

**Catatan TBT:** angka Lighthouse naik turun. Di mesin Claude, build yang sama tercatat 303 sampai 1.212 ms. Kalau TBT gagal tipis (sampai 690 ms), jalankan `node tests/kecepatan.cjs` 3 kali dan laporkan ketiganya. Jangan mengubah kode demi mengejar satu angka.

---

## Langkah 7. Laporan

Buat `docs/STATUS_PUTARAN_20.md` dengan kerangka ini (isi dengan angka sebenarnya, jangan dikarang):

```
# STATUS PUTARAN 20
Tanggal:
Branch dan commit terakhir:

## 1. Pemasangan referensi
Hasil pasang.cjs:

## 2. Periksa mata (19 butir)
| No | Hasil | Catatan |

## 3. Penyesuaian di luar referensi
| Berkas | Apa yang diubah | Alasan |

## 4. Halaman contoh, footer, menu (Langkah 4)

## 5. Percepatan verifikasi
| Tes | Waktu sebelum | Waktu sesudah |
banding-cek: cek sebelum N, sesudah N, hilang 0
VERIFY_PARALEL yang dipakai dan alasannya:
Tes yang tetap launch sendiri dan alasannya:

## 6. Hasil verify:ketat akhir
(salin ringkasan, angka Lighthouse ketiga mode)

## 7. Pertanyaan untuk Claude atau Bos
```

Tambahkan bagian **40** di akhir `ANTIGRAVITY_HANDOFF.md`: ringkasan 10 sampai 20 baris dengan format sama seperti bagian 38. Commit:
```
git add -A
git commit -m "[p20] selesaikan putaran 20"
```

---

## Langkah 8. Kalau macet

| Situasi | Tindakan |
|---|---|
| Sebuah langkah gagal 3 kali dengan cara yang sama | berhenti, tulis di laporan bagian 7 lengkap dengan potongan log, lanjutkan langkah lain yang tidak bergantung |
| Rencana ini bertentangan dengan kode yang ada | ikuti aturan di bagian 0, catat pertentangannya |
| Tergoda melonggarkan cek supaya lulus | jangan. Laporkan cek mana dan kenapa gagal. |
| Butuh keputusan desain di luar Lampiran A | pilih yang paling sederhana dan paling sedikit kotak, catat sebagai pertanyaan untuk Bos |

---

## Lampiran A. Apa saja yang diubah referensi Claude dan kenapa

### A1. Paket (keluhan utama Bos)

Berkas: `src/sections/Packages.tsx`, `Packages.module.css`, `src/locales/content.ts`.

Masalah lama: 3 kartu berkotak, tiap kartu berisi deskripsi + kotak "Cocok kalau" + 3 poin bercentang + tombol "Tanya harga" yang sama 3 kali. Padat dan berulang.

Bentuk baru:
- `<ol>` dengan garis atas tinta dan garis antarbaris tipis. Tiap `<li class="pkg-card">` adalah satu baris.
- Grid desktop: `32px | nama + kalimat (1.15fr) | poin (1fr) | tombol (auto)`. HP: bertumpuk dengan `nomor | isi`.
- Nama Jost 500, 22 sampai 32 px. Kalimat 15 px abu. Poin 15 px dengan garis biru 6 px sebagai penanda (bukan centang).
- Tombol `TombolWA variant="teks"` dengan `::after` diregangkan `inset: 0` ke seluruh baris (`position: static` pada tombol, `position: relative` pada baris). Fokus keyboard memberi garis tepi ke baris lewat `:has(.aksi:focus-visible)`.
- Hover hanya untuk perangkat ber-mouse (`@media (hover: hover) and (pointer: fine)`).
- Catatan bawah dua kalimat (`payLine` dan `firstClient.title`) dengan tautan bergaris bawah tipis. Tautan diberi `padding: 12px 6px; margin: -12px -6px` supaya target sentuh 44 px tanpa menggeser baris teks.
- Detail cara bayar memakai `hidden`, `aria-expanded`, dan `aria-controls` (dulu `div` biasa tanpa atribut).
- Teks:
  - judul "Tiga cara mulai";
  - lead "Harga saya kirim tertulis lewat WhatsApp, setelah saya tahu kebutuhan Anda.";
  - kolom `fit` dihapus dan dilebur ke `desc`;
  - poin 3 per paket, masing-masing di bawah 6 kata.
- Wajib tetap ada untuk tes:
  - `pkg-card` ×3 dan `pkg-first`;
  - penanda `(web-paket-website|aplikasi|lengkap)` dan `(web-klien-pertama)`;
  - `onPackageChosen` dan `track('package_select')`;
  - `aria-labelledby="packages-title"` lewat `titleId` di `SectionHeader`.

### A2. Tampilan mewah tapi sederhana

- `tokens.css`: `--berat-judul: 500`, `--rapat-judul: -0.028em`, `--judul-h2` sampai 50 px.
- Judul bagian (`SectionHeader`, About, FAQ, OrderFlow) memakai token itu. Hero h1 32 sampai 48 px, weight 500.
- Kejadian: papan tanpa kotak. Garis atas tinta, kepala kolom huruf kapital 13 px, kalimat kejadian Jost 500 19 px.
- FAQ: tanpa kotak, garis bawah per pertanyaan. Pertanyaan Jost 500 18 px. "Lihat semua" jadi tautan teks.
- Cara kerja: nomor lingkaran bergaris 1 px. Catatan langkah jadi garis kecil + teks biru. "Yang Anda terima" tanpa kotak.
- Prinsip: **kotak hanya untuk hal yang bisa dicoba atau diisi** (demo, formulir, kartu contoh yang diklik). Selain itu cukup garis rambut dan ruang kosong.

### A3. Teks dipangkas

135 pasangan di `docs/putaran-20/teks-baru.json`. Intinya:
- **Hero:** paragraf dari 30 kata jadi 19. Fakta dipendekkan.
- **Kejadian:** lead dipendekkan.
- **Cara kerja:** keterangan langkah dipendekkan (angka waktu sudah di catatan langkah). "Yang Anda terima" dari 5 butir jadi 3.
- **Tentang:** kalimat jadwal karyawan dibuang. p2 tidak lagi mengulang garis waktu.
- **Pesan:** lead dan catatan bawah dipendekkan. Kalimat luar Bandung via video call tetap ada (K3).
- **FAQ:** jawaban pertama (yang terbuka sejak awal) dipendekkan.

`tests/teks-p20.cjs` memeriksa teks terpasang persis dan lolos aturan gaya. `tests/_teks-diganti.cjs` membuat `teks-p18` dan `teks-p19` melewati entri yang sengaja diganti di putaran 20. Hanya entri yang tercatat sebagai "lama" di putaran 20 yang dilewati, sisanya tetap dijaga.

### A4. Animasi

Aturan: teks hero hanya digeser, tidak dipudarkan (supaya LCP tidak tertunda dan isi tetap terlihat tanpa JavaScript). Semua gerak memakai transform atau opacity dan mati saat "kurangi gerak".

1. **Hero:** CSS murni di akhir `IntroHero.module.css` dalam `@media (prefers-reduced-motion: no-preference)`. Judul `heroNaik` 900 ms (baris 2 jeda 90 ms), paragraf 160 ms, tombol `heroMuncul` 260 ms, fakta 380 ms, bingkai `heroBingkai` 80 ms, kartu nama 700 ms.
2. **Cara kerja:** `.alur::before` `scaleX(0)` selama masih ada langkah tanpa `data-tampil="1"` (selektor `:has()`), transisi 1,1 detik.
3. **Paket:** baris muncul berurutan lewat `data-muncul` dan `--urut`, ditambah efek hover di A1.
4. **Kejadian:** `data-ganti="1"` di daftar setelah jenis usaha diganti. Baris memakai `barisMasuk` 460 ms dengan jeda `--i × 70 ms`.

Sengaja tidak ditambah: parallax, kursor khusus, angka berjalan, efek ketik.

### A5. Gelembung WhatsApp

Penanda `(web-...)` tetap tampil dan tetap terkirim (jujur), tapi jadi keterangan kecil: mono 13 px, rata kanan, warna `#374151` (kontras lolos AA di latar hijau). Ada `title` yang menjelaskan gunanya.

### A6. SEO

1. **Judul dan deskripsi beranda** di `metaHalaman.ts` dan `index.html`:
   - ID: "Jasa Pembuatan Aplikasi dan Website Usaha | Aldy Alfarisy" (57 karakter).
   - EN: "Custom POS, Business Apps and Websites | Aldy Alfarisy" (54 karakter).
   - Deskripsi 143 sampai 158 karakter.
   - `tests/routes.cjs` membaca meta putaran 20 yang menimpa meta beranda putaran 18.
2. **Data terstruktur** di `entry-server.tsx`:
   - `Person` `#aldy` dan `ProfessionalService` `#sokara` dengan `@id` tetap, dalam bahasa halaman.
   - Katalog 3 layanan tanpa harga.
   - Halaman contoh: `WebPage` + `CreativeWork` + `BreadcrumbList` (bukan `SoftwareApplication`, yang ditandai Google tidak valid kalau tanpa harga dan rating).
   - Blok statis di `index.html` dihapus.
3. **Head:** `og:locale` dan `og:locale:alternate` per bahasa, `og:image:alt`, `twitter:url`. `theme-color` ganda dihapus.
4. **Sitemap:** `<loc>` beranda pakai `/` di akhir.

Setelah rilis (K1), bukan tugas sekarang: daftarkan sitemap di Search Console, uji Rich Results, minta pengindeksan beranda ID dan EN.

## Lampiran B. Hasil uji Claude atas referensi

- `verify:ketat` putaran kedua di mesin Claude: 17 dari 19 kelompok lulus.
- Yang gagal:
  - audit tata letak (jarak atas Paket di 768 px). **Sudah diperbaiki** di referensi: kembali ke `max-width: 767px`;
  - satu `click-timeout` di `klik-semua` (penyebabnya dibahas di 5.0).
- Setelah perbaikan terakhir, ketat belum diulang. Itu dilakukan di Langkah 6.
- **Kecepatan HP nyata**, dibandingkan bergantian 3 kali dengan build putaran 19 di mesin yang sama: TBT 303 sampai 495 ms vs 458 sampai 563 ms. Tidak ada penurunan.

## Lampiran C. Tabel masalah lama dan arah baru

| Bagian | Putaran 19 | Putaran 20 |
|---|---|---|
| Paket | 3 kartu berkotak, isi berulang | daftar bergaris, satu kalimat, 3 poin, satu pola tombol |
| Kesan umum | kotak dan bayangan di mana-mana | ruang kosong, judul ringan besar, garis rambut |
| Teks | panjang di 6 bagian | dipangkas 30 sampai 50 persen |
| Animasi | fade-up umum | 4 gerak bermakna, CSS ringan |
| SEO | judul tanpa kata kunci, data dobel, SoftwareApplication tidak valid | dibereskan. Penghambat terbesar tetap: belum tayang (K1). |
| Verifikasi | ketat 193 detik, klik-semua sering lambat | target 150 detik, mode `--berubah` |

## Lampiran D. Yang tidak boleh

- Menambah harga, rating, ulasan, atau `aggregateRating`.
- Mengembalikan kotak atau bayangan di Paket, Kejadian, FAQ, Cara kerja.
- Memudarkan judul atau paragraf hero.
- Menghapus atau melemahkan cek, atau mengubah batas angka.
- Push, deploy, atau menyentuh `main`.
- Membuka folder "Foto diri".
