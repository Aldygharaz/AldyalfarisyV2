# MASTER PLAN PUTARAN 6: "Etalase Hidup"

Rombak menyeluruh portofolio Aldy Alfarisy (Sokara). Dokumen ini adalah satu satunya sumber kebenaran untuk putaran 6. Kalau ada yang bertabrakan dengan `PLAN_ROMBAK_UI.md` atau `PUTARAN_5_KELAS_DUNIA.md`, dokumen ini yang berlaku.

- Dibuat: 9 Oktober 2026 malam, oleh Claude, untuk dikerjakan tim agent Antigravity (Architect + Frontend).
- Pemilik: Aldy Alfarisy, dipanggil "Bos".
- Prinsip dasar: **7 demo yang sudah ada adalah bintangnya.** Tidak ada yang dibangun ulang. Putaran ini membuat ketujuh demo itu bisa ditonton, dicoba langsung di dalam halaman, dan dipahami oleh pemilik usaha maupun rekruter.
- Basis audit: branch `revamp/ui-etalase` setelah commit "fase 1: perbaiki 10 bug p0". Dijalankan ulang di ruang kerja Claude dan diperiksa di 7 lebar layar (360, 390, 768, 1024, 1280, 1440, 1920).
- File pendukung yang ikut dikirim bersama dokumen ini:
  - `tests/visual-audit.cjs` (audit tata letak otomatis, baru)
  - `scripts/verify.cjs` (satu perintah untuk semua pemeriksaan, baru)
  - `docs/STATUS_PUTARAN_6.md` (papan status yang wajib diisi)
  - `docs/audit-putaran-6/` (bukti gambar audit, termasuk screenshot audit otomatis bertanda kotak merah)

---

## DAFTAR ISI

0. Cara kerja agent (wajib dibaca sebelum menyentuh kode)
1. Diagnosis: kenapa web ini terasa hancur
2. Strategi baru
3. Susunan halaman baru
4. Sistem desain
5. Spesifikasi per bagian (S1 sampai S12)
6. Teknologi lanjutan (T1 sampai T12)
7. Aset: video, gambar, foto
8. Pekerjaan di 7 repo demo
9. Kualitas: performa, aksesibilitas, SEO, tes
10. Urutan kerja dan titik lapor ke Bos
11. Yang dibutuhkan dari Bos
12. Definisi selesai
- Lampiran A: teks baru ID dan EN (siap tempel ke `content.ts`)
- Lampiran B: kode acuan untuk bagian yang paling sering salah

---

## 0. CARA KERJA AGENT (WAJIB)

Putaran 4 dan 5 gagal bukan karena kurang rencana. Masalahnya ada di cara kerja: agent mengerjakan teks rencana secara harfiah, tidak melihat hasilnya di layar, lalu melapor "selesai 100%" berdasarkan tes yang tidak memeriksa tampilan. Hasilnya, judul Etalase kejepit jadi 5 baris di semua desktop, tombol WhatsApp melayang masih menutupi tombol dan teks, dan laporan menulis "tuntas". Bagian ini mengubah cara kerja itu.

### 0.1 Peran

| Peran | Tugas | Tidak boleh |
|---|---|---|
| Architect | Memecah dokumen ini jadi item kerja di `STATUS_PUTARAN_6.md`, memeriksa hasil Frontend dengan screenshot sebelum menandai selesai, menjaga sistem desain (bagian 4). | Menandai item selesai tanpa melihat screenshot 390 dan 1440. |
| Frontend | Mengerjakan satu item kerja sampai selesai, menjalankan `npm run verify`, mengambil screenshot, mengisi bukti. | Mengerjakan banyak item sekaligus, mengubah teks di luar `content.ts`, menyalin trik CSS dari mockup. |

Proyek ini frontend saja. Tidak ada backend.

### 0.2 Siklus untuk setiap item kerja

1. **Baca** spesifikasi item (bagian 5 atau 6) dan kriteria selesainya.
2. **Tulis rencana singkat** (3 sampai 6 baris) di kolom "Rencana" item itu di `STATUS_PUTARAN_6.md`.
3. **Kerjakan** memakai komponen sistem desain (bagian 4.6). Komponen baru wajib pakai CSS Modules (`Nama.module.css`), bukan blok `<style>` di dalam JSX.
4. **Periksa sendiri**: jalankan `npm run verify`. Semua harus lulus, termasuk audit tata letak.
5. **Lihat hasilnya**: ambil screenshot bagian itu di lebar 390 dan 1440 (dan 768 kalau tata letaknya berubah di tablet). Simpan di `docs/hasil-putaran-6/<id-item>-<lebar>.png`. Buka dan lihat sendiri gambarnya. Bandingkan dengan sketsa di dokumen ini.
6. **Isi bukti** di `STATUS_PUTARAN_6.md`: status, jalur screenshot, hasil verify, dan catatan jujur kalau ada yang belum sesuai.
7. **Commit** satu item satu commit, format `[frontend] S3 etalase: ...`.
8. Architect memeriksa screenshot. Baru setelah itu status boleh menjadi "Selesai".

### 0.3 Status yang boleh dipakai

- `Belum`: belum disentuh.
- `Dikerjakan`: sedang dikerjakan.
- `Perlu cek`: sudah lulus verify dan ada screenshot, menunggu Architect.
- `Selesai`: Architect sudah melihat screenshot dan setuju.
- `Tertahan`: butuh sesuatu dari Bos (tulis apa).

Dilarang memakai kata "100%", "tuntas", atau "sempurna" di laporan. Tulis fakta: apa yang berubah, angka hasil tes, jalur screenshot.

### 0.4 Larangan keras

1. Dilarang push, deploy, atau menyentuh `main`. Branch kerja baru: `revamp/etalase-hidup` dibuat dari `revamp/ui-etalase`.
2. Dilarang menghapus file. Pindahkan ke `_archives/` kalau tidak dipakai.
3. Dilarang mengarang angka, testimoni, nama klien, logo klien, atau hasil kerja. Data di demo dan rekaman harus jelas data contoh.
4. Dilarang menulis klaim fitur demo yang belum dicek di demo aslinya. Kalau ragu, buka demonya dan lihat.
5. Dilarang memakai em dash atau en dash, emoji, sapaan "kita/kamu/kalian". Pakai "Anda" dan "saya".
6. Dilarang menambah library besar tanpa alasan tertulis di STATUS. Anggaran JS awal ada di bagian 9.1.
7. Dilarang menandai item selesai kalau `npm run verify` gagal, walaupun "hanya peringatan kecil".

### 0.5 Perintah pemeriksaan

Tambahkan ke `package.json`:

```json
"scripts": {
  "verify": "node scripts/verify.cjs",
  "audit:layout": "node tests/visual-audit.cjs"
}
```

`npm run verify` menjalankan berurutan: `tsc -b`, `eslint`, `vite build`, menyalakan preview, `tests/smoke.cjs`, `tests/orderflow.cjs`, `tests/visual-audit.cjs`, lalu mematikan preview. Berhenti di langkah pertama yang gagal.

`tests/visual-audit.cjs` memeriksa 7 lebar layar dan menandai kotak merah di screenshot `docs/visual-audit/<lebar>.png`:

- halaman atau elemen yang keluar dari layar,
- judul h1/h2 lebih dari 4 baris (5 di HP) atau lebar kurang dari 300 px di desktop,
- label tombol yang patah 2 baris atau terpotong,
- tombol melayang yang menutupi tombol atau tautan (error) atau teks (peringatan) di 14 posisi scroll,
- foto orang yang kepalanya keluar dari panel,
- gambar yang dipotong berat oleh `object-fit: cover`,
- target sentuh kurang dari 44 px di HP, teks lebih kecil dari 13 px.

Tambahkan `docs/visual-audit/` ke `.gitignore` (screenshot audit dibuat ulang setiap kali, tidak perlu disimpan di git).

Hasil di versi sekarang: **16 error dan 187 peringatan** (lihat bagian 1.3). Target putaran ini: **0 error**, dan peringatan "teks-kecil", "target-sentuh-kecil", serta "tombol-melayang-menutupi-teks" turun ke 0.

---

## 1. DIAGNOSIS: KENAPA WEB INI TERASA HANCUR

### 1.1 Uji sebagai calon klien

Tiga orang yang mewakili pengunjung sebenarnya, diuji di versi sekarang.

**Bu Rina, pemilik dua kafe, datang dari video TikTok Bos, buka di HP.**

| Detik | Yang dia lihat | Yang dia rasakan |
|---|---|---|
| 0 sampai 3 | Judul "Usaha Anda punya cara sendiri. Aplikasinya yang ikut." Foto kecil di sebelah "Halo, saya Aldy." ternyata gumpalan hitam, wajah tidak terlihat. | "Ini siapa? Orangnya mana?" |
| 3 sampai 15 | Scroll ke Etalase. Gambar dashboard abu abu, buram, tulisan "$5,605" dan "Revenue". | "Ini aplikasi luar negeri? Pakai dolar?" |
| 15 sampai 30 | Satu kartu POS. Tidak ada tanda kartu bisa digeser. Tombol WhatsApp hijau menutupi teks di bawahnya. | Tidak tahu ada 6 sistem lain. |
| 30 sampai 60 | Cara Kerja: empat paragraf panjang. Harga: tiga kartu panjang bertumpuk, total 2.744 px. | Capek membaca, belum melihat apa pun yang "wah". |
| Keluar | Tidak menekan tombol apa pun. | "Biasa aja, kayak template." |

**Pak Hendra, distributor sembako, dikirimi tautan oleh keponakannya, buka di laptop 1440.**

- Etalase: judul "Sistem yang sudah saya buat" kejepit jadi 5 baris sempit di kiri, chip jenis usaha tumpah keluar layar di kanan, ada ruang kosong gelap besar di tengah. Ini terlihat seperti web yang rusak.
- Memilih "Distributor & grosir": urutan slide berubah, tapi isinya tetap satu video abu abu.
- Membuka "Baca ceritanya": teks rapi, tapi tidak ada yang bisa dia coba tanpa pindah ke situs lain.
- Kesimpulan dia: "Mungkin bisa, tapi saya belum yakin orang ini paham usaha saya."

**Mbak Sarah, HR startup, scan QR di CV Bos.**

- Mencari bukti kemampuan teknis: tidak ada daftar teknologi, tidak ada cara kerja dengan AI, tidak ada tautan CV atau GitHub. Detail teknis tersembunyi di laci terlipat.
- Kesimpulan dia: "Dulu webnya kelihatan teknis dan canggih. Sekarang seperti brosur jasa."

### 1.2 Kenapa terasa "downgrade" dibanding versi lama

Versi lama (yang masih online sekarang) memang penuh istilah teknis, tapi punya banyak hal yang terasa canggih: slide 3D proyek, kartu kemampuan berwarna, grid heksagon interaktif, orbit alat, kartu studi kasus yang miring mengikuti kursor, mode gelap. Putaran 1 sampai 5 memperbaiki bahasa dan alur untuk pemilik usaha, tapi membuang semua lapisan "wah" dan semua lapisan teknis sekaligus, tanpa menggantinya dengan apa pun. Akibatnya:

1. **Tidak ada yang bisa disentuh.** Satu satunya interaksi adalah tombol dan slide. Untuk orang yang menjual jasa membuat aplikasi, ini kerugian besar: web ini sendiri seharusnya bukti kemampuan.
2. **Bukti visual buruk.** Video 640x360, sebagian render tablet 3D (bukan rekaman layar), bahasa Inggris, dolar. Di dalam bingkai browser, ini justru terlihat palsu.
3. **Isi terlalu tipis.** Masalah per jenis usaha (18 situasi yang sudah ditulis) tidak tampil lagi sejak section Jenis Usaha dihapus. Detail teknis (sudah ditulis per proyek) disembunyikan. Tidak ada penjelasan apa yang diterima klien, tidak ada bukti proses, tidak ada penjelasan cara kerja dengan AI.
4. **Pengunjung teknis dan rekruter tidak dilayani sama sekali**, padahal QR di CV mengarah ke sini.
5. **Kualitas eksekusi rendah**: tata letak rusak di desktop, elemen menumpuk di HP, foto bermasalah, dan semua lolos karena tes tidak melihat tampilan.

### 1.3 Temuan terukur di versi sekarang

| # | Temuan | Ukuran layar | Penyebab teknis |
|---|---|---|---|
| A1 | Judul Etalase kejepit 5 baris, chip tumpah keluar layar, ruang kosong besar | 1024 ke atas | `UsahaPicker` masih di dalam `.etalase-header` yang `display:flex` mendatar. Baris chip `flex-wrap: nowrap` punya lebar bawaan sangat besar, jadi kolom judul menyusut ke lebar minimum. |
| A2 | Tombol WhatsApp melayang menutupi tombol ("Pilih paket ini", pertanyaan FAQ) di 4 posisi dan teks di 17 posisi | 360, 390, 768 | Detektor kedekatan hanya mengecek tombol tertentu. Teks dan judul tidak dicek, dan tidak ada ruang aman di bawah konten. |
| A3 | Avatar "Halo, saya Aldy." hanya menampilkan ujung rambut, wajah di luar lingkaran | HP | File `portrait-avatar.webp` sudah benar (kepala dan bahu, 256x256), tapi CSS `.who-avatar-wrap img` masih CSS lama untuk foto seluruh badan (`height:150px; top:-6px; position:absolute`) yang disalin dari mockup. Ganti ke `width:100%; height:100%; object-fit:cover; object-position:50% 20%`, hapus `position:absolute` dan `mix-blend-mode`. |
| A4 | Foto hero dan Tentang Saya kecil di panel | desktop | `object-fit: contain` pada foto seluruh badan (681x1024) di kotak 312x470: seluruh badan plus kursi dimuat, jadi orangnya kecil dan jauh. |
| A5 | Tombol "Tanya soal sistem ini" di laci cerita terpotong di kanan | HP | `.drawer-footer .btn { flex:1; white-space:nowrap }` tanpa `min-width:0` dan tanpa susun ulang di HP. Di bawah 480 px, susun bertumpuk lebar penuh. |
| A6 | Judul grup FAQ masih huruf kapital mono | semua | Belum diubah dari putaran 5. |
| A7 | Footer rata tengah tidak konsisten, logo dan teks tidak sejajar | semua | Belum diubah dari putaran 5. |
| A8 | Hero h1 5 baris | 1024 | Kolom teks terlalu sempit di 1024. |
| A9 | Pilihan di Pesan 3 Langkah patah 2 baris ("Toko & / minimarket") | 1280 ke atas | Grid 3 kolom terlalu sempit untuk label. |
| A10 | 88 teks lebih kecil dari 13 px, 28 target sentuh di bawah 44 px, 54 label pilihan patah 2 baris | semua | Ukuran huruf 12 sampai 12,5 px di label dan chip, grid pilihan terlalu sempit. |
| A11 | Etalase di HP tidak menunjukkan kartu berikutnya | HP | Geser memakai `touchstart/touchend`, bukan `scroll-snap` dengan kartu mengintip. |
| A12 | Semua video demo 640x360 (kecuali Kavana 1280x720 tapi 2,5 MB), POS dan HRMS berupa render 3D tablet, bahasa Inggris, dolar | semua | Aset belum pernah dibuat ulang sejak putaran 3. |
| A13 | Setiap komponen punya blok `<style>` sendiri berisi CSS global | kode | Nama kelas bertabrakan (`.wrap`, `.section`, `.on`) dan perubahan di satu tempat merusak tempat lain. |

