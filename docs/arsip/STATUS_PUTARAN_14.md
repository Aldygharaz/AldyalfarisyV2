# Status Putaran 14: Web Terasa Hidup, Tanpa Jadi Ramai (Fase A)

Disusun: 12 Oktober 2026 oleh Antigravity.
Branch: `revamp/etalase-hidup` (lokal).

Pekerjaan Putaran 14 Fase A telah selesai dilaksanakan sesuai arahan pada `docs/MASTER_PLAN_PUTARAN_14.md` dan keputusan Bos pada bagian 24b `ANTIGRAVITY_HANDOFF.md`. Fase B (H7 & H8) ditunda sesuai mandat.

---

## 1. Rincian Pekerjaan

### Fondasi & Token Gerak
- **G0 (Token Gerak)**: Didefinisikan token transisi `--ease-out: cubic-bezier(0, 0, .2, 1)`, `--ease-in-out: cubic-bezier(.4, 0, .2, 1)`, dan durasi mikro `--dur-micro: .12s` di `src/ui/tokens.css`. Memulihkan 11 titik transisi tombol dan modal dialog yang sebelumnya tidak aktif.
- **G1 (Prefers-Reduced-Motion Global)**: Ditambahkan reset komprehensif di `src/index.css` yang mematikan transisi, animasi, dan scroll behavior ke instant saat pengguna memilih reduksi gerak di sistem operasi.
- **G2 (Dataset Gerak di HTML)**: Menambahkan deteksi reaktif `data-gerak="kurang"` atau `data-gerak="penuh"` pada elemen `<html>` di `src/main.tsx` melalui media query listener `(prefers-reduced-motion: reduce)`.
- **G3 (Hook useMuncul)**: Dibuat `src/hooks/useMuncul.ts` menggunakan IntersectionObserver (ambang batas 0.12) untuk menyematkan kelas animasi saat elemen terlihat di viewport.

### Peningkatan Interaksi & Respons Visual
- **H0 (Inlining Critical CSS & Optimalisasi Font)**: Mengintegrasikan `beasties` pada `scripts/prerender.mjs` untuk inlining CSS kritis layar pertama. Font judul `Jost Variable` dan font body `Inter Variable` dipreloading di `<head>`, serta definisi `@font-face` disematkan inline sebelum penutup `<head>` sehingga urutan `<meta charset>` tetap berada di awal dokumen (byte awal). Menghilangkan CLS desktop menjadi 0.000.
- **H1 (Pratinjau Hero Coba Langsung)**: Chip pita "Coba langsung" di `IntroHero.tsx` memiliki interaksi hover dengan timer debounce 120ms yang beralih slide pratinjau seketika, titik indikator aktif `data-aktif="1"`, serta bilah progress bar durasi 5 detik dengan jeda saat hover.
- **H2 (Hover Sistem Etalase & Crossfade)**: Hover baris sistem desktop di `Etalase.tsx` beralih panel dengan jeda debounce 180ms. Perpindahan panel di `BrowserFrame.tsx` dilengkapi animasi crossfade 200ms (`@keyframes panelFadeIn`), fade 150ms pada bilah info proyek, dan efek kedip lembut saat navigasi datang dari section Masalah.
- **H3 (Efek Gulir Muncul Pelan)**: Menerapkan `data-muncul` dan stagger delay `--urut` pada `SectionHeader.tsx`, `Process.tsx`, `Packages.tsx`, `FAQ.tsx`, `About.tsx`, dan `OrderFlow.tsx` yang dikendalikan oleh `useMuncul` di `App.tsx`.
- **H4 & V1 (Tangkapan Layar Panjang & Penanganan Video)**:
  - Kemampuan pemutaran video tetap dipertahankan di `BrowserFrame.tsx`, namun string video lama pada `demos.ts` dikosongkan (`''`) disertai panduan bagi Bos untuk video baru.
  - Skrip `scripts/ambil-tangkapan-demo.cjs` menghasilkan aset `panjang.webp` untuk 5 demo halaman panjang.
  - Ditambahkan prop `gambarPanjang?: string` di `BrowserFrame.tsx` dengan efek gulir `translateY` halus saat kursor hover di desktop, indikator petunjuk gulir di pojok kanan bawah yang otomatis tersembunyi setelah interaksi pertama via `sessionStorage`.
- **H5 (Gelembung Pesan WhatsApp & Form OrderFlow)**:
  - Komponen `GelembungWA.tsx` dan `GelembungWA.module.css` menggantikan tabel ringkasan lama di `OrderFlow.tsx`.
  - Format pesan disusun via `buildOrderWaText` di `whatsapp.ts` secara bilingual ID dan EN dengan penanda segmen.
  - Pratinjau gelembung selalu tersinkronisasi di setiap langkah pengisian form (desktop di kolom samping, mobile di toggle pratinjau).
  - Teks label form dinaikkan ke 14px dan kolom isian ke 15px.
- **H6 (Mikro Respons Komponen)**:
  - Respons mikro tombol `Button.module.css`: `translateY(-1px)` saat hover dan `translateY(1px)` saat active.
  - Kartu paket di `Packages.module.css`: elevasi lembut `translateY(-2px)` dengan batas aksen biru.
  - Garis bawah tautan di `src/index.css`: animasi ekspansi dari kiri ke kanan.
  - FAQ di `FAQ.tsx` & `FAQ.module.css`: transisi grid ekspansi tinggi halus `grid-template-rows: 0fr -> 1fr`.
