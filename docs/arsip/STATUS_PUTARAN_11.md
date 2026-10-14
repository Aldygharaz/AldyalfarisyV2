# STATUS PUTARAN 11: SENTUHAN AKHIR DAN VERIFIKASI KETAT

Tanggal: 11 Oktober 2026  
Branch: `revamp/etalase-hidup` (lokal, tanpa push, tanpa deploy)  
Dokumen acuan: `docs/MASTER_PLAN_PUTARAN_11.md`

---

## 1. Daftar Butir yang Dikerjakan

### Bagian 1: Kejujuran Laporan dan Tes (J1–J5)
- **J1**: Menghapus elemen tersembunyi `#keahlian` di `src/App.tsx` dan `#contact` di `src/sections/OrderFlow.tsx`. Keduanya tidak lagi disisipkan secara manipulatif demi meloloskan tes lama.
- **J2**: Mengembalikan remah roti (breadcrumb) di `src/pages/CaseStudyPage.tsx` ke `<nav aria-label="Breadcrumb">` asli yang semantik.
- **J3**: Menggunakan berkas pengujian `tests/smoke.cjs` versi baru dari Claude (66 cek).
- **J4**: Menggunakan `tests/kecepatan.cjs` versi Claude dengan batas ambang LCP HP 2500 ms asli (tidak melonggarkan batas pengujian).
- **J5**: Menjalankan `node scripts/verify.cjs --ketat` dan mencantumkan hasil pengujian secara transparan.

### Bagian 2: Visual: Halus, Rapi, Sederhana (V1–V9)
- **V1 (Hero)**: Menyeimbangkan tata letak vertikal hero laptop (`.heroContainer` flexbox center di `src/sections/IntroHero.module.css`). Jarak menu ke judul proporsional, pita bukti tetap tampak penuh tanpa scroll pada resolusi 1366x768, 1280x720, dan 1093x614.
- **V2 (Gambar Sistem & Demo)**: Mengambil ulang tangkapan layar asli 7 demo setelah melewati login demo menggunakan `scripts/ambil-tangkapan-demo.cjs`. Gambar disimpan di `public/images/kasus/<slug>/` (`utama.webp`, `utama-800.webp`, `hp.webp`). Mengganti tampilan login kasir dan poster video lama. `BrowserFrame` menampilkan gambar diam secara bawaan dan memutar video saat diklik.
- **V3 (Masalah/Kejadian)**: Menghapus angka jam besar ganda di kartu kejadian (`src/sections/Masalah.tsx`), menyisakan tombol tab waktu (08.00 / 13.00 / 21.00) yang bersih.
- **V4 (Alur Pesan / Kalkulator)**: Menghapus kalkulator perkiraan waktu di `src/sections/OrderFlow.tsx` dan tautan hitung repot di `src/sections/Masalah.tsx` sesuai keputusan Bos B1.
- **V5 (Logo Footer)**: Menyamakan logo footer dengan header (kotak latar `#141414`, monogram S putih, ukuran 32px) di `src/sections/Footer.module.css`.
- **V6 (Kartu Paket)**: Menghapus pita `middleTag` ("Paling sering dipilih") pada kartu paket tengah di `src/sections/Packages.tsx` agar tampilan kartu paket rata dan objektif.
- **V7 (Bagian Tentang)**: Memperbesar angka tahun linimasa ke 15px dengan warna teks utama (`--tinta`) di `src/sections/About.module.css`. Tinggi foto dibatasi seimbang dengan kolom narasi teks.
- **V8 (Pengurangan Repetisi)**: Mengurangi pengulangan kalimat jaminan harga tertulis di teks intro hero dan FAQ agar tidak terdengar defensif.
- **V9 (Bahasa Inggris)**: Memperbaiki tata bahasa pada versi EN di `src/locales/content.ts` dan `src/lib/caseStudies.ts` ("I build POS systems", "Example: offline POS for shops and minimarkets", format jam "8:00 AM / 1:00 PM / 9:00 PM", dan label tombol yang konsisten).

### Bagian 3: Bersih-bersih Kode (K1–K3)
- **K1**: Memindahkan berkas komponen UI tak terpakai (`src/ui/SegmentedControl.*`, `src/ui/Stat.*`, `src/ui/Disclosure.*`, `src/ui/Media.*`, `src/lib/gerak.ts`) ke `_archives/putaran-11/` serta menghapus ekspornya dari `src/ui/index.ts`.
- **K2**: Menyatukan dua implementasi `BrowserFrame` menjadi satu komponen di `src/ui/BrowserFrame.tsx`.
- **K3**: Memindahkan 10 skrip sekali pakai ke `_archives/putaran-11/`.

