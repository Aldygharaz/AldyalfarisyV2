# Audit Putaran 4 dan Rencana Putaran 5: Menuju Portofolio Kelas Dunia

Dibuat: 9 Oktober 2026 malam, oleh Claude, untuk dikerjakan Antigravity.
Pemilik: Aldy Alfarisy ("Bos").
Dasar audit: branch `revamp/ui-etalase` setelah commit fase F, dijalankan ulang di ruang kerja Claude (build, lint, 68 tes smoke, 14 tes alur pesan, axe, performa) dan diperiksa di desktop 1440, tablet 900, dan HP 390.
Bukti gambar: `docs/audit-putaran-4/` (nomor file sama dengan nomor temuan di bawah).
Dokumen sebelumnya yang tetap berlaku: `docs/PLAN_ROMBAK_UI.md` (spesifikasi Etalase), `docs/COBA_2_MENIT_SPEC.md`, aturan copy di `info.md`.

## Aturan kerja (wajib, tambahan dari putaran sebelumnya)

1. Lanjutkan di branch `revamp/ui-etalase`. Lokal saja. Tanpa push, tanpa deploy, tanpa sentuh `main`.
2. Commit per fase, format `[area] deskripsi singkat` sesuai `AGENTS.md`.
3. **Laporan harus sesuai kenyataan.** Tulis "belum" untuk yang belum dikerjakan. Laporan putaran 4 memuat beberapa klaim yang tidak sesuai (lihat bagian 2). Claude akan memeriksa ulang setiap klaim sebelum Bos melihat hasilnya.
4. Jangan mengarang angka, testimoni, nama klien, atau hasil. Kalau sebuah bagian butuh data dari Bos, pasang tempatnya, sembunyikan sampai datanya ada, dan catat di bagian 9.
5. Semua teks lewat `src/locales/content.ts`, ID dan EN identik bentuknya. Tanpa emoji, tanpa em dash atau en dash, sapaan "Anda" dan "saya".

## 1. Ringkasan penilaian

Putaran 4 berhasil di struktur. Navbar 5 menu, menu layar penuh di HP, Etalase satu proyek besar, urutan halaman baru, dan halaman jauh lebih pendek (desktop 11.161 px menjadi 6.815 px). Build, lint, dan semua tes yang ada lulus. Arahnya sudah benar.

Tapi web ini belum bisa dirilis, dan masih jauh dari kelas dunia, karena tiga hal:

1. **Ada bug yang langsung merusak kepercayaan.** Wajah Bos terpotong di hero dan di Tentang Saya. Setelah memilih jenis usaha, Etalase menampilkan alamat HRMS tapi videonya video kasir.
2. **Bukti visualnya masih lemah.** Video demo masih 640x360, sebagian berupa render tablet 3D (bukan rekaman layar asli), dan masih memakai dolar. Di dalam bingkai browser, ini justru terlihat palsu.
3. **Isinya belum cukup dalam untuk meyakinkan pemilik usaha yang belum kenal Bos.** Belum ada bukti proses (contoh rancangan), belum jelas apa yang diterima klien, belum ada cerita proyek yang mendalam, dan belum ada suara Bos sendiri.

| Area | Status sekarang | Target putaran 5 |
|---|---|---|
| Struktur dan alur | Baik | Dipertahankan |
| Bug tampilan dan interaksi | 10 bug P0 | 0 |
| Aset demo dan foto | Buram, palsu di bingkai, wajah terpotong | Rekaman layar asli 1280x720, foto potong latar asli |
| Kerapian visual | Footer, laci cerita, FAQ, tablet belum rapi | Konsisten di 3 ukuran layar |
| Isi (bukti dan penawaran) | Cukup, masih umum | Ada bukti proses, daftar yang diterima, satu studi kasus mendalam, Coba 2 menit |
| Aksesibilitas | 1 pelanggaran kritis, 1 sedang | 0 |
| Performa HP (CPU 4x lebih lambat) | LCP 2,98 detik | Di bawah 2,5 detik |

