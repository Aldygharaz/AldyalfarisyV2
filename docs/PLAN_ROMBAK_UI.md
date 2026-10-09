# Plan Rombak UI Portofolio (Putaran 4: "Etalase")

Dibuat: 9 Oktober 2026, oleh Claude, untuk dikerjakan Antigravity.
Pemilik: Aldy Alfarisy (dipanggil "Bos").
Mockup arah visual: `docs/rombak-ui/mockup/index.html` (buka langsung di browser) dan screenshot di `docs/rombak-ui/`.

## Aturan kerja (wajib)

1. Kerjakan di branch baru `revamp/ui-etalase`, dibuat dari `revamp/fase-0-1` (HEAD `5bcf333`). Jangan sentuh `main`. Jangan push dan jangan deploy tanpa izin Bos.
2. Commit per fase (lihat bagian 7), format sesuai `AGENTS.md` di root: `[area] deskripsi singkat`, contoh `[frontend] navbar baru dan menu HP`. Proyek ini frontend saja, jadi cukup peran Architect (review dan gatekeeper) dan Frontend.
3. Semua teks tetap lewat `src/locales/content.ts`. Setiap string baru wajib ada di `id` dan `en` dengan bentuk objek yang identik.
4. Aturan copy tetap berlaku: sapaan "Anda" dan "saya", tanpa emoji, tanpa em dash atau en dash, tanpa klaim absolut, tanpa angka atau testimoni karangan, demo selalu disebut "contoh sistem". Rujukan lengkap: `info.md` dan `ANTIGRAVITY_HANDOFF.md`.
5. Penanda WhatsApp `(web-...)` dan event analitik yang sudah ada tidak boleh hilang. Perubahan nama event hanya yang tertulis di bagian 5.4.
6. Kalau ada hal di plan ini yang bertabrakan dengan kode, berhenti di bagian itu dan tulis catatannya di `ANTIGRAVITY_HANDOFF.md`, jangan menebak.

## 0. Kenapa dirombak

Bos tidak puas dengan versi `revamp/fase-0-1`: bagian proyek berubah dari slide kanan kiri menjadi grid yang terlalu ramai, web terasa kurang meyakinkan, dan navbar masih kurang. Audit visual 9 Oktober (desktop 1440 dan HP 390, versi lama `main` dibandingkan versi sekarang) menemukan ini:

| # | Masalah | Bukti |
|---|---|---|
| 1 | Terlalu banyak pilihan sebelum pengunjung melihat bukti | Hero punya 2 tombol, 1 link harga, 1 catatan, 3 centang. Lalu 6 kotak jenis usaha. Lalu 7 chip filter. Lalu 7 kartu dengan 2 badge dan 2 tombol masing masing (14 tombol). |
| 2 | Pertanyaan "Usaha Anda yang mana?" muncul 3 kali | Section Jenis Usaha, chip filter di Contoh Sistem, dan langkah 1 Pesan dalam 3 Langkah. |
| 3 | Produk terlihat kecil dan buram | Gambar kartu sekitar 175 px tinggi, sumber 640x360. Tujuh proyek tampil sama besar, tidak ada yang menonjol. Versi lama (slide) menampilkan satu proyek besar sekaligus, itu yang Bos suka. |
| 4 | Visual monoton | Semua section latar biru pucat yang sama, kartu putih yang sama, pola judul yang sama (label huruf kapital mono, lalu judul). Tidak ada satu momen yang membuat orang berhenti. Untuk jasa pembuat aplikasi, web ini sendiri adalah bukti kemampuan, jadi harus terasa digarap. |
| 5 | Navbar kurang | Desktop hanya 3 link. Di bawah 1024 px tidak ada menu sama sekali (link tersembunyi tanpa tombol menu). "Kontak" dobel dengan tombol WhatsApp. Logo hanya "Sokara", padahal pengunjung dari konten mengenal nama Aldy. Tidak ada penanda section aktif. |
| 6 | Elemen mengambang menumpuk di HP | Tombol WhatsApp di navbar, tombol WhatsApp melayang, tombol kembali ke atas, dan rel nomor 00 sampai 08 di kiri. Tombol melayang menutupi teks kartu. Rel nomor tidak berarti apa apa bagi pengunjung dan menimpa section gelap Kontak. |
| 7 | Foto sama dipakai dua kali | Hero dan Tentang Saya memakai foto yang sama, latar putih di atas kartu putih sehingga terlihat datar. |
| 8 | Data tidak sama dengan CV | Tentang Saya menulis "analis data (2024)". CV 2026 menulis "Freelance Data dan Business Analyst, Upwork dan Fiverr, 2023 sampai 2025". Samakan ke versi CV. |

Yang sudah bagus dan dipertahankan: semua tulisan (copy) hasil putaran 1 sampai 3, alur Pesan dalam 3 Langkah, kebijakan harga dan DP, FAQ, program klien pertama, video otomatis di HP, aksesibilitas, performa.

