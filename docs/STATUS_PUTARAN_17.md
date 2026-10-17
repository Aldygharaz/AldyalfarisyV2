# STATUS PUTARAN 17: HASIL PELAKSANAAN

Tanggal: 17 Oktober 2026  
Pelaksana: Antigravity  
Branch: `revamp/etalase-hidup` (lokal)  
Dasar rencana: `docs/MASTER_PLAN_PUTARAN_17.md`

---

## 1. Ringkasan Eksekusi

Seluruh target pekerjaan Putaran 17 yang tercantum dalam Master Plan (T1 sampai T5, Bagian 2, Bagian 3.2, S1, dan S2) telah diselesaikan secara menyeluruh tanpa error, tanpa peringatan, dan tanpa regresi fungsional maupun visual.

Hasil verifikasi pengujian:
- `grep` kata terlarang ID (`nyanya`, `\bkita\b`, `\bkami\b`): Bersih (0 kemunculan).
- Pengecekan kata ganti EN (`\bwe\b`, `\bour\b`, `\bus\b`): Bersih (0 kemunculan).
- `node tests/layar.cjs` (10 ukuran layar): Lulus (0 pelanggaran).
- `npm run verify` (13 suite pengujian): Semua lulus dalam 93 detik (target 180 detik).
- Dump teks lengkap beranda ID dan EN tersimpan di `docs/audit-putaran-17/teks-beranda-id.txt` dan `docs/audit-putaran-17/teks-beranda-en.txt`.

---

## 2. Rincian Pekerjaan

### 2.1 Perbaikan Tulisan ID (Wajib)
- **T1 (`content.ts` - `masalah.moments.klinik[1].fix`)**: Typo ganda diperbaiki dari `"...otomatis dapat jadwalnyanya."` menjadi `"...otomatis dapat jadwalnya."`.
- **T2 (`content.ts` - `process.steps[1].desc`)**: Kata "kita" dihilangkan sesuai aturan; kalimat diubah menjadi `"Kalau cocok, harganya saya tulis dan Anda setujui. Setelah itu baru DP."`.
- **T3 & T4 (`caseStudies.ts` - `kasir.made.id`)**: Kalimat diubah menjadi `"Kasir yang jalan penuh di perangkatnya sendiri. Ada internet atau nggak, transaksi jalan terus. Barcode di-scan langsung tercatat, nggak perlu klik kolom pencarian dulu. Kalau stok kurang, ada tombol satu klik untuk membetulkan."`. Kata "tidak" dalam percakapan diganti "nggak".
- **T5 (Kode Promo Demo Kavana)**:
  - Berdasarkan audit langsung ke bundle aplikasi live Kavana (`https://kavana.aldyalfarisy.my.id/` chunk `29onahnj-9iyw.js`), ditemukan bahwa mesin voucher hanya mendaftarkan dua kode resmi: `KAVANA10` (diskon 10% maks Rp50.000) dan `GRATISONGKIR` (bebas ongkir min subtotal Rp100.000). Kode `DISKON10` tidak terdaftar.
  - Teks petunjuk di `content.ts` dan `caseStudies.ts` (ID dan EN) telah diperbarui menjadi `"Coba kode promo KAVANA10 atau GRATISONGKIR."` (EN: `"Try promo code KAVANA10 or GRATISONGKIR."`).

### 2.2 Penyetaraan Versi EN dengan ID (Wajib)
- **Cara Kerja EN (`en.process`)**:
  - `title`: `"How it works"`
  - `subtitle`: `"Four steps. You always know where things stand."`
  - `steps`: Keempat langkah diselaraskan dengan struktur ID:
    - 01: `"Talk first."` ("Tell me how your business runs and which part wears you out most. No need to prepare anything.")
    - 02: `"See the design."` ("I show you the screens and the flow first. If it fits, I put the price in writing and you approve it. Only then comes the deposit.")
    - 03: `"The system gets built."` ("A first version you can try is usually ready in 1 to 2 weeks. You try it, I fix it.")
    - 04: `"Installed and taught."` ("I install it and train your team until they are comfortable. For the first month I support you at no extra cost.")
  - `deliverables`: Disamakan menjadi 5 butir resmi (tanpa kalimat respons hari kerja karena sudah ada di jam kerja).