## 2. Klaim laporan putaran 4 yang tidak sesuai kenyataan

Perbaiki laporannya di `ANTIGRAVITY_HANDOFF.md` bagian 10.1 sekalian saat mengerjakan putaran ini.

| Klaim di laporan | Kenyataan |
|---|---|
| Token warna `--kertas: #FBFBF9`, `--tinta: #1A1A18`, dan seterusnya | Kode memakai nilai plan (`#F5F7FB`, `#0F1B2D`). Kodenya benar, laporannya salah. |
| Foto cutout (`public/portrait-cutout.webp`) | File itu bukan potongan latar: mode RGB tanpa transparansi, isinya foto asli. File ini juga tidak dipakai di mana pun. Hero dan Tentang Saya memakai `portrait.webp` dengan trik `mix-blend-mode`. |
| Fase E (aset) selesai | Semua video dan poster tidak berubah. `Sokara-Kavana.mp4` masih 2,5 MB, poster masih 640x360, POS masih dolar. |
| `tests/orderflow.cjs` diperbarui | File tidak berubah sejak 4 Oktober. |
| Tes baru sesuai plan bagian 6 | Kebanyakan tes plan belum ada: navbar aktif, fokus menu, kecocokan video dengan domain, navbar gelap, tombol melayang. Bug nomor 3 dan 4 di bawah lolos karena tes ini tidak ada. |
| Font mono dan Playfair dihapus | JetBrains Mono dan Playfair masih di-import di `main.tsx`. JetBrains Mono ikut diunduh di awal (39 KB). |

## 3. Fase 1: bug P0 (kerjakan pertama, semuanya wajib)