Bukti gambar: `docs/audit-putaran-6/`.

---

## 2. STRATEGI BARU

### 2.1 Satu kalimat

**Tujuh demo Bos adalah bintangnya.** Pengunjung tidak cuma membaca bahwa Bos bisa membuat sistem yang tetap jalan saat internet putus. Pengunjung menonton rekamannya, lalu mencoba demo aslinya langsung di dalam halaman ini, tanpa tersesat ke situs lain. Tidak ada yang dibangun ulang: yang dikerjakan adalah cara menampilkan dan membuka demo yang sudah ada.

### 2.2 Dua lapis pengunjung, satu halaman

| Lapis | Siapa | Datang dari | Yang dicari | Cara melayani |
|---|---|---|---|---|
| Utama | Pemilik usaha | TikTok, Instagram, Lynk.id, WhatsApp | "Orang ini paham masalah saya? Bisa dicoba? Berapa? Bisa dipercaya?" | Bahasa sehari hari, demo asli yang bisa dicoba di halaman, harga jelas, WhatsApp. |
| Kedua | Rekruter, klien teknis, sesama developer | QR di CV, LinkedIn | "Orang ini bisa apa secara teknis? Cara kerjanya serius?" | Tombol "Lihat sebagai: Orang teknis" di Etalase, bagian "Di balik layar", tautan CV. |

Lapis kedua tidak boleh mengganggu lapis utama: semua detail teknis muncul hanya kalau diminta (tombol atau bagian di bawah).

### 2.3 Prinsip desain

1. **Tunjukkan, lalu biarkan mencoba.** Setiap klaim punya bukti yang bisa dilihat (rekaman layar asli) atau dicoba (demo asli di dalam halaman).
2. **Satu momen besar, sisanya tenang.** Momen besarnya Etalase Hidup (rekaman asli + demo asli di dalam bingkai). Bagian lain bersih, rapi, dan mudah dipindai.
3. **Masalah dulu, baru solusi.** Pemilik usaha harus merasa "ini usaha saya banget" sebelum melihat sistem.
4. **Teknologi terasa, bukan dipamerkan.** Pengunjung merasakan kecepatan, kelancaran, dan demo yang langsung terbuka di tempat. Istilah teknis hanya di lapis kedua.
5. **Jujur di setiap kalimat.** Demo disebut contoh sistem dengan data contoh. Angka hanya dari Bos atau dari input pengunjung sendiri.

---

## 3. SUSUNAN HALAMAN BARU

| # | Bagian | id | Latar | Fungsi | Isi baru? |
|---|---|---|---|---|---|
| S1 | Navbar | `nav` | menyesuaikan | Orientasi, WhatsApp | Diperbaiki |
| S2 | Hero | `introHero` | Kertas | Siapa, apa, langkah berikutnya | Dirombak |
| S3 | Satu Hari di Usaha Anda | `masalah` | Putih | Pengunjung mengenali masalahnya | **Baru** (memakai 18 situasi yang sudah ada) |
| S4 | Etalase Hidup | `work` | Malam | Bukti: rekaman asli + demo asli disematkan | Dirombak besar |
| S5 | Yang Saya Perhatikan | `prinsip` | Malam (lanjutan S4) | Tiga prinsip, masing masing terbukti di demo | **Baru** |
| S6 | Cara Kerja | `process` | Kertas | Proses + bukti rancangan + yang diterima | Diperluas |
| S7 | Tentang Saya + Cara Saya Kerja dengan AI | `about` | Putih | Kepercayaan pada orangnya | Diperluas |
| S8 | Di Balik Layar | `teknis` | Kertas, terlipat | Lapis teknis untuk rekruter | **Baru** |
| S9 | Harga + Hitung Waktu | `paket` | Kertas | Penawaran jelas + kalkulator | Diperluas |
| S10 | Tanya Jawab | `faq` | Putih | Menjawab keraguan | Dirapikan |
| S11 | Mulai | `pesan` (+ anchor `contact`) | Malam | Pesan 3 langkah + kontak | Dirapikan |
| S12 | Footer | `footer` | Malam | Navigasi, kontak, CV | Dirombak |

Navbar desktop tetap 5 menu: Contoh sistem (S4), Cara kerja (S6), Tentang saya (S7), Harga (S9), Tanya jawab (S10).

Target panjang halaman: desktop 1440 sekitar 9.000 sampai 10.500 px, HP 390 sekitar 12.000 sampai 14.000 px. Lebih panjang dari sekarang, tapi setiap layar punya sesuatu untuk dilihat atau disentuh, bukan dinding teks.

---

## 4. SISTEM DESAIN

Semua bagian wajib memakai token dan komponen di bagian ini. Ini yang mencegah tata letak rusak seperti A1 dan A13 terulang.

### 4.1 Warna (tetap dari putaran 4, ditambah 3)

| Token | Hex | Pakai untuk |
|---|---|---|
| `--kertas` | `#F5F7FB` | latar halaman |
| `--putih` | `#FFFFFF` | latar bagian putih, kartu |
| `--tinta` | `#0F1B2D` | teks utama |
| `--abu` | `#566275` | teks kedua |
| `--abu-2` | `#8A96A8` | teks ketiga di latar gelap (baru) |
| `--garis` | `#DDE4EE` | garis |
| `--biru` | `#1D4ED8` | aksi utama, tautan |
| `--biru-terang` | `#3B82F6` | aksi utama di latar gelap (baru) |
| `--biru-muda` | `#DCE6FA` | panel foto, latar lembut |
| `--malam` | `#0B1736` | latar gelap |
| `--malam-2` | `#14244D` | kartu di latar gelap |
| `--malam-garis` | `#24365F` | garis di latar gelap |
| `--hijau` | `#22C55E` | status "jalan", "tersimpan" |
| `--kuning` | `#F59E0B` | status "menunggu", "situasi" (baru) |

Kontras teks minimal 4,5:1. Di latar Malam, teks utama `#FFFFFF`, teks kedua `#C6D3EC`.

### 4.2 Huruf

- Judul: Jost 600. Isi: Inter. Angka harga: Inter dengan `font-variant-numeric: tabular-nums`.
- Mono hanya font sistem (`ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`), hanya untuk bilah alamat bingkai browser dan chip teknis di mode "Orang teknis".
- Tidak ada label huruf kapital di atas judul. Tidak ada kata miring berwarna di judul.

| Peran | Desktop | HP | Tinggi baris | Spasi huruf |
|---|---|---|---|---|
| H1 | 60 px | 38 px | 1,05 | -0,02em |
| H2 | 44 px | 30 px | 1,1 | -0,015em |
| H3 | 24 px | 20 px | 1,25 | -0,01em |
| Lead | 19 px | 17 px | 1,55 | 0 |
| Isi | 17 px | 16 px | 1,6 | 0 |
| Kecil | 14 px | 14 px | 1,5 | 0 |
| Label minimum | 13 px | 13 px | 1,4 | 0 |

`text-wrap: balance` untuk H1, H2, H3. `text-wrap: pretty` untuk paragraf.

### 4.3 Jarak dan grid

- Skala jarak: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- Jarak antar bagian: 128 px desktop, 96 px tablet, 72 px HP.
- Kontainer: lebar maksimal 1200 px, padding samping 40 px desktop, 32 px tablet, 20 px HP.
- Grid 12 kolom desktop, jarak kolom 24 px. HP satu kolom.
- **Aturan anti kejepit**: judul bagian selalu di baris sendiri di atas kontrol apa pun (chip, tab, tombol). Kontrol tidak boleh berbagi baris flex dengan judul H2.

### 4.4 Bentuk dan bayangan

- Radius: 999 px tombol dan chip, 12 px input, 16 px kartu dan bingkai, 28 px panel besar (foto).
- Bayangan hanya 2 level: `--bayang-1: 0 1px 2px rgba(15,27,45,.06), 0 4px 12px rgba(15,27,45,.06)` untuk kartu yang bisa diklik saat hover, `--bayang-2: 0 24px 64px -24px rgba(11,23,54,.45)` untuk benda melayang (bingkai Etalase, laci, navbar saat scroll).

### 4.5 Gerak

- Durasi: 150 ms (hover), 250 ms (buka tutup kecil), 400 ms (ganti slide, laci), 600 ms (urutan masuk hero).
- Kurva: `cubic-bezier(.2,.8,.2,1)` untuk masuk, `cubic-bezier(.4,0,1,1)` untuk keluar.
- Satu urutan masuk saja di hero (bagian S2). Satu urutan masuk di Etalase saat pertama terlihat. Selain itu tidak ada animasi muncul per bagian.
- Gerak yang menjawab aksi pengunjung boleh di mana saja: tombol ditekan, slide berganti, demo terbuka.
- Semua animasi mati saat `prefers-reduced-motion: reduce`.

### 4.6 Komponen dasar (buat dulu di `src/ui/`, pakai di semua bagian)

| Komponen | Props utama | Catatan |
|---|---|---|
| `Section` | `id`, `tone: 'kertas' \| 'putih' \| 'malam'`, `navTheme` otomatis dari `tone` | Latar selalu selebar layar. Konten di dalam `Container`. Ini memperbaiki masalah `#pesan` di putaran 5 secara permanen. |
| `Container` | `size: 'normal' \| 'sempit'` | 1200 px atau 760 px. |
| `SectionHeader` | `title`, `lead`, `align` | Judul dan lead. Kontrol diletakkan di bawahnya, tidak pernah di sampingnya. |
| `Button` | `variant: 'utama' \| 'kedua' \| 'garis' \| 'wa' \| 'teks'`, `size`, `href`, `icon`, `full` | `white-space: nowrap`, tinggi minimal 44 px, fokus terlihat. |
| `Chip` | `pressed`, `onClick` | Pakai `aria-pressed` tanpa `role` tambahan. |
| `SegmentedControl` | `options`, `value`, `onChange`, `label` | Untuk "Pemilik usaha / Orang teknis". Pola `role="radiogroup"` + `role="radio"` + `aria-checked` + panah kiri kanan. |
| `Disclosure` | `summary`, `children` | Untuk "Lihat semua yang termasuk", "Detail cara bayar", "Untuk yang penasaran". |
| `Dialog` | `open`, `onClose`, `variant: 'laci' \| 'lembar' \| 'tengah'`, `labelledBy` | Satu komponen untuk menu HP, laci cerita, dan lightbox. Fokus terkunci, Esc, kunci scroll (`lenis.stop()`), fokus kembali. |
| `Media` | `id`, `webm`, `mp4`, `poster`, `autoplay`, `ratio` | Wajib `key={id}`. Hanya memutar kalau terlihat dan tidak `reduce`/hemat data. |
| `BrowserFrame` | `domain`, `live`, `children` | Bilah alamat + isi (Media atau DemoEmbed). |
| `DemoEmbed` | `project`, `tour`, `layout: 'bingkai' \| 'layar-penuh'` | Memuat demo asli lewat iframe hanya setelah diklik, dengan cadangan "Buka demo" (T1, kode acuan B9). |
| `Stat` | `title`, `desc` | Untuk baris fakta. |

Komponen ini dipakai ulang. Kalau ada bagian yang butuh variasi, tambah prop, jangan salin CSS.

---

## 5. SPESIFIKASI PER BAGIAN

Setiap bagian punya: sketsa, perilaku, teks (kunci di Lampiran A), kriteria selesai, dan tes.

### S1. Navbar

**Sketsa desktop (tinggi 72 px):**

```
[S] Aldy Alfarisy              Contoh sistem  Cara kerja  Tentang saya  Harga  Tanya jawab      ID / EN   [WA Tanya di WhatsApp]
    Sokara, aplikasi untuk usaha
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ (garis progres 2 px selebar layar)
```

**Sketsa HP (tinggi 60 px):** `[S] Aldy Alfarisy` kiri, tombol `Menu` kanan.

Perilaku:

1. Varian gelap otomatis di atas bagian `tone="malam"` (pakai kode acuan B1). Saat gelap: latar `rgba(11,23,54,.82)`, teks putih, tombol WhatsApp biru terang.
2. Penanda menu aktif berupa satu pil yang **bergeser** antar menu (pakai kode acuan B2). Di hero dan di bagian yang tidak punya menu (S3, S5, S8, S11, S12): tidak ada yang menyala. Kecuali S5 dianggap bagian dari "Contoh sistem".
3. Garis progres: hanya satu, di tepi bawah navbar, selebar layar. Hapus `.scroll-progress` di `App.tsx`.
4. HP: navbar sembunyi saat scroll turun lebih dari 8 px, muncul saat scroll naik. Selalu tampil di 120 px teratas dan saat menu terbuka.
5. Menu HP pakai komponen `Dialog variant="lembar"`. Isi tetap seperti sekarang (sudah bagus).
6. Klik menu: scroll halus ke bagian dengan offset tinggi navbar, lalu fokus pindah ke judul bagian itu (`tabIndex=-1`).

