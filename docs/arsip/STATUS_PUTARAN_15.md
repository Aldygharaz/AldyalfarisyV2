# Status Putaran 15: Bereskan Efek Muncul dan Rapikan 4 Hal Kecil

Disusun: 12 Oktober 2026 oleh Antigravity.
Branch: `revamp/etalase-hidup` (lokal).

Putaran 15 berfokus pada perbaikan kritis efek muncul (P0), perapian styling butir jaminan OrderFlow (P1), pembatasan chip hero di layar laptop (P2), pelepasan preload font Inter (P3), serta perekaman bukti animasi interaksi (P4).

---

## 1. Rincian Pekerjaan dan File yang Diubah

### P0. Efek Muncul Membuat Isi Hilang (Kerusakan Berat)
- **Penyebab**: `useMuncul` dieksekusi di `App.tsx` sebelum `RootApp` di `main.tsx` menyetel `data-gerak="1"`. Hook langsung membatalkan eksekusi, kemudian `main.tsx` menyetel `data-gerak="1"` yang menyebabkan CSS menyembunyikan semua elemen `[data-muncul]`.
- **Perbaikan**:
  - File diubah: [`src/hooks/useMuncul.ts`](file:///c:/Users/RDZ/Documents/KerjaanAI/Portfolio%20Aldy%20Alfarisy/app/src/hooks/useMuncul.ts).
    - Memasang `document.documentElement.dataset.gerak = '1'` langsung di dalam `useMuncul` hanya jika pengguna tidak memilih `prefers-reduced-motion: reduce`.
    - Elemen yang sudah berada di atas lipatan layar (`top < window.innerHeight`) langsung diberi `data-tampil="1"`.
    - Menambahkan `MutationObserver` untuk memantau elemen `[data-muncul]` yang dimuat secara lazy (belakangan).
  - File diubah: [`src/main.tsx`](file:///c:/Users/RDZ/Documents/KerjaanAI/Portfolio%20Aldy%20Alfarisy/app/src/main.tsx).
    - Menghapus blok kode pemasangan `data-gerak` di `RootApp` (`main.tsx` hanya mempertahankan `dataset.siap = '1'`).
- **Hasil**: Tes `tests/gerak.cjs` lulus 16/16. Seluruh 18 elemen `[data-muncul]` tertandai tampil saat digulir, dan tidak ada teks/kartu yang tertinggal dengan `opacity: 0`.

### P1. Tiga Butir Jaminan di Bagian Mulai Berantakan
- **Penyebab**: Kelas `.trustPill` digunakan pada markup JSX `OrderFlow.tsx` tetapi deklarasinya hilang dari `OrderFlow.module.css`. Akibatnya ikon perisai jatuh di atas teks.
- **Perbaikan**:
  - File diubah: [`src/sections/OrderFlow.module.css`](file:///c:/Users/RDZ/Documents/KerjaanAI/Portfolio%20Aldy%20Alfarisy/app/src/sections/OrderFlow.module.css).
    - Menambahkan aturan `.trustPill` dengan `display: inline-flex`, `align-items: center`, `gap: 6px`, `font-size: 14px`, `color: #AFC0DF`, dan `white-space: nowrap`.
    - Menaikkan `font-size` pada `.trustPillsRow` dari 13px ke 14px.
- **Hasil**: Ketiga butir jaminan ("Gratis ngobrol", "Tanpa biaya tersembunyi", "Boleh berhenti di tengah jalan") tampil rapi berjajar horizontal satu baris di monitor dan laptop, serta membungkus rapi di layar HP.

### P2. Chip "Coba Langsung" Turun Baris di Layar Laptop
- **Penyebab**: Titik penanda aktif `::before` menambah lebar sekitar 10px saat chip aktif, mendorong chip terakhir ("Kelas online") ke baris kedua pada resolusi 1366px dan 1280px.
- **Perbaikan**:
  - File diubah: [`src/sections/IntroHero.module.css`](file:///c:/Users/RDZ/Documents/KerjaanAI/Portfolio%20Aldy%20Alfarisy/app/src/sections/IntroHero.module.css).
    - Menambahkan `.ribbonChip[data-aktif="1"] svg { display: none; }` untuk menyembunyikan ikon panah saat chip aktif sehingga lebarnya seimbang.
    - Mengganti `transition: all 0.18s ease` menjadi transisi spesifik: `transition: color var(--dur-hover) var(--ease-out), background-color var(--dur-hover) var(--ease-out), border-color var(--dur-hover) var(--ease-out);`.
- **Hasil**: Pengujian Puppeteer pada resolusi 1366x768 dan 1280x720 membuktikan ketujuh chip berada tepat dalam 1 baris, baik dalam keadaan default maupun saat tiap chip di-hover bergantian.

### P3. Pelepasan Preload Font Inter & Pengukuran Kecepatan
- **Penyebab**: Preload ganda (Jost dan Inter) memakan bandwidth awal (~48 KB) dan berkompetisi dengan unduhan gambar hero pada jaringan lambat di HP.
- **Perbaikan**:
  - File diubah: [`scripts/prerender.mjs`](file:///c:/Users/RDZ/Documents/KerjaanAI/Portfolio%20Aldy%20Alfarisy/app/scripts/prerender.mjs).
    - Menghapus tag `<link rel="preload">` untuk font Inter. Preload font dipertahankan hanya untuk font judul `Jost Variable`.
    - Definisi `@font-face` tetap disematkan inline sebelum `</head>` agar tidak terjadi layout shift (CLS).
- **Hasil Pengukuran Kecepatan (`tests/kecepatan.cjs`)**:
  - **Desktop `/`**: Skor Kinerja **100**, Aksesibilitas **100**, Praktik Terbaik **100**, SEO **100**, LCP **673 ms**, TBT **0 ms**, CLS **0.004**.
  - **Mobile `/`**: Skor Kinerja **91**, Aksesibilitas **100**, Praktik Terbaik **100**, SEO **100**, TBT **6 ms**, CLS **0.021**, LCP **3175 ms** (target lab 2500 ms; hasil dicatat apa adanya sesuai arahan P3, dipengaruhi emulasi CPU throttling lambat pada perangkat uji lokal).

### P4. Bukti Rekaman Animasi & Interaksi
- Skrip baru: [`scripts/rekam-audit-15.cjs`](file:///c:/Users/RDZ/Documents/KerjaanAI/Portfolio%20Aldy%20Alfarisy/app/scripts/rekam-audit-15.cjs).
- Berkas tersimpan di `docs/audit-putaran-15/`:
  1. `gulir-beranda-normal.gif`: Animasi gulir beranda dari atas ke bawah menunjukkan seluruh elemen muncul dengan transisi halus tanpa ada bagian yang hilang/kosong.
  2. `hover-chip-hero.gif`: Animasi hover ribbon chip hero beralih slide instan dengan indikator aktif yang tidak menambah lebar chip.
  3. `hover-etalase-scroll.gif`: Animasi hover sistem etalase berpindah panel dan efek gulir gambar panjang (`panjang.webp`) saat frame di-hover.
  4. `formulir-pesan-dan-gelembung.gif`: Animasi interaktif pengisian form OrderFlow dari Langkah 1, Langkah 2, Langkah 3 hingga Langkah 4 beserta sinkronisasi gelembung WhatsApp real-time.

---

## 2. Ringkasan Pengujian Lengkap

### A. Pengujian Cepat (`npm run cek`)
- Total waktu: **36 detik** (target < 60 detik)
- Status: **SEMUA LULUS**
  - Cek aset: LULUS
  - Typecheck (`tsc -b`): LULUS
  - Lint (`eslint`): LULUS
  - Tes alur pesan: LULUS
  - Tes smoke: LULUS (66/66)
  - Tes gerak dan interaksi: LULUS (16/16)

### B. Pengujian Ketat (`npm run verify:ketat`)
- Total suite dijalankan: 13 suite pengujian
- Status:
  - Cek aset, slug, nomor WA, teks terlarang: LULUS (0.1 detik)
  - Typecheck (`tsc -b`): LULUS (3.0 detik)
  - Lint (`eslint`): LULUS (4.9 detik)
  - Build SSG: LULUS
  - Tes alur pesan: LULUS (7.4 detik)
  - Tes smoke: LULUS (17.2 detik, 66/66)
  - Tes rute: LULUS (5.3 detik, 55/55)
  - Tes embed: LULUS (2.4 detik, 5/5)
  - Tes gerak dan interaksi: LULUS (18.0 detik, 16/16)
  - Tes aksesibilitas (axe-core): LULUS (21.5 detik, 8/8 skenario, 0 pelanggaran serius/kritis)
  - Tes layar (10 ukuran): LULUS (24.8 detik, 0 pelanggaran)
  - Tes klik semua lengkap: LULUS (57.9 detik, 0 masalah, 0 error JS)
  - Audit tata letak (7 lebar mode ketat): LULUS (71.1 detik, 0 error, 0 peringatan)
  - Tes kecepatan: Desktop sempurna di seluruh skor 100; Mobile skor Kinerja 91, Aksesibilitas 100, Praktik Terbaik 100, SEO 100, LCP 3175 ms dicatat sesuai arahan P3.