| # | Bug | Penyebab | Perbaikan | Selesai kalau |
|---|---|---|---|---|
| 1 | Wajah terpotong di hero (`01-hero-wajah-terpotong.png`) | Atribut `width="681"` di `<img>` dibatasi `max-width: 100%` (preflight Tailwind) menjadi 524 px, sementara CSS memaksa tinggi 560 px dengan `object-fit: cover`. Foto 681x1024 jadi diperbesar lalu dipotong di tengah, ditambah `bottom: -40px`, sehingga kepala hilang. Terukur: gambar 524x560 di panel 470 px. | Pakai foto potong latar asli (lihat Fase 2), tinggi gambar maksimal 108 persen tinggi panel, `width: auto`, rata bawah, kepala berada di sekitar 12 sampai 18 persen dari atas panel. Hapus `mix-blend-mode` dan mask. | Mata dan seluruh kepala terlihat di 1440, 1280, dan 1024 px. Tambahkan tes: bagian atas gambar berada di dalam panel. |
| 2 | Wajah terpotong di Tentang Saya (`02-tentang-wajah-terpotong.png`) | Sama seperti nomor 1 (terukur 464x480 dengan `object-fit: cover`), dan fotonya sama persis dengan hero. | Pakai foto kedua dari Bos. Kalau belum ada, pakai potongan setengah badan dari foto yang sama dengan wajah terlihat jelas, bukan foto utuh yang sama. | Wajah terlihat, dan gambar di hero dan Tentang Saya tidak identik. |
| 3 | Video salah setelah pilih jenis usaha (`03-etalase-video-salah.png`) | `<video>` di `BrowserFrame.tsx` hanya mengganti `<source>` tanpa `load()` dan tanpa `key`, jadi browser tetap memutar video lama. | Beri `key={project.id}` pada `BrowserFrame` (atau pada `<video>`), atau panggil `video.load()` saat sumber berubah. | Tes baru: setelah pilih tiap jenis usaha, nama file video yang diputar cocok dengan domain di bilah alamat. |
| 4 | Navbar tidak pernah berubah gelap (`05-...png`) | `useNavTheme` memakai `document.elementFromPoint(x, 40)`, yang selalu mengenai navbar itu sendiri. | Pakai `document.elementsFromPoint` lalu lewati elemen di dalam `header#nav`, atau beri navbar `pointer-events: none` sementara saat cek, atau pakai IntersectionObserver pada section `[data-nav-theme="dark"]` dengan `rootMargin` setinggi navbar. | Tes: navbar punya kelas atau atribut gelap saat Etalase, Mulai, atau footer berada di bawah navbar. |
| 5 | Menu aktif salah (`09-navbar-aktif-salah-di-hero.png`) | `useActiveSection` tidak mengosongkan nilai saat tidak ada section yang cocok, dan section `pesan` tidak ada di daftar sehingga "Contoh sistem" menyala di bagian Mulai. | Kosongkan nilai aktif saat di hero. Saat di Mulai atau footer, tidak ada menu yang menyala. | Tes: di posisi paling atas tidak ada `aria-current`. Di tiap section, menu yang menyala sesuai. |
| 6 | Section Mulai tidak selebar layar (`05-...png`) | `#pesan` memakai kelas `.section` yang punya `max-width: var(--maxw)` (1240 px), jadi latar gelapnya ikut terbatas dan di 1440 ada pita terang 100 px di kiri dan kanan. | Latar di elemen `section` penuh lebar, konten di dalam pembungkus 1240 px. | Tidak ada pita terang di 1440 dan 1920 px. |
| 7 | Axe kritis: `role="radio"` dengan `aria-pressed` di chip jenis usaha | ARIA tidak cocok. | Pakai `aria-checked` untuk `role="radio"`, plus panah kiri kanan berpindah pilihan (pola radiogroup), atau ganti jadi tombol biasa dengan `aria-pressed` tanpa `role`. Judul kolom footer jangan pakai tingkat heading yang melompat. | Axe 0 pelanggaran di desktop dan HP. |
| 8 | Tombol "Coba langsung" patah jadi 2 baris di HP (`07-...png`) | Lebar tombol terlalu sempit. | Di HP, dua tombol jadi bertumpuk lebar penuh, atau "Coba langsung" lebar penuh dan "Baca ceritanya" jadi tautan teks di bawahnya. `white-space: nowrap`. | Tidak ada label tombol yang patah di 360 sampai 430 px. |
| 9 | Tombol WhatsApp melayang menutupi teks dan tombol (`07-...png`) | Tidak ada ruang aman di bawah konten. | Sembunyikan saat tombol utama Etalase, kartu paket, atau tombol FAQ ada di 96 px terbawah layar. Tambah `padding-bottom: 88px` di blok terakhir tiap section di HP. | Tes: di setiap posisi scroll HP, kotak tombol melayang tidak menumpuk dengan tombol atau tautan lain. |
| 10 | Laci cerita: media hanya pita 65 px di desktop, kosong di HP (`04-...png`, `08-...png`) | Tinggi kotak media tidak diberi rasio. | Kotak media `aspect-ratio: 16/9`, lebar penuh, video diputar (poster sebagai cadangan), muncul di desktop dan HP. | Media laci minimal 300 px tinggi di desktop dan terlihat di HP. |

Bug kecil yang dikerjakan di fase yang sama:

- `OrderFlow`: teks "Usaha: Klinik, spa & salon (ubah)" plus tautan "Ubah" membuat kata ubah muncul dua kali. Hapus "(ubah)" dari `orderFlow.usahaPicked` di ID dan EN.
- Chip jenis usaha di desktop 1440 tumpah jadi 3 baris saat label terpanjang. Pindahkan chip ke satu baris penuh di bawah judul Etalase dengan geser horizontal (tanpa scrollbar terlihat, ada bayangan pudar di ujung kanan).
- Foto bulat di baris kenalan HP menampilkan seluruh badan. Potong ke kepala dan bahu.
- Hapus kode mati: `sections/Work.tsx`, `sections/Segments.tsx`, `sections/Contact.tsx`, `components/SideNav.tsx`, `hooks/useMouseGlow.ts`, `hooks/useScrollReveal.ts` kalau tidak dipakai, serta string `sidenav`, `work.filter*`, `work.ctaCard`, `work.showAll`, `about.timelineHeading` (berhuruf kapital) di kedua bahasa.

