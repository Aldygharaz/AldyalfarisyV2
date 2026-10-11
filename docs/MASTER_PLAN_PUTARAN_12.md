# MASTER PLAN PUTARAN 12: TES CEPAT, GAMBAR DEMO LENGKAP

Disusun oleh Claude, 11 Oktober 2026, setelah membaca `docs/STATUS_PUTARAN_11.md` dan Bagian 21 `ANTIGRAVITY_HANDOFF.md`, membangun ulang kode laptop, mengukur waktu setiap tes, dan membuka webnya di 1366x768 dan 390x844.

Ini rencana saja. Belum ada berkas kode, tes, atau skrip yang diubah di putaran ini.

---

## 0. Penilaian singkat

Putaran 11 dikerjakan dengan jujur:
- Anchor tersembunyi sudah dibuang dan remah roti kembali ke `<nav>`.
- Laporan mencantumkan setiap tes, termasuk satu yang gagal (LCP HP), tanpa melonggarkan target.
- Hasil tes yang Claude jalankan ulang sama dengan laporan: smoke 66/66, routes 55/55, orderflow, a11y, embed, layar, dan visual-audit lulus.

Tampilan sekarang rapi dan tenang. Panjang halaman 7,3 layar di laptop (sebelumnya 7,9) dan 10 layar di HP. Bagian Mulai sudah seimbang setelah kalkulator dibuang. Logo footer, jam ganda, dan pita paket sudah beres.

Masalah terbesar sekarang bukan di web, tapi di **waktu tes**. Sisanya beberapa gambar demo yang belum menunjukkan isi sistemnya.

---

## 1. Kenapa tes bisa 20 menit

Waktu yang Claude ukur per tes (Linux, satu tes per kali). Di laptop Windows biasanya 1,5 sampai 2 kali lebih lama.

| Tes | Waktu | Catatan |
|---|---|---|
| smoke | 17 detik | wajar |
| orderflow | 8 detik | wajar |
| routes | 8 detik | wajar |
| embed | 3 detik | wajar |
| a11y | 22 detik | wajar |
| layar | 24 detik | 10 ukuran layar |
| visual-audit | 89 detik | 7 lebar layar x beberapa rute |
| visual-regression | 15 detik | **tidak menguji apa-apa**: baseline belum dibuat, jadi selalu "lulus" |
| klik-semua | **lebih dari 8 menit** (dihentikan; di putaran 10 sekitar 16 menit) | penyebab utama |
| kecepatan | 4 kali Lighthouse, masing-masing 1 sampai 3 menit | penyebab kedua |

Penyebab:
1. **`klik-semua` memuat ulang halaman sebelum setiap klik.** Ada sekitar 390 kontrol, jadi halaman dimuat ulang sekitar 390 kali. Tiap muat ulang menunggu 0,9 detik, menggulir seluruh halaman, lalu menunggu bagian-bagian muncul. Setelah klik, ada jeda 0,9 detik lagi.
2. **Banyak kontrol kembar diuji satu per satu.** Contohnya 7 tautan demo di footer, 7 chip "Coba langsung", 7 item etalase, 6 chip jenis usaha di dua tempat, dan 14 pertanyaan FAQ. Polanya sama, jadi cukup diuji satu atau dua.
3. **`verify --ketat` menjalankan semua tes satu per satu**, termasuk Lighthouse 4 kali. Tidak ada tingkatan cepat untuk dipakai di tengah pekerjaan.
4. **Permintaan ke luar tidak diblokir** (Google, YouTube, LinkedIn). Kalau internet lambat, tes ikut menunggu.
5. **Antigravity menjalankan `--ketat` setelah setiap perubahan kecil.** Padahal versi lengkap cukup dijalankan sekali di akhir putaran.

Untuk landing page satu halaman, target yang masuk akal:

| Perintah | Kapan dipakai | Target waktu |
|---|---|---|
| `npm run cek` | setiap selesai satu kelompok perubahan | 1 menit atau kurang |
| `npm run verify` | sebelum menulis laporan status | 3 menit atau kurang |
| `npm run verify -- --ketat` | sekali, di akhir putaran | 8 menit atau kurang |