## 1. Arah desain: "Etalase"

Satu ide: halaman ini adalah toko dengan satu etalase besar. Orang datang, langsung melihat sistem yang benar benar jalan, satu per satu, besar, di dalam bingkai browser dengan alamat aslinya. Semua bagian lain tenang dan rapi supaya etalase itu yang diingat.

Prinsip:

1. Satu momen besar saja: Etalase (section gelap dengan slide). Section lain sederhana, tanpa animasi muncul per section.
2. Maksimal 2 ajakan utama per layar. Tombol WhatsApp tetap yang paling menonjol.
3. Jenis usaha hanya ditanya sekali (di Etalase). Pilihan itu dibawa ke Pesan dalam 3 Langkah dan ke pesan WhatsApp.
4. Struktur visual harus berarti: nomor hanya di Cara Kerja (memang urutan). Hapus label huruf kapital mono di atas setiap judul. Hapus aksen kata miring biru ("di posisi").
5. Ritme latar: terang, gelap (Etalase), terang, terang, terang, gelap (Mulai dan footer). Pengunjung bisa merasakan bagian penting tanpa membaca.

### 1.1 Token warna (ganti nilai di `src/index.css`, nama variabel lama boleh dipertahankan)

| Nama | Hex | Pakai untuk |
|---|---|---|
| Kertas | `#F5F7FB` | latar halaman |
| Putih | `#FFFFFF` | kartu, navbar saat discroll |
| Tinta | `#0F1B2D` | teks utama (ganti `#000000`) |
| Abu | `#566275` | teks kedua (kontras 5,9:1 di putih) |
| Garis | `#DDE4EE` | garis dan border |
| Biru Sokara | `#1D4ED8` | tombol utama, tautan, penanda aktif |
| Biru muda | `#DCE6FA` | panel foto, latar lembut |
| Malam | `#0B1736` | latar Etalase, Mulai, footer |
| Malam 2 | `#14244D` | kartu di atas latar Malam |
| Garis malam | `#24365F` | border di latar Malam |
| Hijau jalan | `#22C55E` | hanya untuk titik status "Bisa dicoba sekarang" |

Warna kuadran lama (`--q-pink`, `--q-amber`, dan seterusnya) tidak dipakai lagi.

### 1.2 Huruf

- Judul: Jost (sudah terpasang), berat 600, `letter-spacing: -0.02em` untuk ukuran 40 ke atas, `text-wrap: balance`.
- Isi: Inter (sudah terpasang).
- Hapus pemakaian JetBrains Mono dan Playfair Display dari UI (boleh dihapus dari dependensi kalau tidak dipakai lagi). Mono hanya boleh di bilah alamat bingkai browser.
- Skala desktop: 62 (H1), 48 (H2), 30 (judul proyek), 22, 18 (lead), 17 (isi), 15 (kecil), 13.
- Skala HP: 40, 32, 24, 19, 17, 16, 14, 13.
- Panjang baris isi maksimal 65 karakter.

### 1.3 Bentuk

- Radius: 28 px panel besar (foto, bingkai di HP), 16 px bingkai browser dan kartu, 999 px tombol dan chip.
- Bayangan hanya untuk benda yang "melayang" (bingkai etalase, kartu caption foto, navbar saat discroll). Kartu biasa cukup border 1 px warna Garis, tanpa bayangan.
- Lebar konten maksimal 1240 px, padding samping 40 px desktop dan 18 px HP.

## 2. Struktur halaman baru

| Urutan | Bagian | Dari versi sekarang |
|---|---|---|
| 1 | Navbar | dirombak (3.1) |
| 2 | Hero | disederhanakan (3.2) |
| 3 | Etalase (gelap) | menggantikan Jenis Usaha + Contoh Sistem (3.3) |
| 4 | Cara Kerja | dirapikan jadi horizontal di desktop (3.5) |
| 5 | Tentang Saya | dipindah ke sebelum Harga, dirapikan (3.6) |
| 6 | Harga | dipadatkan (3.7) |
| 7 | Tanya Jawab | 2 kolom, 6 tampil dulu (3.8) |
| 8 | Mulai (gelap) | gabungan Pesan dalam 3 Langkah + Kontak (3.9) |
| 9 | Footer (gelap) | dirapikan (3.10) |

Alasan urutan: lihat bukti, lalu cara kerja, lalu orangnya, baru harga, lalu jawab keraguan, lalu bertindak.

Dihapus: `SideNav` (rel 00 sampai 08), section `Segments` (isinya pindah ke Etalase), chip filter di Work, section `Contact` terpisah, tabel "Data Diri", efek `global-mouse-glow`, animasi muncul per section (`useScrollReveal`) kecuali di Etalase, tombol kembali ke atas di HP.