## 4. Fase 2: aset (pengungkit kualitas terbesar)

Etalase adalah momen utama web ini. Kalau isinya buram atau terlihat palsu, seluruh halaman ikut terasa murah. Aset harus asli, tajam, dan berbahasa Indonesia.

### 4.1 Rekaman layar 7 demo

- Rekam layar demo asli di browser, bukan render 3D atau mockup tablet. Ini konten untuk bingkai browser, jadi yang direkam adalah isi tab browser saja (tanpa bilah alamat, tanpa taskbar).
- Ukuran tangkapan 1440x900 (16:10) lalu ekspor 1280x800, atau tangkapan 1280x720 (16:9). Pilih satu dan samakan untuk ketujuh demo. Sesuaikan rasio bingkai di `BrowserFrame` dengan pilihan itu.
- Durasi 8 sampai 12 detik, putar ulang mulus (frame terakhir mirip frame pertama), tanpa suara, kursor terlihat, gerakan pelan dan sengaja.
- Data contoh: nama produk, nama orang, dan alamat Indonesia. Uang dalam Rupiah bertitik (`Rp 18.000`). Tidak ada dolar di mana pun. Ini artinya demo POS harus diubah dulu ke Rupiah sebelum direkam.
- Isi rekaman mengikuti momen solusi di `COBA_2_MENIT_SPEC.md`. Contoh: POS menampilkan transaksi saat internet putus. HRMS menampilkan peringatan kelelahan. Accounting menampilkan jurnal yang ditolak karena tidak seimbang. Sanctuary menampilkan booking yang ditolak karena bentrok.
- Ekspor mp4 (H.264, `-movflags +faststart`) dan webm (VP9), masing masing maksimal 600 KB. Kalau melebihi, turunkan bitrate, jangan turunkan resolusi.
- Poster: frame paling jelas, WebP maksimal 60 KB, ukuran sama dengan video.
- Simpan sumber rekaman asli di luar `public/` (misal `_aset-sumber/`, masuk `.gitignore`).

### 4.2 Tangkapan layar untuk studi kasus

Untuk tiap demo, ambil 3 tangkapan layar diam (WebP 1440 px lebar, maksimal 120 KB) yang menunjukkan: layar utama, momen solusi, dan satu detail yang menunjukkan ketelitian. Dipakai di laci cerita (Fase 4.4).

### 4.3 Foto Bos

- Hero: foto dengan latar benar benar transparan (PNG atau WebP dengan saluran alfa), dibuat dari `portrait.webp` memakai alat hapus latar. Jangan mengubah wajah, badan, atau pakaian. Cek tepi rambut dan kacamata.
- Tentang Saya: foto kedua yang berbeda. Minta ke Bos (lihat bagian 9). Sampai ada, pakai potongan setengah badan dari foto yang sama.
- Gambar bagikan (`og-image.jpg`): perbarui agar memakai tampilan baru (judul hero + foto potong latar + satu tangkapan Etalase), 1200x630, maksimal 120 KB.

## 5. Fase 3: kerapian visual kelas dunia

Patokan: setiap layar terlihat sengaja dirancang, tidak ada bagian yang terasa seperti template. Satu momen besar (Etalase), sisanya tenang dan presisi.

### 5.1 Navbar

- Varian gelap aktif di section gelap (bug 4).
- Sekarang ada dua garis progres: `.scroll-progress` di tepi atas layar (dari `App.tsx`) dan `.nav-bottom-progress` di bawah navbar yang hanya selebar kontainer (mulai x 100 px). Hapus `.scroll-progress`, lalu buat garis di bawah navbar selebar layar.
- Pil menu aktif: transisi geser 200 ms antar menu (satu elemen penanda yang berpindah posisi), bukan muncul dan hilang. Tanpa animasi saat gerak dikurangi.

