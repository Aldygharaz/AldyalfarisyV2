# MASTER PLAN PUTARAN 9: SATU LAYAR SATU CERITA, LEBIH HIDUP, LEBIH CEPAT

Untuk: Antigravity (agen pelaksana)
Dari: Claude (auditor), atas revisi Aldy (Bos) 10 Oktober 2026 malam
Cabang kerja: `revamp/etalase-hidup` (lokal)
Berlaku bersama master plan 7 dan 8. Semua aturannya tetap (lokal saja, tanpa mengarang, "Anda/saya", tanpa emoji, tanpa tanda pisah panjang, tanpa klaim mutlak, dilarang mengakali tes). Kalau bertentangan, dokumen ini yang menang.

---

## 0. Revisi dari Bos (dibaca dulu, ini tujuan putaran ini)

Bos membuka web dari awal sampai bawah dan memberi 8 catatan:

| No | Kata Bos | Arti teknisnya (hasil ukur Claude) | Bagian di dokumen ini |
|---|---|---|---|
| 1 | "Di 1 layar tertangkap 1,5 section" | Setiap bagian setinggi 1,3 sampai 3,3 kali tinggi layar. Halaman beranda = 16,9 layar di laptop 1366x768 dan 24,9 layar di HP. Akibatnya setiap layar selalu memotong dua bagian | Fase A dan B |
| 2 | "Kalkulator waktu ribet, kurang dimengerti" | Tiga slider abstrak (jam per minggu, jumlah orang, persen dibantu), hasil berupa dua kalimat panjang | Fase D |
| 3 | "Sistem yang sudah saya buat harus lebih smooth, tombol kategori nyangkut" | Chip kategori ada di kotak `overflow-x: auto` dengan scrollbar disembunyikan. "Sekolah dan kursus" dan "Brand dan toko online" terpotong dan **tidak bisa dijangkau mouse di semua ukuran laptop, bahkan 1920**. Carousel punya panah, titik, chip, filter, dan tombol tampilan sekaligus | Fase C |
| 4 | "Display PC sama dengan mobile, kepotong, jadi kayak di HP" | Laptop Windows dengan skala tampilan 125 sampai 150 persen membuat browser selebar 910 sampai 1093px. Di bawah 1024px web memakai tata letak HP: menu burger, hero satu kolom "Halo, saya Aldy", bilah WA biru di bawah. Di 910x512 halaman jadi 35 layar dan bagian Keahlian saja 9,5 layar | Fase A |
| 5 | "Preview gakpapa gitu aja dulu, nanti di akhir" | Tangkapan layar dan rekaman demo tidak disentuh sekarang | Fase G (terakhir) |
| 6 | "CTA bawah masih kurang, ada yang kosong" | Kolom kiri bagian Mulai kosong di bawah kotak email, formulir menyisakan petak kosong, footer punya ruang kosong besar | Fase D |
| 7 | "Teknis web sudah smooth, SEO, apa yang perlu belum?" | Desktop bagus (Lighthouse 99). HP belum: performa 54 sampai 80 (diukur dua kali), LCP 3,9 sampai 5,2 detik, TBT sampai 1.030 ms. SEO dasar 100, tetapi belum ada hreflang, FAQ, Person, Breadcrumb, dan data per halaman studi kasus | Fase F |
| 8 | "Cuma segini kemampuanmu? Tampilkan yang canggih, animasi" | Hampir tidak ada gerak bermakna. Rencana animasi per bagian | Fase E |

Bukti semua angka: `docs/audit-putaran-9/` (gambar, `hasil-layar.txt`, `laporan-layar.json`, `hasil-kecepatan.txt`, `lighthouse-hp-beranda.json`).

Catatan status putaran 8: `STATUS_PUTARAN_8.md` kembali menulis "LULUS 100%". Perbaikan putaran 8 memang banyak yang beres (gambar tidak rusak lagi, menu studi kasus jalan, nomor WA satu). Tetapi tes kecepatan dan tes layar baru menunjukkan masalah besar yang belum disentuh. Mulai putaran ini, kata "100%" di status **dilarang sama sekali**. Tulis angka.

### 0.1 Urutan fase dan gerbang

| Fase | Isi | Gerbang |
|---|---|---|
| 0 | Pasang alat baru, catat angka awal | Keluaran `tests/layar.cjs` dan `tests/kecepatan.cjs` di status |
| A | Fondasi layar: laptop selalu tata letak desktop, ukuran mengikuti tinggi layar | `layar.cjs`: 0 masalah "menu burger", "bilah WA", "hero tidak dua kolom", "kontrol terpotong" |
| B | Susunan halaman baru: 9 bagian, masing-masing muat satu layar | `layar.cjs`: 0 pelanggaran |
| C | Etalase baru: ruang pamer | Tes klik dan layar lulus, Bos mencoba |
| D | Kalkulator baru dan CTA bawah | Tes alur pesan lulus |
| E | Animasi | Kecepatan tidak turun (tes F tetap lulus) |
| F | Teknis: kecepatan HP, SEO, keamanan | `kecepatan.cjs`: 0 di bawah target |
| G | Preview dan media (paling akhir, setelah Bos setuju A sampai F) | Bos setuju |

---

## 1. Fase 0: alat baru

File berikut dikirim bersama dokumen ini:

| File | Fungsi |
|---|---|
| `tests/layar.cjs` | Membuka beranda di 10 ukuran nyata (1920x1080, 1536x864, 1440x900, 1366x768, 1280x720, 1093x614, 1024x576, 910x512, 390x844, 360x780). Mengukur tinggi tiap bagian dibanding layar, panjang halaman, apakah laptop memakai tata letak HP, apakah tombol utama dan pita bukti hero terlihat tanpa menggulir, dan apakah ada tombol yang terpotong tanpa bisa digulir mouse |
| `tests/kecepatan.cjs` | Lighthouse mode HP dan desktop untuk `/` dan `/contoh/kasir`. Target HP: performa minimal 90, LCP maksimal 2,5 detik, TBT maksimal 200 ms, CLS maksimal 0,05. Desktop: performa minimal 97. Aksesibilitas, praktik terbaik, SEO: 100. Perlu `npm i -D lighthouse@12` sekali |
| `scripts/verify.cjs` | Mode `--ketat` sekarang juga mewajibkan `tests/layar.cjs` dan `tests/kecepatan.cjs` |