## 3. Spesifikasi per bagian

### 3.1 Navbar

Desktop (1024 px ke atas), tinggi 72 px, menempel di atas, lebar penuh (bukan pil melayang):

```
[S] Aldy Alfarisy            Contoh sistem  Cara kerja  Tentang saya  Harga  Tanya jawab      ID / EN   [WA  Tanya di WhatsApp]
    Sokara, aplikasi untuk usaha
───────────────────────────────────────────────────────────────────────────────────────────────── (garis progres biru 2 px)
```

- Kiri: tanda S (svg yang ada) 38 px + nama "Aldy Alfarisy" (Jost 600, 18 px) + baris kecil "Sokara, aplikasi untuk usaha" (13 px, Abu). Klik kembali ke atas.
- Tengah: 5 link. Link section yang sedang dilihat diberi pil putih dengan border Garis (`aria-current="true"`). Penentu section aktif: IntersectionObserver, section yang menutupi garis 35 persen tinggi layar.
- Kanan: pengalih bahasa ringkas "ID / EN" (satu tombol, yang aktif berwarna Tinta) dan tombol "Tanya di WhatsApp" berlatar Tinta dengan ikon WhatsApp. Hapus link "Kontak".
- Latar: Kertas 82 persen + blur 18 px, garis bawah 1 px Garis. Saat berada di atas section gelap (Etalase, Mulai), navbar berganti varian gelap: latar Malam 82 persen, teks putih, pil aktif Malam 2. Deteksi lewat `data-nav-theme="dark"` di section.
- Garis progres baca 2 px warna Biru Sokara menempel di bawah navbar (sudah ada `scroll-progress`, pindahkan ke sini).
- Desktop tidak menyembunyikan navbar saat scroll.

Tablet dan HP (di bawah 1024 px), tinggi 60 px:

```
[S] Aldy Alfarisy                         [≡ Menu]
    Sokara, aplikasi untuk usaha
```

- Tidak ada tombol WhatsApp di navbar HP (sudah ada tombol melayang, lihat 3.11).
- Tombol "Menu" (ikon tiga garis + kata "Menu", tinggi minimal 44 px) membuka lembar menu layar penuh:
  - Atas: brand yang sama + tombol "Tutup".
  - 5 link besar (Jost 30 px) dengan keterangan kecil di kanan: "Contoh sistem" (7 bisa dicoba), "Cara kerja" (4 langkah), "Tentang saya", "Harga" (mulai Rp 499.000), "Tanya jawab".
  - Bawah: baris "Bahasa" dengan pengalih ID/EN, tombol biru "Tanya di WhatsApp", tombol putih "Kirim email".
  - Aksesibilitas: `role="dialog"` `aria-modal="true"`, fokus pindah ke link pertama, Tab terkunci di dalam lembar, Esc menutup, fokus kembali ke tombol Menu, scroll halaman dihentikan (`lenis.stop()`), klik link menutup lembar lalu scroll ke section.
  - Animasi: lembar masuk dari atas 220 ms, tanpa animasi kalau `prefers-reduced-motion`.
- Di HP, navbar boleh bersembunyi saat scroll turun dan muncul lagi saat scroll naik (ambang 8 px), selalu tampil di 120 px teratas.

### 3.2 Hero

Desktop, 2 kolom (1,05 : 0,95), tinggi sekitar 720 px supaya judul Etalase sudah mengintip di layar 900 px:

```
Usaha Anda punya cara sendiri.            ┌───────────────────────┐
Aplikasinya yang ikut.                    │   foto Aldy           │
                                          │   (panel biru muda)   │
Saya bikin aplikasi dan website ...       │ ┌──────────────────┐  │
                                          │ │Aldy Alfarisy     │  │
[Tanya di WhatsApp]  Lihat contoh sistemnya │Bandung. Membangun│  │
Gratis ngobrol dulu. Kalau saya ...       │ └──────────────────┘  │
───────────────────────────────           └───────────────────────┘
7 sistem        Usaha F&B        Harga final
bisa Anda coba  pernah saya      tertulis sebelum DP
```

- H1 dua kalimat dalam satu warna Tinta (hapus warna beda per baris), 62 px, `text-wrap: balance`.
- Satu tombol utama biru "Tanya di WhatsApp" + satu tautan teks bergaris bawah "Lihat contoh sistemnya" (scroll ke Etalase). Hapus tautan "Lihat paket dan harga" dari hero (harga ada di navbar).
- Catatan kecil "Gratis ngobrol dulu. Kalau saya nggak bisa bantu, saya bilang."
- Tiga centang lama diganti baris fakta 3 kolom di bawah garis tipis: judul pendek tebal + keterangan. Gelar Undip pindah ke Tentang Saya (relevan di sana, kurang relevan di hero untuk pemilik usaha).
- Foto: panel 470 px tinggi, radius 28 px, latar gradasi Biru muda. Foto harus versi tanpa latar (cutout PNG atau WebP transparan) supaya tidak terlihat kotak putih di atas biru. Buat dari `public/portrait.webp` dengan alat hapus latar, jangan ubah wajah atau tubuh. Kartu putih kecil di kiri bawah panel: "Aldy Alfarisy" + "Bandung. Saya rancang dan uji sendiri setiap sistem."

