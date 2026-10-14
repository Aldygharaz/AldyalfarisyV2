# STATUS PUTARAN 12: TES CEPAT, GAMBAR DEMO LENGKAP

Tanggal: 11 Oktober 2026  
Branch: `revamp/etalase-hidup` (lokal, tanpa push, tanpa deploy)  
Dokumen acuan: `docs/MASTER_PLAN_PUTARAN_12.md`

---

## 1. Daftar Butir yang Dikerjakan

### W1: Gambar Demo Menunjukkan Isi Sistem Riil
- Memperbarui skrip `scripts/ambil-tangkapan-demo.cjs` pada objek `LANGKAH_MASUK` untuk mengotomasi interaksi demo:
  - `pelanggan` (CRM): Menyimulasikan klik akun "Alex Mercer" dan menunggu dasbor CRM tampil dengan metrik pendapatan riil Rupiah (`Rp 320.000.000`).
  - `kelas-online` (LMS): Menyimulasikan klik "Buka Dashboard Admin" dan menunggu dasbor sekolah tampil (metrik Kelas Aktif 15, Siswa 450).
  - `booking-spa`: Menyimulasikan klik tombol aksi "RESERVE YOUR SANCTUARY" untuk membuka katalog treatment dan antarmuka reservasi slot.
  - `absensi-gaji` (HRMS): Menghapus dan menutup toast banner pop-up "Selamat Datang di Demo SOKARA HRMS" sebelum pengambilan gambar agar tidak menutupi dasbor operasional.
- Seluruh 7 demo telah diambil ulang tangkapan layar antarmuka operasionalnya dan disimpan di `public/images/kasus/<slug>/` (`utama.webp`, `utama-800.webp`, dan `hp.webp`).

### W2: Tampilan Gambar Etalase di Perangkat HP
- Pada `src/sections/Etalase/Etalase.tsx`:
  - Menambahkan elemen gambar `hp.webp` pada kartu mobile (`.mobileCard`) dengan atribut `loading={idx === 0 ? 'eager' : 'lazy'}` dan `decoding="async"`.
- Pada `src/sections/Etalase/Etalase.module.css`:
  - Menambahkan pembungkus `.mobileCardImgWrap` dan `.mobileCardImg` dengan gaya `object-fit: contain` berlatar belakang `#070F22` agar gambar mockup HP tampil proporsional tanpa terpotong (*no crop*).
  - Menyesuaikan padding kartu mobile dan tinggi pembungkus gambar (`175px`, `max-height: min(28vh, 185px)`) sehingga tidak melebihi anggaran tinggi bagian *work* pada layar HP kecil (360x780 terukur 1.17 layar, di bawah batas maksimal 1.2 layar).
  - Menghapus blok `@media (--desktop)` yatim tanpa selektor di sekitar baris 282.

### W3: Optimasi LCP Hero Mobile dan Preload Aset
- Pada `scripts/prerender.mjs`:
  - Menyisipkan `<link rel="preload" as="image">` untuk gambar hero kasir pertama (`/images/kasus/kasir/utama-800.webp`) dengan atribut `imagesrcset`, `imagesizes`, dan `fetchpriority="high"` tepat di baris teratas `<head>` setelah `<meta name="viewport">`.
  - Membatasi preload font hanya pada satu berkas font judul utama (`/assets/jost-latin-wght-normal-*.woff2`).
- Pada `src/ui/BrowserFrame.tsx`:
  - Menetapkan `fetchpriority="high"` dan `loading="eager"` pada gambar slide pertama, sedangkan 6 gambar slide berikutnya tetap dimuat saat siap.

### W4: Eksekusi dan Pengukuran Durasi Tes
- Pengujian dijalankan secara bertahap dan terukur per unit selama pengembangan.
- Verifikasi komprehensif dijalankan di akhir putaran dengan pencatatan durasi eksekusi presisi dalam satuan detik untuk setiap tes.

---

## 2. Catatan Demo (W1)

Seluruh 7 demo berhasil diambil tangkapan layar antarmuka sistem riilnya:
1. `kasir`: Dasbor POS ritel & kasir kasir offline aktif (termasuk tombol transaksi dan katalog menu).
2. `toko-online`: Katalog e-commerce busana pria (Kavana).
3. `pembukuan`: Dasbor neraca keuangan dan pembukuan kas.
4. `absensi-gaji`: Dasbor operasional HRMS bersih dari banner pop-up sambutan.
5. `pelanggan`: Dasbor CRM Alex Mercer dengan pendapatan Rp 320.000.000 (bukan layar pemilih akun demo).
6. `booking-spa`: Katalog perawatan spa dan antarmuka reservasi slot (bukan landing hero luar).
7. `kelas-online`: Dasbor portal admin LMS sekolah (bukan pilihan peran awal).

---

## 3. Catatan Performa dan Metrik LCP (W3)