Angka awal (10 Oktober 2026 malam, build putaran 8):

| Ukuran | Panjang beranda | Bagian terpanjang |
|---|---|---|
| 1920x1080 | 12,1 layar | Keahlian 1,97, Masalah 1,86 |
| 1366x768 | 16,9 layar | Keahlian 2,77, Masalah 2,61 |
| 1280x720 | 18,1 layar | Keahlian 2,96, Masalah 2,79 |
| 1093x614 | 21,7 layar | Keahlian 3,34, Masalah 3,30 |
| 910x512 | 35,4 layar, **tata letak HP** | Keahlian 9,48 |
| 390x844 | 24,9 layar | Keahlian 4,15, Paket 3,15 |

`tests/layar.cjs` awal: 143 pelanggaran. Target putaran 9: 0.

Penanda yang wajib dipasang aplikasi supaya tes bisa membaca:

- `data-hero-visual` pada elemen visual kanan hero (bingkai demo).
- `data-pita-bukti` pada pita "Bisa Anda coba sekarang".
- `data-bilah-wa` pada bilah WA bawah versi HP.
- `<html data-siap="1">` setelah hidrasi (sudah ada dari putaran 8).

---

## 2. Fase A: fondasi layar (poin 1 dan 4)

### A1. Laptop selalu memakai tata letak desktop

Sekarang ada 15 titik potong ukuran berbeda yang tersebar di komponen (`1024`, `1080`, `960`, `900`, `860`, `800`, `760`, `640`, `520`, `480`, dan lainnya). Navigasi pindah ke burger di bawah 1080, hero jadi satu kolom di bawah 1024, bilah WA muncul di bawah 1024 (`FloatingWhatsApp.tsx` baris 89, `Navigation.tsx` baris 36, 182, 313).

Aturan baru, **hanya tiga tata letak**:

| Nama | Kondisi | Dipakai untuk |
|---|---|---|
| `hp` | lebar di bawah 768, atau potret di bawah 900 | HP |
| `tablet` | 768 sampai 899 potret | tablet berdiri |
| `desktop` | landscape dengan lebar minimal 900, atau lebar minimal 1024 | semua laptop dan monitor, termasuk laptop dengan skala 125 sampai 150 persen |

Cara pasang:

1. Tambahkan `postcss-custom-media` (devDependency) ke `postcss.config.js`.
2. Buat `src/ui/titik-potong.css` dan impor paling awal di `main.tsx`:

```css
@custom-media --hp (max-width: 767px), (orientation: portrait) and (max-width: 899px);
@custom-media --desktop (min-width: 900px) and (orientation: landscape), (min-width: 1024px);
@custom-media --desktop-pendek (min-width: 900px) and (orientation: landscape) and (max-height: 760px);
@custom-media --desktop-sempit (min-width: 900px) and (max-width: 1199px) and (orientation: landscape);
```

3. Ganti **semua** media query di komponen dengan empat nama di atas. Tidak boleh ada angka piksel di media query komponen (dicek: `grep -rn "@media (m" src` harus kosong kecuali `titik-potong.css`).
4. Untuk logika JavaScript (nav, bilah WA, auto-play), buat hook `src/hooks/useTataLetak.ts` yang memakai `matchMedia` dengan kondisi yang sama dan mengembalikan `'hp' | 'tablet' | 'desktop'`. Hapus semua `window.innerWidth < 1024`.
5. Navigasi desktop harus muat dari 900px: di `--desktop-sempit`, sembunyikan teks kecil "Sokara, aplikasi untuk usaha", jarak antar menu 4px, padding menu 8px, tombol CTA nav hanya "WhatsApp" dengan ikon. Menu "Keahlian" boleh disembunyikan di bawah 1100 (tetap ada di footer).
6. Bilah WA bawah dan menu burger hanya untuk `hp` dan `tablet`.

### A2. Ukuran mengikuti tinggi layar, bukan hanya lebar

Laptop pendek (720, 768, 614 tinggi) adalah layar yang paling sering dipakai calon klien. Desain sekarang dibuat untuk 900 tinggi.

Ganti token di `src/ui/tokens.css`:

```css
:root {
  --tinggi-nav: 64px;
  --ruang-bagian: clamp(40px, 7svh, 112px);          /* jarak atas dan bawah bagian */
  --ruang-judul-isi: clamp(20px, 3.5svh, 48px);       /* judul ke isi */
  --judul-h1: clamp(34px, min(4.6vw, 7.2svh), 64px);
  --judul-h2: clamp(26px, min(3vw, 5svh), 44px);
  --teks-lead: clamp(16px, min(1.25vw, 2.4svh), 19px);
  --tinggi-bingkai: min(58svh, 560px);                /* bingkai demo di hero dan etalase */
}
@media (--hp) {
  :root { --tinggi-nav: 56px; --ruang-bagian: 56px; --ruang-judul-isi: 20px; }
}
```

Semua bagian memakai token ini. Tidak boleh ada `padding: 120px` atau `min-height: 900px` tertulis langsung.

### A3. Satu layar satu bagian

Aturan desain untuk setiap bagian utama di tata letak desktop:

- Tinggi bagian **maksimal 100svh** di 1280x720, 1366x768, 1093x614, dan 910x512. Footer maksimal 0,75 layar.
- Isi bagian disusun supaya muat: kalau isinya lebih banyak dari satu layar, isi itu dipotong menjadi tab, langkah, "Lihat semua", atau digulir di dalam bagian (horizontal dengan tombol panah yang terlihat). Bukan bagian yang dipanjangkan.
- Judul bagian dan isi utama selalu terlihat bersamaan saat bagian berada di tengah layar.
- Di HP, satu bagian maksimal 1,6 layar (hero maksimal 1,15, etalase maksimal 1,2). Total beranda maksimal 15 layar.
- Desktop: aktifkan `lenis/snap` (paket `lenis` sudah ada) dengan `type: 'proximity'`, `lerp` bawaan, hanya di `--desktop` dan tanpa `prefers-reduced-motion`. Setiap bagian diberi `data-snap`. Ini membuat guliran "mendarat" di awal bagian tanpa memaksa (jangan pakai `scroll-snap-type: mandatory`, rasanya seperti dibajak). Matikan snap selama pengguna berada di dalam formulir Mulai.
- Indikator bagian di kanan layar desktop: 9 titik kecil vertikal (sembunyikan di bawah 1100 lebar), titik aktif memanjang, klik untuk loncat. Ini membuat struktur "satu layar satu cerita" terasa.

Gerbang fase A: `node tests/layar.cjs` tidak lagi mencatat "menu burger", "bilah WA", "hero tidak dua kolom", atau "kontrol terpotong" di ukuran desktop mana pun.

---

## 3. Fase B: susunan halaman baru (9 bagian, masing-masing satu layar)

Sekarang 11 bagian. Yang baru:

| No | Bagian | Isi baru | Dari bagian lama |
|---|---|---|---|
| 1 | Hero | Judul, satu kalimat, 2 tombol, 3 fakta, bingkai demo, pita bukti. Semua muat satu layar | Hero |
| 2 | Satu hari di usaha Anda | Cerita 3 momen dengan jam berjalan, tanpa kalkulator | Masalah |
| 3 | Sistem yang sudah saya buat | Ruang pamer baru (Fase C) | Etalase |
| 4 | Yang bisa saya bangun | Bento 6 ubin padat + 3 prinsip sebagai pita kecil | Keahlian + Prinsip |
| 5 | Cara kerja | 4 langkah + peran Anda, saya, AI di tiap langkah | Process + "Cara saya bekerja dengan AI" dari About |
| 6 | Tentang saya | Foto, cerita singkat, garis waktu 4 tahun | About (tanpa blok AI) |
| 7 | Paket | 3 kartu ringkas + satu baris cara bayar + program klien pertama | Paket |
| 8 | Tanya jawab | 5 pertanyaan teratas, sisanya di "Lihat semua" (dialog) | FAQ |
| 9 | Mulai | Kalkulator baru + formulir + kontak langsung (Fase D) | Mulai + kalkulator |
| | Footer | Ringkas, maksimal 0,75 layar | Footer |

Spesifikasi per bagian (desktop, 1366x768 sebagai acuan; harus juga muat di 1280x720 dan 1093x614):

### B1. Hero

- Grid 12 kolom: teks 6 kolom, visual 6 kolom, `align-items: center`, tinggi `calc(100svh - var(--tinggi-nav))`.
- Pita bukti "Bisa Anda coba sekarang" berada **di dalam** layar pertama, menempel di dasar hero (bukan bagian terpisah di bawahnya). Di 1093x614 pita bukti harus terlihat penuh.
- Bingkai demo tingginya `var(--tinggi-bingkai)`. Kartu foto 148px lebar, di pojok kanan bawah bingkai, tidak menutupi keterangan.
- Pita bukti di desktop: 7 chip harus terlihat semua. Kalau tidak muat, jadikan **berjalan pelan** (marquee CSS, 40 detik satu putaran, berhenti saat kursor di atasnya, tanpa gerak saat `prefers-reduced-motion`). Dilarang deret yang terpotong diam (sekarang "Kelas online" terpotong di 1093 dan 1024).
- HP: hero maksimal 1,15 layar. Avatar kecil dan sapaan "Halo, saya Aldy" tetap, bingkai demo 220px tinggi, fakta 3 kolom kecil.

### B2. Satu hari di usaha Anda

Sekarang 2,6 layar di 1366 karena 3 kartu bertumpuk plus kalkulator.

Baru (desktop, satu layar):

- Kiri 5 kolom: chip jenis usaha (6 chip, **dibungkus 2 baris**, tidak digulir), lalu jam besar yang berganti 08.00, 13.00, 21.00, dan garis waktu 3 titik.
- Kanan 7 kolom: **satu** kartu momen yang aktif saja (bukan 3 bertumpuk). Kartu berisi masalah, "Dengan sistem yang pas", dan tautan contoh.
- Momen berganti dengan cara: (a) klik titik garis waktu, (b) tombol "Momen berikutnya", (c) di desktop, saat bagian ini dipaku (lihat E2) guliran mengganti momen. Ketiganya harus bisa.
- Kalkulator **dipindah** ke bagian Mulai (Fase D). Di bawah kartu, satu tautan kecil: "Hitung waktu yang hilang di usaha Anda" yang menggulir ke kalkulator.
- HP: chip satu baris yang bisa digeser (di HP geser jari wajar), kartu momen bisa digeser kiri kanan dengan jam di atasnya. Maksimal 1,4 layar.

### B4. Yang bisa saya bangun (Keahlian + Prinsip)

Sekarang Keahlian 2,8 layar dan Prinsip 1 layar.

Baru (desktop, satu layar):

- Grid bento 12 kolom x 2 baris, tinggi total maksimal `62svh`:
  - Ubin 1 (5 kolom, 2 baris): "Tetap jalan walau internet mati", dengan gambar.
  - Ubin 2 sampai 6 mengisi 7 kolom sisanya dengan grid dalam: baris atas 3 ubin, baris bawah 2 ubin (yang kedua lebih lebar). Isi: ikon, judul, satu kalimat. **Tanpa gambar besar.** Gambar muncul saat kursor di atas ubin (lihat E4) atau di halaman studi kasus.
- Di bawah grid, pita prinsip satu baris: tiga butir pendek dari bagian Prinsip ("Tetap jalan saat internet putus", "Angka uang dihitung teliti", "Salah input dicegah sebelum terjadi") dengan ikon. Klik butir membuka penjelasan singkat (popover), bukan kartu besar.
- Mode "Orang teknis": isi ubin berganti ke stack dan keputusan teknis di tempat yang sama, tinggi ubin tidak berubah.
- HP: ubin jadi deret geser horizontal (lebar 82 persen layar, snap), pita prinsip jadi 3 baris. Maksimal 1,5 layar.

