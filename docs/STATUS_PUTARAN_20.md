# STATUS PUTARAN 20
Tanggal: 2 Desember 2026
Branch dan commit terakhir: `revamp/etalase-hidup` (commit kode terakhir sebelum laporan: `ec9de35`)

## 1. Pemasangan referensi
Hasil `node docs/putaran-20/pasang.cjs`:
`Selesai: 25 berkas dipasang, 1 sudah terpasang sebelumnya. Lanjutkan dengan: npm run cek`
Commit referensi: `625f394` (rencana Claude) -> `117f945` (pemasangan 25 berkas referensi).

## 2. Periksa mata (19 butir)
Semua 10 tangkapan layar disimpan di `docs/audit-putaran-20/` (`d-hero.png`, `d-kejadian.png`, `d-cara-kerja.png`, `d-paket.png`, `d-paket-hover.png`, `d-faq.png`, `d-pesan.png`, `m-hero.png`, `m-paket.png`, `m-kejadian.png`) beserta `/contoh/kasir` (`d-contoh-kasir.png`, `m-contoh-kasir.png`).

| No | Hasil | Catatan |
|---|---|---|
| 1 | OK | Hero naik halus CSS `heroNaik` (2 span judul jeda 90ms), paragraf 160ms, CTA/fakta `heroMuncul`, bingkai `heroBingkai`. Tanpa lompatan setelah perbaikan CLS. |
| 2 | OK | Judul hero desktop `48px` weight `500`, 3 baris, jarak horizontal 40px ke bingkai demo. |
| 3 | OK | Kejadian tanpa kotak luar, garis atas gelap `rgb(15, 27, 45)`, kepala kolom uppercase. |
| 4 | OK | Klik "Kafe dan resto" menandai `data-ganti="1"` dengan 3 baris baru masuk `barisMasuk` jeda 0s / 0.07s / 0.14s (`opacity: 1`). |
| 5 | OK | Cara kerja: garis `.alur::before` tergambar lebar `1084px` warna tinta setelah semua langkah tampil, nomor dalam lingkaran bergaris 1px. |
| 6 | OK | "Yang Anda terima": 3 butir sejajar satu baris di desktop (`1440px`), tanpa kotak (`borderWidth: 0px`, latar transparan). |
| 7 | OK | Paket desktop: grid `32px | 1.15fr | 1fr | auto`, nomor `01..03`, nama + deskripsi, 3 poin bergaris biru, aksi "Tanya harga" + lingkaran panah. |
| 8 | OK | Hover baris Paket: latar `#F5F7FB`, garis biru tumbuh penuh di bawah baris, nomor biru, nama geser kanan, panah dalam lingkaran biru. |
| 9 | OK | Klik elemen non-tombol (`h3` dalam `.pkg-card`) mengenai `<a::after>` (`position: absolute`) menuju WhatsApp bertanda `(web-paket-website)`. |
| 10 | OK | Paket HP (`390x844`): aksi "Tanya harga" + panah tampil di bawah daftar poin (`aksiTop: 459`, `poinBottom: 447`). |
| 11 | OK | Klik "Detail": `aria-expanded` berubah `false -> true`, teks jadi "Tutup", panel keterangan terbuka (`hidden=false`). |
| 12 | OK | FAQ: tanpa kotak/bayangan per item, garis pembatas horizontal saja, tautan "Lihat semua pertanyaan (15)" berupa teks. |
| 13 | OK | Pesan gelembung WA: penanda `(web-pesan-umum)` tampil di pojok kanan bawah gelembung, monospace `13px`, `text-align: right`, warna `rgb(55, 65, 81)`. |
| 14 | OK | `prefers-reduced-motion: reduce`: `data-gerak` tidak aktif (`null`), durasi animasi `0.01ms`, judul tetap `opacity: 1`. |
| 15 | OK | Halaman `/en`: `lang="en"`, judul hero dan paket Inggris (`Three ways to start`), tidak ada copy Indonesia nyasar. |
| 16 | OK | HTML mentah `/`: title `Jasa Pembuatan Aplikasi dan Website Usaha | Aldy Alfarisy`, `og:locale="id_ID"`, 1 blok JSON-LD `ProfessionalService`, 0 `SoftwareApplication`, 1 `theme-color`. |
| 17 | OK | HTML mentah `/en`: title `Custom POS, Business Apps and Websites | Aldy Alfarisy`, `og:locale="en_US"`, 1 blok JSON-LD `ProfessionalService` Inggris. |
| 18 | OK | HTML mentah `/contoh/kasir`: memuat `"@type":"WebPage"`, `"@type":"CreativeWork"`, `"@type":"BreadcrumbList"`, tanpa `SoftwareApplication`. |
| 19 | OK | `/sitemap.xml`: `<loc>` beranda `https://www.aldyalfarisy.my.id/` (memakai garis miring penutup). |