HP:

- Foto besar disembunyikan. Di atas H1 ada baris kenalan: foto bulat 52 px + "Halo, saya Aldy." + "Pembuat aplikasi dan website untuk usaha, Bandung".
- H1 40 px, tombol WhatsApp lebar penuh, tautan "Lihat contoh sistemnya" di tengah, catatan, lalu fakta dalam 2 kolom.

### 3.3 Etalase (bagian paling penting)

Section gelap Malam, `id="work"` (pertahankan id supaya tautan lama tetap jalan), `data-nav-theme="dark"`.

Desktop:

```
Sistem yang sudah saya buat                                   Usaha Anda
Semuanya contoh sistem yang bisa Anda buka dan coba    [Semua][Toko & minimarket][Kafe, resto & F&B]
sekarang, langsung dari HP atau laptop.                [Klinik, spa & salon][Distributor & grosir]...

● Yang sering terjadi di toko online: pesanan masuk lewat DM, gampang tercecer.   (hanya saat usaha dipilih)

         ┌──────────────── bingkai browser 860 px ────────────────┐ ┌ intip ┐
         │ ● ● ●   ● kavana.aldyalfarisy.my.id    Bisa dicoba sekarang │ │ slide │
         │                                                        │ │ beri- │
         │                video 16:9 diputar otomatis              │ │ kutnya│
         │                                                        │ │       │
         └────────────────────────────────────────────────────────┘ └───────┘
         KAVANA                         ✓ Dari daftar akun ...     [Coba langsung]
         Toko online yang lengkap ...   ✓ Kode promo dihitung ...  [Baca ceritanya]

         (‹)  ━━━━ ──── ──── ──── ──── ──── ────   1 dari 7  (›)
```

Isi dan perilaku:

1. Satu proyek aktif di tengah, besar, di dalam bingkai browser: 3 titik, bilah alamat berisi domain demo asli (ambil dari `href` demo yang sudah ada) dengan titik hijau, dan label melayang "Bisa dicoba sekarang". Slide sebelum dan sesudah terlihat mengintip di kiri dan kanan (skala 0,84, opasitas 0,38). Ini mengembalikan rasa "slide kanan kiri" dari versi lama, tapi lebih besar dan lebih rapi.
2. Di bawah bingkai: nama proyek (Jost 30), `summary`, 2 poin pertama dari `metrics` dengan centang hijau, tombol putih "Coba langsung" (buka tab baru, ikon panah keluar kecil) dan tombol garis "Baca ceritanya".
3. Navigasi: tombol panah kiri kanan 44 px, 7 batang progres yang bisa diklik (`role="tablist"`, tiap batang `role="tab"` dengan `aria-label` nama proyek), teks "2 dari 7". Keyboard: panah kiri kanan saat fokus di area etalase. Geser (drag/swipe) di semua perangkat. Tidak ada putar otomatis antar slide.
4. Video: hanya slide aktif yang diputar, dan hanya saat Etalase terlihat minimal 40 persen. Slide lain `preload="none"` dan memakai poster. Pakai ulang aturan yang sudah ada: tidak diputar saat `prefers-reduced-motion` atau mode hemat data (tampilkan poster + tombol putar). Ganti slide: video lama berhenti dan kembali ke awal.
5. Pemilih "Usaha Anda" (menggantikan section Jenis Usaha dan chip filter):
   - Desktop: chip di kanan judul. HP: satu kotak pilihan (`<select>` asli bergaya, atau tombol yang membuka daftar) lebar penuh.
   - Memilih usaha tidak menghapus slide. Urutan slide diubah: proyek yang cocok (`segments.items[].projects`) pindah ke depan dan diberi label kecil "Cocok untuk usaha Anda" di pojok bingkai. Etalase lompat ke slide pertama.
   - Muncul satu baris "Yang sering terjadi di {usaha}: {situations[0]}" dengan titik kuning. Ambil dari `segments.items[].situations` yang sudah ada.
   - Pilihan disimpan ke `SegmentContext` (sudah ada) sehingga Pesan dalam 3 Langkah otomatis mulai di langkah 2 dengan tulisan "Usaha: {label} (ubah)" dan pesan WhatsApp memakai template usaha.
   - "Semua" mengembalikan urutan asli.