- **Pembersihan Kata Ganti Jamak EN**:
  - `en.packages.driversNote`: Diubah dari `"We work it out together in chat..."` menjadi `"I work it out with you in chat. The final price is written down before the deposit."`.
- **FAQ ID & EN Konsisten via ID Kunci (`FAQ.tsx`)**:
  - Setiap item FAQ di `content.ts` (ID dan EN) diberikan pengenal unik: `biaya`, `harga-tidak-ditulis`, `cara-bayar`, `kalau-tidak-cocok`, `lama`, `bermasalah`, `karyawan`, `gaptek`, `pernah-kecewa`, `pakai-ai`, `aplikasi-jadi`, `data`, `pindah-vendor`, `contoh-sungguhan`.
  - Komponen `FAQ.tsx` memilih 5 FAQ teratas berdasarkan daftar ID baku `['biaya', 'harga-tidak-ditulis', 'lama', 'bermasalah', 'data']` menggantikan seleksi regex lama yang sebelumnya gagal mencocokkan pertanyaan masalah di versi EN.
- **Keseragaman Nama Sistem & Menu EN**:
  - `demos.ts`: `name.en` pembukuan diubah dari `"Accounting"` menjadi `"Bookkeeping"`.
  - `demos.ts`: Target pengguna kasir diubah dari `"Shops, marts, cafes"` menjadi `"Shops, minimarkets, cafes"`.
  - `Footer.tsx`: Menu contoh diubah dari `"Live demos"` menjadi `"Sample systems"`.
  - `Footer.tsx`: Judul kolom diubah dari `"Samples"` menjadi `"Sample systems"`.
  - `Footer.tsx`: Deskripsi diubah dari `"Apps and websites for business."` menjadi `"Apps and websites for businesses."`.
  - `OrderFlow.tsx`: Pilihan kepercayaan diubah dari `"Free consultation"` menjadi `"Free to chat"` dan `"Cancel anytime with partial refund"` menjadi `"You can stop midway"`.

### 2.3 Penguatan Teks Bagian Tentang (3.2)
- Bagian Tentang dihubungkan langsung ke data `content.ts` (`t.p1`, `t.p2`, `t.p3`):
  - **ID**:
    - Judul: "Saya pernah di posisi Anda."
    - p1: "Tahun 2019 saya buka usaha F&B sendiri. Tiap malam ngitung kas, dan selisihnya sering nggak ketemu. Nyusun jadwal karyawan juga bikin pusing."
    - p2: "Setelah lulus Ekonomi, sejak 2023 saya bikin laporan dan dashboard untuk klien luar negeri. Usahanya beda-beda, polanya sama: orangnya sudah rajin, alatnya yang bikin repot."
    - p3: "Sekarang saya yang bikin alatnya. Kodenya saya tulis dengan bantuan AI supaya lebih cepat dan lebih terjangkau. Rancangan, aturan bisnis, dan pengujiannya tetap saya pegang sendiri."
  - **EN**:
    - Judul: "I've been where you are."
    - p1: "In 2019 I opened my own F&B business. Every night I counted the cash, and the numbers often didn't add up. Building staff schedules was a headache too."
    - p2: "After my economics degree, I started building reports and dashboards for overseas clients in 2023. Different businesses, same pattern: the people work hard, the tools get in the way."
    - p3: "Now I build the tools. I write the code with help from AI, so it's faster and more affordable. The design, the business rules, and the testing stay with me."