### 5.2 Hero

- Foto potong latar asli (Fase 2), kepala terlihat, kartu keterangan menempel di kiri bawah.
- Tablet (768 sampai 1023 px): hero sekarang satu kolom dengan ruang kosong besar. Tampilkan foto ukuran sedang di kanan judul (2 kolom 1,2 : 0,8) atau di bawah tombol dengan tinggi 360 px.
- Baris fakta: angka dan judul memakai Jost 600 dengan `font-variant-numeric: tabular-nums`.

### 5.3 Etalase

- Chip jenis usaha satu baris (lihat bagian 3).
- HP: kartu 86 persen lebar dengan kartu berikutnya mengintip 10 sampai 14 persen, geser memakai `scroll-snap` (bukan hanya `touchstart`/`touchend`). Sekarang tidak ada tanda bahwa kartu bisa digeser.
- Tombol "Coba langsung" diganti "Coba 2 menit" untuk demo yang sudah punya panduan (Fase 4.5). Demo lain tetap "Coba langsung".
- Animasi masuk satu kali saat Etalase pertama terlihat (sudah ada di plan). Pergantian slide 400 sampai 450 ms dengan video lama memudar dan video baru masuk.

### 5.4 Laci cerita

- Hapus kotak berwarna merah, biru, hijau. Ganti dengan judul biasa (Jost 600, 17 px) dan paragraf, dipisah garis tipis. Kotak warna terlihat seperti template dan membuat isi terasa seperti peringatan.
- Urutan: media 16:9 (bug 10), nama + ringkasan, galeri 3 tangkapan layar dengan keterangan satu kalimat (Fase 4.4), lalu "Yang sering terjadi", "Yang saya buat", "Setelah sistemnya jalan", "Cocok untuk", lalu "Untuk yang penasaran" terlipat.
- Footer laci menempel: "Coba 2 menit" atau "Coba langsung" + "Tanya soal sistem ini".

### 5.5 Cara Kerja, Tentang Saya, Harga, Tanya Jawab

- Cara Kerja: tambahkan gambar kecil (thumbnail 4:3) di langkah 2 sebagai bukti proses (Fase 4.2). Langkah lain tanpa gambar.
- Tentang Saya: garis waktu sekarang hanya teks. Beri garis horizontal tipis yang menghubungkan 4 titik bulat, tahun di atas titik. Di HP vertikal.
- Harga: kartu tengah punya ruang kosong besar di bawah daftar. Samakan tinggi isi dengan meletakkan tombol di bawah kartu (`margin-top: auto`) dan tambahkan blok "Yang Anda terima" (Fase 4.3) di bawah ketiga kartu.
- Tanya Jawab: judul grup ("HARGA DAN PEMBAYARAN") masih huruf kapital mono. Ganti ke teks biasa Inter 600 14 px warna Abu.

### 5.6 Footer

Sekarang kolomnya rata tengah tidak konsisten, logo dan teks tidak sejajar, dan versi HP setinggi 886 px.

- Desktop: 3 kolom rata kiri sejajar atas. Kolom 1 logo + nama + satu kalimat. Kolom 2 "Menu" berisi 5 link section (tanpa "Mulai"). Kolom 3 "Kontak" berisi WhatsApp, email, ikon YouTube dan LinkedIn, lalu "Akun sosial lain menyusul.". Baris bawah: hak cipta kiri, "Bandung, Indonesia" kanan.
- HP: kolom 1 penuh, kolom 2 dan 3 berdampingan, link berjarak 12 px (target sentuh tetap 44 px lewat padding). Target tinggi footer HP maksimal sekitar 480 px.
- Judul kolom pakai `p` dengan gaya, bukan heading, atau heading yang urutannya benar.