### B5. Cara kerja

- 4 langkah dalam satu baris (desktop). Setiap langkah: nomor, judul, satu kalimat, lencana peran (Anda, Saya, AI) dari blok "Cara saya bekerja dengan AI" yang sekarang ada di bagian Tentang saya.
- "Yang Anda terima" jadi 6 butir dalam 2 kolom di bawah langkah, ringkas.
- Tiga janji ("Belum bayar sebelum setuju", dan lainnya) pindah ke bagian Paket (sudah relevan di sana) atau Mulai. Jangan diulang di dua tempat.
- HP: langkah vertikal dengan garis, maksimal 1,6 layar.

### B6. Tentang saya

- Kiri foto (5 kolom, tinggi maksimal `60svh`), kanan cerita maksimal 90 kata dan garis waktu 4 tahun horizontal di bawahnya.
- Blok "Cara saya bekerja dengan AI" pindah ke Cara kerja (B5).

### B7. Paket

- 3 kartu: nama, satu kalimat, blok "Harga lewat WhatsApp", **3 fitur utama**, tautan "Lihat semua yang termasuk" (membuka daftar lengkap di dalam kartu), tombol.
- Warna tombol "Tanya harga paket ini" sekarang hijau di ketiga kartu, padahal tombol WA lain biru. Samakan dengan gaya tombol WA utama.
- Cara bayar dan program klien pertama digabung jadi satu baris di bawah kartu: "DP setelah harga final disepakati. Berhenti di tengah jalan, sisa dikembalikan. Detail" + "Program klien pertama: Tanya".

### B8. Tanya jawab

- Tampilkan 5 pertanyaan yang paling penting (harga, kenapa harga tidak ditulis, lama pengerjaan, kalau sistem bermasalah, data milik siapa). Sisanya lewat tombol "Lihat semua pertanyaan (14)" yang membuka dialog berisi semua, dengan kotak cari kecil.
- Kolom kiri: judul + tombol WA. Muat satu layar dengan satu jawaban terbuka.

### B10. Footer

- Desktop: maksimal 0,75 layar. Satu baris atas: logo + satu kalimat + tombol WA di kiri, tiga kolom tautan di kanan (Menu, Contoh sistem, Kontak), rata kiri semua. Baris bawah tipis.
- HP: blok merek rata kiri (sekarang masih ditengahkan), Menu dan Kontak dua kolom berdampingan, "Contoh sistem" dalam `<details>` **tertutup** (sekarang terbuka). Maksimal 1,3 layar.

Gerbang fase B: `node tests/layar.cjs` 0 pelanggaran.

---

## 4. Fase C: Etalase baru, "ruang pamer" (poin 3)

### C1. Kenapa diganti

Sekarang pengunjung harus memahami lima kontrol sekaligus: chip kategori (sebagian tidak bisa dijangkau), tombol "Pemilik usaha / Orang teknis", panah kiri kanan, 7 garis titik, dan kartu yang mengintip. Di 1093x614 bingkai dan panel terbelah dua layar. Ini yang Bos rasakan sebagai "ribet" dan "nyangkut".

### C2. Tata letak desktop (satu layar)

```
Sistem yang sudah saya buat                          Untuk usaha: [Semua usaha  v]   [</>]
Tujuh sistem yang benar-benar jalan. Pilih satu, lihat, lalu coba sendiri.

+-------------------------------+  +-----------------------------------------------------+
| (o) Kasir offline        >>>  |  |  bingkai browser                                     |
|     Toko, minimarket, kafe    |  |  (pratinjau sistem yang dipilih, berganti halus)     |
|-------------------------------|  |                                                     |
|     Toko online               |  |                                                     |
|     Brand dan toko online     |  +-----------------------------------------------------+
|-------------------------------|  Kasir yang tetap jalan walau internet mati
|     Pembukuan                 |  v Scan langsung tercatat  v Jalan tanpa internet  v ...
|     ...7 baris                |  [ Buka demonya  ->]   Baca studi kasusnya ->
+-------------------------------+
```

- Kiri 4 kolom: **daftar vertikal 7 sistem** (bukan carousel). Setiap baris: ikon, nama tampilan, satu baris "cocok untuk", tinggi baris 56 sampai 64px. Baris aktif punya latar terang dan garis aksen kiri yang **meluncur** ke baris baru saat berganti (lihat E3). Pakai `role="tablist" aria-orientation="vertical"`, panah atas bawah, Home, End.
- Kanan 8 kolom: panggung. Bingkai browser setinggi `var(--tinggi-bingkai)`, di bawahnya nama sistem, 3 butir, tombol "Buka demonya" (tab baru, sesuai putaran 8) dan tautan "Baca studi kasusnya".
- **Filter kategori jadi satu kontrol dropdown** "Untuk usaha: [Semua usaha]" di kanan judul. Memilih kategori **tidak menghapus** baris; baris yang tidak cocok dibuat pudar (opacity 0,4) dan dipindah ke bawah dengan animasi halus, baris cocok naik ke atas. Posisi tidak melompat.
- Tombol tampilan "Pemilik usaha / Orang teknis" jadi satu tombol ikon `</>` dengan label tooltip "Tampilan teknis". Saat aktif, butir di panggung berganti ke stack dan keputusan teknis.
- **Hapus** panah kiri kanan, garis titik, dan kartu yang mengintip.
- Putar otomatis: setiap 7 detik pindah ke sistem berikutnya, garis tipis di baris aktif terisi sebagai penghitung waktu. Berhenti permanen begitu pengunjung mengklik apa pun di bagian ini, berhenti sementara saat kursor di atas bagian, dan tidak jalan saat bagian tidak terlihat atau `prefers-reduced-motion`.
- Muat satu layar di 1280x720 dan 1093x614: daftar 7 baris x 56px = 392px, panggung = bingkai `min(58svh, 560px)` + 120px info. Di `--desktop-pendek` sembunyikan baris "cocok untuk" di daftar (tinggi baris 44px).