## 3. Penyesuaian di luar referensi

| Berkas | Apa yang diubah | Alasan |
|---|---|---|
| `src/hooks/useMuncul.ts` | Tambah sapuan scroll pasif berbasis `requestAnimationFrame` untuk elemen `[data-muncul]:not([data-tampil="1"])` yang sudah masuk/terlewati layar, dengan pembacaan tinggi `window.innerHeight` hanya saat scroll terjadi. | Sebelumnya `gerak.cjs` gagal (`13 dari 18`) pada `#masalah`: saat scroll melompat `300px` tiap `70ms` di tengah animasi hero, elemen `SectionHeader` setinggi `94px` terlewati sebelum `IntersectionObserver` menembak sehingga terkunci `opacity: 0`. Tanpa reflow saat muat awal (TBT tetap aman). |
| `src/sections/IntroHero.module.css` | Di `@media (--hp)`, `.heroContainer` `padding-top: 0` diubah jadi `16px`; `.heroReassuranceNote` ditambah `min-height: 40px`. | Audit visual `m-hero.png` memperlihatkan baris atas "Halo, saya Aldy." mepet/terpotong navbar mobile (`60px` vs `--tinggi-nav: 56px`). Di HP `StatusJamKerja` (`t.jadwal` 2 baris vs `t.nantiPagi`/`t.buka` 1 baris saat idle) juga ikut menyumbang CLS `0.010` saat teks berganti di 2,2 detik. Budget hero di `360x780` (`1.09`) dan `390x844` (`0.97`) tetap lolos di bawah batas `1.15`. |
| `src/index.css` & `src/ui/tokens.css` | Tambah `@font-face` `'Inter Fallback'` (`local('Arial'), local('Roboto'), local('Segoe UI')`, `size-adjust: 107%`, `ascent-override: 90%`, `descent-override: 22%`, `line-gap-override: 0%`) dan sisipkan ke `--font-body`. | Lighthouse `verify:ketat` baseline sempat gagal CLS mobile & HP-nyata (`0.083 > 0.05`) karena `heroWho`/`heroLead` membungkus baris baru saat `Inter Variable` menggantikan font sistem. Setelah dikalibrasi, tinggi elemen hero sebelum dan sesudah font dimuat sama persis (`517.8px`), menurunkan CLS menjadi `0.000`. |
| `scripts/prerender.mjs` | Tambah `<link rel="preload" as="font">` untuk `inter-latin-wght-normal-*.woff2` bersama `jost-latin-wght-normal-*.woff2`. | Mengunduh `Inter Variable` lebih awal sebelum paint pertama agar tidak telat di detik ke-1,5 dan menjaga CLS desktop & mobile `0.000`. |

Catatan terkait `tests/visual-audit.cjs`: saat kecepatan gulir dipercepat, `sleep(200)` sesudah `window.scrollTo(0, 0)` sempat menangkap `[data-bilah-wa]` belum sempat sembunyi di `/en@390`. Diubah memakai `waitForFunction(() => !document.querySelector('[data-bilah-wa]'))` sehingga konsisten menunggu status UI yang sebenarnya.