### 5.7 Huruf dan detail

- Hapus import JetBrains Mono dan Playfair di `main.tsx`. Bilah alamat di bingkai browser pakai `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` (font sistem, tanpa unduhan).
- Satu skala jarak antar section: 120 px desktop, 88 px tablet, 72 px HP.
- Semua tombol dan tautan punya keadaan hover, fokus (garis biru 2 px dengan jarak 3 px), dan tekan yang jelas.

## 6. Fase 4: isi (yang membuat pemilik usaha yakin)

Prinsip: tunjukkan, jangan cuma bilang. Setiap klaim di web harus punya bukti yang bisa dilihat atau dicoba.

### 6.1 Bagian baru setelah Etalase: "Yang saya perhatikan saat membangun sistem"

Strip 3 kolom di section Etalase (di bawah navigasi slide) atau section pendek terang setelahnya. Setiap poin punya tautan "Lihat di:" yang memindahkan Etalase ke slide demo terkait. Klaimnya diambil dari isi demo yang sudah ada, bukan klaim baru.

| Judul ID | Isi ID | Lihat di | Judul EN | Isi EN |
|---|---|---|---|---|
| Tetap jalan saat internet putus | Kasir tetap bisa transaksi, jadwal karyawan dan jawaban ujian tidak hilang saat koneksi putus di tengah jalan. | POS EVO, HRMS, LMS | Keeps working when the internet drops | The register keeps taking sales, and staff schedules and exam answers are not lost when the connection drops midway. |
| Angka uang dihitung teliti | Hitungan rupiah, diskon, dan kode promo dihitung dengan cara yang tidak membulatkan sembarangan. | Accounting, KAVANA | Money is calculated carefully | Rupiah amounts, discounts, and promo codes are calculated without careless rounding. |
| Salah input dicegah sebelum terjadi | Catatan yang tidak seimbang ditolak, jadwal yang bentrok dicegah, nominal besar diisi lewat tombol cepat. | Accounting, Sanctuary, CRM | Input mistakes are stopped early | Unbalanced entries are rejected, clashing bookings are blocked, and large amounts are filled with quick buttons. |

Judul section: "Yang saya perhatikan saat membangun sistem" / "What I pay attention to when building a system".

### 6.2 Bukti proses di Cara Kerja

Langkah 2 berjanji "Anda lihat dulu gambaran tampilan dan alurnya". Tunjukkan contohnya:

- Buat satu rancangan sederhana (wireframe abu abu, bukan desain jadi) untuk contoh website `public/contoh/kedai-kopi/`, lalu tampilkan berdampingan: "Contoh rancangan" dan "Hasil jadi" (tangkapan dari halaman kedai kopi). Ini contoh proses, jadi beri label "Contoh" yang jelas.
- Thumbnail di langkah 2 membuka gambar besar (lightbox sederhana dengan `dialog`).
- Teks ID: "Contoh rancangan dan hasil jadi untuk website kedai kopi." EN: "A sample draft and the finished result for a coffee shop website."

### 6.3 "Yang Anda terima" di bagian Harga

Satu blok di bawah 3 kartu paket, daftar 2 kolom dengan ikon centang. Semua poin sudah jadi kebijakan yang dikonfirmasi Bos.

| ID | EN |
|---|---|
| Sistem yang sudah dipasang dan dicoba bersama tim Anda | A system that is installed and tested together with your team |
| Pelatihan untuk tim Anda | Training for your team |
| Pendampingan 30 hari setelah berjalan, tanpa biaya tambahan | 30 days of support after launch, at no extra cost |
| Kode, akun hosting, dan domain diserahkan ke Anda setelah pelunasan | Code, hosting account, and domain handed over to you after full payment |
| Catatan tertulis cara pakai dan cara sistemnya bekerja | Written notes on how to use the system and how it works |
| Balasan biasanya dalam satu hari kerja | Replies usually within one working day |