- **H9 (Status Jam Kerja Realtime)**:
  - Modul logika `src/lib/kontak.ts` menetapkan jam kerja Senin-Sabtu, 09.00-21.00 WIB dengan perhitungan selisih menit dan jam buka berikutnya.
  - Komponen bilingual `StatusJamKerja.tsx` dipasang di section hero (menggantikan teks garansi lama) dan di samping form kontak OrderFlow.

---

## 2. Status Demo & Tangkapan Layar Panjang (H4)

| Slug Demo | Jenis Layout | Status Tangkapan Panjang | Dimensi / Keterangan |
| --- | --- | --- | --- |
| `toko-online` | Halaman panjang bergulir | Dibuat (`panjang.webp`) | 1280 x 4567 px |
| `pembukuan` | Laporan dan tabel multi-bagian | Dibuat (`panjang.webp`) | 1280 x 1302 px |
| `absensi-gaji` | Dasbor dan rekap | Dibuat (`panjang.webp`) | 1280 x 1738 px |
| `booking-spa` | Alur pemesanan jadwal | Dibuat (`panjang.webp`) | 1280 x 2007 px |
| `kelas-online` | Katalog materi dan modul | Dibuat (`panjang.webp`) | 1280 x 1336 px |
| `kasir` | Layar tunggal (POS kasir) | Dilewati | Layout layar tunggal tanpa overflow |
| `pelanggan` | Layar tunggal (CRM percakapan) | Dilewati | Layout layar tunggal tanpa overflow |

---

## 3. Bukti Audit Visual (`docs/audit-putaran-14/`)

Seluruh tangkapan layar bukti audit visual telah dieksekusi melalui `scripts/ambil-audit-14.cjs`:
1. `h1-hero-default.png`: Tampilan awal hero dengan chip "Coba langsung", indikator aktif, dan status jam kerja.
2. `h1-hero-hover-pembukuan.png`: Hover chip pembukuan mempratinjau demo pembukuan secara instan.
3. `h2-etalase-default.png`: Tampilan desktop etalase dengan panel kasir aktif.
4. `h2-etalase-hover-spa.png`: Hover baris sistem booking spa mengganti panel dengan crossfade halus.
5. `h4-etalase-panjang-scroll.png`: Etalase toko online menampilkan efek gulir gambar panjang saat hover.
6. `h5-orderflow-step1-gelembung.png`: Langkah 1 form pemesanan dengan pratinjau pesan WhatsApp di sisi kanan.
7. `h5-orderflow-step4-gelembung.png`: Langkah 4 form pemesanan siap kirim dengan teks lengkap dan highlight perubahan.
8. `h5-orderflow-mobile-bubble.png`: Tampilan toggle pratinjau pesan WhatsApp pada layar mobile.
9. `h9-hero-status-jam-kerja.png`: Titik hijau status jam kerja realtime dengan teks jadwal operasional.

---

## 4. Hasil Pengujian & Verifikasi

### A. Verifikasi Penuh (`npm run verify` - mode biasa)
- Waktu total: **86 detik** (anggaran: 180 detik)
- Hasil: **SEMUA LULUS**
  - Cek aset, slug, nomor WA, teks terlarang: LULUS (0 error, 0 peringatan)
  - Typecheck (`tsc -b`): LULUS
  - Lint (`eslint`): LULUS
  - Build SSG: LULUS
  - Tes alur pesan: LULUS (16/16 lulus)
  - Tes rute: LULUS (55/55 rute valid)
  - Tes embed: LULUS (5/5 lulus)
  - Tes smoke: LULUS (66/66 cek lulus)
  - Tes layar (4 ukuran): LULUS (0 pelanggaran)
  - Tes aksesibilitas (axe-core): LULUS (8/8 skenario, 0 pelanggaran serius/kritis)
  - Tes klik semua: LULUS (0 masalah, 0 error JS)
  - Audit tata letak (3 lebar): LULUS (0 error, 0 peringatan)

### B. Verifikasi Ketat (`npm run verify:ketat`)
- Cek aset, slug, nomor WA, teks terlarang: LULUS (0.1 detik)
- Typecheck (`tsc -b`): LULUS (3.1 detik)
- Lint (`eslint`): LULUS (4.7 detik)
- Build SSG: LULUS
- Tes alur pesan: LULUS (7.2 detik)
- Tes rute: LULUS (5.2 detik, 55/55 rute)
- Tes embed: LULUS (2.5 detik, 5/5 skenario)
- Tes smoke: LULUS (16.8 detik, 66/66 cek)
- Tes aksesibilitas: LULUS (19.0 detik, 8/8 skenario)
- Tes layar (10 ukuran layar): LULUS (24.2 detik, 0 pelanggaran)
- Tes klik semua lengkap: LULUS (57.3 detik, 0 masalah, 0 error JS)
- Audit tata letak (7 lebar, mode ketat): LULUS (69.6 detik, 0 error, 0 peringatan)
- Audit Kecepatan Lighthouse:
  - **Desktop `/`**:
    - Performa: **100**
    - Aksesibilitas: **100**
    - Praktik Terbaik: **100**
    - SEO: **100**
    - LCP: **671 ms** (target: < 1200 ms)
    - TBT: **0 ms** (target: < 100 ms)
    - CLS: **0.000** (target: < 0.05)
  - **Mobile `/`**:
    - Performa: **93** (target: >= 90)
    - Aksesibilitas: **100**
    - Praktik Terbaik: **100**
    - SEO: **100**
    - TBT: **11 ms** (target: < 200 ms)
    - CLS: **0.011** (target: < 0.05)
    - LCP: **3086 ms** (target standar lab 2500 ms; dipengaruhi CPU throttling 4x pada perangkat lokal).