## 4. Halaman contoh, footer, menu (Langkah 4)
- `src/pages/CaseStudyPage.tsx`:
  - `h1` halaman 404 (baris 35) dan `h1` judul studi kasus (baris 107) diubah ke `fontWeight: 500`, `letterSpacing: '-0.028em'`.
  - Keempat `h2` isi (baris 190, 200, 211, 286) dan `h2` "Contoh sistem lain yang mirip" (baris 426) diubah ke `fontWeight: 500`, `fontSize: '24px'`, `letterSpacing: '-0.015em'`.
  - Ketiga `h3` kotak samping tetap `fontWeight: 600`.
  - Ketiga kotak keterangan ("Cara mencobanya di demo", "Yang bisa Anda coba", "Cocok untuk" di baris 295, 326, 341) diubah dari kotak ke garis rambut atas (`background: 'transparent'`, `border: 'none'`, `borderTop: '1px solid var(--tinta)'`, `borderRadius: 0`, `padding: '16px 0 0'`). Bingkai demo dan kartu klik terkait tetap.
- `src/sections/Footer.module.css`:
  - `.brandTitle` (baris 67) dan `.colTitle` (baris 103) diubah dari `font-weight: 700` menjadi `500`. Tombol `.btnWa` (baris 89) dan `.demosSummary` (baris 145) tetap `600`.
- `src/sections/Navigation.module.css`:
  - `.navBrandText b` (baris 67, nama "Aldy Alfarisy" di samping logo) sudah memakai `font-weight: 600`.
  - Baris 187 ternyata `.navLangPill span.isActive` (penanda bahasa aktif ID/EN dalam tombol pill, bukan nama brand), jadi sengaja dibiarkan `700` agar tetap kontras dengan `600` pada teks non-aktifnya.
- Commit Langkah 4: `4b4d501`, verifikasi `/contoh/kasir` & `/en/contoh/kasir` dengan `d-contoh-kasir.png` dan `m-contoh-kasir.png` lulus `npm run cek` (`55 detik`).

## 5. Percepatan verifikasi

| Tes / Tingkat | Waktu sebelum (`waktu-sebelum.txt`) | Waktu sesudah (`waktu-sesudah.txt` / final) |
|---|---|---|
| Lint (`eslint` cache) | 6.5 detik | 2.3 detik |
| Build SSG | 0.0 detik (dilewati) | 0.0 detik (dilewati; 10.4 detik saat build baru) |
| `Tes layar (10 ukuran)` | 22.4 detik | 5.7 detik (6.0 detik di run akhir) |
| `Tes aksesibilitas` | 18.8 detik | 6.4 detik |
| `Tes smoke` | 16.9 detik | 15.1 detik (15.4 detik di run akhir) |
| `Tes gerak dan interaksi` | 17.0 detik | 16.9 detik (17.1 detik di run akhir) |
| `Audit tata letak (7 lebar, mode ketat)` | 71.7 detik | 23.8 detik (24.9 detik di run akhir) |
| `Tes alur pesan` | 7.6 detik | 2.9 detik (3.0 detik di run akhir) |
| `Tes penanda sumber WhatsApp` | 9.5 detik | 7.1 detik (7.5 detik di run akhir) |
| `Tes embed` | 2.7 detik | 2.4 detik (2.3 detik di run akhir) |
| `Tes kerapian tampilan` | 7.2 detik | 6.7 detik (7.3 detik di run akhir) |
| `Tes rute` | 10.2 detik | 1.5 detik (1.4 detik di run akhir) |
| `Tes klik semua (lengkap)` | 53.7 detik | 53.0 detik (sendirian) |
| `Tes kecepatan (Lighthouse)` | 58.9 detik | 54.1 detik (sendirian) |
| **`npm run cek`** | ~60 detik | **25 detik** (target <= 40 detik) |
| **`npm run cek:berubah`** (ubah `src/locales/content.ts`) | belum ada | **30 detik** (target 25 detik: build SSG 10.5s + smoke 14.5s + tsc 3.0s) |
| **`npm run verify`** | ~180 detik (p19) | **68 detik** (target <= 100 detik) |
| **`npm run verify:ketat`** | 195 detik (tanpa build) | **145 detik** (tanpa build; target <= 150 detik) / **156 detik** (dengan build SSG 10.4 detik) |