Judul: "Yang Anda terima" / "What you get".

### 6.4 Satu studi kasus mendalam di laci cerita

Pilih Sokara POS EVO sebagai studi kasus utama (paling dekat ke pemilik usaha kecil). Di lacinya, tambahkan galeri 3 tangkapan layar (Fase 4.2) dengan keterangan:

1. Layar kasir: "Layar kasir dibuat supaya transaksi bisa selesai dalam beberapa ketukan."
2. Saat internet putus: "Saat internet putus, transaksi tetap tercatat dan dikirim ulang setelah koneksi kembali." (pastikan perilaku ini memang ada di demo sebelum ditulis)
3. Stok kurang: "Kalau stok kurang, ada tombol satu klik untuk membetulkannya tanpa keluar dari layar kasir."

Enam demo lain cukup 3 tangkapan layar dengan keterangan pendek dari teks `made` yang sudah ada. Semua keterangan wajib dicek terhadap demo aslinya. Kalau sebuah perilaku tidak ada di demo, jangan ditulis.

### 6.5 "Coba 2 menit"

Kerjakan `docs/COBA_2_MENIT_SPEC.md` untuk minimal 3 demo dulu: POS EVO, Sanctuary, Accounting. Lalu:

- Tautan dari Etalase menambah `?tur=1` supaya panduan langsung terbuka.
- Label tombol "Coba 2 menit" untuk demo yang sudah siap. Teks kecil di bawah tombol: "Tanpa daftar, ada panduan 3 langkah." / "No sign-up, with a 3-step guide."
- Event `demo_open` menyertakan `{ tour: true }`.

### 6.6 Janji waktu balas di dekat setiap ajakan

Di bawah tombol WhatsApp hero dan di section Mulai: "Biasanya saya balas dalam satu hari kerja." / "I usually reply within one working day." (kebijakan ini sudah dikonfirmasi Bos dan sudah ada di FAQ).

### 6.7 Tempat untuk isi dari Bos (disembunyikan sampai ada)

- **Video perkenalan 45 sampai 60 detik** (sesuai rencana konten Bos, EP 0). Di Tentang Saya, tombol putar di atas foto. Komponen dibuat, tampil hanya kalau file `public/video/perkenalan.mp4` ada.
- **Testimoni**: komponen satu kutipan + nama + jenis usaha, tampil hanya kalau `content.ts` punya data testimoni. Tanpa data contoh, tanpa placeholder palsu.
- **Angka per demo** (misal lama pengerjaan): hanya kalau Bos memberi angkanya.

## 7. Fase 5: kualitas teknis

### 7.1 Performa

- Target: LCP HP di bawah 2,5 detik dengan CPU 4x lebih lambat (sekarang 2,98 detik), CLS di bawah 0,05, JS awal gzip di bawah 130 KB.
- Hapus font yang tidak dipakai (bagian 5.7).
- Foto hero: `fetchpriority="high"`, ukuran berbeda untuk layar berbeda (`srcset` 480, 720, 960 px), WebP atau AVIF.
- Video Etalase tetap `preload="none"` sampai section terlihat.

### 7.2 Tes yang wajib ditambahkan ke `tests/smoke.cjs`

1. Kepala foto hero dan Tentang Saya berada di dalam panel (desktop dan tablet).
2. Untuk setiap jenis usaha: file video yang diputar cocok dengan domain di bilah alamat.
3. Navbar gelap saat berada di atas Etalase, Mulai, dan footer.
4. Tidak ada menu aktif di hero. Menu aktif benar di 5 section.
5. Menu HP: fokus pindah ke link pertama, Tab terkunci, Esc menutup, fokus kembali ke tombol Menu.
6. Tombol melayang HP tidak menumpuk dengan tombol lain di 12 posisi scroll.
7. Tidak ada label tombol yang patah 2 baris di 360 dan 390 px.
8. Laci cerita: media minimal 300 px tinggi di desktop dan terlihat di HP.
9. Section gelap selebar layar di 1440 dan 1920 px.
10. Tidak ada font JetBrains Mono atau Playfair yang diunduh.
11. Axe 0 pelanggaran desktop dan HP.