### C3. Tata letak HP

- Filter jadi `<select>` bawaan (sudah ada, pertahankan).
- 7 kartu geser horizontal (`scroll-snap-type: x mandatory`), lebar kartu `calc(100vw - 32px)`, jarak 12px, kartu berikutnya terlihat 8px saja **tanpa isi** (sudah benar di putaran 8, pertahankan).
- Di bawah kartu: 7 titik kecil yang bisa diketuk dan penghitung "2 dari 7".
- Kartu: bingkai 200px, nama, 3 butir, tombol penuh lebar.

### C4. Rasa halus

- Pergantian pratinjau memakai View Transitions API (`document.startViewTransition`) kalau ada, crossfade 280ms + skala 0,98 ke 1. Kalau tidak didukung, crossfade CSS biasa.
- Gambar sistem berikutnya dimuat lebih dulu (`<link rel="preload">` atau `new Image()`) saat baris disorot kursor, supaya tidak ada kedip putih.
- Tidak ada pergeseran tata letak saat berganti (tinggi panggung tetap).

### C5. Cara cek

- `tests/layar.cjs`: bagian `work` maksimal 1 layar di semua desktop, 0 "kontrol terpotong".
- `tests/klik-semua.cjs`: semua baris daftar, dropdown, tombol tampilan, tombol demo, dan tautan studi kasus bereaksi.
- Keyboard: Tab masuk ke daftar, panah bawah pindah sistem, Enter membuka studi kasus. Tulis hasil uji manual di status.

---

## 5. Fase D: kalkulator baru dan CTA bawah (poin 2 dan 6)

### D1. Kalkulator: dari 3 slider abstrak jadi 2 pertanyaan sehari-hari

Masalah sekarang: "jam per minggu", "jumlah orang", dan "persen yang bisa dibantu sistem" harus dibayangkan sendiri oleh pengunjung, lalu hasilnya dua kalimat panjang.

Kalkulator baru, **pindah ke bagian Mulai** (kolom kiri, mengisi ruang kosong):

```
Hitung dulu, gratis
Berapa lama rekap manual setiap hari?
[15 menit] [30 menit] [1 jam] [2 jam atau lebih]

Berapa orang yang ikut merekap?
[ - ]  2 orang  [ + ]

+---------------------------------------------+
|  Sekitar  52 jam  sebulan                   |
|  [#][#][#][#][#][#][ ]  setara 6,5 hari kerja |
|  Hitungan kasar dari angka Anda sendiri.    |
+---------------------------------------------+
[ Masukkan hitungan ini ke pesan ]
```

Aturan:

1. Pertanyaan 1: chip pilihan, bukan slider. Nilai: 0,25 / 0,5 / 1 / 2 jam per hari. Bawaan: 30 menit.
2. Pertanyaan 2: tombol minus dan plus, 1 sampai 10 orang. Bawaan: 1.
3. Rumus: `jamSebulan = jamPerHari x orang x 26` (26 hari kerja). `hariKerja = jamSebulan / 8`, dibulatkan satu angka di belakang koma.
4. Hasil: angka besar yang **bergerak naik** saat berubah (400ms, lihat E8), plus deretan kotak kecil "hari kerja" yang terisi (satu kotak = 1 hari kerja, maksimal 22 kotak, sisanya ditulis "+N"). Visual ini yang membuat angka dimengerti.
5. Hapus "persen yang bisa dibantu sistem". Itu tebakan dan membingungkan.
6. Tombol "Masukkan hitungan ini ke pesan" **tidak** langsung membuka WhatsApp. Ia menambahkan baris ke ringkasan formulir di sebelahnya ("Rekap manual sekitar 52 jam sebulan, 2 orang") dan menyorot formulir. Satu pesan WA saja di akhir, bukan dua jalur.
7. Teks ID dan EN, kunci `calc` di `content.ts` diganti:

| Kunci | ID | EN |
|---|---|---|
| `calc.title` | Hitung dulu, gratis | Quick count, free |
| `calc.q1` | Berapa lama rekap manual setiap hari? | How long does manual record keeping take each day? |
| `calc.q1Options` | 15 menit / 30 menit / 1 jam / 2 jam atau lebih | 15 min / 30 min / 1 hour / 2 hours or more |
| `calc.q2` | Berapa orang yang ikut merekap? | How many people do it? |
| `calc.resultPrefix` | Sekitar | About |
| `calc.resultSuffix` | jam sebulan | hours a month |
| `calc.days` | setara {d} hari kerja | about {d} working days |
| `calc.note` | Hitungan kasar dari angka Anda sendiri. | A rough count from your own numbers. |
| `calc.add` | Masukkan hitungan ini ke pesan | Add this to my message |
| `calc.added` | Sudah masuk ke ringkasan | Added to the summary |
| `calc.summaryLine` | Rekap manual sekitar {x} jam sebulan, {o} orang | Manual record keeping takes about {x} hours a month, {o} people |

8. Di bagian "Satu hari di usaha Anda", tautan kecil "Hitung waktu yang hilang di usaha Anda" menggulir ke kalkulator ini.

### D2. CTA bawah (bagian Mulai) yang penuh dan meyakinkan

Sekarang kolom kiri hanya judul, paragraf, dan kotak email, lalu kosong. Formulir menyisakan petak kosong di sebelah "Usaha lain".

Susunan baru (desktop, satu layar, latar gelap seperti sekarang):

```
| Kolom kiri (5)                              | Kolom kanan (7)                        |
| Apa satu hal yang paling bikin capek        | [formulir 3 langkah, seperti sekarang] |
| di bisnis Anda?                             |                                        |
| (satu kalimat)                              |  Ringkasan untuk Aldy                  |
|                                             |  - Jenis usaha: ...                    |
| [Kalkulator D1, kartu ringkas]              |  - Kebutuhan: ...                      |
|                                             |  - Rekap manual: ... (dari kalkulator) |
| (foto bulat 40px) Saya Aldy. Biasanya       |  [ Kirim ringkasan ke WhatsApp ]       |
| membalas dalam satu hari kerja.             |                                        |
| [WhatsApp langsung]  [Email]                |                                        |
| v Gratis ngobrol  v Harga tertulis sebelum DP  v Boleh berhenti di tengah jalan  |
```