6. Kartu "Usaha Anda nggak ada di daftar?" tidak lagi jadi kartu. Ganti dengan satu baris di bawah navigasi etalase: "Usaha Anda nggak ada di daftar? Ceritakan cara kerjanya, nanti saya kasih gambaran sistemnya." + tautan "Tanya di WhatsApp".
7. Satu momen animasi halaman ada di sini: saat Etalase pertama kali terlihat, bingkai naik 24 px dan memudar masuk (500 ms, ease-out), lalu video mulai. Pergantian slide 450 ms. Semua mati saat `prefers-reduced-motion`.

HP (di bawah 760 px):

```
Sistem yang sudah saya buat
Semuanya contoh sistem ...
Usaha Anda
[ Brand & toko online      v ]
● Yang sering terjadi di toko online: ...
┌──────────────────────┐┌──
│ ● ● ● kavana.aldy... ││
│ video 16:9           ││ (intip kartu berikutnya 14 persen)
├──────────────────────┤│
│ KAVANA               ││
│ Toko online yang ... ││
│ ✓ ...  ✓ ...         ││
│ [ Coba langsung    ] ││
│ [ Baca ceritanya   ] ││
└──────────────────────┘└──
━━━━ ─── ─── ─── ─── ─── ───   1 dari 7
```

- Kartu 86 persen lebar layar, `scroll-snap` atau Embla, kartu berikutnya mengintip.
- Tombol panah disembunyikan, batang progres tetap (bisa diketuk).
- Video otomatis di HP mengikuti kartu aktif (logika `inViewId` yang sudah ada diganti "slide aktif + section terlihat").

Teknis yang disarankan: `embla-carousel-react` (sekitar 7 KB gzip) untuk geser, intip, dan event slide aktif. Boleh juga CSS `scroll-snap` murni kalau hasilnya sama mulus. Komponen baru di `src/sections/Etalase/` (Etalase.tsx, BrowserFrame.tsx, UsahaPicker.tsx, useActiveSlide.ts). Komponen mockup lama (`PosMockup`, `FashionMockup`, dan seterusnya di `Work.tsx`) diganti `BrowserFrame` yang menerima `src` video, poster, dan domain.

### 3.4 Laci "Baca ceritanya" (menggantikan modal)

- Desktop: laci dari kanan, lebar 560 px, tinggi penuh. HP: lembar dari bawah, tinggi 92 persen, ada pegangan untuk digeser turun.
- Isi berurutan: video besar proyek (diputar, poster sebagai cadangan), nama + `summary`, 3 blok cerita dengan judul biasa (bukan huruf kapital berwarna): "Yang sering terjadi", "Yang saya buat", "Setelah sistemnya jalan". Blok "Untuk yang penasaran" (detail teknis) tetap terlipat.
- Hapus "Kategori / Cocok untuk ..." di footer modal karena dobel dengan poin "Cocok untuk".
- Footer laci menempel di bawah: tombol "Coba langsung" dan tombol WhatsApp "Tanya soal sistem ini" dengan teks pesan berisi nama proyek dan penanda `(web-cerita-<id>)`.
- Aksesibilitas sama dengan lembar menu (dialog, fokus terkunci, Esc, fokus kembali).

### 3.5 Cara Kerja

- Desktop: 4 langkah horizontal, nomor besar 01 sampai 04 (di sini nomor memang urutan), garis penghubung tipis, judul + 2 kalimat. Teks per langkah dipendekkan maksimal 2 kalimat (kalimat yang ada sudah bagus, cukup potong).
- "Tiga hal yang saya pegang" tidak lagi kartu terpisah di kanan. Jadi satu baris 3 kolom di bawah langkah, tiap kolom ikon centang + judul tebal + 1 kalimat.
- HP: langkah vertikal dengan garis di kiri (seperti sekarang), janji di bawahnya.

### 3.6 Tentang Saya

- Latar Putih (beda tipis dari Kertas, memberi ritme).
- Kiri: judul "Saya pernah di posisi Anda." dalam satu warna, tanpa kata miring biru. Cerita dipendekkan jadi 3 paragraf pendek. Tanda tangan "Aldy Alfarisy" boleh tetap.
- Kanan: foto berbeda dari hero kalau Bos menyediakan (lihat bagian 8). Kalau belum ada, pakai crop setengah badan dari foto yang sama dengan panel Biru muda, jangan foto utuh yang sama persis.
- Bawah: garis waktu horizontal 4 titik: 2019 Buka dan jalankan usaha F&B sendiri. 2022 Lulus Sarjana Ekonomi, Universitas Diponegoro. 2023 Mulai mengerjakan analisis data dan dashboard untuk klien freelance (samakan dengan CV, bukan 2024). 2026 Mendirikan Sokara.
- Hapus tabel "Data Diri" (isinya sudah ada di garis waktu dan navbar). Lokasi Bandung cukup di kartu foto hero.

### 3.7 Harga