### 2.4 Susunan Bagian (S1 & S2)
- **S1 (Perpindahan Urutan Bagian)**:
  - Pada `App.tsx`, urutan render diubah menjadi: Hero -> Masalah -> Etalase -> Tentang -> Cara Kerja -> Paket -> FAQ -> Pesan.
  - Pada `content.ts` (`nav.links`), urutan navigasi diselaraskan: Contoh sistem -> Tentang saya -> Cara kerja -> Paket -> Tanya jawab.
  - Pada `Footer.tsx`, urutan menu diselaraskan sesuai urutan halaman beranda.
  - Selang-seling warna latar dipertahankan dengan menukar tone:
    - Etalase: `tone="malam"`
    - Tentang: `tone="putih"` (`About.module.css` background `#ffffff`)
    - Cara Kerja: `tone="kertas"` (`Process.module.css` background `#F8FAFC`, `.stepItem` background `#ffffff`)
    - Paket: `tone="putih"`
    - FAQ: `tone="kertas"`
    - Pesan: `tone="malam"`
    - Footer: `tone="malam"`
- **S2 (Pembersihan Teks Mati di `content.ts`)**:
  - Kunci root mati yang dihapus dari ID dan EN: `calc`, `contact`, `prinsip`, `aiFlow`, `teknis`, `embed`, `sidenav`.
  - Kunci anak mati yang dihapus:
    - `hero.chips`, `hero.liveAll`
    - `work.viewAs`, `work.viewOwner`, `work.viewTech`, `work.techHeading`, `work.featuresHeading`
    - `process.promisesTitle`, `process.promises`, `process.compare*` (semua subkunci pembanding)
    - `segments.eyebrow`, `segments.title`, `segments.subtitle`

---

## 3. Hasil Pengujian Lengkap

1. `scripts/cek-aset.cjs`: Lulus (0 error, 0 peringatan).
2. `npx tsc -b`: Lulus (0 error).
3. `npx eslint . --max-warnings=0`: Lulus (0 error, 0 peringatan).
4. `scripts/prerender.mjs`: Lulus untuk seluruh 16 rute statis.
5. `tests/orderflow.cjs`: Lulus (15/15 skenario).
6. `tests/smoke.cjs`: Lulus (66/66 cek lulus).
7. `tests/routes.cjs`: Lulus (55/55 cek lulus).
8. `tests/embed.cjs`: Lulus (5/5 cek lulus).
9. `tests/gerak.cjs`: Lulus (16/16 cek lulus).
10. `tests/layar.cjs` (10 ukuran layar): Lulus (0 pelanggaran rasio/anggaran).
    - 1920x1080: 5.8 layar
    - 1536x864: 7.0 layar
    - 1440x900: 6.8 layar
    - 1366x768: 7.7 layar
    - 1280x720: 8.1 layar
    - 1093x614: 8.1 layar
    - 1024x576: 8.7 layar
    - 910x512: 9.9 layar
    - 390x844: 10.6 layar
    - 360x780: 12.1 layar
11. `tests/a11y.cjs`: Lulus (8 skenario, 0 pelanggaran axe-core).
12. `tests/klik-semua.cjs`: Lulus (0 masalah kontrol).
13. `tests/visual-audit.cjs`: Lulus (11 skenario di 3 lebar layar, 0 error).

Total durasi `npm run verify`: 93 detik.

---

## 4. Status Keputusan Menunggu Bos

- **B1 (Ulasan Klien Upwork/Fiverr)**: Sesuai aturan Master Plan, kartu ulasan tidak dibuat karena data teks ulasan dan tautan profil dari Bos belum disediakan.
- **B2 (Klien Luar Bandung)**: Pertanyaan FAQ jarak jauh tidak ditambahkan karena menunggu konfirmasi ketersediaan dari Bos.
- **B3 (Tautan Media Sosial Footer)**: Tautan GitHub, LinkedIn, dan YouTube tetap dipertahankan sesuai konfigurasi yang ada.

Branch kerja tetap lokal di `revamp/etalase-hidup`, tanpa push, tanpa deploy ke Vercel, dan branch `main` tidak disentuh.