- Pilihan "Usaha lain" lebar penuh 2 kolom supaya tidak ada petak kosong. Atau 7 pilihan disusun 4 + 3 dengan baris terakhir rata tengah.
- Tiga butir kepercayaan (dari bagian Cara kerja lama) pindah ke sini sebagai satu baris di dasar bagian.
- Ringkasan di formulir menampilkan baris kalkulator kalau pengunjung memakainya.
- Formulir tetap 3 langkah (jenis usaha, kebutuhan, waktu mulai). Langkah aktif berganti dengan animasi geser (E9).
- HP: urutan judul, formulir, kalkulator, kontak langsung, tiga butir. Maksimal 1,6 layar (kalkulator boleh dilipat jadi tombol "Hitung dulu, gratis" yang membuka kartunya).

---

## 6. Fase E: animasi yang membuat web terasa canggih (poin 8)

Prinsip: animasi harus **menjelaskan sesuatu** (urutan, perubahan, hubungan), bukan hiasan. Semuanya hanya memakai `transform` dan `opacity` (dan `clip-path` untuk penyingkapan), mati total saat `prefers-reduced-motion`, dan tidak boleh menurunkan skor `tests/kecepatan.cjs`.

### E0. Alat

- **CSS scroll-driven animations** (`animation-timeline: view()` dan `scroll()`) untuk semua efek "muncul saat digulir". Tanpa JavaScript, dibungkus `@supports (animation-timeline: view())`. Browser yang tidak mendukung langsung menampilkan isi tanpa gerak.
- **GSAP 3 + ScrollTrigger** (gratis termasuk plugin sejak 2025) hanya untuk dua efek yang butuh "dipaku" (E2 dan E5). Dimuat dengan `import()` dinamis setelah halaman siap (`requestIdleCallback`), **hanya** di `--desktop` dan tanpa reduced motion. HP tidak memuat GSAP sama sekali. Integrasikan dengan Lenis (`lenis.on('scroll', ScrollTrigger.update)`).
- **View Transitions API** untuk pergantian pratinjau Etalase dan pindah ke halaman studi kasus.
- Buat satu berkas `src/lib/gerak.ts` berisi konstanta durasi dan easing supaya seragam: cepat 180ms, normal 320ms, lambat 600ms, easing `cubic-bezier(0.22, 1, 0.36, 1)`.

### E1. Hero

1. **Judul tersusun per kata**: setiap kata naik 12px dan muncul, jeda 45ms antar kata, total di bawah 700ms. Jangan menunda LCP: teks sudah ada di HTML dan terlihat, animasi hanya transform (mulai dari `opacity: 1` untuk kata pertama).
2. **Bingkai demo "dirakit"**: bingkai naik 24px, lalu isi pratinjau tersingkap dari atas ke bawah dengan `clip-path: inset(0 0 100% 0)` ke `inset(0)` selama 600ms.
3. **Kartu foto melayang masuk** dari kanan bawah dengan sedikit pegas (overshoot 4 persen), 200ms setelah bingkai.
4. **Kemiringan halus mengikuti kursor** pada bingkai (maksimal 4 derajat), hanya `pointer: fine`.
5. **Pita bukti berjalan** pelan (marquee) kalau tidak muat (B1).
6. **Saat digulir keluar**, isi hero memudar dan bergeser naik 40px (`animation-timeline: scroll()`), memberi rasa kedalaman.

### E2. Satu hari di usaha Anda (efek unggulan)

- Desktop: bagian **dipaku** selama guliran setara 2 layar (GSAP ScrollTrigger `pin: true`, `scrub: 0.6`). Selama dipaku:
  - Jam besar berganti 08.00 ke 13.00 ke 21.00 dengan **angka membalik** (efek papan jadwal, setiap digit berputar 90 derajat pada sumbu X).
  - Cincin tipis di sekitar jam terisi sesuai kemajuan hari.
  - Kartu momen berganti: kalimat masalah tercoret dengan garis yang **tergambar** (SVG `stroke-dashoffset`), lalu kotak "Dengan sistem yang pas" naik dan garis birunya tergambar.
  - Titik garis waktu aktif membesar.
- Setelah momen ketiga, paku dilepas dan guliran lanjut normal. Pengunjung yang tidak mau menunggu bisa klik titik atau "Lewati" (tombol kecil di pojok).
- HP: tanpa paku. Kartu momen digeser jari, jam berganti dengan angka membalik yang sama (CSS saja).

### E3. Sistem yang sudah saya buat

- Garis aksen baris aktif **meluncur** ke baris baru (teknik FLIP: ukur posisi lama dan baru, animasikan `transform`), 320ms.
- Pratinjau berganti dengan View Transition (crossfade + skala halus).
- Penghitung waktu putar otomatis berupa garis yang terisi di baris aktif.
- Sorotan cahaya lembut mengikuti kursor di atas bingkai (radial-gradient, opacity 0,08), hanya `pointer: fine`.
- Tombol "Buka demonya" magnetik (hook `useMagneticHover` sudah ada).
- Saat filter kategori berubah, baris yang cocok naik ke atas dengan animasi FLIP, baris lain memudar.

### E4. Yang bisa saya bangun

- Ubin muncul bergiliran (jeda 60ms) saat bagian masuk layar (CSS `view()`).
- Saat kursor di atas ubin: tangkapan layar kecil **naik dari dasar ubin** (translateY 100 persen ke 20 persen), ikon menggambar dirinya (SVG stroke).
- Ubin "Tetap jalan walau internet mati": ilustrasi kecil ikon sinyal yang padam lalu tanda centang tetap muncul, berulang pelan selama ubin terlihat. Ini ilustrasi, bukan simulasi demo.
- Pita prinsip: tiga butir muncul dari kiri ke kanan.

### E5. Cara kerja