Kriteria selesai:
- Varian gelap aktif di S4, S5, S11, S12 di semua lebar layar.
- Tidak ada menu aktif di posisi paling atas.
- Pil aktif bergeser halus (tanpa animasi saat `reduce`).
- Visual audit 0 error.

### S2. Hero

**Sketsa desktop 1440:**

```
┌───────────────────────────────────────────────┬──────────────────────────────────────┐
│ Usaha Anda punya cara sendiri.                │  ┌──────────────────────────────┐    │
│ Aplikasinya yang ikut.                        │  │      (foto Aldy, potong      │    │
│                                               │  │       latar, besar dan dekat)│    │
│ Saya bikin aplikasi dan website yang          │  │ ┌─────────────────────┐      │    │
│ mengikuti cara kerja usaha Anda. Harga final  │  │ │● Transaksi tersimpan│ ←chip │    │
│ jelas sebelum Anda bayar apa pun.             │  │ │  walau internet putus│  1   │    │
│                                               │  │ └─────────────────────┘      │    │
│ [Tanya di WhatsApp]   Coba sistemnya ↓        │  │        ┌───────────────────┐ │    │
│ Biasanya saya balas dalam satu hari kerja.    │  │ chip 2 │● Jadwal bentrok   │ │    │
│                                               │  │        │  dicegah          │ │    │
│ ───────────────────────────────────────────── │  │        └───────────────────┘ │    │
│ 7 sistem        Usaha F&B        Harga final  │  │  Aldy Alfarisy, Bandung      │    │
│ bisa dicoba     pernah saya      tertulis     │  └──────────────────────────────┘    │
│ sendiri         jalankan         sebelum DP   │   ● 7 contoh sistem sedang online    │
└───────────────────────────────────────────────┴──────────────────────────────────────┘
```

Isi dan perilaku:

1. Kolom teks 7/12, kolom foto 5/12. Di 1024 sampai 1279, kolom teks 7/12 dan H1 52 px supaya tidak lebih dari 4 baris.
2. Foto: `portrait-cutout.webp` (sudah transparan, 681x1024, kepala mulai di y=110, kaki di y=979). Panel sekitar 500x520 px, gambar `width:100%; height:100%; object-fit:cover; object-position:50% 12%`. Dengan ukuran ini (sudah dicoba Claude) puncak kepala jatuh sekitar 15 persen dari atas panel, orangnya mengisi sekitar 85 persen tinggi panel, dan bagian bawah kursi sedikit terpotong. Jangan pakai `contain` (orangnya jadi kecil, lihat A4) dan jangan pakai `position:absolute` dengan tinggi tetap (penyebab kepala terpotong di putaran 5). Latar panel gradasi `--biru-muda` ke `#C9D8F7`. **Orangnya harus besar dan dekat**.
3. Dua chip melayang (UI kecil seperti notifikasi aplikasi), diambil dari momen nyata dua demo. Chip 1 di kiri tengah panel: titik hijau + "Transaksi tersimpan" + "walau internet putus". Chip 2 di kanan bawah: titik hijau + "Jadwal bentrok dicegah" + "Ruang Melati, 13.00". Chip bisa diklik dan memindahkan Etalase ke slide POS atau Sanctuary.
4. Status demo di bawah panel: "7 contoh sistem sedang online" dengan titik hijau, dari pengecekan nyata (T5). Kalau pengecekan belum selesai atau ada yang gagal, tampilkan "Contoh sistem bisa dicoba sekarang" tanpa angka. Jangan pernah menampilkan status merah ke pengunjung.
5. Ajakan: tombol utama "Tanya di WhatsApp" + tautan "Coba sistemnya" yang scroll ke S4 di slide POS EVO. Di desktop sekalian menekan "Coba demonya di sini" untuk POS EVO. Di HP hanya scroll (dialog layar penuh baru terbuka kalau pengunjung menekan "Coba demonya di sini" sendiri). Di bawahnya "Biasanya saya balas dalam satu hari kerja." (kebijakan yang sudah dikonfirmasi Bos).
6. Baris fakta tetap 3 (sudah bagus).
7. Urutan masuk (satu kali, 600 ms total): judul naik 16 px dan muncul, lalu teks, lalu tombol, lalu foto, lalu chip 1 dan chip 2 bergantian. Chip lalu bergerak naik turun 4 px dengan periode 6 detik (mati saat `reduce`).

**HP:**

```
┌────────────────────────────────┐
│ (avatar wajah) Halo, saya Aldy.│
│ Pembuat aplikasi dan website   │
│ untuk usaha, Bandung           │
│                                │
│ Usaha Anda punya cara sendiri. │
│ Aplikasinya yang ikut.         │
│ Saya bikin aplikasi ...        │
│ [   Tanya di WhatsApp   ]      │
│ Coba sistemnya ↓               │
│ Biasanya saya balas dalam ...  │
│ ┌──────────────────────────┐   │
│ │● Transaksi tersimpan     │   │  (satu chip saja, bisa diketuk)
│ │  walau internet putus    │   │
│ └──────────────────────────┘   │
│ 7 sistem │ Usaha F&B │ Harga   │
└────────────────────────────────┘
```

- Avatar: `portrait-avatar.webp` (sudah kepala dan bahu) ditampilkan 56 px dengan `object-fit: cover`, wajah mengisi 60 sampai 70 persen lingkaran. Sediakan versi 112 px untuk layar 2x.
- Baris fakta di HP: 3 kolom kecil sejajar (bukan 2 + 1).

Kriteria selesai:
- Audit tidak menemukan `kepala-terpotong` atau `foto-terlalu-kecil-di-panel`.
- Wajah di avatar HP terlihat jelas (cek screenshot 390).
- H1 maksimal 4 baris di 1024, 3 baris di 1440.

### S3. Satu Hari di Usaha Anda (baru)

Tujuan: pemilik usaha merasa "ini usaha saya banget" dalam 10 detik. Isinya memakai 18 situasi yang sudah ada di `segments.items[].situations`, ditambah satu kalimat solusi per situasi (Lampiran A, `masalah.moments`) yang hanya menyebut hal yang benar benar ada di demo.

**Sketsa desktop:**

```
Satu hari di usaha Anda
Pilih jenis usaha Anda. Ini gambaran umum yang sering terjadi, bukan cerita klien.

[Toko & minimarket] [Kafe, resto & F&B] [Klinik, spa & salon] [Distributor & grosir] [Sekolah & kursus] [Brand & toko online]

┌───────────────────────────┐   08.00  ● Internet mati pas toko ramai, kasir ikut berhenti.
│                           │          Dengan sistem yang pas: kasir tetap mencatat penjualan
│     (jam besar 08.00      │          walau internet mati.                Lihat contohnya →
│      ikon toko,           │   ──────────────────────────────────────────────────────────
│      garis waktu 3 titik) │   13.00  ● Stok di catatan dan di rak sering beda.
│                           │          ...
│   sticky saat scroll      │   ──────────────────────────────────────────────────────────
└───────────────────────────┘   21.00  ● Tutup toko, kas selisih lagi, entah bocor di mana.
                                         ...
```

Perilaku:

1. Chip jenis usaha di baris sendiri di bawah judul (aturan anti kejepit). Memilih chip memakai `SegmentContext` yang sama dengan Etalase dan Pesan 3 Langkah, jadi pilihan di sini ikut terbawa ke bawah.
2. Default terpilih: "Toko & minimarket". Pilihan disimpan di `sessionStorage`.
3. Desktop: panel kiri menempel (sticky) berisi jam besar yang berganti mengikuti momen yang sedang di tengah layar (08.00, 13.00, 21.00), ikon jenis usaha, dan garis waktu 3 titik. Panel kanan berisi 3 momen. Momen yang di tengah layar terang, lainnya 50 persen opasitas. Pakai IntersectionObserver (kode acuan B5). Tanpa `reduce`, angka jam berganti dengan animasi gulir angka 300 ms.
4. HP: tanpa panel sticky. 3 kartu momen bertumpuk, jam di kiri atas tiap kartu.
5. "Lihat contohnya": kalau `target` berisi id proyek, Etalase pindah ke slide itu dan halaman scroll ke S4. Kalau `target` = `contoh-website`, buka `/contoh/kedai-kopi/` di tab baru.
6. Ganti jenis usaha: isi momen berganti dengan transisi silang 250 ms.

Kriteria selesai:
- 6 jenis usaha x 3 momen tampil benar di ID dan EN.
- Setiap "Lihat contohnya" membuka slide yang benar (tes otomatis).
- Tinggi bagian di desktop tidak lebih dari 1,6 layar.

### S4. Etalase Hidup (bagian paling penting)

**Sketsa desktop:**

```
Sistem yang sudah saya buat
Semuanya contoh sistem. Tonton rekamannya, lalu coba demonya langsung di sini.

Usaha Anda: [Semua] [Toko & minimarket] [Kafe, resto & F&B] ...            Lihat sebagai: (Pemilik usaha | Orang teknis)

      ┌─ intip ─┐ ┌──────────────── bingkai browser 880 px ─────────────────┐ ┌─ intip ─┐
      │         │ │ ● ● ●  ● pos.aldyalfarisy.my.id         ● Online        │ │         │
      │ slide   │ │ ┌────────────────────────────────────────────────────┐  │ │ slide   │
      │ sebelum │ │ │  video rekaman layar asli 16:10                     │  │ │ sesudah │
      │         │ │ │  setelah tombol Coba: demo asli dimuat di sini       │  │ │         │
      │         │ │ └────────────────────────────────────────────────────┘  │ │         │
      └─────────┘ └──────────────────────────────────────────────────────────┘ └─────────┘
                                                                 Cocok untuk usaha Anda

                   Sokara POS EVO                     ✓ Scan langsung tercatat
                   Kasir yang tetap jalan walau       ✓ Jalan tanpa internet
                   internet mati                      ✓ Tanpa nunggu server
                   [Coba demonya di sini]  Buka di tab baru ↗  Baca ceritanya

                   (‹)  ━━━ ─── ─── ─── ─── ─── ───  POS · Kavana · Accounting ...  (›)
```

Isi dan perilaku:

1. **Kepala bagian**: judul dan lead di baris sendiri. Di bawahnya satu baris kontrol: kiri "Usaha Anda" + chip (geser mendatar kalau tidak muat, bayangan pudar di ujung), kanan `SegmentedControl` "Lihat sebagai". Di bawah 1024 px, kontrol bertumpuk.
2. **Bingkai browser** punya dua keadaan:
   - **Video** (awal): rekaman layar asli (bagian 7). Wajib `key={project.id}` di `Media`.
   - **Demo**: setelah tombol utama "Coba demonya di sini" ditekan, demo asli proyek itu dimuat di dalam bingkai lewat iframe (T1). Ada untuk ketujuh demo. Bilah atas bingkai berisi "Kembali ke video" dan "Buka di tab baru". Di HP dan tablet, tombol yang sama membuka demo layar penuh di atas halaman (T1 poin 2).
   Tidak ada tab atau sakelar terpisah. Satu tombol utama saja, supaya pilihan tidak menumpuk (pelajaran putaran 3 dan 4).
3. **Status online** di bilah alamat dari pengecekan nyata (T5).
4. **Mode "Lihat sebagai"**:
   - Pemilik usaha: `summary` + 3 `metrics` (seperti sekarang).
   - Orang teknis: `summary` + chip teknologi dari `techDetails` dipecah per titik koma (contoh: "Offline-First PWA", "React 19", "IndexedDB") + satu kalimat "Keputusan teknis" (Lampiran A, `work.techDecision.<id>`). Chip memakai font mono sistem.
   - Pilihan disimpan di `localStorage` (`sokara_view`). Pengunjung dari QR CV bisa diarahkan dengan `?lihat=teknis`.
5. **Tombol** (urutan penting): utama "Coba demonya di sini" (atau "Coba 2 menit di sini" untuk demo di `DEMOS_WITH_TOUR`, yang membuka demo dengan panduan `?tur=1`). Tautan kedua "Buka di tab baru" (ikon panah keluar). Tautan ketiga "Baca ceritanya" membuka laci.
6. **Navigasi**: tombol panah 44 px, batang progres yang bisa diklik dengan nama proyek pendek di bawahnya (desktop), keyboard panah kiri kanan saat fokus di Etalase, geser di layar sentuh.
7. **Slide sebelah mengintip** di desktop (skala 0,86, opasitas 0,35, bisa diklik untuk pindah). Di HP: kartu 86 persen lebar dengan `scroll-snap` (kode acuan B4), kartu berikutnya terlihat 10 persen.
8. **Memilih usaha**: urutan slide berubah, proyek cocok di depan dengan lencana "Cocok untuk usaha Anda", Etalase lompat ke slide 1. Situasi tidak lagi ditampilkan di sini (sudah di S3).
9. **Ganti slide**: pakai View Transitions (T6) kalau didukung, kalau tidak transisi silang 400 ms. Video slide lama berhenti.
10. Di bawah navigasi: baris "Usaha Anda nggak ada di daftar? Ceritakan cara kerjanya, nanti saya kasih gambaran sistemnya." + tautan WhatsApp (sudah ada).

**HP:**

```
Sistem yang sudah saya buat
Semuanya contoh sistem ...
Usaha Anda  [ Semua           v ]
Lihat sebagai (Pemilik usaha | Teknis)
┌──────────────────────────┐┌──
│● ● ● pos.aldy...  ● Online││
│ video rekaman asli        ││  ← kartu berikutnya mengintip
├──────────────────────────┤│
│ Sokara POS EVO            ││
│ Kasir yang tetap jalan ...││
│ ✓ ... ✓ ... ✓ ...         ││
│ [ Coba demonya di sini  ] ││
│ Buka di tab baru ↗        ││
│ Baca ceritanya            ││
└──────────────────────────┘└──
━━ ── ── ── ── ── ──   1 dari 7
```

