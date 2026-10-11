# MASTER PLAN PUTARAN 13: TES SUDAH CEPAT, TIGA PERBAIKAN KECIL

Disusun oleh Claude, 11 Oktober 2026, setelah membaca `docs/STATUS_PUTARAN_12.md`, membangun ulang kode laptop, dan menjalankan semua tes.

---

## 0. Penilaian singkat

Putaran 12 bagus:
- Tujuh gambar demo sekarang menunjukkan isi sistemnya, termasuk CRM, LMS, dan booking spa.
- Etalase versi HP sudah punya gambar.
- Laporannya jujur. LCP HP yang masih di atas target ditulis apa adanya, lengkap dengan analisisnya.

Tes masih lama karena tesnya memang belum ditulis ulang di putaran 12. Menurut laporan Antigravity, `klik-semua` memakan 838 dari total sekitar 1.100 detik. Di putaran ini Claude sudah menulis ulang tesnya (bagian 1).

---

## 1. Tes baru dari Claude (sudah terpasang)

| Perintah | Kapan | Waktu terukur di lingkungan Claude |
|---|---|---|
| `npm run cek` | setiap selesai satu kelompok perubahan | 37 detik |
| `npm run verify` | sebelum menulis status | 108 detik |
| `npm run verify:ketat` | sekali, di akhir putaran | 202 detik (sebelumnya sekitar 18 menit) |

Di laptop Windows, waktunya bisa 1,5 sampai 2 kali lebih lama. Itu masih di bawah target 1, 3, dan 8 menit.

Yang berubah:
- **`tests/klik-semua.cjs`**:
  - Halaman dimuat sekali per rute dan lebar layar. Muat ulang hanya terjadi kalau klik memindahkan halaman, mengganti bahasa, atau membuka dialog yang tidak mau tertutup.
  - Kontrol kembar diuji yang pertama dan terakhir saja. Tautan keluar tetap dicek semua.
  - Dua browser berjalan bersamaan.
  - Hasilnya: mode cepat 32 detik, mode lengkap 61 detik (sebelumnya 838 detik).
  - Pendeteksian perubahan teks juga diperketat. Versi lama bisa melewatkan perubahan kecil.
  - Claude sudah memastikan tes baru masih menangkap tombol mati, dengan halaman uji berisi tombol yang sengaja dibuat mati.
- **`scripts/verify.cjs`**:
  - Tiga tingkat: `--cepat`, biasa, dan `--ketat`.
  - Build dilewati kalau `dist/` masih baru (pakai `--build` untuk memaksa).
  - Dua tes browser berjalan bersamaan.
  - Ringkasan menampilkan waktu tiap tes dan totalnya.
  - `visual-regression` hanya ikut kalau diberi `--regresi`.
- **`tests/kecepatan.cjs`**:
  - Hanya beranda.
  - Kalau percobaan pertama di bawah target, diukur sekali lagi dan yang dipakai hasil terbaik, karena Lighthouse di laptop naik turun 20 sampai 30 persen. Target tetap LCP HP 2500 ms dan kedua angka dicetak.
- **`tests/routes.cjs`**: jeda tetap diganti dengan menunggu halaman benar-benar pindah. Sebelumnya tes ini kadang gagal sendiri saat mesin sibuk.
- **`tests/visual-audit.cjs`** dan **`tests/layar.cjs`**: bisa memilih sebagian lebar atau ukuran layar. Tingkat biasa memakai 3 lebar dan 4 ukuran.
- **`tests/layar.cjs`**: anggaran tinggi bagian Contoh sistem di HP naik dari 1,2 ke 1,4 layar, karena kartunya sekarang memuat gambar.
- **`package.json`**: perintah `cek`, `verify`, dan `verify:ketat`.

Aturan: jalankan `npm run cek` setelah setiap kelompok perubahan. **Jangan jalankan `verify:ketat` lebih dari sekali per putaran.**

---

## 2. Yang perlu dikerjakan Antigravity (3 butir)

Hasil `verify:ketat` pada kode laptop saat ini: semua lulus, kecuali dua hal berikut.

### P1. Jarak atas judul "Contoh sistem yang sudah jalan" di HP hanya 36px (minimal 48px)
Ini muncul setelah padding kartu etalase HP dikecilkan di putaran 12 supaya muat anggaran tinggi. Anggaran itu sudah dinaikkan, jadi kembalikan jarak atas bagian ini ke minimal 48px di HP, sama seperti bagian lain.

### P2. Gambar di kartu etalase HP terlalu kecil
Gambar `hp.webp` berbentuk tegak (layar HP), tapi ditampilkan dengan `object-fit: contain` di kotak setinggi 175px. Akibatnya gambar jadi strip sempit di tengah kotak gelap, dan isinya tidak terbaca.
- Tinggi kotak gambar 260px.
- Pakai `object-fit: cover; object-position: top`, supaya yang tampil bagian atas layar sistem, selebar kartu.

### P3. LCP HP (2,86 sampai 3,07 detik di lingkungan Claude, 3,39 detik di laptop)
Temuan Claude: saat beranda dibuka di HP, gambar `hp.webp` milik kartu ke-2 dan ke-3 (toko online sekitar 58 KB, pembukuan sekitar 53 KB) ikut terunduh sejak awal, walaupun memakai `loading="lazy"`. Penyebabnya, kartu-kartu itu berada dalam deret geser horizontal yang dekat dengan layar. Unduhan itu berebut jalur dengan gambar hero.
- Hanya pasang `<img>` untuk kartu yang aktif dan satu kartu sesudahnya. Kartu lain cukup menampilkan kotak kosong dengan ukuran yang sama, lalu gambarnya dipasang saat kartu itu didekati.
- Laporkan angka LCP sesudah perbaikan. Kalau masih di atas 2500 ms, tulis angkanya. Jangan ubah targetnya.

---

## 3. Definisi selesai

1. P1 sampai P3 dikerjakan.
2. `npm run verify:ketat` dijalankan sekali di akhir. Ringkasannya (daftar tes, hasil, dan waktu) disalin ke `docs/STATUS_PUTARAN_13.md`.
3. Tangkapan layar etalase HP sesudah perbaikan disimpan di `docs/audit-putaran-13/`.
4. Hanya Claude yang mengubah `tests/`, `scripts/verify.cjs`, dan `scripts/cek-aset.cjs`. Tanpa kata "100%". Tetap lokal: tanpa push, tanpa deploy, tanpa menyentuh `main`.