- Desktop: garis penghubung 4 langkah **tergambar** dari kiri ke kanan mengikuti guliran (`animation-timeline: view()`, `scaleX` 0 ke 1).
- Setiap nomor langkah menyala saat garis mencapainya.
- Lencana peran (Anda, Saya, AI) muncul berurutan di bawah setiap langkah.
- Butir "Yang Anda terima": centang tergambar satu per satu.

### E6. Tentang saya

- Foto tersingkap dengan topeng lingkaran yang membesar (`clip-path: circle(0%)` ke `circle(75%)`).
- Garis waktu tahun: setiap tahun muncul saat garis mencapainya.

### E7. Paket

- Kartu naik bergiliran.
- Kartu tengah: bingkai bergradien yang berputar sangat pelan (`conic-gradient` dengan `@property --sudut`, 12 detik satu putaran). Berhenti saat reduced motion.
- "Lihat semua yang termasuk" membuka dengan tinggi yang dianimasikan (`interpolate-size: allow-keywords` dengan cadangan trik `grid-template-rows: 0fr` ke `1fr`).

### E8. Tanya jawab dan kalkulator

- Jawaban membuka dengan tinggi teranimasi yang sama seperti E7. Ikon panah berputar.
- Kalkulator: angka hasil bergerak naik (`requestAnimationFrame`, 400ms), kotak hari kerja terisi satu per satu (jeda 25ms).

### E9. Mulai

- Pergantian langkah formulir: langkah lama geser ke kiri dan memudar, langkah baru masuk dari kanan (200ms). Bilah kemajuan bergerak dengan pegas.
- Saat ringkasan siap: tombol "Kirim ringkasan ke WhatsApp" berdenyut halus sekali (skala 1 ke 1,03 ke 1).
- Saat baris kalkulator masuk ke ringkasan: baris itu tersorot kuning lembut lalu memudar.

### E10. Global

- Setiap judul bagian: naik 16px dan muncul, dengan garis tipis aksen di bawah eyebrow yang memanjang (CSS `view()`).
- Garis bawah menu nav yang aktif **meluncur** ke menu bagian berikutnya saat digulir (FLIP), bukan berpindah tiba-tiba.
- Indikator bagian di kanan (A3): titik aktif memanjang halus.
- Pindah ke halaman studi kasus: bingkai pratinjau "terbang" ke posisi gambar utama halaman studi kasus (`view-transition-name: demo-<slug>` di kedua tempat).
- Kursor biasa, **tanpa** kursor kustom, partikel, atau teks berputar.

### E11. Batas yang tidak boleh dilanggar

- `tests/kecepatan.cjs` tetap lulus setelah animasi dipasang. TBT HP maksimal 200ms.
- Tidak ada animasi yang menunda munculnya teks atau tombol lebih dari 700ms.
- Semua animasi berhenti saat tab tidak terlihat (`document.visibilityState`).
- Uji di Chrome dengan CPU diperlambat 4 kali (DevTools Performance). Tidak boleh ada frame di atas 50ms saat menggulir. Tulis hasilnya di status.

---

## 7. Fase F: teknis (poin 7)

### F1. Yang sudah baik

Desktop Lighthouse: performa 99, aksesibilitas 100, praktik terbaik 100, SEO 100. Prerender 16 rute, sitemap, robots, canonical, OG per halaman studi kasus, JSON-LD dasar. Tidak ada error konsol.

### F2. Kecepatan di HP (belum lulus)

Ukur awal: performa 54 dan 80 (dua kali ukur), LCP 3,9 sampai 5,2 detik, TBT 226 sampai 1.030 ms. Penyebab yang terukur:

| Penyebab | Bukti | Perbaikan |
|---|---|---|
| Hero memuat ketujuh gambar 1600px sekaligus | Lighthouse "responsive images": 351KB terbuang di HP (`images/kasus/*/utama.webp` 45 sampai 101KB masing-masing) | Hanya gambar pertama dimuat (`fetchpriority="high"`), sisanya dimuat saat akan tampil. Semua gambar pakai `srcset` 800w dan 1600w dengan `sizes` yang benar. HP memakai `utama-800.webp` |
| DOM terlalu besar | 1.392 elemen | Fase B memangkas bagian. Target di bawah 900 |
| Hitung gaya dan tata letak 1,5 detik | `mainthread-work-breakdown`: styleLayout 1.533ms | Setiap komponen memasang `<style>{...}</style>` sendiri di dalam render (Navigation, Hero, Etalase, Keahlian, Paket, OrderFlow, Footer). Pindahkan ke CSS Module. Hapus sisa `App.css` (27KB) yang tidak dipakai |
| Hidrasi satu halaman penuh sekaligus | Tugas panjang 444ms dan 421ms di `vendor-react` dan `index` | Bagian di bawah layar pertama sudah `lazy`. Pastikan masing-masing dibungkus `<Suspense>` sendiri supaya React menghidrasi bertahap |
| `registerSW.js` memblokir render | Lighthouse "render-blocking" | Muat dengan `defer` atau daftarkan service worker dari kode setelah `load` |

Target: `tests/kecepatan.cjs` lulus (HP performa minimal 90, LCP maksimal 2,5 detik).

### F3. SEO yang masih kurang

1. **hreflang**: setiap halaman ID dan EN wajib punya `<link rel="alternate" hreflang="id">`, `hreflang="en"`, dan `hreflang="x-default"` (ke versi ID). Sekarang 0. Tambahkan juga `xhtml:link` hreflang di `sitemap.xml`.
2. **JSON-LD**: sekarang semua halaman (termasuk studi kasus) memakai `ProfessionalService` yang sama. Tambahkan:
   - Beranda: `Person` (Aldy Alfarisy, Bandung, `sameAs` LinkedIn dan YouTube; GitHub hanya kalau Bos sudah mengonfirmasi), `WebSite`, `FAQPage` dari isi Tanya jawab.
   - Halaman studi kasus: `SoftwareApplication` (nama, deskripsi, `applicationCategory: BusinessApplication`, `operatingSystem: Web`, `url` demo, `author`), `BreadcrumbList`. **Tanpa** `offers` berharga, `aggregateRating`, atau `review`.