Kriteria selesai:
- Judul tidak pernah lebih dari 2 baris di desktop. Chip tidak keluar layar.
- Untuk setiap jenis usaha dan setiap slide, video yang diputar cocok dengan domain di bilah alamat (tes otomatis).
- "Coba demonya di sini" membuka demo asli yang benar untuk setiap slide, dan selalu ada cadangan "Buka demo" kalau demo gagal dimuat.
- Mode "Orang teknis" menampilkan chip teknologi yang benar per proyek.
- Hanya satu video diputar dalam satu waktu. Tidak ada video diunduh sebelum Etalase terlihat.

### S5. Yang Saya Perhatikan Saat Membangun Sistem (baru)

Di dalam latar Malam setelah navigasi Etalase. Tiga kolom (HP: bertumpuk). Setiap kolom: ikon garis sederhana, judul, isi, dan "Lihat di:" diikuti tautan nama demo yang memindahkan Etalase ke slide itu (tanpa membuka demo otomatis).

| Kolom | Judul | Lihat di |
|---|---|---|
| 1 | Tetap jalan saat internet putus | POS EVO, HRMS, LMS |
| 2 | Angka uang dihitung teliti | Accounting, KAVANA |
| 3 | Salah input dicegah sebelum terjadi | Accounting, Sanctuary, CRM |

Teks lengkap di Lampiran A (`prinsip`).

Kriteria selesai: semua tautan "Lihat di" memindahkan slide dengan benar (tes otomatis).

### S6. Cara Kerja

Empat langkah tetap (teksnya sudah bagus), plus dua tambahan.

**Sketsa desktop:**

```
Dari cerita Anda sampai sistem jalan
Empat langkah. Di tiap langkah Anda tahu lagi sampai mana.

 01 ─────────────── 02 ─────────────── 03 ─────────────── 04
 Ngobrol dulu       Lihat rancangannya  Sistem dibangun    Dipasang dan diajarkan
 (2 kalimat)        (2 kalimat)         (2 kalimat)        (2 kalimat)
                    [thumbnail rancangan]

┌──────────────────────── Contoh rancangan dan hasil jadi ────────────────────────┐
│  [rancangan abu abu]  ◀━━━━━━━━ ║ (pegangan geser) ━━━━━━━━▶  [hasil jadi]       │
└──────────────────────────────────────────────────────────────────────────────────┘

Yang Anda terima                                   Tiga hal yang saya pegang
✓ Sistem yang sudah dipasang dan dicoba ...        ✓ Belum bayar sebelum setuju
✓ Pelatihan untuk tim Anda                         ✓ Bahasa sehari-hari
✓ Pendampingan 30 hari ...                         ✓ Boleh berhenti di tengah jalan
✓ Kode, akun hosting, dan domain ...
✓ Catatan tertulis ...
✓ Balasan biasanya dalam satu hari kerja
```

1. **Pembanding rancangan dan hasil** (T7, **opsional, kerjakan hanya kalau Bos setuju**, bagian 11 nomor 1b): gambar kiri rancangan abu abu (wireframe) untuk contoh website kedai kopi, gambar kanan tangkapan layar `public/contoh/kedai-kopi/`. Pegangan bisa digeser dengan mouse, sentuhan, dan keyboard. Label "Contoh rancangan" dan "Hasil jadi". Teks di bawah: "Contoh untuk website kedai kopi. Rancangan seperti ini yang Anda lihat dan setujui sebelum DP." Tombol kecil "Lihat hasil jadinya" membuka `/contoh/kedai-kopi/`.
2. **Yang Anda terima**: 6 poin (Lampiran A, `process.deliverables`). Semua dari kebijakan yang sudah dikonfirmasi Bos.
3. Tiga janji pindah ke kolom kanan di samping "Yang Anda terima" (desktop), di bawahnya (HP).

Gambar rancangan dibuat oleh Antigravity: tata letak sama persis dengan halaman kedai kopi, tapi kotak abu abu, garis teks, dan label kotak ("Foto produk", "Tombol WhatsApp"). Ukuran 1440x900, WebP maksimal 80 KB. Simpan `public/images/rancangan-kedai-kopi.webp` dan `public/images/hasil-kedai-kopi.webp`.

Kriteria selesai: pembanding bisa dipakai dengan keyboard (panah kiri kanan 5 persen per tekan), punya `role="slider"` dengan `aria-valuenow`, dan tidak menyebabkan scroll horizontal di HP.

### S7. Tentang Saya + Cara Saya Kerja dengan AI

**Bagian atas (seperti sekarang, dirapikan):** foto `portrait-about.webp` (atau foto kedua dari Bos), judul "Saya pernah di posisi Anda.", 3 paragraf, tanda tangan, garis waktu 4 titik (2019, 2022, 2023, 2026) dengan garis penghubung dan titik bulat. Di HP garis waktu vertikal.

**Bagian baru "Cara saya bekerja dengan AI":** diagram alur 5 langkah horizontal (HP vertikal). Tujuannya menjawab keraguan terbesar ("kerja sendirian pakai AI, bisa dipercaya?") dengan menunjukkan bahwa keputusan tetap di tangan manusia.

```
 Anda cerita  →  Saya rancang alur  →  AI bantu menulis  →  Saya uji         →  Anda coba
 cara kerja      dan aturan bisnis     kode, lebih cepat    (internet putus,     versi awal
 usaha Anda                                                 input salah,         sebelum
                                                            angka uang)          lanjut
 [manusia]       [manusia]             [AI]                 [manusia]            [Anda]
```

Setiap langkah: label kecil siapa yang mengerjakan (Anda, Saya, AI). Langkah AI diberi warna berbeda (`--biru-muda` dengan teks `--biru`), langkah lain putih. Di bawah diagram satu kalimat: "AI mempercepat penulisan kode. Rancangan, aturan bisnis, dan pengujian tetap saya pegang." (konsisten dengan jawaban FAQ yang sudah ada).

Kriteria selesai: diagram terbaca di 360 px tanpa scroll horizontal.

### S8. Di Balik Layar (baru, lapis teknis)

Satu bagian terlipat (Disclosure besar) setelah S7, judul "Di balik layar" dengan keterangan "Untuk rekruter dan tim teknis." Tertutup secara default. Terbuka otomatis kalau URL punya `?lihat=teknis` atau `#teknis`.

Isi saat terbuka:

1. **Cara saya membangun**: 4 poin (Lampiran A, `teknis.how`). Berisi alur multi agent (rencana, bangun, uji, tinjau), spesifikasi tertulis sebelum kode, tes otomatis, dan audit keamanan kode buatan AI. Ini sesuai CV 2026.
2. **Teknologi yang dipakai di 7 contoh sistem**: kumpulan chip dari semua `techDetails` (unik, dikelompokkan: Tampilan, Data, Penyimpanan offline, Pengujian).
3. **Web ini sendiri**: daftar fakta yang benar dan bisa dicek. Setiap poin hanya boleh tampil kalau memang benar di hasil `npm run verify` terakhir: "Diuji otomatis di 7 ukuran layar", "Tanpa pelanggaran aksesibilitas otomatis (axe)", "Dua bahasa", jumlah tes diambil dari hasil `npm run verify` terakhir dan ditulis manual oleh Antigravity setelah putaran ini selesai.
4. **Tautan**: CV (PDF, kalau Bos setuju, lihat bagian 11), LinkedIn, GitHub (kalau Bos punya dan setuju).

Kriteria selesai: tertutup secara default, `?lihat=teknis` membukanya dan juga mengaktifkan mode "Orang teknis" di Etalase.

### S9. Harga + Hitung Waktu

1. **Hitung waktu yang terpakai** (T8, **opsional, kerjakan hanya kalau Bos setuju**, bagian 11 nomor 1b), sebelum kartu paket. Kalkulator kecil:
   - Input 1: "Berapa jam per minggu habis untuk mencatat dan merekap manual?" (geser 1 sampai 40, default 6)
   - Input 2: "Berapa orang yang ikut mengerjakan?" (1 sampai 10, default 2)
   - Input 3: "Perkiraan bagian yang bisa dibantu sistem" (pilihan 25, 50, 75 persen, default 50)
   - Hasil: "Sekitar **X jam per bulan** terpakai untuk rekap manual. Kalau separuhnya dibantu sistem, itu sekitar **Y jam per bulan** yang bisa dipakai untuk hal lain." Rumus: X = jam x orang x 4,33 dibulatkan; Y = X x persen.
   - Catatan kecil wajib: "Hitungan kasar dari angka Anda sendiri, bukan janji hasil."
   - Tombol "Kirim hitungan ini ke WhatsApp": pesan berisi angka input dan hasil, penanda `(web-hitung)`.
   - Tanpa rupiah. Tidak mengarang nilai uang.
2. **Kartu paket**: tetap 3. Tombol di dasar kartu sejajar (`margin-top: auto`). Maksimal 4 poin terlihat, sisanya di Disclosure.
3. **Program klien pertama**: pita tipis (sudah ada).
4. "Cara bayar" satu baris + Disclosure (sudah ada).

Kriteria selesai: kalkulator bisa dipakai keyboard, hasil diumumkan lewat `aria-live="polite"`, pesan WhatsApp berisi angka yang sama dengan layar.

### S10. Tanya Jawab

- Desktop 2 kolom (sudah). Kolom kiri sticky.
- Judul grup: Inter 600 14 px warna `--abu`, huruf biasa. Hapus mono dan huruf kapital.
- 6 pertanyaan tampil dulu, sisanya di balik tombol (sudah).
- Tambah 1 pertanyaan baru di grup "Soal kepercayaan": "Contoh sistem di halaman ini sungguhan?" (Lampiran A).

### S11. Mulai

- Latar Malam selebar layar (pakai `Section tone="malam"`).
- Pilihan jenis usaha di langkah 1: grid 2 kolom di desktop (bukan 3), supaya label tidak patah.
- Kalau jenis usaha sudah dipilih di S3 atau S4, langsung langkah 2 dengan baris "Usaha: Toko & minimarket" + tombol "Ubah".
- Di kolom kiri tambahkan "Biasanya saya balas dalam satu hari kerja." di bawah paragraf.

### S12. Footer

**Sketsa desktop:**

```
[S] Aldy Alfarisy                 Menu                 Kontak
Sokara, aplikasi untuk usaha      Contoh sistem        WhatsApp
Pembuat aplikasi dan website      Cara kerja           aldyalfarisy24@gmail.com
untuk usaha. Bandung.             Tentang saya         [YouTube] [LinkedIn]
                                  Harga                Akun sosial lain menyusul.
                                  Tanya jawab          Lihat CV (kalau disetujui)
─────────────────────────────────────────────────────────────────────────────
© 2026 Aldy Alfarisy. Sokara.                                 Bandung, Indonesia
```

- Tiga kolom rata kiri, sejajar atas. HP: kolom 1 penuh, kolom 2 dan 3 berdampingan. Tinggi footer HP maksimal 480 px.
- Judul kolom pakai `<p>` bergaya, bukan heading.

### Elemen mengambang

- **Tombol WhatsApp melayang (HP dan tablet)**: lingkaran 56 px. Muncul setelah tombol WhatsApp hero keluar layar. **Sembunyi** saat: S4 (Etalase) sedang mengisi lebih dari 50 persen layar, S11 terlihat, footer terlihat, menu atau laci terbuka, atau ada elemen apa pun (bukan hanya tombol) yang tertutup. Cara termudah dan paling aman: tambah `padding-bottom: 96px` pada `Container` terakhir setiap `Section` di bawah 1024 px, dan geser tombol ke atas sejauh tinggi elemen yang tertutup. Kode acuan B6.
- **Kembali ke atas**: desktop saja, setelah 2 layar.

---

## 6. TEKNOLOGI LANJUTAN

Teknologi di sini dipilih karena pengunjung bisa merasakannya, bukan untuk dipamerkan. Semuanya progresif: kalau browser tidak mendukung, halaman tetap jalan.

### T1. Demo asli di dalam halaman (inti putaran ini)

Tujuh demo sudah jadi dan sudah canggih. **Jangan membangun ulang versi apa pun dari demo itu di portofolio.** Tombol "Coba demonya di sini" memuat demo aslinya di dalam halaman lewat `<iframe>`, hanya saat pengunjung memintanya. Kode acuan B9 (sisi portofolio) dan B10 (sisi demo).

Perilaku:

1. **Desktop (1024 px ke atas)**: klik "Coba demonya di sini", isi bingkai browser diganti iframe ke `https://<domain demo>/?embed=1` (ditambah `&tur=1` untuk demo yang ada di `DEMOS_WITH_TOUR`). Tinggi bingkai saat mode coba `min(78vh, 720px)`, lebar tetap 880 px. Di atas iframe ada bilah tipis: domain, "Buka di tab baru", "Kembali ke video".
2. **Tablet dan HP (di bawah 1024 px)**: klik "Coba demonya di sini" membuka `Dialog` layar penuh berisi iframe 100 persen. Bilah atas 56 px: nama demo, tombol "Tanya di WhatsApp" (pesan menyebut nama demo, penanda `(web-coba-<id>)`), tombol "Tutup". Saat dibuka, `history.pushState` supaya tombol kembali di HP menutup dialog, bukan meninggalkan halaman.
3. **Dimuat hanya saat diklik**: `src` baru dipasang saat klik. Atribut: `title="Demo <nama>"`, `allow="clipboard-write"`, `referrerpolicy="strict-origin-when-cross-origin"`. Jangan pasang `sandbox` yang memblokir script atau penyimpanan: demo butuh JavaScript, localStorage, dan IndexedDB.
4. **Saat memuat**: tampilkan poster demo + "Membuka demo...". Kalau dalam 8 detik tidak ada pesan `ready` dari demo, ganti dengan kotak "Demo ini lebih nyaman dibuka di tab sendiri." + tombol "Buka demo" (tab baru). Bingkai tidak boleh pernah kosong atau menampilkan halaman error browser.
5. **Jembatan pesan** (`postMessage`) dari demo ke portofolio. Portofolio hanya menerima pesan dengan `event.origin` yang ada di daftar 7 domain demo dan `data.type === 'sokara-demo'`:
   - `ready`: sembunyikan indikator memuat, fokus pindah ke iframe.
   - `tour-step` `{ step, total }`: tampilkan "Langkah 2 dari 3" di bilah atas.
   - `tour-done`: tampilkan kartu di bawah bingkai (desktop) atau bilah bawah dialog (HP): "Sudah dicoba. Mau sistem seperti ini untuk usaha Anda?" + tombol WhatsApp penanda `(web-coba-<id>-selesai)`.
   Portofolio hanya mengirim satu jenis pesan ke demo: `{ type: 'sokara-host', lang: 'id' | 'en' }`, supaya demo mengikuti bahasa halaman. Tidak pernah mengirim data pengunjung.