- Tetap 3 kartu. Kartu tengah (Aplikasi Usaha) tetap disorot.
- Maksimal 4 poin per kartu. Pilih 4 terpenting dari daftar yang ada, sisanya masuk tautan "Lihat semua yang termasuk" yang membuka daftar lengkap di kartu itu.
- Kotak "Yang menentukan harga aplikasi" dan "Cara bayar" digabung jadi satu baris di bawah kartu (`packages.payLine`) + tautan "Detail cara bayar" yang membuka isi lengkap kedua kotak (`payText`, `drivers`, `driversNote`) sebagai disclosure. Isi kebijakan tidak berubah.
- Program klien pertama jadi pita tipis: judul + satu kalimat pertama + tombol "Tanya program ini". Sisa teks tampil saat pita dibuka (disclosure). Tidak ada angka potongan, tidak ada jumlah slot, sama seperti sekarang.

### 3.8 Tanya Jawab

- Desktop 2 kolom: kiri judul "Pertanyaan yang sering muncul" + kalimat "Pertanyaan Anda nggak ada? Tanya langsung." + tombol garis WhatsApp (menempel saat scroll). Kanan: akordeon.
- Tampilkan 6 pertanyaan dulu (urutan: Berapa biayanya, Bayarnya gimana, Berapa lama jadinya, Kalau sistemnya bermasalah, Kerja sendirian dan pakai AI, Data usaha saya nanti punya siapa). Tombol "Lihat semua pertanyaan (12)" membuka sisanya. Judul grup kecil (Harga dan pembayaran, dan seterusnya) cukup teks biasa tebal, bukan huruf kapital mono.

### 3.9 Mulai (gabungan Pesan dalam 3 Langkah + Kontak)

- Section gelap Malam, `id="pesan"` (pertahankan), tambahkan anchor `id="contact"` di dalamnya supaya tautan lama tetap jalan.
- Desktop 2 kolom: kiri judul "Apa satu hal yang paling bikin capek di bisnis Anda?" + paragraf pendek + "Lebih nyaman lewat email? aldyalfarisy24@gmail.com". Kanan: kartu Pesan dalam 3 Langkah (komponen `OrderFlow` yang ada) dengan latar Putih.
- Kalau usaha sudah dipilih di Etalase, kartu langsung mulai di langkah 2.
- HP: judul, kartu, lalu email.

### 3.10 Footer

- Latar Malam (menyambung dari Mulai). Tiga kolom desktop: brand + satu kalimat, link section, kontak + ikon YouTube dan LinkedIn + "Akun sosial lain menyusul.". Baris bawah: hak cipta.
- Siapkan slot ikon TikTok, Instagram, WA Channel yang aktif hanya kalau URL diisi di satu konstanta (`SOCIAL_LINKS`), supaya nanti tinggal isi URL.

### 3.11 Elemen mengambang

- Hapus `SideNav` dan `global-mouse-glow`.
- Tombol WhatsApp melayang: hanya di bawah 1024 px. Berbentuk lingkaran 56 px ikon saja (`aria-label="Tanya di WhatsApp"`), hijau WhatsApp. Muncul setelah tombol WhatsApp hero keluar layar, hilang saat section Mulai terlihat (di sana sudah ada ajakan), tidak muncul saat lembar menu atau laci cerita terbuka. Beri `padding-bottom` 88 px pada konten terakhir tiap section di HP supaya tidak menutupi tombol.
- Tombol kembali ke atas: hanya desktop, muncul setelah 2 layar.

## 4. Teks baru atau berubah (masukkan ke `content.ts`)