3. **OG beranda** memakai `og-image.jpg` lama, padahal `og/beranda.png` sudah dibuat. Pakai yang baru.
4. `<meta name="theme-color" content="#0F1B2D">` dan `<meta name="color-scheme" content="light">`.
5. Judul halaman: maksimal 60 karakter, deskripsi 140 sampai 160 karakter, unik per rute. Cek dengan skrip kecil di `tests/routes.cjs`.
6. Tugas Bos setelah deploy (catat, jangan dikerjakan agen): daftarkan domain di Google Search Console dan Bing Webmaster, kirim sitemap.

### F4. Keamanan dan keandalan

Tambahkan header di `vercel.json` (bagian `"source": "/(.*)"`):

- `Strict-Transport-Security: max-age=31536000; includeSubDomains`
- `Content-Security-Policy-Report-Only` dengan `default-src 'self'; img-src 'self' data:; media-src 'self'; frame-src https://*.aldyalfarisy.my.id https://sokaraaccountingdemo.netlify.app; connect-src 'self' https://vitals.vercel-insights.com; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'` (mode laporan dulu supaya tidak merusak, diganti ke penegakan setelah Bos deploy dan tidak ada laporan pelanggaran).
- `Cross-Origin-Opener-Policy: same-origin`.

### F5. Pemantauan setelah tayang (siapkan, jangan aktifkan berbayar)

- Pasang paket `web-vitals` dan kirim LCP, INP, CLS ke `@vercel/analytics` sebagai event `vitals`.
- Event yang sudah ada (`wa_klik` dan lainnya) dirapikan: satu fungsi `catat(nama, data)` di `src/lib/analytics.ts`.

---

## 8. Fase G: preview dan media (poin 5, paling akhir)

Sesuai arahan Bos, **jangan dikerjakan sekarang**. Dikerjakan setelah Bos menyetujui hasil fase A sampai F:

- Tangkapan layar yang lebih representatif (gambar kasir sekarang menampilkan halaman login, bukan layar kasir).
- Rekaman layar baru berbahasa Indonesia.
- Pembaruan gambar OG.
- Lokalisasi repo demo.

Yang tetap boleh dilakukan sekarang hanya: memastikan tidak ada gambar rusak (sudah dijaga `cek-aset` dan audit).

---

## 9. Definisi selesai putaran 9

1. `node tests/layar.cjs`: 0 pelanggaran di 10 ukuran.
2. `node tests/kecepatan.cjs`: 0 di bawah target.
3. `node scripts/verify.cjs --ketat`: keluar 0, keluarannya ditempel utuh. Termasuk `klik-semua`, `visual-audit`, `cek-aset`, `a11y`, `routes`, `embed`.
4. Panjang beranda: maksimal 10 layar di semua ukuran desktop (sekarang 12 sampai 35), maksimal 15 layar di HP (sekarang 25 sampai 27).
5. Di 910x512 dan 1024x576 tampil menu desktop dan hero dua kolom (tangkapan layar di `docs/audit-putaran-9/sesudah/`).
6. Etalase: tidak ada chip terpotong, satu layar, semua kontrol bereaksi.
7. Kalkulator baru di bagian Mulai, menambah baris ke ringkasan, satu pesan WA.
8. Animasi E1 sampai E10 terpasang, mati saat reduced motion (rekam video layar singkat atau GIF per bagian di `docs/audit-putaran-9/sesudah/`).
9. Semua di-commit, tanpa push, tanpa deploy.

## 10. Format `docs/STATUS_PUTARAN_9.md`

Sama dengan putaran 8, dengan tabel angka berikut di paling atas (wajib diisi dari keluaran alat):

| Alat | Awal | Sekarang |
|---|---|---|
| layar.cjs (pelanggaran) | 143 | |
| Panjang beranda 1366x768 (layar) | 16,9 | |
| Panjang beranda 390x844 (layar) | 24,9 | |
| Panjang beranda 910x512 (layar) | 35,4 | |
| Lighthouse HP beranda (performa) | 54 sampai 80 | |
| LCP HP beranda (ms) | 3.852 sampai 5.200 | |
| TBT HP beranda (ms) | 226 sampai 1.030 | |
| DOM beranda (elemen) | 1.392 | |
| klik-semua (masalah) | | |

Kode butir: A1 sampai A3, B1 sampai B10, C1 sampai C5, D1 sampai D2, E0 sampai E11, F2 sampai F5. Dilarang menulis "100%".

## 11. Keputusan yang menunggu Bos

1. **Pemakuan bagian "Satu hari"** (E2): guliran ditahan sekitar 2 layar untuk cerita jam. Kalau Bos lebih suka tanpa paku, cukup klik titik dan tombol berikutnya.
2. **Snap guliran desktop** (A3): diaktifkan dalam mode "proximity" (lembut). Bos bisa minta dimatikan setelah mencoba.
3. **Akun GitHub**, **domain demo pembukuan dan booking spa**, dan **halaman Kedai Kopi** masih menunggu jawaban dari putaran 8.
4. **Fase G** (preview dan media) mulai kapan.

## 12. Lampiran: bukti

`docs/audit-putaran-9/`:

| File | Isi |
|---|---|
| `01-laptop-zoom-910x512-tampil-seperti-hp.jpg` | Laptop dengan skala 150 persen: menu burger, hero HP, bilah WA biru |
| `02-laptop-1024x576-menu-burger.jpg` | Laptop 1280 dengan skala 125 persen |
| `03`, `04` (`1093x614`) | Nav berdempetan, kartu foto terpotong, chip terpotong, Etalase terbelah dua layar |
| `05` sampai `08` (`1366`) | Satu setengah bagian per layar, Etalase dan Keahlian panjang, CTA bawah kosong, footer kosong |
| `09` sampai `11` (`hp`) | Kalkulator 3 slider, Keahlian 4 layar, footer HP ditengahkan |
| `hasil-layar.txt`, `laporan-layar.json` | Hasil `tests/layar.cjs`: 143 pelanggaran |
| `hasil-kecepatan.txt`, `lighthouse-hp-beranda.json` | Hasil Lighthouse |