6. **Satu iframe hidup dalam satu waktu.** Ganti slide, kembali ke video, atau tutup dialog: iframe dilepas dari DOM supaya memori dan jaringan HP bebas.
7. **Catatan di bawah bingkai** saat mode coba: "Ini demo asli dengan data contoh. Jangan isi data pribadi atau data usaha sungguhan." (Lampiran A, `embed.note`). Ini penting karena sebagian demo menyimpan data di server bersama (misalnya akun di KAVANA).
8. **Analitik**: `demo_embed` `{ project, result: 'ready' | 'fallback' }` dan `demo_tour_done` `{ project }`.
9. **Keyboard**: tombol "Tutup" dan "Buka di tab baru" ada sebelum iframe di urutan Tab. Esc menutup dialog di HP.

Kenapa ini lebih baik daripada membangun versi mini: pengunjung mencoba sistem yang sama persis dengan yang akan dibuat untuknya, tidak ada kode ganda yang bisa berbeda dari demo, dan setiap perbaikan di demo langsung terlihat di portofolio.

Syarat di sisi demo (izin disematkan, mode `?embed=1`, jembatan pesan) ada di bagian 8.

### T2. Mode "Lihat sebagai"

Lihat S4 poin 4. Teknis: konteks kecil `ViewModeContext` (`'pemilik' | 'teknis'`), dibaca oleh Etalase, laci cerita, dan S8. Baca `?lihat=teknis` saat halaman dimuat.

### T3. Video yang benar

`Media` dengan `key`, `preload="none"`, `IntersectionObserver` untuk memutar hanya saat terlihat, berhenti saat tab disembunyikan (`visibilitychange`), poster dulu, mp4 `faststart`. Tidak memutar saat `prefers-reduced-motion` atau `navigator.connection.saveData`. Kode acuan B3.

### T4. Etalase dengan scroll-snap di HP

Lihat kode acuan B4. Tanpa library tambahan.

### T5. Status demo online sungguhan

Saat halaman tenang (`requestIdleCallback`, cadangan `setTimeout` 2 detik), ping 7 domain demo dengan `fetch(url, { mode: 'no-cors', cache: 'no-store' })` dan batas waktu 5 detik. `no-cors` mengembalikan respons opaque: berhasil berarti server menjawab. Simpan hasil di `sessionStorage` 10 menit. Tampilkan titik hijau "Online" hanya untuk yang berhasil. Yang gagal: tanpa titik, tanpa tulisan merah. Kode acuan B7.

### T6. View Transitions

Ganti slide Etalase dan buka laci memakai `document.startViewTransition` kalau ada, dengan `view-transition-name` pada bingkai dan judul proyek. Kalau tidak didukung atau `reduce`: transisi CSS biasa.

### T7. Pembanding rancangan dan hasil (opsional, tunggu persetujuan Bos)

Dua gambar ditumpuk, gambar atas dipotong dengan `clip-path: inset(0 calc(100% - var(--pos)) 0 0)`. Pegangan `role="slider"`, `aria-valuemin=0`, `aria-valuemax=100`, `aria-valuenow`, panah kiri kanan 5, Home/End. Pointer events (bukan mouse plus touch terpisah).

### T8. Kalkulator waktu (opsional, tunggu persetujuan Bos)

Lihat S9. Murni hitungan di peramban. Tidak menyimpan data.

### T9. Pra-render HTML (SEO dan kecepatan)

Setelah semua bagian selesai, tambahkan pra-render statis untuk `/` dan `/en/` supaya isi utama sudah ada di HTML sebelum JavaScript jalan. Pilihan: skrip pasca build dengan Puppeteer yang membuka preview, menyimpan `document.documentElement.outerHTML` ke `dist/index.html` dan `dist/en/index.html`, lalu React melakukan hydrate (`hydrateRoot`). Kerjakan di fase akhir dan hanya kalau semua tes tetap lulus. Kalau menimbulkan masalah hidrasi, tunda dan tulis di STATUS.

### T10. URL bahasa

`/en/` untuk bahasa Inggris, dengan `<html lang>`, `hreflang`, dan judul serta deskripsi sendiri. Pengalih bahasa mengganti URL (`history.pushState`), bukan hanya `localStorage`.

### T11. Analitik jalur pengunjung

Event baru: `demo_embed`, `demo_tour_done`, `view_mode`, `story_segment`, `principle_jump`, dan kalau disetujui Bos `calc_send`, `compare_drag`. Tetap maksimal 2 properti. Tetap tanpa data pribadi.

### T12. Halaman 404 dan pemulihan error

`public/404.html` sederhana dengan tautan kembali, dan `ErrorBoundary` per bagian (bukan hanya satu di atas) supaya satu bagian yang error tidak menghilangkan seluruh halaman.

---

## 7. ASET

### 7.1 Rekaman layar 7 demo (wajib, ini pengungkit terbesar)

Aturan rekaman:
- Rekam **isi tab browser** dari demo asli, bukan render 3D atau mockup perangkat. Tanpa bilah alamat browser, tanpa taskbar.
- Jendela browser 1440x900, rasio 16:10. Ekspor 1280x800. Bingkai Etalase memakai rasio 16:10.
- Durasi 10 sampai 14 detik, putar ulang mulus (frame awal dan akhir mirip). Kursor terlihat, gerak pelan dan sengaja.
- Bahasa Indonesia, Rupiah bertitik, nama Indonesia. Kalau demonya masih Inggris atau dolar, ubah demonya dulu (bagian 8).
- Isi: momen solusi yang sama dengan panduan di `COBA_2_MENIT_SPEC.md`.
- Tambahkan teks keterangan yang **ditanam di video** di sudut kiri bawah (Inter 600, 28 px di resolusi 1280, latar `rgba(11,23,54,.8)`, radius 10): satu kalimat per momen, misalnya "Internet putus", "Transaksi tetap tercatat", "Internet kembali, data terkirim". Maksimal 3 keterangan per video.

Naskah per demo:

| Demo | Detik 0 sampai 4 | Detik 4 sampai 9 | Detik 9 sampai 14 |
|---|---|---|---|
| POS EVO | Ketuk 2 menu, keranjang terisi | Matikan internet (tunjukkan indikator offline), bayar, transaksi tercatat | Nyalakan internet, data terkirim |
| KAVANA | Pilih produk, pilih ukuran | Masukkan kode promo KAVANA10, total berubah | Checkout sampai nomor resi |
| Accounting | Input jurnal tidak seimbang, ditolak | Betulkan angka, tersimpan | Buka buku besar, catatan terkunci |
| HRMS | Roster mingguan | Peringatan kelelahan muncul | Tukar shift sekali klik |
| CRM | Papan kartu | Geser kartu ke tahap berikut | Tombol cepat +10 Juta |
| Sanctuary | Pilih terapis dan ruangan | Bentrok ditolak dengan saran jam | Booking batal, daftar tunggu dapat slot |
| LMS | Siswa mengerjakan ujian | Koneksi putus, jawaban tetap tersimpan | Guru mengoreksi dengan pintasan |

Perintah ekspor (ffmpeg):

```bash
# mp4 untuk semua browser, mulai cepat
ffmpeg -i rekaman.mov -vf "scale=1280:800:flags=lanczos,fps=30" -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -movflags +faststart -an Sokara-pos.mp4
# webm untuk browser yang mendukung (lebih kecil)
ffmpeg -i rekaman.mov -vf "scale=1280:800:flags=lanczos,fps=30" -c:v libvpx-vp9 -b:v 0 -crf 36 -row-mt 1 -an Sokara-pos.webm
# poster dari detik terbaik
ffmpeg -ss 6 -i Sokara-pos.mp4 -frames:v 1 -vf "scale=1280:800" -q:v 80 Sokara-pos-poster.webp
```

Batas: mp4 dan webm masing masing maksimal 700 KB, poster maksimal 70 KB. Kalau lebih, naikkan `-crf` 2 angka, ulangi.

Simpan file sumber di `_aset-sumber/` (masuk `.gitignore`). Nama file publik baru: `Sokara-<id>.mp4/.webm/-poster.webp`. File lama pindah ke `_archives/videos-lama/`.

### 7.2 Gambar

- Tangkapan layar studi kasus: 3 per demo, 1440x900 dari jendela yang sama, WebP maksimal 120 KB, untuk galeri di laci cerita. Keterangan satu kalimat per gambar, dicek ke demo aslinya.
- Rancangan dan hasil kedai kopi (S6).
- `og-image.jpg` baru 1200x630 maksimal 120 KB: judul hero + foto potong latar + satu tangkapan Etalase.

### 7.3 Foto

- Hero: `portrait-cutout.webp` (sudah transparan). Buat versi 1x dan 2x, potong kepala sampai lutut.
- Avatar HP: file sudah benar, perbaiki CSS-nya (A3).
- Tentang Saya: tunggu foto kedua dari Bos (bagian 11). Sampai ada, pakai `portrait-about.webp`.

---

## 8. PEKERJAAN DI 7 REPO DEMO

Repo ada di `Documents\KerjaanAI` (AccountingSokaraDemo, BookingSlotTherapist, Kavana Ecommerce, LMS SEKOLAH DEMO, POS EVO, Sokara CRM, Sokara HR). Kerjakan sebelum merekam video.

| Demo | Wajib | Sebaiknya |
|---|---|---|
| Semua | Bahasa Indonesia di layar yang direkam, Rupiah bertitik, nama Indonesia. Banner kecil "Contoh sistem dari aldyalfarisy.my.id" + tombol "Kembali" dan "Tanya di WhatsApp" `(web-demo-<id>)`. | Mode "Coba 2 menit" sesuai `COBA_2_MENIT_SPEC.md`, terbuka otomatis dengan `?tur=1`. |
| Semua (supaya bisa disematkan, T1) | 1) Izinkan disematkan dari portofolio: header `Content-Security-Policy: frame-ancestors 'self' https://aldyalfarisy.my.id https://www.aldyalfarisy.my.id http://localhost:4173 http://127.0.0.1:4173`, dan hapus `X-Frame-Options` kalau ada. Di Vercel lewat `headers` di `vercel.json`, di Netlify lewat file `_headers`. 2) Mode `?embed=1`: sembunyikan banner portofolio, tombol Kembali, dan footer demo, karena portofolio sudah punya bilahnya sendiri. Tampilan harus rapi di lebar 880 px dan di HP. 3) Jembatan pesan B10: kirim `ready`, `tour-step`, `tour-done` ke `window.parent` hanya kalau `?embed=1`, dengan `targetOrigin` portofolio (bukan `*`). Terima `sokara-host` untuk bahasa. | Data contoh dikembalikan ke awal setiap sesi `?embed=1`, supaya setiap pengunjung mulai dari keadaan yang sama. |
| POS EVO | Ganti semua dolar ke Rupiah, label Inggris ("Revenue", "Profit") ke Indonesia. Pastikan indikator offline terlihat. | Tombol simulasi offline di panduan. |
| Accounting | Pindahkan ke subdomain `accounting.aldyalfarisy.my.id`. Alasan utama: saat disematkan, demo di domain lain (`netlify.app`) dianggap pihak ketiga, sehingga penyimpanan browsernya bisa dibatasi (terutama Safari) dan demo bisa tidak jalan normal. Subdomain `aldyalfarisy.my.id` dianggap satu situs dengan portofolio. Tunggu keputusan Bos (bagian 11), sampai itu demo Accounting memakai cadangan "Buka demo" di HP. | Panduan 3 langkah. |
| Sanctuary | Judul tab Indonesia (sekarang "Real-Time Constraint Engine"). | Panduan 3 langkah. |
| Lainnya | Cek ulang semua teks Inggris yang terlihat di layar. | Panduan 3 langkah. |

Prioritas "Coba 2 menit": POS EVO, Sanctuary, Accounting dulu. Label tombol di Etalase "Coba 2 menit di demo lengkap" hanya untuk demo yang sudah punya panduan. Daftarnya di satu konstanta `DEMOS_WITH_TOUR` supaya gampang ditambah.

---

## 9. KUALITAS

### 9.1 Anggaran performa

| Ukuran | Target |
|---|---|
| JS awal (gzip) | maksimal 120 KB (sekarang sekitar 105 KB untuk react + index) |
| Demo disematkan | 0 byte sebelum pengunjung menekan "Coba demonya di sini" |
| LCP HP, CPU 4x lebih lambat | di bawah 2,5 detik (terakhir terukur 2,98) |
| CLS | di bawah 0,05 |
| Video sebelum Etalase terlihat | 0 byte |
| Total unduhan sampai hero selesai | maksimal 350 KB |

Cara: foto hero `srcset` (480, 720, 960, 1200) AVIF dan WebP, `fetchpriority="high"`, prapemuatan font Jost latin saja, bagian di bawah hero lazy (sudah), iframe demo hanya setelah diklik, Lenis hanya di desktop.

### 9.2 Aksesibilitas

- Axe 0 pelanggaran di 390 dan 1440.
- Semua kontrol bisa dipakai keyboard, urutan fokus logis, fokus terlihat (garis 2 px `--biru` jarak 3 px; di latar gelap `--biru-terang`).
- `Dialog` mengunci fokus dan mengembalikan fokus.
- Demo disematkan: status memuat dan cadangan diumumkan `aria-live`, iframe punya `title`.
- Teks minimal 13 px, target sentuh minimal 44 px di HP.

### 9.3 SEO