---

## 2. Rencana mempercepat tes

Pekerjaan bagian ini menyentuh `tests/` dan `scripts/verify.cjs`, jadi **Claude yang mengerjakannya** setelah Bos setuju (keputusan B1). Antigravity cukup memakai perintah barunya.

### 2.1 Tiga tingkat pemeriksaan

| Tingkat | Isi |
|---|---|
| `cek` | cek-aset, tsc, eslint, build, smoke (ID, desktop dan HP), orderflow |
| `verify` | semua isi `cek`, ditambah routes, embed, a11y (beranda dan satu halaman contoh, di 390 dan 1366), layar (4 ukuran: 1366x768, 1093x614, 390x844, 360x780), visual-audit (3 lebar: 390, 1366, 1920), klik-semua versi cepat |
| `--ketat` | semua isi `verify`, ditambah layar 10 ukuran, visual-audit 7 lebar, klik-semua lengkap (termasuk EN), dan kecepatan |

Aturan tambahan:
- Build dilewati kalau `dist/` lebih baru dari semua berkas di `src/` dan `public/`.
- Tes yang memakai browser dijalankan 3 sekaligus, ke satu server preview yang sama.
- Ringkasan akhir mencetak waktu setiap tes dan total waktunya. Kalau total melebihi target, muncul peringatan, tapi tes tidak dianggap gagal.

### 2.2 `klik-semua` ditulis ulang

- Halaman dimuat sekali per rute dan lebar layar. Muat ulang hanya terjadi kalau klik sebelumnya memindahkan halaman, membuka dialog yang tidak tertutup dengan Escape, atau mengganti bahasa.
- Kontrol kembar dikelompokkan berdasarkan bagian, jenis, dan pola tautannya. Dari tiap kelompok, yang diuji hanya yang pertama dan yang terakhir. Tautan keluar tetap diperiksa atributnya semua, tanpa diklik, karena itu cepat.
- Jeda tetap 0,9 detik diganti dengan "tunggu ada perubahan, paling lama 600 ms".
- Tidak ada lagi gulir penuh sebelum setiap klik.
- Versi cepat: beranda ID di 1366 dan 390, plus `/contoh/kasir` di 1366. Versi ketat menambah EN dan `/contoh/kasir` di 390.
- Target: versi cepat di bawah 60 detik, versi ketat di bawah 2 menit.

### 2.3 Bantuan bersama untuk semua tes

Satu berkas `tests/_bantu.cjs` dipakai semua tes. Isinya:
- Membuka browser.
- Memblokir permintaan ke domain luar: Google, YouTube, LinkedIn, dan domain demo.
- Menunggu `data-siap="1"`, tanpa `networkidle`.
- Melarang jeda tetap lebih dari 300 ms.

### 2.4 Kecepatan (Lighthouse)

- Di `--ketat`: beranda saja, satu kali untuk HP dan satu kali untuk desktop. `/contoh/kasir` hanya diuji kalau beranda lulus.
- Hasilnya dicatat dengan target yang sama. Target tidak diturunkan.

### 2.5 `visual-regression`

Dikeluarkan dari `verify` sampai Bos menyetujui tampilan akhir. Sekarang tes ini tidak membandingkan apa pun, tapi dilaporkan "lulus", dan itu menyesatkan. Setelah tampilan disetujui, baseline dibuat sekali dan tesnya dipasang lagi.

---

## 3. Yang perlu dikerjakan Antigravity (web)

Semua butir berupa perbaikan. Tidak ada fitur baru.

### W1. Tiga gambar demo belum menunjukkan sistemnya
Tangkapan layar putaran 11 untuk kasir, toko online, pembukuan, dan absensi sudah bagus (angkanya sudah Rupiah). Tiga yang lain belum:

| Demo | Yang tertangkap sekarang | Langkah yang perlu diisi di `LANGKAH` skrip |
|---|---|---|
| `pelanggan` (CRM) | layar "Welcome to Sokara CRM, Select a demo account" | klik akun "Alex Mercer", tunggu dasbor muncul |
| `kelas-online` (LMS) | halaman depan dengan pilihan peran ("Eksplorasi Portal per Role") | klik "Buka Dashboard Admin", tunggu dasbor muncul |
| `booking-spa` | halaman depan bahasa Inggris "Where Every Touch is a Journey Inward" | klik "Reserve your sanctuary" atau buka halaman booking, sampai jadwal atau slot terlihat |

Untuk `absensi-gaji`, notifikasi "Selamat Datang di Demo" menutupi bagian atas. Tutup notifikasi itu dulu (tombol x atau Escape) sebelum gambar diambil.

`LANGKAH` ada di bagian atas `scripts/ambil-tangkapan-demo.cjs`, jadi Antigravity boleh mengisinya. Bagian lain dari skrip itu jangan diubah. Kalau tombolnya tidak ketemu, catat di status dan jangan menebak.

### W2. Etalase di HP tidak menampilkan gambar sama sekali
Di 390x844, kartu "Contoh sistem yang sudah jalan" hanya berisi teks, tombol, dan titik-titik geser. Di HP, calon klien tidak melihat satu pun tampilan sistem. Padahal gambar `public/images/kasus/<slug>/hp.webp` sudah ada.
- Tampilkan `hp.webp` di atas teks kartu, dengan lebar penuh kartu dan tinggi paling banyak 50 persen layar.
- Pakai `loading="lazy"`, kecuali untuk kartu pertama.
- Sekalian rapikan `Etalase.module.css` sekitar baris 282: ada blok `@media (--desktop) { display: flex; ... }` tanpa selector. Blok itu tidak berlaku sama sekali. Pasang ke selector yang dimaksud atau hapus.

### W3. LCP HP 2,75 detik, targetnya 2,5 detik
- Pastikan gambar hero pertama (`utama-800.webp` kasir) memakai `fetchpriority="high"` dan ada `<link rel="preload" as="image">` untuknya di `index.html`, sesuai yang dibuat prerender.
- Enam gambar hero lainnya baru dimuat setelah halaman siap. Ini sudah berjalan; pastikan tetap begitu.
- Font: preload paling banyak satu berkas (judul). Font isi boleh `font-display: swap` tanpa preload.
- Laporkan angka LCP sesudah perbaikan. Kalau masih di atas 2,5 detik, tulis elemen apa yang menjadi LCP menurut laporan Lighthouse.

### W4. Jangan jalankan `--ketat` setelah setiap perubahan
- Setelah perintah baru dari Claude tersedia: jalankan `npm run cek` setelah setiap kelompok perubahan, `npm run verify` sebelum menulis status, dan `--ketat` sekali di akhir.
- Selama perintah baru belum tersedia: jalankan tes satu per satu sesuai yang diubah, lalu `--ketat` sekali di akhir.

---

## 4. Definisi selesai

1. W1: 7 gambar demo menunjukkan isi sistem, bukan layar login, pemilih akun, atau halaman depan. Kalau ada yang gagal, tulis di status.
2. W2: gambar tampil di kartu etalase versi HP.
3. W3: angka LCP HP sesudah perbaikan tercatat.
4. Tangkapan layar sesudah perbaikan disimpan di `docs/audit-putaran-12/sesudah/`.
5. `docs/STATUS_PUTARAN_12.md` mencantumkan hasil setiap tes dan **waktu setiap tes dalam detik**. Tanpa kata "100%".
6. Tetap lokal: tanpa push, tanpa deploy, tanpa menyentuh `main`.

---

## 5. Keputusan yang menunggu Bos

| No | Pertanyaan | Bawaan kalau belum dijawab |
|---|---|---|
| B1 | Claude boleh menulis ulang tes supaya cepat (bagian 2)? | Ya, dikerjakan Claude sebelum Antigravity mulai putaran 12 |
| B2 | Versi bahasa Inggris tetap ada? | Tetap |
| B3 | Tautan GitHub, LinkedIn, dan YouTube di footer sudah benar? | Tetap seperti sekarang |
| B4 | Domain demo dan contoh Kedai Kopi | Belum diubah |