`tests/orderflow.cjs`: tambahkan skenario jenis usaha dipilih di Etalase, lalu langkah 2 terbuka dengan teks "Usaha: ..." tanpa kata ubah ganda.

Catatan untuk Bos: CV 2026 menulis "68 dari 68 tes end-to-end lulus". Setelah tes ini ditambahkan, jumlahnya berubah. Laporkan angka akhirnya supaya CV bisa disesuaikan.

## 8. Urutan kerja dan pelaporan

| Fase | Isi | Kirim ke Bos sebelum lanjut? |
|---|---|---|
| 1 | 10 bug P0 + bug kecil + hapus kode mati | Ya, screenshot hero (wajah), Etalase setelah pilih usaha, navbar gelap |
| 2 | Rekaman layar 7 demo, tangkapan studi kasus, foto potong latar, og-image | Ya, 1 video contoh (POS) dulu sebelum merekam 6 lainnya |
| 3 | Kerapian visual (bagian 5) | Tidak |
| 4 | Isi baru (bagian 6) | Ya, teks dan tampilan blok "Yang saya perhatikan" dan "Yang Anda terima" |
| 5 | Performa dan tes (bagian 7) | Tidak |
| 6 | Screenshot akhir desktop 1440, tablet 900, HP 390 untuk setiap section (ID dan EN) di `docs/hasil-putaran-5/`, laporan jujur di `ANTIGRAVITY_HANDOFF.md` bagian 11 | Ya |

Setelah fase 6, Claude memeriksa ulang semuanya. Rilis (push, pratinjau Vercel, lalu produksi) hanya setelah Bos memberi izin.

## 9. Yang dibutuhkan dari Bos

| # | Yang dibutuhkan | Dipakai di | Kalau belum ada |
|---|---|---|---|
| 1 | Foto kedua (lebih santai, setengah badan, wajah jelas) | Tentang Saya | Potongan dari foto yang sama |
| 2 | Video perkenalan 45 sampai 60 detik (boleh rekaman HP) | Tentang Saya | Disembunyikan |
| 3 | Persetujuan teks blok "Yang saya perhatikan" dan "Yang Anda terima" | Bagian 6.1 dan 6.3 | Antigravity menunggu sebelum menampilkan |
| 4 | URL akun TikTok, Instagram, WA Channel kalau sudah aktif | Footer | "Akun sosial lain menyusul." |
| 5 | Testimoni dari klien pertama, dengan izin | Slot testimoni | Disembunyikan |

## 10. Definisi "kelas dunia" untuk web ini (semua harus terpenuhi)

1. Dalam 5 detik pertama di HP, pengunjung tahu siapa Bos (wajah terlihat), apa yang dia buat, dan apa langkah berikutnya.
2. Etalase menampilkan rekaman layar asli yang tajam, berbahasa Indonesia, dalam Rupiah, dan selalu cocok dengan alamat di bingkainya.
3. Setiap klaim di halaman punya bukti yang bisa dilihat atau dicoba (demo, rancangan, daftar yang diterima). Tidak ada angka atau testimoni karangan.
4. Tidak ada elemen yang bertumpuk, terpotong, atau patah di 360, 390, 768, 1024, 1440, dan 1920 px.
5. Satu momen visual yang diingat (Etalase), bagian lain tenang dan konsisten. Tidak ada label huruf kapital mono, kotak warna template, atau dekorasi tanpa arti.
6. Axe 0 pelanggaran, LCP HP di bawah 2,5 detik, CLS di bawah 0,05.
7. Semua tes lulus, termasuk tes baru di bagian 7.2, dan laporan Antigravity cocok dengan kode.