- Judul dan deskripsi per bahasa (T10). JSON-LD `ProfessionalService` dan `Person` (sudah ada, perbarui). `sitemap.xml` dengan `/` dan `/en/`.
- Setelah T9, isi utama ada di HTML awal.

### 9.4 Tes yang wajib ada

Tambahkan ke `tests/smoke.cjs` (atau file baru `tests/etalase.cjs`, `tests/embed.cjs`, lalu daftarkan di `scripts/verify.cjs`). Untuk tes demo disematkan, jangan bergantung pada internet: pakai `page.setRequestInterception(true)` dan balas permintaan ke domain demo dengan halaman tiruan `tests/fixtures/demo-stub.html` yang mengirim pesan `ready` dan `tour-done`.

1. Navbar gelap di S4, S5, S11, S12. Tidak ada menu aktif di hero. Menu aktif benar di S4, S6, S7, S9, S10.
2. Menu HP: fokus ke link pertama, Tab terkunci, Esc menutup, fokus kembali.
3. Etalase: untuk setiap jenis usaha dan setiap slide, nama file video yang diputar cocok dengan domain.
4. Etalase: hanya satu video diputar. Tidak ada request video sebelum Etalase terlihat.
5. Etalase HP: kartu berikutnya terlihat (lebar kartu aktif kurang dari 92 persen layar).
6. Mode teknis: `?lihat=teknis` mengaktifkan mode teknis dan membuka S8.
7. S3: 6 jenis usaha x 3 momen tampil, "Lihat contohnya" membuka slide yang benar.
8. S5: setiap tautan "Lihat di" membuka slide yang benar.
9. Demo disematkan, desktop: sebelum klik tidak ada iframe dan tidak ada request ke domain demo. Setelah klik, ada satu iframe dengan `src` berisi `embed=1` (dan `tur=1` untuk demo di `DEMOS_WITH_TOUR`) ke domain yang sama dengan bilah alamat. Kembali ke video melepas iframe.
10. Demo disematkan, HP: "Coba demonya di sini" membuka dialog layar penuh; Esc dan tombol kembali browser menutupnya; fokus kembali ke tombol semula.
11. Cadangan: kalau halaman tiruan tidak mengirim `ready`, dalam 8 detik muncul tombol "Buka demo".
12. Jembatan pesan: `tour-done` dari halaman tiruan memunculkan kartu WhatsApp dengan penanda `(web-coba-<id>-selesai)`. Pesan dari origin lain diabaikan.
13. Kalkulator (kalau disetujui Bos): angka di pesan WhatsApp sama dengan angka di layar.
14. Pembanding rancangan (kalau disetujui Bos): panah kanan menggeser 5 persen.
15. Tidak ada kata "dolar", tanda "$", atau label Inggris di bingkai Etalase versi ID (cek poster dan teks).
16. `tests/visual-audit.cjs`: 0 error.

---

## 10. URUTAN KERJA DAN TITIK LAPOR KE BOS

Setiap fase diakhiri `npm run verify` lulus dan screenshot di `docs/hasil-putaran-6/`. Fase dengan tanda **Lapor** wajib menunggu jawaban Bos sebelum lanjut.

| Fase | Isi | Lapor ke Bos |
|---|---|---|
| 0 | Branch baru, pasang `verify` dan `visual-audit`, buat `src/ui/` (bagian 4.6), papan `STATUS_PUTARAN_6.md` terisi semua item | Tidak |
| 1 | Perbaikan A1 sampai A11 memakai komponen dasar. Target: audit 0 error di versi yang ada | **Lapor**: screenshot 390 dan 1440 seluruh halaman |
| 2 | Repo demo (bagian 8): Indonesia + Rupiah + banner, izin disematkan (`frame-ancestors`), mode `?embed=1`, jembatan pesan B10. Lalu rekam 1 video (POS) sesuai 7.1 | **Lapor**: 1 video POS sebelum merekam 6 lainnya |
| 3 | Rekam 6 video lain, tangkapan studi kasus, og-image | Tidak |
| 4 | S4 Etalase Hidup lengkap + T2, T3, T4, T5, T6 | **Lapor**: video layar Etalase di HP dan desktop |
| 5 | T1 demo disematkan: komponen `DemoEmbed`, dialog HP, cadangan, jembatan pesan (B9, B10). Mulai dari POS EVO, lalu 6 demo lainnya | **Lapor**: setelah POS EVO bisa dicoba di dalam halaman (desktop dan HP), sebelum 6 lainnya |
| 6 | S2 hero baru, S3 Satu Hari, S5 Prinsip | **Lapor** |
| 7 | S6, S7, S8, S9, S10, S11, S12 (pembanding rancangan dan kalkulator hanya kalau disetujui Bos) | Tidak |
| 8 | T9, T10, T11, T12, performa, tes lengkap bagian 9.4 | Tidak |
| 9 | Screenshot akhir 7 lebar layar ID dan EN, isi laporan akhir di `STATUS_PUTARAN_6.md` dan `ANTIGRAVITY_HANDOFF.md` bagian 12 | **Lapor** |

Setelah fase 9, Claude memeriksa ulang semuanya. Rilis hanya dengan izin Bos.

---

## 11. YANG DIBUTUHKAN DARI BOS

| # | Kebutuhan | Dipakai di | Kalau belum ada |
|---|---|---|---|
| 1 | Setuju konsep demo asli disematkan dan daftar teks Lampiran A | S2 sampai S9 | Antigravity tetap membangun, tapi tidak dirilis sebelum disetujui |
| 1b | Kalkulator waktu (S9) dan pembanding rancangan (S6): dipakai atau tidak? Keduanya tambahan baru, bukan dari demo yang sudah ada | S6, S9 | Tidak dikerjakan |
| 2 | Foto kedua (santai, setengah badan, wajah jelas) | S7 | `portrait-about.webp` |
| 3 | Boleh menampilkan tautan CV (PDF) dan LinkedIn di bagian Di Balik Layar dan footer? Kalau boleh, versi mana (ID, EN, atau keduanya) | S8, S12 | Hanya LinkedIn |
| 4 | Punya GitHub yang boleh ditampilkan? | S8 | Tidak ditampilkan |
| 5 | Demo Accounting dipindah ke subdomain `accounting.aldyalfarisy.my.id`? | Bagian 8 | Tetap di Netlify |
| 6 | Video perkenalan 45 sampai 60 detik (opsional, rekaman HP) | S7 | Tidak ditampilkan |
| 7 | URL TikTok, Instagram, WA Channel kalau sudah aktif | S12 | "Akun sosial lain menyusul." |

---

## 12. DEFINISI SELESAI

Semua ini harus benar sebelum Bos diminta melihat hasil akhir:

1. Dalam 5 detik pertama di HP, pengunjung melihat wajah Bos dengan jelas, tahu apa yang dia buat, dan tahu tombol apa yang ditekan.
2. Dalam 20 detik, pengunjung bisa mencoba demo kasir asli (POS EVO) tanpa meninggalkan halaman, di desktop maupun HP.
3. Etalase menampilkan rekaman layar asli 1280x800, bahasa Indonesia, Rupiah, selalu cocok dengan alamat di bingkainya.
4. Pemilik usaha melihat masalah usahanya sendiri di S3 sebelum melihat solusi.
5. Rekruter yang membuka `?lihat=teknis` langsung melihat teknologi dan cara kerja tanpa harus mencari.
6. `npm run verify` lulus penuh, termasuk audit tata letak 0 error di 7 lebar layar.
7. Axe 0, LCP HP di bawah 2,5 detik, CLS di bawah 0,05.
8. Tidak ada angka, testimoni, atau klaim fitur yang tidak bisa dibuktikan.
9. Laporan di `STATUS_PUTARAN_6.md` cocok dengan kode dan screenshot.

---

## LAMPIRAN A: TEKS BARU (ID dan EN)

Gabungkan (merge) ke `src/locales/content.ts` di bawah kunci yang disebut, jangan menimpa objek utuh. Kunci yang sudah ada dan disebut di sini (`hero.ctaSecondary`, `work.subtitle`) diganti nilainya. Bentuk objek ID dan EN wajib identik. Teks lama yang tidak disebut di sini tetap dipakai. Pertanyaan `faqExtra` ditambahkan ke grup "Soal kepercayaan".