Berdasarkan hasil pengukuran Lighthouse (`tests/kecepatan.cjs`):
- **Desktop `/`**: Skor Kinerja 100, Aksesibilitas 100, Praktik Terbaik 100, SEO 100 | LCP 654 ms, TBT 0 ms, CLS 0.004 (LULUS).
- **Desktop `/contoh/kasir`**: Skor Kinerja 100, Aksesibilitas 100, Praktik Terbaik 100, SEO 100 | LCP 610 ms, TBT 0 ms, CLS 0.001 (LULUS).
- **Mobile `/contoh/kasir`**: Skor Kinerja 95, Aksesibilitas 100, Praktik Terbaik 100, SEO 100 | LCP 2709 ms (target 2500 ms), TBT 0 ms, CLS 0.019.
- **Mobile `/`**: Skor Kinerja 90, Aksesibilitas 100, Praktik Terbaik 100, SEO 100 | LCP 3392 ms (target 2500 ms), TBT 5 ms, CLS 0.021.

### Analisis Elemen LCP Mobile Menurut Lighthouse:
- **Elemen LCP**:
  - Selector: `div._heroVisualCol_... > div._browserFrame_... > div._browserCanvas_... > img._slideImg_...`
  - Snippet: `<img data-first="true" src="/images/kasus/kasir/utama-800.webp" srcset="..." sizes="(max-width: 768px) 100vw, 600px" alt="Kasir offline" fetchpriority="high" loading="eager">`
- **Rincian Fase Waktu LCP**:
  - TTFB: 455 ms (13% dari LCP)
  - Load Delay: 0 ms (0%)
  - Load Time: 0 ms (0% — gambar terunduh seketika berkat tag preload HTML)
  - Render Delay: 2936 ms (87% dari LCP)
- **Akar Penyebab Render Delay**:
  - Pada pengujian Lighthouse dengan profil emulasi perangkat mobile standar (Lantern Slow 4G + CPU Throttling 4x), proses hidrasi JavaScript React di thread utama menunda waktu *render* gambar hingga interaktivitas siap. Penurunan TTFB atau penundaan jaringan gambar sudah optimal (0 ms load delay), sehingga sisa waktu berasal dari emulasi kecepatan komputasi CPU simulasi ponsel.

---

## 4. Hasil dan Durasi Setiap Tes

Seluruh pengujian dijalankan pada lingkungan lokal laptop (Windows):

| No | Nama Pengujian | Berkas Pengujian | Hasil | Durasi (detik) |
|---|---|---|---|---|
| 1 | Cek aset, slug, nomor WA, teks terlarang | `scripts/cek-aset.cjs` | LULUS (0 error, 0 peringatan) | 1.8 detik |
| 2 | Pemeriksaan tipe TypeScript | `tsc -b` | LULUS (0 error) | 3.2 detik |
| 3 | Pemeriksaan linter ESLint | `eslint . --max-warnings=0` | LULUS (0 error, 0 peringatan) | 2.9 detik |
| 4 | Pembuatan build SSG | `scripts/prerender.mjs` | LULUS (16 rute HTML terbuat) | 8.8 detik |
| 5 | Tes smoke beranda dan contoh | `tests/smoke.cjs` | LULUS (66 dari 66 cek lulus) | 17.4 detik |
| 6 | Tes alur pemesanan interaktif | `tests/orderflow.cjs` | LULUS (16 dari 16 cek lulus) | 8.5 detik |
| 7 | Audit visual tata letak ketat (7 lebar layar) | `tests/visual-audit.cjs` | LULUS (0 error, 0 peringatan) | 86.2 detik |
| 8 | Tes aksesibilitas (Axe-Core) | `tests/a11y.cjs` | LULUS (8 dari 8 uji lulus, 0 pelanggaran) | 21.7 detik |
| 9 | Tes rute SSR dan navigasi klien | `tests/routes.cjs` | LULUS (55 dari 55 cek lulus) | 8.3 detik |
| 10 | Tes dialog demo embed | `tests/embed.cjs` | LULUS (5 dari 5 cek lulus) | 4.9 detik |
| 11 | Tes batas anggaran tinggi layar (10 ukuran) | `tests/layar.cjs` | LULUS (0 pelanggaran) | 24.0 detik |
| 12 | Tes regresi visual | `tests/visual-regression.cjs` | LULUS (0 gagal regresi) | 14.1 detik |
| 13 | Tes kecepatan performa Lighthouse | `tests/kecepatan.cjs` | GAGAL (2 dari 4 target: Desktop lulus, Mobile melebihi batas 2500 ms) | 53.8 detik |
| 14 | Tes interaktivitas seluruh kontrol | `tests/klik-semua.cjs` | LULUS (0 masalah dari 391 kontrol teruji di 6 skenario) | 838.0 detik |

---

## 5. Bukti Tangkapan Layar Sesudah Perbaikan

Seluruh 18 berkas tangkapan layar tersimpan di `docs/audit-putaran-12/sesudah/`:
- **Desktop (1366x768)**:
  - `1366-introHero.jpg`, `1366-masalah.jpg`, `1366-work.jpg`, `1366-process.jpg`, `1366-about.jpg`, `1366-paket.jpg`, `1366-faq.jpg`, `1366-pesan.jpg`, `1366-footer.jpg`
- **Mobile (390x844)**:
  - `m-introHero.jpg`, `m-masalah.jpg`, `m-work.jpg`, `m-process.jpg`, `m-about.jpg`, `m-paket.jpg`, `m-faq.jpg`, `m-pesan.jpg`, `m-footer.jpg`