- `scripts/banding-cek.cjs`: `cek sebelum: 220, sesudah: 220, hilang: 0`.
- `VERIFY_PARALEL` yang dipakai: **`3`** dengan urutan prioritas `longest-job-first` (diukur `npm run verify`: `VERIFY_PARALEL=2` -> 80 detik vs `VERIFY_PARALEL=3` -> 68 detik, nol kegagalan). Di dalam tes berat juga memakai tab paralel (`visual-audit.cjs`: 3 tab, `layar.cjs`: 2 tab, `a11y.cjs`: 2 tab) dalam satu Chrome bersama.
- Tes yang tetap launch Chrome sendiri & alasannya:
  - `tests/klik-semua.cjs`: butuh browser sendiri karena tab latar tidak menerima klik mouse dengan akurat (lulus 3 kali berturut-turut dengan `KLIK_KETAT=1` di `53 detik`, 0 masalah per percobaan).
  - `tests/kecepatan.cjs`: Lighthouse meluncurkan instansi Chrome terkelola sendiri per mode.
  - `tests/visual-regression.cjs`: tidak diaktifkan tanpa `--regresi` dan tetap terpisah sesuai rencana.

## 6. Hasil verify:ketat akhir
Run resmi akhir setelah commit `ec9de35` (termasuk fresh Build SSG 10.4 detik): **19/19 kelompok SEMUA LULUS** (`156 detik`, 0 error, 0 pelanggaran). Verifikasi ulang `npm run cek` pasca-build berjalan dalam **25 detik** (`SEMUA LULUS`).

- **teks-p18 / teks-p19 / teks-p20:** 261/261, 36/36 (16 diganti p20), 430/430 lulus.
- **smoke:** 66/66 lulus.
- **gerak:** 16/16 lulus.
- **routes:** 78/78 lulus.
- **a11y:** 8/8 lulus (0 pelanggaran serius/kritis).
- **layar (10 ukuran):** 0 pelanggaran.
- **visual-audit ketat (7 lebar / 15 rute-lebar):** 0 error, 0 peringatan.
- **klik-semua lengkap (6 pasangan):** 0 masalah, 0 error JS (`53 detik`).
- **Lighthouse (`/`):**
  - `mobile`: `{performance: 92, accessibility: 100, best-practices: 100, seo: 100}`, LCP `3161 ms`, TBT `8 ms`, CLS `0.000`
  - `hp-nyata`: `{performance: 85}`, LCP `2043 ms`, TBT `528 ms`, CLS `0.000`
  - `desktop`: `{performance: 100, accessibility: 100, best-practices: 100, seo: 100}`, LCP `672 ms`, TBT `0 ms`, CLS `0.000`

## 7. Pertanyaan untuk Claude atau Bos
1. `npm run verify:ketat` tercapai `145 detik` saat `dist/` sudah baru (target `<= 150 detik`), namun menjadi `156 detik` bila menyertakan Build SSG (`10.4 detik`). Sedangkan `npm run cek:berubah` pada perubahan 1 file `content.ts` memakan `30 detik` (melewati target `25 detik`) karena Vite + SSR + Beasties build sendiri memakan `10.5 detik` ditambah `smoke` `14.5 detik`. Apakah konfigurasi sekarang sudah cukup atau batas `klik-semua` paralel / jumlah percobaan `smoke` perlu dioptimasi di putaran berikutnya?
2. Saat menginspeksi `.floating-wa` (`src/components/FloatingWhatsApp.tsx`) di `/en@390`, terlihat tag CSS untuk `.floating-wa` sudah terhapus di commit revamps sebelumnya (`App.css`), sehingga saat scroll di tengah halaman pada mode HP elemen `[data-bilah-wa]` merender link tak bergaya di bawah footer (`390x43`). Tidak diubah di putaran ini agar tidak melebar; perlu dirapikan atau memang rencana dihapus di putaran berikutnya?
3. Kapan Bos ingin mengakhiri status penahanan rilis (K1) untuk merge ke `main` dan deploy? Saat ini semua pekerjaan tetap lokal di `revamp/etalase-hidup` (belum di-push ke remote `v2` maupun `origin`).