```json
{
  "id": {
    "hero": {
      "ctaSecondary": "Coba sistemnya",
      "replyTime": "Biasanya saya balas dalam satu hari kerja.",
      "chips": [
        {
          "title": "Transaksi tersimpan",
          "desc": "walau internet putus",
          "target": "sokara-pos-evo"
        },
        {
          "title": "Jadwal bentrok dicegah",
          "desc": "Ruang Melati, 13.00",
          "target": "sokara-sanctuary"
        }
      ],
      "liveAll": "{n} contoh sistem sedang online",
      "liveFallback": "Contoh sistem bisa dicoba sekarang"
    },
    "masalah": {
      "title": "Satu hari di usaha Anda",
      "lead": "Pilih jenis usaha Anda. Ini gambaran umum yang sering terjadi, bukan cerita klien.",
      "withSystem": "Dengan sistem yang pas:",
      "seeExample": "Lihat contohnya",
      "times": [
        "08.00",
        "13.00",
        "21.00"
      ],
      "moments": {
        "toko": [
          {
            "fix": "Kasir tetap mencatat penjualan walau internet mati.",
            "target": "sokara-pos-evo"
          },
          {
            "fix": "Kalau stok kurang, kasir membetulkannya satu klik tanpa keluar dari layar jual.",
            "target": "sokara-pos-evo"
          },
          {
            "fix": "Setiap penjualan langsung masuk pembukuan, dan catatan yang tidak seimbang langsung ditolak.",
            "target": "sokara-accounting"
          }
        ],
        "fnb": [
          {
            "fix": "Pesanan diketuk atau di-scan langsung tercatat, tanpa ketik ulang.",
            "target": "sokara-pos-evo"
          },
          {
            "fix": "Jadwal disusun di satu layar, dengan usulan tukar shift sekali klik.",
            "target": "sokara-hrms"
          },
          {
            "fix": "Sistem memberi peringatan sebelum ada karyawan yang kelelahan.",
            "target": "sokara-hrms"
          }
        ],
        "klinik": [
          {
            "fix": "Booking dicek terhadap terapis, ruangan, dan antrean sekaligus, jadi bentrok dicegah.",
            "target": "sokara-sanctuary"
          },
          {
            "fix": "Kalau ada yang batal, tamu di daftar tunggu otomatis dapat slotnya.",
            "target": "sokara-sanctuary"
          },
          {
            "fix": "Jadwal staf tersusun di satu tempat dan tidak hilang walau internet putus.",
            "target": "sokara-hrms"
          }
        ],
        "distributor": [
          {
            "fix": "Penjualan dan pembelian langsung masuk pembukuan yang sama.",
            "target": "sokara-accounting"
          },
          {
            "fix": "Catatan yang tidak seimbang ditolak saat diisi, jadi tidak menumpuk sampai tutup buku.",
            "target": "sokara-accounting"
          },
          {
            "fix": "Calon pembeli dan nilai penawarannya terpantau di satu papan.",
            "target": "sokara-crm"
          }
        ],
        "sekolah": [
          {
            "fix": "Jawaban ujian tersimpan di perangkat siswa kalau koneksi putus.",
            "target": "sokara-lms"
          },
          {
            "fix": "Guru mengoreksi lewat tampilan terbagi dengan pintasan keyboard.",
            "target": "sokara-lms"
          },
          {
            "fix": "Orang tua bisa melihat nilai, rapor, dan tagihan sendiri.",
            "target": "sokara-lms"
          }
        ],
        "online": [
          {
            "fix": "Pesanan masuk lewat toko online dengan alur lengkap sampai nomor resi.",
            "target": "kavana-lifestyle"
          },
          {
            "fix": "Website yang rapi di HP, mulai dari paket Website Usaha.",
            "target": "contoh-website"
          },
          {
            "fix": "Pilihan bayar, kode promo, dan pengiriman sudah satu alur, lengkap dengan email konfirmasi.",
            "target": "kavana-lifestyle"
          }
        ]
      }
    },
    "work": {
      "subtitle": "Semuanya contoh sistem. Tonton rekamannya, lalu coba demonya langsung di sini.",
      "viewAs": "Lihat sebagai",
      "viewOwner": "Pemilik usaha",
      "viewTech": "Orang teknis",
      "techLabel": "Teknologi",
      "techDecisionLabel": "Keputusan teknis",
      "online": "Online",
      "btnOpen": "Buka di tab baru",
      "techDecision": {
        "pos": "Data kasir disimpan dulu di perangkat (IndexedDB), jadi transaksi tidak bergantung pada server.",
        "kavana": "Harga barang disalin ke setiap pesanan saat checkout, jadi perubahan harga nanti tidak mengubah pesanan lama.",
        "accounting": "Hitungan uang memakai Decimal.js dan setiap catatan buku besar dirantai dengan SHA-256, jadi perubahan diam diam terdeteksi.",
        "hrms": "Aturan kelelahan dicek setiap jadwal berubah, lalu sistem mengusulkan pertukaran shift dari staf berisiko tinggi.",
        "crm": "Perubahan kartu tampil seketika (optimistic update) lalu disinkronkan, jadi papan terasa cepat.",
        "sanctuary": "Setiap booking dievaluasi terhadap tiga variabel sekaligus: terapis, ruangan atau alat, dan antrean.",
        "lms": "Jawaban ujian disimpan lewat PWA di perangkat siswa, dan akses dibagi empat peran (admin, guru, siswa, orang tua)."
      },
      "tryHint": "Demo asli, dibuka langsung di halaman ini.",
      "btnTry": "Coba demonya di sini",
      "btnTryTour": "Coba 2 menit di sini",
      "btnBack": "Kembali ke video"
    },
    "prinsip": {
      "title": "Yang saya perhatikan saat membangun sistem",
      "seeIn": "Lihat di:",
      "items": [
        {
          "title": "Tetap jalan saat internet putus",
          "desc": "Kasir tetap bisa transaksi, jadwal karyawan dan jawaban ujian tidak hilang saat koneksi putus di tengah jalan.",
          "targets": [
            "sokara-pos-evo",
            "sokara-hrms",
            "sokara-lms"
          ]
        },
        {
          "title": "Angka uang dihitung teliti",
          "desc": "Hitungan rupiah, diskon, dan kode promo dihitung tanpa membulatkan sembarangan.",
          "targets": [
            "sokara-accounting",
            "kavana-lifestyle"
          ]
        },
        {
          "title": "Salah input dicegah sebelum terjadi",
          "desc": "Catatan yang tidak seimbang ditolak, jadwal yang bentrok dicegah, nominal besar diisi lewat tombol cepat.",
          "targets": [
            "sokara-accounting",
            "sokara-sanctuary",
            "sokara-crm"
          ]
        }
      ]
    },
    "process": {
      "compareTitle": "Contoh rancangan dan hasil jadi",
      "compareDraft": "Contoh rancangan",
      "compareFinal": "Hasil jadi",
      "compareNote": "Contoh untuk website kedai kopi. Rancangan seperti ini yang Anda lihat dan setujui sebelum DP.",
      "compareOpen": "Lihat hasil jadinya",
      "compareHandle": "Geser untuk membandingkan rancangan dan hasil jadi",
      "deliverablesTitle": "Yang Anda terima",
      "deliverables": [
        "Sistem yang sudah dipasang dan dicoba bersama tim Anda",
        "Pelatihan untuk tim Anda",
        "Pendampingan 30 hari setelah berjalan, tanpa biaya tambahan",
        "Kode, akun hosting, dan domain diserahkan ke Anda setelah pelunasan",
        "Catatan tertulis cara pakai dan cara sistemnya bekerja",
        "Balasan biasanya dalam satu hari kerja"
      ]
    },
    "aiFlow": {
      "title": "Cara saya bekerja dengan AI",
      "steps": [
        {
          "who": "Anda",
          "title": "Cerita cara kerja usaha Anda"
        },
        {
          "who": "Saya",
          "title": "Merancang alur dan aturan bisnisnya"
        },
        {
          "who": "AI",
          "title": "Membantu menulis kode, jadi lebih cepat"
        },
        {
          "who": "Saya",
          "title": "Menguji: internet putus, input salah, angka uang"
        },
        {
          "who": "Anda",
          "title": "Mencoba versi awal sebelum lanjut"
        }
      ],
      "note": "AI mempercepat penulisan kode. Rancangan, aturan bisnis, dan pengujian tetap saya pegang."
    },
    "teknis": {
      "title": "Di balik layar",
      "subtitle": "Untuk rekruter dan tim teknis.",
      "howTitle": "Cara saya membangun",
      "how": [
        "Spesifikasi tertulis dulu (alur, data, aturan bisnis), baru kode.",
        "Alur kerja beberapa agent AI dengan peran berbeda: merancang, membangun, menguji, meninjau.",
        "Tes otomatis untuk alur penting sebelum dipasang.",
        "Pemeriksaan keamanan untuk kode yang ditulis dengan bantuan AI sebelum dipasang."
      ],
      "stackTitle": "Teknologi di 7 contoh sistem",
      "siteTitle": "Web ini sendiri",
      "site": [
        "Diuji otomatis di 7 ukuran layar",
        "Tanpa pelanggaran aksesibilitas otomatis (axe)",
        "Dua bahasa, Indonesia dan Inggris"
      ],
      "links": {
        "cv": "Lihat CV",
        "linkedin": "LinkedIn",
        "github": "GitHub"
      }
    },
    "calc": {
      "title": "Hitung dulu waktu yang terpakai",
      "hours": "Berapa jam per minggu habis untuk mencatat dan merekap manual?",
      "people": "Berapa orang yang ikut mengerjakan?",
      "share": "Perkiraan bagian yang bisa dibantu sistem",
      "result": "Sekitar {x} jam per bulan terpakai untuk rekap manual.",
      "saved": "Kalau {p} persennya dibantu sistem, itu sekitar {y} jam per bulan yang bisa dipakai untuk hal lain.",
      "note": "Hitungan kasar dari angka Anda sendiri, bukan janji hasil.",
      "send": "Kirim hitungan ini ke WhatsApp",
      "waText": "Halo Aldy, saya hitung di web Anda: {h} jam per minggu untuk rekap manual, {o} orang, sekitar {x} jam per bulan. Saya mau tanya sistem yang bisa membantu. (web-hitung)"
    },
    "faqExtra": {
      "q": "Contoh sistem di halaman ini sungguhan?",
      "a": "Ya. Itu sistem yang benar-benar jalan dan bisa Anda coba langsung, diisi data contoh. Pembayaran di contoh toko online hanya simulasi. Sistem untuk usaha Anda dibuat mengikuti cara kerja dan data Anda sendiri."
    },
    "contactExtra": {
      "replyTime": "Biasanya saya balas dalam satu hari kerja."
    },
    "embed": {
      "loading": "Membuka demo...",
      "fallback": "Demo ini lebih nyaman dibuka di tab sendiri.",
      "fallbackBtn": "Buka demo",
      "step": "Langkah {n} dari {total}",
      "doneTitle": "Sudah dicoba. Mau sistem seperti ini untuk usaha Anda?",
      "doneBtn": "Tanya di WhatsApp",
      "note": "Ini demo asli dengan data contoh. Jangan isi data pribadi atau data usaha sungguhan.",
      "waText": "Halo Aldy, saya baru mencoba demo {nama} di web Anda. Saya mau tanya untuk usaha saya. (web-coba-{id})",
      "waTextDone": "Halo Aldy, saya sudah mencoba demo {nama} sampai selesai. Saya mau sistem seperti ini untuk usaha saya. (web-coba-{id}-selesai)",
      "close": "Tutup"
    }
  },
  "en": {
    "hero": {
      "ctaSecondary": "Try the systems",
      "replyTime": "I usually reply within one working day.",
      "chips": [
        {
          "title": "Sale saved",
          "desc": "even with the internet down",
          "target": "sokara-pos-evo"
        },
        {
          "title": "Double booking blocked",
          "desc": "Melati Room, 13.00",
          "target": "sokara-sanctuary"
        }
      ],
      "liveAll": "{n} sample systems online now",
      "liveFallback": "Sample systems you can try now"
    },
    "masalah": {
      "title": "A day in your business",
      "lead": "Pick your type of business. This is a common picture, not a client story.",
      "withSystem": "With the right system:",
      "seeExample": "See the example",
      "times": [
        "08.00",
        "13.00",
        "21.00"
      ],
      "moments": {
        "toko": [
          {
            "fix": "The register keeps recording sales even when the internet is down.",
            "target": "sokara-pos-evo"
          },
          {
            "fix": "When stock runs short, the cashier fixes it in one click without leaving the sales screen.",
            "target": "sokara-pos-evo"
          },
          {
            "fix": "Every sale goes straight into the books, and unbalanced entries are rejected right away.",
            "target": "sokara-accounting"
          }
        ],
        "fnb": [
          {
            "fix": "Orders are tapped or scanned and recorded instantly, no retyping.",
            "target": "sokara-pos-evo"
          },
          {
            "fix": "The schedule is built on one screen, with one-click shift swap suggestions.",
            "target": "sokara-hrms"
          },
          {
            "fix": "The system warns you before anyone on staff burns out.",
            "target": "sokara-hrms"
          }
        ],
        "klinik": [
          {
            "fix": "Each booking is checked against therapist, room, and queue at once, so clashes are blocked.",
            "target": "sokara-sanctuary"
          },
          {
            "fix": "When someone cancels, the next guest on the waitlist gets the slot automatically.",
            "target": "sokara-sanctuary"
          },
          {
            "fix": "Staff schedules live in one place and are not lost when the internet drops.",
            "target": "sokara-hrms"
          }
        ],
        "distributor": [
          {
            "fix": "Sales and purchases go straight into the same set of books.",
            "target": "sokara-accounting"
          },
          {
            "fix": "Unbalanced entries are rejected as they are entered, so they never pile up until closing.",
            "target": "sokara-accounting"
          },
          {
            "fix": "Prospects and their deal values are tracked on one board.",
            "target": "sokara-crm"
          }
        ],
        "sekolah": [
          {
            "fix": "Exam answers are saved on the student's device when the connection drops.",
            "target": "sokara-lms"
          },
          {
            "fix": "Teachers grade in a split view with keyboard shortcuts.",
            "target": "sokara-lms"
          },
          {
            "fix": "Parents can see grades, report cards, and bills on their own.",
            "target": "sokara-lms"
          }
        ],
        "online": [
          {
            "fix": "Orders come in through an online store with the full flow up to the tracking number.",
            "target": "kavana-lifestyle"
          },
          {
            "fix": "A website that looks right on phones, starting with the Business Website package.",
            "target": "contoh-website"
          },
          {
            "fix": "Payment options, promo codes, and shipping are one flow, with confirmation emails.",
            "target": "kavana-lifestyle"
          }
        ]
      }
    },
    "work": {
      "subtitle": "All of these are sample systems. Watch the recording, then try the demo right here.",
      "viewAs": "View as",
      "viewOwner": "Business owner",
      "viewTech": "Technical",
      "techLabel": "Technology",
      "techDecisionLabel": "Technical decision",
      "online": "Online",
      "btnOpen": "Open in a new tab",
      "techDecision": {
        "pos": "Register data is stored on the device first (IndexedDB), so sales never depend on the server.",
        "kavana": "Item prices are copied into each order at checkout, so later price changes never alter past orders.",
        "accounting": "Money math uses Decimal.js and every ledger entry is chained with SHA-256, so silent edits are detectable.",
        "hrms": "Fatigue rules are checked on every schedule change, and the system suggests swaps away from high-risk staff.",
        "crm": "Card changes appear instantly (optimistic updates) and sync after, so the board feels fast.",
        "sanctuary": "Every booking is evaluated against three variables at once: therapist, room or equipment, and queue.",
        "lms": "Exam answers are stored on the student's device through a PWA, and access is split into four roles (admin, teacher, student, parent)."
      },
      "tryHint": "The real demo, opened right on this page.",
      "btnTry": "Try the demo here",
      "btnTryTour": "Try 2 minutes here",
      "btnBack": "Back to the video"
    },
    "prinsip": {
      "title": "What I pay attention to when building a system",
      "seeIn": "See it in:",
      "items": [
        {
          "title": "Keeps working when the internet drops",
          "desc": "The register keeps taking sales, and staff schedules and exam answers are not lost when the connection drops midway.",
          "targets": [
            "sokara-pos-evo",
            "sokara-hrms",
            "sokara-lms"
          ]
        },
        {
          "title": "Money is calculated carefully",
          "desc": "Rupiah amounts, discounts, and promo codes are calculated without careless rounding.",
          "targets": [
            "sokara-accounting",
            "kavana-lifestyle"
          ]
        },
        {
          "title": "Input mistakes are stopped early",
          "desc": "Unbalanced entries are rejected, clashing bookings are blocked, and large amounts are filled with quick buttons.",
          "targets": [
            "sokara-accounting",
            "sokara-sanctuary",
            "sokara-crm"
          ]
        }
      ]
    },
    "process": {
      "compareTitle": "A sample draft and the finished result",
      "compareDraft": "Sample draft",
      "compareFinal": "Finished result",
      "compareNote": "A sample for a coffee shop website. This is the kind of draft you see and approve before the deposit.",
      "compareOpen": "See the finished site",
      "compareHandle": "Drag to compare the draft and the finished result",
      "deliverablesTitle": "What you get",
      "deliverables": [
        "A system that is installed and tested together with your team",
        "Training for your team",
        "30 days of support after launch, at no extra cost",
        "Code, hosting account, and domain handed over to you after full payment",
        "Written notes on how to use the system and how it works",
        "Replies usually within one working day"
      ]
    },
    "aiFlow": {
      "title": "How I work with AI",
      "steps": [
        {
          "who": "You",
          "title": "Tell me how your business runs"
        },
        {
          "who": "Me",
          "title": "I design the flow and the business rules"
        },
        {
          "who": "AI",
          "title": "Helps write the code, so it goes faster"
        },
        {
          "who": "Me",
          "title": "I test it: internet down, wrong input, money math"
        },
        {
          "who": "You",
          "title": "You try the first version before we continue"
        }
      ],
      "note": "AI speeds up writing the code. The design, business rules, and testing stay with me."
    },
    "teknis": {
      "title": "Behind the scenes",
      "subtitle": "For recruiters and technical teams.",
      "howTitle": "How I build",
      "how": [
        "A written spec first (flows, data, business rules), then code.",
        "A multi-agent AI workflow with separate roles: planning, building, testing, reviewing.",
        "Automated tests for key flows before anything ships.",
        "A security review of AI-assisted code before it ships."
      ],
      "stackTitle": "Technology across the 7 sample systems",
      "siteTitle": "This website itself",
      "site": [
        "Automatically tested at 7 screen sizes",
        "No automated accessibility violations (axe)",
        "Two languages, Indonesian and English"
      ],
      "links": {
        "cv": "View CV",
        "linkedin": "LinkedIn",
        "github": "GitHub"
      }
    },
    "calc": {
      "title": "First, count the time it takes",
      "hours": "How many hours a week go into manual recording and recaps?",
      "people": "How many people are involved?",
      "share": "Rough share a system could help with",
      "result": "About {x} hours a month go into manual recaps.",
      "saved": "If {p} percent of that is handled by a system, that is about {y} hours a month for other things.",
      "note": "A rough count from your own numbers, not a promised result.",
      "send": "Send this count on WhatsApp",
      "waText": "Hi Aldy, I counted on your site: {h} hours a week on manual recaps, {o} people, about {x} hours a month. I'd like to ask about a system that could help. (web-count)"
    },
    "faqExtra": {
      "q": "Are the sample systems on this page real?",
      "a": "Yes. They are working systems you can try right away, filled with sample data. Payments in the sample online store are simulated. A system for your business is built around how you work and your own data."
    },
    "contactExtra": {
      "replyTime": "I usually reply within one working day."
    },
    "embed": {
      "loading": "Opening the demo...",
      "fallback": "This demo works better in its own tab.",
      "fallbackBtn": "Open the demo",
      "step": "Step {n} of {total}",
      "doneTitle": "You have tried it. Want a system like this for your business?",
      "doneBtn": "Ask on WhatsApp",
      "note": "This is the real demo with sample data. Please do not enter personal or real business data.",
      "waText": "Hi Aldy, I just tried the {nama} demo on your website. I'd like to ask about it for my business. (web-try-{id})",
      "waTextDone": "Hi Aldy, I tried the {nama} demo all the way through. I'd like a system like this for my business. (web-try-{id}-done)",
      "close": "Close"
    }
  }
}
```