| Kunci (usulan) | ID | EN |
|---|---|---|
| `nav.links` | Contoh sistem, Cara kerja, Tentang saya, Harga, Tanya jawab | Sample systems, How it works, About me, Pricing, FAQ |
| `nav.brandSub` | Sokara, aplikasi untuk usaha | Sokara, apps for businesses |
| `nav.menu` / `nav.close` | Menu / Tutup | Menu / Close |
| `nav.menuHints` | 7 bisa dicoba, 4 langkah, (kosong), mulai Rp 499.000, (kosong) | 7 to try, 4 steps, (empty), from Rp 499,000, (empty) |
| `nav.language` | Bahasa | Language |
| `nav.email` | Kirim email | Send an email |
| `hero.ctaSecondary` | Lihat contoh sistemnya | See the sample systems |
| `hero.reassurance` | Gratis ngobrol dulu. Kalau saya nggak bisa bantu, saya bilang. | Talking first is free. If I can't help, I'll say so. |
| `hero.facts` | 7 sistem / bisa Anda coba sendiri; Usaha F&B / pernah saya jalankan; Harga final / tertulis sebelum DP | 7 systems / you can try yourself; An F&B business / I used to run; Final price / in writing before the deposit |
| `hero.hello` (HP) | Halo, saya Aldy. / Pembuat aplikasi dan website untuk usaha, Bandung | Hi, I'm Aldy. / I build apps and websites for businesses, Bandung |
| `hero.photoCaption` | Aldy Alfarisy / Bandung. Saya rancang dan uji sendiri setiap sistem. | Aldy Alfarisy / Bandung. I design and test every system myself. |
| `work.subtitle` | Semuanya contoh sistem yang bisa Anda buka dan coba sekarang, langsung dari HP atau laptop. | These are all sample systems you can open and try right now, on your phone or laptop. |
| `work.usahaLabel` | Usaha Anda | Your business |
| `work.situationPrefix` | Yang sering terjadi di {usaha}: | What often happens in {usaha}: |
| `work.matchBadge` | Cocok untuk usaha Anda | A fit for your business |
| `work.liveBadge` | Bisa dicoba sekarang | Try it now |
| `work.counter` | {n} dari {total} | {n} of {total} |
| `work.prev` / `work.next` | Sebelumnya / Berikutnya | Previous / Next |
| `work.notListed` | Usaha Anda nggak ada di daftar? Ceritakan cara kerjanya, nanti saya kasih gambaran sistemnya. | Business not on the list? Tell me how it runs and I'll sketch the system for you. |
| `work.modal.askThis` | Tanya soal sistem ini | Ask about this system |
| `work.modal.waText` | Halo Aldy, saya lihat contoh {nama} di web Anda. Saya mau tanya untuk usaha saya. (web-cerita-{id}) | Hi Aldy, I saw the {nama} sample on your website. I'd like to ask about it for my business. (web-story-{id}) |
| `packages.seeAll` | Lihat semua yang termasuk | See everything included |
| `packages.payLine` | Cara bayar: DP baru diminta setelah gambaran solusi dan harga final disepakati. Kalau berhenti di tengah jalan, bagian yang belum dikerjakan dikembalikan. | Payment: the deposit is only requested after the proposed solution and final price are agreed. If you stop midway, the unfinished part is refunded. |
| `packages.payDetail` | Detail cara bayar | Payment details |
| `faq.ask` | Pertanyaan Anda nggak ada? Tanya langsung. | Don't see your question? Just ask. |
| `faq.showAll` | Lihat semua pertanyaan ({n}) | See all questions ({n}) |
| `about.timeline[2023]` | Mulai mengerjakan analisis data dan dashboard untuk klien freelance | Started doing data analysis and dashboards for freelance clients |
| `orderFlow.usahaPicked` | Usaha: {label} (ubah) | Business: {label} (change) |

Teks lain dipakai ulang apa adanya. Label yang dihapus (eyebrow huruf kapital, `filterLabel`, `filterAll`, `filterShowing`, `filterChange`, `showAll`, `sidenav`, `ctaCard`, isi section Segments selain `items`) boleh dihapus dari kedua bahasa sekaligus.

## 5. Teknis

### 5.1 File

- Baru: `src/sections/Etalase/*`, `src/components/StoryDrawer.tsx`, `src/components/MobileMenu.tsx`, `src/hooks/useActiveSection.ts`, `src/hooks/useNavTheme.ts`.
- Diubah: `Navigation.tsx`, `IntroHero.tsx`, `Process.tsx`, `About.tsx`, `Packages.tsx`, `FAQ.tsx`, `OrderFlow.tsx`, `Footer.tsx`, `FloatingWhatsApp.tsx`, `App.tsx`, `App.css`, `index.css`, `content.ts`.
- Dihapus: `SideNav.tsx`, `Segments.tsx` (setelah logika pindah), `Contact.tsx` (digabung ke Mulai), `useMouseGlow.ts`, mockup lama di `Work.tsx` (file `Work.tsx` boleh diganti seluruhnya oleh Etalase).

### 5.2 Aset (bagian Antigravity yang sudah tertunda, sekarang wajib untuk Etalase)

- 7 video demo 1280x720, 8 sampai 10 detik, tanpa suara: mp4 (H.264) dan webm (VP9), masing masing maksimal 600 KB. Rekam dari demo asli di layar 1280x720 (bukan diperbesar dari 640x360).
- Poster tiap video 1280x720 WebP, maksimal 60 KB, frame yang paling jelas memperlihatkan fungsi utama.
- `Sokara-Kavana.mp4` sekarang 2,5 MB, kompres ulang.
- Demo POS memakai Rupiah (poster dan video sekarang menampilkan dolar).
- Foto Aldy versi tanpa latar untuk hero, dan crop setengah badan untuk Tentang Saya.

### 5.3 Anggaran performa

- JS awal (gzip) maksimal 170 KB. Etalase boleh lazy, tapi bingkai pertama dan posternya harus sudah ada di HTML awal supaya tidak ada pergeseran layout.
- LCP HP di bawah 2,5 detik (profil 4G), CLS di bawah 0,05, tidak ada video yang diunduh sebelum Etalase terlihat.