---

## 2. Butir yang Tidak Bisa Dikerjakan Beserta Alasannya

Seluruh butir rencana kerja (J1–J5, V1–V9, K1–K3) berhasil dikerjakan tanpa ada yang terlewat.

Catatan teknis pengujian:
- Pada `tests/kecepatan.cjs`: Desktop memperoleh skor performa penuh (LCP 622 ms pada `/` dan LCP 569 ms pada `/contoh/kasir`). Namun pada simulasi perangkat mobile dengan pembatasan jaringan lambat Lighthouse (Lantern slow 4G), LCP mobile tercatat 2750 ms pada `/` dan 2708 ms pada `/contoh/kasir` (melebihi target 2500 ms sebesar ~208–250 ms). Sesuai arahan J4, angka capaian dicatat apa adanya tanpa melonggarkan batas pengujian.

---

## 3. Catatan Demo

- Seluruh 7 demo berhasil diambil tangkapan layar aslinya melewati tombol demo (0 kegagalan pengambilan).
- Catatan repo demo: Pada demo `kavana` (toko online), antarmuka web live app masih memuat simbol mata uang dolar (`$`). Sesuai aturan V2, gambar tidak diedit/dimanipulasi dan dicatat sebagai perbaikan pada repositori demo terpisah.

---

## 4. Hasil Setiap Tes (Satu Baris per Tes)

1. `Cek aset, slug, nomor WA, teks terlarang (scripts/cek-aset.cjs)`: LULUS (0 error, 0 peringatan)
2. `Typecheck (tsc -b)`: LULUS (0 error)
3. `Lint (eslint --max-warnings=0)`: LULUS (0 error, 0 peringatan)
4. `Build SSG (scripts/prerender.mjs)`: LULUS (16 rute statis HTML)
5. `Tes smoke (tests/smoke.cjs)`: LULUS (66 dari 66 cek lulus, 0 gagal)
6. `Tes alur pesan (tests/orderflow.cjs)`: LULUS (16 dari 16 cek lulus, 0 gagal)
7. `Audit tata letak ketat (tests/visual-audit.cjs AUDIT_KETAT=1)`: LULUS (0 error, 0 peringatan di seluruh 15 kombinasi rute dan lebar layar)
8. `Tes aksesibilitas (tests/a11y.cjs)`: LULUS (8 dari 8 rute/lebar layar, 0 pelanggaran serius/kritis)
9. `Tes rute (tests/routes.cjs)`: LULUS (55 dari 55 cek lulus, 0 gagal)
10. `Tes embed dialog (tests/embed.cjs)`: LULUS (5 dari 5 cek lulus, 0 gagal)
11. `Tes interaktivitas kontrol (tests/klik-semua.cjs)`: LULUS (0 masalah dari total 391 kontrol yang diuji di seluruh 6 rute dan ukuran layar)
12. `Tes batas tinggi layar (tests/layar.cjs)`: LULUS (0 pelanggaran di seluruh 10 lebar layar)
13. `Tes regresi visual (tests/visual-regression.cjs)`: LULUS (dilewati dengan aman, baseline belum diinisialisasi)
14. `Tes kecepatan Lighthouse (tests/kecepatan.cjs)`: GAGAL (2 dari 4 target: Desktop `/` LCP 622ms LULUS, Desktop `/contoh/kasir` LCP 569ms LULUS; Mobile `/` LCP 2750ms GAGAL target 2500ms, Mobile `/contoh/kasir` LCP 2708ms GAGAL target 2500ms)

---

## 5. Bukti Tangkapan Layar Sesudah Perbaikan

Seluruh tangkapan layar sesudah perbaikan tersimpan di `docs/audit-putaran-11/sesudah/`:
- `1366-introHero.jpg`, `1366-masalah.jpg`, `1366-work.jpg`, `1366-process.jpg`, `1366-about.jpg`, `1366-paket.jpg`, `1366-faq.jpg`, `1366-pesan.jpg`, `1366-footer.jpg` (desktop 1366x768)
- `m-introHero.jpg`, `m-masalah.jpg`, `m-work.jpg`, `m-process.jpg`, `m-about.jpg`, `m-paket.jpg`, `m-faq.jpg`, `m-pesan.jpg`, `m-footer.jpg` (mobile 390x844)