Catatan teks:
- "Calon pembeli dan nilai penawarannya terpantau di satu papan" (distributor momen 3) dan "Pilihan bayar, kode promo, dan pengiriman sudah satu alur, lengkap dengan email konfirmasi" (online momen 3) harus dicek ke demo CRM dan KAVANA sebelum tampil.
- Semua `techDecision` diambil dari `techDetails` yang sudah ada. Kalau ada yang tidak sesuai demo, ubah kalimatnya, jangan ubah demonya.

---

## LAMPIRAN B: KODE ACUAN

Kode di bawah sudah diperiksa logikanya. Sesuaikan nama kelas dengan CSS Modules, tapi jangan ubah logikanya tanpa alasan tertulis di STATUS.

### B1. Navbar gelap di atas bagian gelap

```ts
// src/hooks/useNavTheme.ts
import { useEffect, useState } from 'react';

export function useNavTheme(navHeight = 72): 'light' | 'dark' {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  useEffect(() => {
    const darks = Array.from(document.querySelectorAll<HTMLElement>('[data-nav-theme="dark"]'));
    if (!darks.length) return;
    const inView = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.isIntersecting ? inView.add(e.target) : inView.delete(e.target);
        setTheme(inView.size ? 'dark' : 'light');
      },
      // garis tipis setinggi navbar di bagian atas layar
      { rootMargin: `0px 0px -${window.innerHeight - navHeight}px 0px`, threshold: 0 },
    );
    darks.forEach((d) => io.observe(d));
    return () => io.disconnect();
  }, [navHeight]);
  return theme;
}
```

Hitung ulang saat ukuran layar berubah (`resize`), karena `rootMargin` memakai tinggi layar. Bagian yang dimuat lazy belum ada di DOM saat hook ini jalan pertama. Panggil ulang setelah semua `Suspense` selesai, misalnya dengan menaruh hook di komponen yang dirender setelah bagian lazy, atau dengan `MutationObserver` pada `main` yang memicu ulang efek.

### B2. Menu aktif

```ts
// src/hooks/useActiveSection.ts
import { useEffect, useState } from 'react';

// Konstanta di LUAR komponen supaya efek tidak dibuat ulang setiap render.
export const NAV_IDS = ['work', 'process', 'about', 'paket', 'faq'];
// Bagian tanpa menu: dipetakan ke menu lain, atau '' (tidak ada yang menyala).
export const NAV_ALIAS: Record<string, string> = { prinsip: 'work', masalah: '', teknis: 'about', pesan: '', introHero: '' };

export function useActiveSection(ids = NAV_IDS, alias = NAV_ALIAS) {
  const [active, setActive] = useState('');
  useEffect(() => {
    const all = [...ids, ...Object.keys(alias)];
    const els = all.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        // garis tipis di 35 persen tinggi layar: hanya satu bagian yang bisa melintasinya
        const hit = entries.find((e) => e.isIntersecting);
        if (!hit) return;
        const id = hit.target.id in alias ? alias[hit.target.id] : hit.target.id;
        setActive(ids.includes(id) ? id : '');
      },
      { rootMargin: '-35% 0px -64% 0px', threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ids, alias]);
  return active;
}
```

Bagian lazy belum ada di DOM saat efek pertama jalan. Jalankan ulang efek setelah semua bagian termuat (misal dengan state `sectionsReady` yang diset dari `Suspense` terakhir, atau `MutationObserver` pada `main`).

Pil yang bergeser: satu elemen `span` absolut di dalam daftar menu, posisi dan lebarnya diambil dari `getBoundingClientRect` link aktif, `transition: transform 200ms, width 200ms`. Saat `active === ''`, opasitas 0.

### B3. Media yang selalu cocok dengan proyeknya

```tsx
// src/ui/Media.tsx (inti)
export function Media({ id, webm, mp4, poster, active }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = usePrefersReducedMotion();
  const saveData = (navigator as any).connection?.saveData === true;
  useEffect(() => {
    const v = ref.current;
    if (!v || reduce || saveData) return;
    if (!active) { v.pause(); return; }
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.4 });
    io.observe(v);
    const onVis = () => (document.hidden ? v.pause() : null);
    document.addEventListener('visibilitychange', onVis);
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', onVis); v.pause(); };
  }, [active, reduce, saveData]);
  return (
    <video key={id} ref={ref} muted playsInline loop preload="none" poster={poster} data-project={id}>
      <source src={webm} type="video/webm" />
      <source src={mp4} type="video/mp4" />
    </video>
  );
}
```

`key={id}` wajib. Tanpanya, browser tetap memutar video lama walau `<source>` berganti (penyebab bug putaran 5).

### B4. Etalase HP dengan scroll-snap

```css
/* Etalase.module.css */
.track { display: flex; gap: 12px; overflow-x: auto; scroll-snap-type: x mandatory; scroll-padding-inline: 20px; padding-inline: 20px; scrollbar-width: none; }
.track::-webkit-scrollbar { display: none; }
.card { flex: 0 0 86%; scroll-snap-align: start; min-width: 0; }
@media (min-width: 1024px) { .track { overflow: visible; scroll-snap-type: none; } }
```

```ts
// slide aktif dari posisi scroll (HP)
useEffect(() => {
  const t = trackRef.current; if (!t) return;
  const io = new IntersectionObserver((es) => {
    for (const e of es) if (e.isIntersecting && e.intersectionRatio > 0.6) setIndex(Number((e.target as HTMLElement).dataset.index));
  }, { root: t, threshold: [0.6] });
  t.querySelectorAll('[data-index]').forEach((c) => io.observe(c));
  return () => io.disconnect();
}, [projects]);
// panah dan batang progres: t.children[i].scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' })
```

### B5. Momen yang sedang dibaca di S3

```ts
const io = new IntersectionObserver((es) => {
  for (const e of es) if (e.isIntersecting) setMoment(Number((e.target as HTMLElement).dataset.moment));
}, { rootMargin: '-45% 0px -45% 0px' });
```

### B6. Tombol WhatsApp melayang yang tidak menutupi tombol

```ts
// Sembunyi saat bagian tertentu terlihat, dan beri ruang aman di bawah konten.
const HIDE_WHEN_VISIBLE = ['#work', '#pesan', 'footer'];
useEffect(() => {
  const els = HIDE_WHEN_VISIBLE.map((s) => document.querySelector(s)).filter(Boolean) as Element[];
  const seen = new Set<Element>();
  const io = new IntersectionObserver((es) => {
    for (const e of es) (e.intersectionRatio > 0.25 ? seen.add(e.target) : seen.delete(e.target));
    setHidden(seen.size > 0);
  }, { threshold: [0, 0.25, 0.5] });
  els.forEach((el) => io.observe(el));
  return () => io.disconnect();
}, []);
```

```css
/* src/ui/Section.module.css: ruang aman di bawah setiap bagian untuk tombol melayang */
@media (max-width: 1023px) { .section > .container:last-child { padding-bottom: 96px; } }
```

### B7. Status demo online

```ts
// src/lib/demoStatus.ts
const KEY = 'sokara_demo_status';
export async function checkDemos(urls: string[]): Promise<Record<string, boolean>> {
  try {
    const cached = JSON.parse(sessionStorage.getItem(KEY) || 'null');
    if (cached && Date.now() - cached.t < 10 * 60 * 1000) return cached.r;
  } catch {}
  const ping = (u: string) => {
    const c = new AbortController();
    const t = setTimeout(() => c.abort(), 5000);
    return fetch(u, { mode: 'no-cors', cache: 'no-store', signal: c.signal })
      .then(() => true).catch(() => false).finally(() => clearTimeout(t));
  };
  const res = await Promise.all(urls.map(ping));
  const r = Object.fromEntries(urls.map((u, i) => [u, res[i]]));
  try { sessionStorage.setItem(KEY, JSON.stringify({ t: Date.now(), r })); } catch {}
  return r;
}
```

Panggil dari `requestIdleCallback` (cadangan `setTimeout(..., 2000)`), jangan saat halaman baru dimuat.

### B8. Kalkulator waktu (kalau disetujui Bos)

```ts
const perMonth = Math.round(hours * people * 4.33);
const saved = Math.round(perMonth * (share / 100));
```

### B9. Demo disematkan, sisi portofolio

```tsx
// src/ui/DemoEmbed.tsx (inti)
const DEMO_ORIGINS = [
  'https://pos.aldyalfarisy.my.id', 'https://kavana.aldyalfarisy.my.id', 'https://sokaraaccountingdemo.netlify.app',
  'https://hrms.aldyalfarisy.my.id', 'https://crm.aldyalfarisy.my.id', 'https://spa.aldyalfarisy.my.id', 'https://lms.aldyalfarisy.my.id',
];
export const DEMOS_WITH_TOUR = new Set<string>([/* isi id demo yang panduan Coba 2 menit-nya sudah jadi */]);

export function DemoEmbed({ project, onClose }: { project: Project; onClose: () => void }) {
  const { locale } = useLocale();
  const ref = useRef<HTMLIFrameElement>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'fallback'>('loading');
  const [done, setDone] = useState(false);
  const origin = new URL(project.link).origin;
  const src = `${project.link}${project.link.includes('?') ? '&' : '?'}embed=1${DEMOS_WITH_TOUR.has(project.id) ? '&tur=1' : ''}`;

  useEffect(() => {
    const t = window.setTimeout(() => setState((s) => (s === 'loading' ? 'fallback' : s)), 8000);
    const onMsg = (e: MessageEvent) => {
      if (e.origin !== origin || !DEMO_ORIGINS.includes(e.origin)) return;
      const d = e.data;
      if (!d || d.type !== 'sokara-demo') return;
      if (d.event === 'ready') {
        setState('ready');
        ref.current?.contentWindow?.postMessage({ type: 'sokara-host', lang: locale }, origin);
        track('demo_embed', { project: project.id, result: 'ready' });
      }
      if (d.event === 'tour-done') { setDone(true); track('demo_tour_done', { project: project.id }); }
    };
    window.addEventListener('message', onMsg);
    return () => { window.clearTimeout(t); window.removeEventListener('message', onMsg); };
  }, [origin, project.id, locale]);

  useEffect(() => { if (state === 'fallback') track('demo_embed', { project: project.id, result: 'fallback' }); }, [state, project.id]);

  return (
    <div className={styles.embed}>
      <div className={styles.bar}>{/* domain, Buka di tab baru, Tutup (onClose) */}</div>
      {state !== 'fallback' && (
        <iframe key={project.id} ref={ref} src={src} title={`Demo ${project.title}`}
          allow="clipboard-write" referrerPolicy="strict-origin-when-cross-origin" className={styles.frame} />
      )}
      {state === 'loading' && <div className={styles.loading} aria-live="polite">{/* poster + Membuka demo... */}</div>}
      {state === 'fallback' && <div className={styles.fallback} aria-live="polite">{/* Demo ini lebih nyaman dibuka di tab sendiri. [Buka demo] */}</div>}
      {done && <div className={styles.done}>{/* Sudah dicoba. Mau sistem seperti ini? [Tanya di WhatsApp] */}</div>}
    </div>
  );
}
```

`DemoEmbed` hanya dirender setelah pengunjung menekan "Coba demonya di sini", dan dilepas lagi saat ganti slide atau Tutup. Di bawah 1024 px, bungkus dengan `Dialog` layar penuh.

### B10. Demo disematkan, sisi demo (tambahkan di 7 repo demo)

```ts
// src/embedBridge.ts di setiap demo. Panggil initEmbedBridge('pos') saat aplikasi siap.
const PORTFOLIO_ORIGINS = ['https://aldyalfarisy.my.id', 'https://www.aldyalfarisy.my.id', 'http://localhost:4173', 'http://127.0.0.1:4173'];

export const isEmbedded = () =>
  new URLSearchParams(location.search).get('embed') === '1' && window.parent !== window;

export function initEmbedBridge(id: string) {
  if (!isEmbedded()) return { step: () => {}, done: () => {} };
  const parentOrigin = PORTFOLIO_ORIGINS.find((o) => document.referrer.startsWith(o)) ?? PORTFOLIO_ORIGINS[0];
  const send = (event: string, extra: Record<string, unknown> = {}) =>
    window.parent.postMessage({ type: 'sokara-demo', id, event, ...extra }, parentOrigin);
  window.addEventListener('message', (e) => {
    if (!PORTFOLIO_ORIGINS.includes(e.origin) || e.data?.type !== 'sokara-host') return;
    // ganti bahasa demo sesuai e.data.lang kalau demo punya dua bahasa
  });
  send('ready');
  return {
    step: (step: number, total: number) => send('tour-step', { step, total }),
    done: () => send('tour-done'),
  };
}
```

Header izin disematkan (contoh Vercel, `vercel.json` di repo demo):

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "Content-Security-Policy", "value": "frame-ancestors 'self' https://aldyalfarisy.my.id https://www.aldyalfarisy.my.id http://localhost:4173 http://127.0.0.1:4173" }
      ]
    }
  ]
}
```

Untuk Netlify (`public/_headers` atau `_headers` di folder hasil build):

```
/*
  Content-Security-Policy: frame-ancestors 'self' https://aldyalfarisy.my.id https://www.aldyalfarisy.my.id http://localhost:4173 http://127.0.0.1:4173
```

Kalau demo sudah punya header `Content-Security-Policy` lain, gabungkan `frame-ancestors` ke header yang sama, jangan buat dua header.