### 5.4 Analitik

Tetap: `wa_click`, `demo_open`, `story_open`, `segment_select`, `package_select`, `order_step`, `email_click`.
Ubah `location`: `segment_select` dari `work_filter` dan section Segments menjadi `etalase`. `demo_open` dari `card` menjadi `etalase`, dari `modal` menjadi `drawer`.
Baru: `slide_change` dengan `{ project, method: 'arrow' | 'swipe' | 'tab' | 'keyboard' }`, `menu_open`. Hapus `hero_price_link` (tautan dihapus).
Ingat: event kustom hanya tercatat di Vercel paket Pro. Kode tetap dipasang.

## 6. Tes dan kriteria selesai

Perbarui `tests/smoke.cjs` dan `tests/orderflow.cjs` untuk struktur baru. Wajib ada pemeriksaan:

1. Navbar desktop: 5 link, link aktif berganti saat scroll ke tiap section. Tidak ada link "Kontak".
2. HP 390 px: tombol Menu ada, lembar terbuka, Tab terkunci, Esc menutup, fokus kembali, klik link menutup dan scroll ke section.
3. Etalase: 7 slide, panah dan batang progres berganti slide, keyboard kiri kanan jalan, hanya satu video diputar, tidak ada video diputar saat gerak dikurangi.
4. Memilih usaha: urutan slide berubah, label "Cocok untuk usaha Anda" muncul di slide yang benar, baris situasi muncul, Pesan dalam 3 Langkah mulai di langkah 2, pesan WhatsApp berisi usaha.
5. Laci cerita: terbuka, video ada, tautan WhatsApp berisi `(web-cerita-<id>)`, Esc menutup.
6. "Usaha Anda yang mana?" hanya muncul di satu tempat (Etalase). Pesan dalam 3 Langkah hanya menanyakannya kalau belum dipilih.
7. Tidak ada `SideNav`, tidak ada eyebrow huruf kapital mono, tidak ada tabel Data Diri.
8. Tombol WhatsApp melayang tidak tampil di desktop, tidak tampil saat section Mulai terlihat.
9. Semua string tampil benar di ID dan EN, bahasa halaman sesuai.
10. Axe 0 pelanggaran desktop dan HP. CLS 0. Tidak ada scroll horizontal di 360 px.

Setelah selesai, laporkan jumlah tes yang lulus ke Bos. CV 2026 menulis "68 dari 68 tes end-to-end lulus". Jumlah tes akan berubah, jadi angka di CV perlu disesuaikan dengan hasil baru.

Pemeriksaan visual: ambil screenshot desktop 1440, tablet 900, HP 390 untuk setiap section (ID), bandingkan dengan mockup di `docs/rombak-ui/`. Simpan di `docs/rombak-ui/hasil/`.

## 7. Urutan kerja

| Fase | Isi | Selesai kalau |
|---|---|---|
| A | Token warna dan huruf, hapus SideNav, mouse glow, eyebrow mono, aksen miring | Build bersih, tampilan lama masih jalan dengan token baru |
| B | Navbar baru + lembar menu HP + varian gelap + section aktif | Tes navbar 1 dan 2 lulus |
| C | Etalase + pemilih usaha + laci cerita, hapus Segments dan Work lama | Tes 3 sampai 6 lulus, video hanya satu |
| D | Hero, Cara Kerja, Tentang Saya, Harga, Tanya Jawab, Mulai, Footer, tombol melayang | Tes 7 sampai 10 lulus |
| E | Aset 1280x720, foto cutout, kompres Kavana, POS Rupiah | Semua video maksimal 600 KB, poster tajam |
| F | Tes lengkap, axe, performa, screenshot hasil, catatan di `ANTIGRAVITY_HANDOFF.md` bagian 10 | Semua kriteria di bagian 6 terpenuhi |

Kirim screenshot hasil fase B dan C ke Bos sebelum lanjut ke D, karena dua bagian itu yang paling menentukan rasa web.

## 8. Keputusan Bos (dipakai default dulu kalau belum dijawab)

| # | Pertanyaan | Default |
|---|---|---|
| 1 | Nama di navbar | "Aldy Alfarisy" dengan baris kecil "Sokara, aplikasi untuk usaha" (sesuai arahan Kit Peluncuran: orang beli dari orang, Sokara ikut menempel) |
| 2 | Hero kanan | Foto Aldy di panel biru (bukan layar demo), karena layar demo sudah jadi pusat Etalase tepat di bawahnya |
| 3 | Etalase gelap atau terang | Gelap |
| 4 | Foto kedua untuk Tentang Saya | Pakai crop dari foto yang ada sampai Bos mengirim foto lain |
| 5 | FAQ | 6 tampil, sisanya di balik tombol |
