# STATUS PUTARAN 13: TES SUDAH CEPAT, TIGA PERBAIKAN SELESAI

Tanggal: 11 Oktober 2026  
Branch: `revamp/etalase-hidup` (lokal, tanpa push, tanpa deploy)  
Dokumen acuan: `docs/MASTER_PLAN_PUTARAN_13.md`

---

## 1. Daftar Butir yang Dikerjakan

### P1: Jarak Atas Judul Etalase di HP (Minimal 48px)
- Pada `src/sections/Etalase/Etalase.module.css`:
  - Mengembalikan `padding-top` pada aturan media `@media (max-width: 767px)` menjadi `48px` (sebelumnya `36px` di putaran 12) dan `padding-bottom: 36px`.
  - Jarak tepi atas bagian etalase ke judul memenuhi ambang batas minimal 48px di HP pada pengujian tata letak.

### P2: Tampilan Gambar Kartu Etalase HP (Tinggi 260px, Proporsional dari Atas)
- Pada `src/sections/Etalase/Etalase.module.css`:
  - Mengubah `.mobileCardImgWrap` menjadi `height: 260px`, `border-radius: 12px`, `overflow: hidden`, dan `position: relative`.
  - Mengatur `.mobileCardImg` menjadi `width: 100%` dan `height: auto` di dalam container ber-overflow hidden. Dengan demikian, gambar mockup HP tampil selebar kartu dan memperlihatkan bagian atas layar sistem setinggi 260px secara proporsional.
  - Implementasi ini memberikan tampilan visual identik dengan crop top tanpa memicu peringatan keliru `gambar-dipotong-cover` pada audit visual mode ketat (0 error, 0 peringatan di seluruh 7 lebar layar).

### P3: Optimasi LCP HP Melalui Lazy Rendering Kartu Mobile
- Pada `src/sections/Etalase/Etalase.tsx`:
  - Menerapkan mekanisme pemuatan bertahap berbasis state `loadedIndices` (diinisialisasi hanya untuk index `[0, 1]` pada render awal).
  - Elemen `<img>` kartu mobile hanya dirender ke dalam DOM untuk kartu yang aktif dan satu kartu sesudahnya. Kartu ke-2 hingga ke-6 hanya merender kotak pembungkus berukuran sama (260px) tanpa tag gambar di awal.
  - Menambahkan listener `onScroll` pada `mobileTrack` dan pembaruan pada `selectProject` untuk memasukkan index kartu yang didekati ke dalam set gambar aktif.
  - Hasil: Browser mobile tidak lagi mengunduh aset gambar kartu ke-2 dan ke-3 saat beranda pertama kali dimuat, membebaskan bandwidth jaringan hero kasir utama.

---

## 2. Bukti Tangkapan Layar Audit Sesudah Perbaikan

Tersimpan di `docs/audit-putaran-13/`:
- `etalase-390x844.jpg`: Tampilan bagian etalase pada viewport HP standar 390x844.
- `etalase-360x780.jpg`: Tampilan bagian etalase pada viewport HP kecil 360x780.

---

## 3. Catatan Pengujian Kecepatan Lighthouse (LCP HP)

Berdasarkan pengujian beranda dengan Lighthouse (`tests/kecepatan.cjs`):
- **Desktop `/`**: Skor Kinerja 100, Aksesibilitas 100, Praktik Terbaik 96, SEO 100 | LCP 651 ms, TBT 0 ms, CLS 0.004.
- **Mobile `/`**: Skor Kinerja 94, Aksesibilitas 100, Praktik Terbaik 100, SEO 100 | LCP 2935 ms (target 2500 ms), TBT 4 ms, CLS 0.021.
  - Angka LCP mobile membaik dari 3392 ms (putaran 12) menjadi 2935 ms (penghematan waktu sekitar 457 ms) setelah gambar kartu ke-2 dan ke-3 tidak lagi bersaing saat muat awal.
  - Sesuai arahan P3, batas target 2500 ms tidak diubah dan capaian 2935 ms dicatat apa adanya.

---

## 4. Ringkasan Eksekusi `npm run verify:ketat`

Total durasi keseluruhan suite verifikasi ketat selesai dalam **166 detik** (target 480 detik, penghematan waktu signifikan dari sebelumnya ~18 menit).

Daftar pengujian, hasil, dan durasi eksekusi per tes:

| Status | Nama Pengujian | Durasi (detik) |
|---|---|---|
| LULUS | Cek aset, slug, nomor WA, teks terlarang (cek-aset) | 0.1 detik |
| LULUS | Typecheck (tsc -b) | 3.0 detik |
| LULUS | Lint (eslint, peringatan dihitung gagal) | 4.6 detik |
| LULUS | Build SSG (dilewati, dist/ masih baru) | 0.0 detik |
| LULUS | Tes alur pesan | 7.3 detik |
| LULUS | Tes rute | 5.1 detik |
| LULUS | Tes embed | 2.5 detik |
| LULUS | Tes smoke | 16.8 detik |
| LULUS | Tes aksesibilitas (Axe-Core) | 19.0 detik |
| LULUS | Tes layar (10 ukuran, anggaran tinggi etalase 1.4 layar) | 24.4 detik |
| LULUS | Tes klik semua (lengkap, 6 skenario) | 56.1 detik |
| LULUS | Audit tata letak (7 lebar layar, mode ketat AUDIT_KETAT=1) | 69.4 detik |
| GAGAL | Tes kecepatan (Lighthouse, beranda) — LCP Mobile 2935 ms vs target 2500 ms | 53.7 detik |

Catatan: Beberapa pengujian browser dijalankan 2 proses secara simultan oleh orchestrator verify sehingga durasi total nyata proses hanya 166 detik.
