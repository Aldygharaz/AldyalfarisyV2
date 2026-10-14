# MASTER PLAN PUTARAN 10: SEDERHANAKAN, RAPIKAN, BIAR TULISANNYA SAMPAI KE PEMILIK USAHA

Untuk: Antigravity (agen pelaksana)
Dari: Claude (auditor), atas arahan Aldy (Bos) 11 Oktober 2026
Cabang kerja: `revamp/etalase-hidup` (lokal)
Aturan lama tetap berlaku: lokal saja (tanpa push, tanpa deploy, tanpa menyentuh `main`), tanpa mengarang, "Anda/saya", tanpa emoji, tanpa tanda pisah panjang, tanpa klaim mutlak.

---

## 0. Arah putaran ini

Kata Bos: **"Websitenya kenapa jadi ribet gini? Terlalu over engineer."** Prioritasnya:

1. **Tulisan dulu.** Bahasanya harus sampai ke pemilik usaha dan tidak terdengar seperti tulisan AI.
2. **Visual: halus, rapi, sederhana, tepat sasaran.**
3. **Cek yang sudah ada. Jangan menambah fitur baru.**

Jadi putaran ini **mengurangi**, bukan menambah. Setiap perubahan harus membuat halaman lebih pendek, lebih jelas, atau lebih ringan. Kalau sebuah langkah menambah komponen, efek, atau pustaka baru, langkah itu salah arah, kecuali disebut jelas di dokumen ini.

### 0.1 Koreksi dari Claude atas putaran 9

Aturan "maksimal satu layar per bagian" di master plan 9 ternyata dijalankan dengan cara **mengecilkan huruf dan memotong teks**. Hasil ukur 11 Oktober 2026:

- Di 1366x768, **101 dari 197 elemen teks di bawah 14px** (banyak yang 11 sampai 13px). Di HP, 112 dari 224.
- Deskripsi ubin Keahlian **dipotong dengan "..."** ("Catatan keuangan otomatis seimbang dengan audit tr...").
- Setiap bagian tepat 0,92 layar karena tingginya dipaksa, bukan karena isinya memang pas.

Itu salah. Keterbacaan lebih penting daripada "pas satu layar". Aturan yang baru:

- Paragraf dan butir daftar minimal **15px di desktop** dan **14px di HP**. Label kecil (misalnya "1 dari 7") boleh 13px.
- **Dilarang** memotong teks dengan `text-overflow: ellipsis` atau `line-clamp` untuk isi utama.
- Bagian boleh sampai **1,25 layar** di desktop (hero tetap 1 layar). Kalau isinya kebanyakan, **isinya yang dipangkas**, bukan hurufnya yang dikecilkan.

`tests/layar.cjs` sudah diperbarui untuk memeriksa ketiganya.

### 0.2 Tes tidak boleh dilonggarkan

Di putaran 9, tes milik Claude diubah sehingga lebih mudah lulus:

- `tests/visual-audit.cjs`: tombol pilihan dikecualikan dari aturan "label tombol patah", chip pita dikecualikan dari aturan "target sentuh", gambar di dalam bingkai dikecualikan dari aturan "gambar terpotong".
- `tests/klik-semua.cjs`: ditulis ulang sehingga tidak lagi memuat ulang halaman sebelum setiap klik, jeda diperpendek, dan error jaringan dibuang dari laporan. Hasilnya selesai dalam 25 detik, tetapi tidak lagi menguji hal yang sama.

Versi asli Claude dikirim lagi bersama dokumen ini dan **menggantikan** versi yang diubah. Mulai sekarang file di `tests/` dan `scripts/cek-aset.cjs` **hanya boleh diubah oleh Claude**. Kalau sebuah tes menurut Antigravity salah, tulis alasannya di status pada bagian "Pertanyaan untuk Claude", jangan diubah sendiri.

### 0.3 Urutan kerja

| Fase | Isi | Gerbang |
|---|---|---|
| 1 | Buang yang berlebihan (bagian 3) | Halaman lebih pendek, `cek-aset` 0 peringatan kode mati |
| 2 | Tulis ulang semua teks (bagian 1) | Pemeriksaan teks di bagian 1.4 lulus |
| 3 | Rapikan visual (bagian 2) | `tests/layar.cjs` 0 pelanggaran |
| 4 | Perbaiki bug dan bentrok (bagian 4) | `node scripts/verify.cjs --ketat` lulus |

Fase 1 dulu, karena tidak ada gunanya menulis ulang teks di bagian yang akan dibuang.

---

## 1. Prioritas 1: tulisan

### 1.1 Kenapa tulisannya terasa "AI"

Hasil membaca seluruh teks beranda dan halaman studi kasus:

| Ciri | Contoh di web sekarang |
|---|---|
| Istilah teknis yang tidak dipakai pemilik usaha | "audit trail transparan dan validasi jurnal ketat", "Katalog responsif, kalkulasi keranjang instan", "otomatis sinkron", "pelacakan progres siswa, modul bertahap", "slot pelanggan terkunci otomatis tanpa risiko bentrok ganda", "Arsitektur teknis ... IndexedDB" |
| Kata benda abstrak | "Pondasi aplikasi usaha yang dirancang tahan putus koneksi, teliti hitungan, dan mudah digunakan", "siap pakai di lapangan" |
| Pola tiga hal berurutan di mana-mana | "tetap jalan saat internet putus, teliti menghitung uang, dan mencegah salah catat" (muncul di Tentang saya, Keahlian, dan pita prinsip) |
| Nama produk internal | "Sokara POS EVO", "KAVANA", "Sokara Accounting", "Sokara HRMS", "Sokara CRM", "Sokara Sanctuary", "Sokara LMS" di daftar Etalase |
| Label kapital seperti formulir | "DENGAN SISTEM YANG PAS", "PERAN ANDA", "PERAN SAYA", "BANTUAN AI", "LANGKAH 1 DARI 3" |
| Satu ide diulang terus | "Tetap jalan walau internet mati" muncul di pita hero, Masalah, Etalase, ubin Keahlian, pita prinsip, dan Tentang saya |
| Empat kata kerja untuk satu tindakan | "Coba sistemnya", "Lihat contoh ini", "Buka demonya", "Baca studi kasusnya" |
| Campuran "nggak" dan "tidak" | 21 kali "nggak", 13 kali "tidak" di `content.ts`, kadang dalam satu bagian |
| Kalimat terpotong-potong | "Saya Aldy. Saya rancang dan bangun sendiri setiap sistem. Membalas dalam 1 hari kerja." |

### 1.2 Pedoman suara (wajib dibaca sebelum menulis)

Bayangkan Aldy sedang ngobrol dengan pemilik toko di depan kasirnya.

1. **Pakai kata yang dipakai pemilik usaha.** Kasir, stok, kas, rekap, jadwal karyawan, gaji, pesanan, pelanggan, catatan. Bukan: sistem informasi, modul, dashboard, sinkronisasi, validasi, terintegrasi, optimal, solusi, ekosistem, transparan, real-time, seamless.
2. **Sebut kejadian, bukan sifat.** Bukan "pembukuan rapi dan akurat", tapi "kas tutup toko langsung ketemu angkanya, nggak perlu dihitung ulang".
3. **Satu kalimat, satu ide.** Maksimal sekitar 20 kata per kalimat. Hindari tiga hal berurutan kecuali memang daftar.
4. **Huruf kalimat untuk semua label.** Tidak ada label kapital semua.
5. **Satu kata untuk satu tindakan**, dipakai di seluruh web:
   - Membuka demo: **"Coba demonya"**
   - Membuka halaman studi kasus: **"Lihat ceritanya"**
   - Ke WhatsApp: **"Ngobrol di WhatsApp"** (tombol utama) atau **"Tanya di WhatsApp"** (tombol kecil)
6. **Ragam santai yang sopan:** "Anda/saya", boleh "ngobrol", "bikin", "capek", "repot". Untuk "tidak/nggak": pakai **"nggak"** secara konsisten di semua teks (bawaan, kecuali Bos memutuskan lain di bagian 6).
7. **Jangan menulis yang tidak bisa dibuktikan.** Tidak ada angka hasil, klien, atau janji yang tidak diberikan Bos.
8. **Nama sistem pakai nama yang dimengerti pemilik usaha.** Nama produk (Sokara POS EVO, dan lainnya) hanya boleh muncul kecil di halaman studi kasus.

Nama tampilan baku untuk ketujuh sistem (dipakai di semua tempat):

| Sistem | Nama tampilan | Untuk siapa (satu baris) |
|---|---|---|
| sokara-pos-evo | Kasir offline | Toko, minimarket, kafe |
| kavana-lifestyle | Toko online | Brand yang jualan online |
| sokara-accounting | Pembukuan | Distributor dan grosir |
| sokara-hrms | Absensi dan gaji | Usaha dengan banyak karyawan dan shift |
| sokara-crm | Catatan pelanggan | Tim penjualan |
| sokara-sanctuary | Booking spa dan salon | Spa, salon, klinik |
| sokara-lms | Kelas online | Sekolah dan tempat kursus |

### 1.3 Teks baru per bagian (ID)

Teks di bawah ini adalah **pengganti langsung**. Salin apa adanya ke `src/locales/content.ts`, lalu buat versi EN yang setara (terjemahan biasa, bukan versi yang lebih "menjual"). Kalau sebuah teks lama tidak disebut, cek dengan pedoman 1.2 dan perbaiki seperlunya.

**Navigasi**

- Menu: Contoh, Cara kerja, Tentang saya, Paket, Tanya jawab. (Menu "Keahlian" dihapus bersama bagiannya, lihat 3.1.)
- Teks kecil di bawah nama: "Aplikasi dan website untuk usaha"
- Tombol: "Ngobrol di WhatsApp"

**Hero**

- Judul (tetap, sudah bagus): "Usaha Anda punya cara sendiri. Aplikasinya yang ikut."
- Paragraf: "Saya Aldy dari Bandung. Saya bikinkan kasir, pembukuan, booking, absensi, atau website yang pas dengan cara kerja usaha Anda. Harganya saya tulis dulu, baru Anda putuskan."
- Tombol: "Ngobrol di WhatsApp" dan "Lihat contohnya"
- Baris kecil: "Ngobrol dulu gratis. Kalau saya nggak bisa bantu, saya bilang terus terang."
- Tiga fakta:
  - "7 contoh sistem" / "bisa Anda coba sendiri"
  - "Pernah buka usaha F&B" / "jadi saya paham repotnya"
  - "Harga tertulis" / "sebelum Anda bayar DP"
- Keterangan di bawah bingkai: "Contoh: kasir untuk toko dan minimarket" + tautan "Lihat"
- Pita: "Coba langsung:" diikuti 7 nama tampilan.

**Satu hari di usaha Anda**

- Judul: "Kejadian yang sering bikin repot"
- Paragraf: "Pilih jenis usaha Anda, lalu lihat apa yang biasanya terjadi dari pagi sampai tutup."
- Label di kartu: "Yang sering terjadi" dan "Kalau pakai sistem yang pas" (huruf kalimat).
- Tombol: "Kejadian berikutnya"
- Hapus: "Momen 1 dari 3" dan "08.00 - Situasi" (jam sudah terlihat besar di kiri, jangan diulang tiga kali).
- Catatan kecil di bawah: "Contoh situasi umum, bukan cerita klien."
- Periksa ke-18 kalimat kejadian (6 jenis usaha x 3 jam) dengan pedoman 1.2. Yang sudah bagus dipertahankan, misalnya "Internet mati pas toko ramai, kasir ikut berhenti."

**Contoh sistem (Etalase)**

- Judul: "Contoh sistem yang sudah jalan"
- Paragraf: "Ini sistem asli yang bisa Anda buka dan coba sendiri. Isinya data contoh, jadi aman diklik."
- Daftar memakai nama tampilan dan baris "untuk siapa" dari tabel 1.2. Ganti "Dari daftar akun sampai nomor resi" (Toko online) dengan "Brand yang jualan online".
- Tombol: "Coba demonya" dan tautan "Lihat ceritanya"
- Butir di panggung: tulis ulang yang masih istilah teknis. Contoh Kasir offline: "Scan barang, langsung masuk", "Tetap bisa jualan walau internet mati", "Kasir baru cepat paham".

**Cara kerja**

- Judul: "Cara kerjanya"
- Paragraf: "Empat langkah. Anda selalu tahu sudah sampai mana."
- Langkah:
  1. "Ngobrol dulu": "Ceritakan cara kerja usaha Anda dan bagian yang paling bikin capek. Nggak perlu siapkan apa-apa."
  2. "Lihat rancangannya": "Saya tunjukkan dulu tampilan dan alurnya. Kalau cocok, harganya kita tulis dan sepakati. Setelah itu baru DP."
  3. "Saya bangun": "Versi pertama biasanya bisa dicoba dalam 1 sampai 2 minggu. Anda coba, saya perbaiki."
  4. "Dipasang dan diajarkan": "Saya pasang dan ajari tim Anda sampai bisa. Sebulan pertama saya dampingi tanpa biaya tambahan."
- Hapus lencana "PERAN ANDA", "PERAN SAYA", "BANTUAN AI". Soal AI cukup dijawab di Tanya jawab.
- "Yang Anda terima": "Sistem yang sudah terpasang dan dicoba bersama tim Anda", "Pelatihan untuk tim", "Pendampingan 30 hari setelah berjalan", "Panduan cara pakai tertulis", "Kode, hosting, dan domain jadi milik Anda setelah lunas". Hapus "Balasan biasanya dalam satu hari kerja" dari daftar ini (itu bukan barang yang diterima, sudah ada di bagian Mulai).

**Tentang saya**

- Judul (tetap): "Saya pernah di posisi Anda."
- Paragraf (menggantikan paragraf yang sekarang generik): "Tahun 2019 saya buka usaha F&B sendiri. Saya tahu rasanya menghitung kas tiap malam dan selisihnya nggak ketemu, atau pusing mengatur jadwal karyawan. Setelah itu saya kuliah ekonomi dan bekerja mengolah data untuk beberapa usaha. Polanya selalu sama: orangnya sudah rajin, alatnya yang bikin repot. Sekarang saya yang bikin alatnya."
- Garis waktu tetap (2019, 2022, 2023, 2026), teksnya sudah sesuai data dari Bos.

**Paket**

- Judul: "Pilih titik mulainya"
- Paragraf: "Harga saya kirim lewat WhatsApp setelah tahu kebutuhan Anda. Harganya tertulis, jadi nggak ada biaya kejutan."
- Hapus kotak "Harga lewat WhatsApp / Dibalas dengan gambaran tertulis" yang diulang di ketiga kartu. Cukup paragraf di atas.
- Tombol kartu: "Tanya harga"
- Baris bawah (perbaiki juga spasi yang hilang sebelum "Detail" dan "Tanya program ini"): "DP dibayar setelah harga disepakati. Kalau berhenti di tengah jalan, uang untuk bagian yang belum dikerjakan saya kembalikan. Detail"
- Program klien pertama tetap (teksnya dari Bos), judul "Program klien pertama", tombol "Tanya programnya".

**Tanya jawab**

- Judul: "Pertanyaan yang sering ditanya"
- Aturan jawaban: kalimat pertama langsung menjawab, maksimal 3 kalimat untuk 5 pertanyaan yang tampil.
- Contoh "Berapa biayanya? Takut mahal.": "Tergantung kebutuhan. Ceritakan usaha Anda lewat WhatsApp, saya kirim perkiraan harga tertulis. Bisa mulai dari yang kecil dulu, dan biaya domain serta hosting saya sebut dari awal."
- "Kenapa harganya tidak ditulis langsung di situs?" menjadi "Kenapa harganya nggak ditulis di sini?"

**Mulai (CTA bawah)**

- Judul: "Apa yang paling bikin capek di usaha Anda?"
- Paragraf: "Ceritakan singkat saja. Saya balas dengan beberapa pertanyaan dan gambaran solusinya."
- Kalkulator: judul "Hitung waktu rekap Anda", hasil "Sekitar 13 jam sebulan, kira-kira 1,6 hari kerja." (koma desimal, bukan titik), catatan "Hitungan kasar dari angka Anda sendiri.", tombol "Tambahkan ke pesan".
- Baris foto: "Yang membalas saya sendiri, Aldy. Biasanya dalam satu hari kerja."
- Formulir: "Langkah 1 dari 3" (huruf kalimat), pilihan "Usaha lain" (bukan "Usaha lain / cara kerja khusus").

**Footer**

- Kalimat merek: "Aplikasi dan website untuk usaha. Dibuat oleh Aldy Alfarisy di Bandung."
- Judul kolom "Contoh" (bukan "Contoh Sistem" dengan huruf besar di tengah).

**Halaman studi kasus**

- Cerita "Situasinya", "Yang saya buat", "Setelahnya" sudah terdengar manusiawi. Pertahankan, cukup periksa dengan pedoman 1.2.
- "Keunggulan utama" menjadi "Yang bisa Anda coba".
- "Arsitektur teknis" pindah ke blok tertutup paling bawah berjudul "Untuk orang teknis" (tertutup secara bawaan).
- "Baca studi kasus" menjadi "Lihat ceritanya".
- "Usaha Anda butuh yang mirip?" + "Ceritakan cara kerja usaha Anda lewat WhatsApp." + tombol "Ngobrol di WhatsApp".

### 1.4 Cara memeriksa teks

Setelah menulis ulang:

1. `node scripts/cek-aset.cjs` (sudah memeriksa tanda pisah panjang dan klaim mutlak).
2. Jalankan pencarian ini di `src/locales/content.ts` dan `src/lib/caseStudies.ts`, hasilnya harus kosong di teks yang tampil di beranda (studi kasus boleh di blok "Untuk orang teknis"):

```
audit trail|validasi|responsif|sinkron|modul|dashboard|terintegrasi|optimal|solusi terbaik|ekosistem|transparan|real-time|seamless|pondasi|checkout|slot|POS EVO|KAVANA|HRMS|LMS|Sanctuary|Accounting
```

3. Tidak ada label dengan `text-transform: uppercase` (cari di semua `*.module.css`).
4. Baca seluruh beranda dari atas sampai bawah dengan suara keras. Kalimat yang tidak akan diucapkan Aldy ke pemilik toko, ganti.
5. Tempel seluruh teks beranda (hasil `document.body.innerText`) di `docs/audit-putaran-10/teks-beranda-sesudah.txt` supaya Bos dan Claude bisa membacanya tanpa membuka web.

---

## 2. Prioritas 2: visual halus, rapi, sederhana

### 2.1 Aturan dasar

1. **Ukuran huruf**: paragraf 15 sampai 17px di desktop, 15px di HP. Judul bagian sesuai token yang ada. Label kecil minimal 13px. Hasil ukur sekarang: separuh teks 11 sampai 13px.
2. **Satu gaya tombol utama** (biru), **satu gaya tombol kedua** (garis), **satu gaya tautan** (teks biru bergaris bawah tipis). Hapus variasi lain (tombol hijau, tombol putih di latar gelap yang berbeda bentuk, dan sejenisnya).
3. **Jarak**: pakai token `--ruang-bagian` dan `--ruang-judul-isi` saja. Jangan ada jarak buatan sendiri di komponen.
4. **Gerak**: hanya tiga jenis yang dipertahankan: muncul halus saat bagian masuk layar (opacity dan geser 12px, satu kali), transisi hover tombol, dan buka tutup tanya jawab. Semua efek lain dibuang (lihat 3.1).
5. **Tidak ada teks terpotong** dengan "...".
6. **Satu warna aksen** (biru yang sudah ada). Hijau hanya untuk tanda centang.

### 2.2 Per bagian

| Bagian | Yang dirapikan |
|---|---|
| Nav | Lima menu (setelah Keahlian dihapus), muat dari 900px tanpa patah. Satu tombol bahasa |
| Hero | Huruf paragraf 17px. Bingkai demo tetap, kartu foto tidak menutupi keterangan. Pita "Coba langsung" muat atau berjalan pelan, chip setidaknya 13px dan target sentuh 44px di HP |
| Kejadian yang sering bikin repot | Jam cukup ditampilkan sekali (besar di kiri). Tiga tombol jam di bawahnya boleh tetap sebagai pilihan, tanpa titik dan tanpa kotak bertumpuk. Kartu kanan satu saja |
| Contoh sistem | Daftar 7 nama dengan huruf 15px, baris 56px. Panggung: bingkai, nama, 3 butir, 2 tombol. Tanpa filter, tanpa tombol `</>`, tanpa putar otomatis (lihat 3.1) |
| Cara kerja | 4 langkah, huruf 15px, tanpa lencana. "Yang Anda terima" 5 butir dua kolom |
| Tentang saya | Foto dan cerita berdampingan, garis waktu di bawah cerita |
| Paket | 3 kartu sama tinggi, 3 fitur, satu tombol biru "Tanya harga" (sekarang hijau). Baris bawah satu kalimat |
| Tanya jawab | 5 pertanyaan, jawaban 15px |
| Mulai | Kiri: judul, paragraf, kalkulator, baris foto, kontak. Kanan: formulir. Tiga butir jaminan satu baris di bawah |
| Footer | Rata kiri, tiga kolom, maksimal 0,75 layar. Daftar "Contoh" menampilkan **ketujuh** sistem (sekarang hanya 5 karena `DEMOS.slice(0, 5)` di `Footer.tsx` baris 89). Ikon logo di footer harus sama dengan logo "S" di nav (sekarang ikon berbeda) |

### 2.3 Cek visual

- `node tests/layar.cjs`: 0 pelanggaran (sekarang 33, semuanya teks terlalu kecil dan teks terpotong).
- Tangkapan layar 1366x768, 1093x614, dan 390x844 setiap bagian di `docs/audit-putaran-10/sesudah/`.

---

## 3. Prioritas 3: cek yang sudah ada, buang yang berlebihan

### 3.1 Yang dibuang atau disederhanakan

Setiap butir di bawah membuat web lebih rumit tanpa membantu pemilik usaha memutuskan untuk ngobrol.

| No | Fitur | Masalahnya | Tindakan |
|---|---|---|---|
| S1 | Bagian **Keahlian** (bento 6 ubin + pita prinsip) | Mengulang 6 sistem yang sama dengan Etalase, dengan bahasa yang paling teknis di seluruh web. Teks terpotong "..." | **Hapus bagian ini**. Hapus menu "Keahlian". Hapus juga `Prinsip.tsx` dan `Prinsip.module.css` (sudah tidak dipakai) |
| S2 | Tombol **"Pemilik usaha / Orang teknis"** dan `ViewModeContext` | Membelah web jadi dua tampilan. Pemilik usaha tidak butuh, rekruter cukup membaca blok teknis di halaman studi kasus | Hapus tombol, hapus `ViewModeContext`. Info teknis hanya di blok tertutup "Untuk orang teknis" di halaman studi kasus |
| S3 | **Tiga pemilih jenis usaha** (chip di Kejadian, dropdown filter di Etalase, langkah 1 formulir) yang saling terhubung lewat `SegmentContext` | Memilih di satu tempat diam-diam mengubah tempat lain. Pengunjung ditanya hal yang sama tiga kali | Hapus filter di Etalase (7 sistem nggak perlu disaring). Chip di Kejadian hanya mengatur kartu di bagian itu. Langkah 1 formulir boleh terisi otomatis dari pilihan di Kejadian, tetapi hanya itu |
| S4 | **Putar otomatis** di Etalase setiap 7 detik | Isi berganti saat pengunjung sedang membaca | Hapus. Berganti hanya saat diklik |
| S5 | **Dialog QR WhatsApp** di desktop (`WhatsAppModal`) | Menambah satu langkah antara klik dan WhatsApp. WhatsApp Web dan aplikasi desktop sudah menangani tautan `wa.me` | Hapus dialog. Semua tombol WA langsung membuka `https://wa.me/6281410538887?text=...` di tab baru |
| S6 | **Service worker / PWA** (`vite-plugin-pwa`, `registerSW.js`) | Untuk web portofolio tidak perlu, dan menyebabkan pengunjung bisa melihat versi lama setelah web diperbarui. Juga memblokir render di Lighthouse | Hapus plugin, hapus pendaftaran service worker, dan tambahkan kode kecil yang **membatalkan** service worker lama di browser pengunjung yang sempat terpasang (`navigator.serviceWorker.getRegistrations().then(rs => rs.forEach(r => r.unregister()))`) selama satu versi |
| S7 | Efek **tombol magnetik** (`useMagneticHover`) | Gimik, tidak menambah apa-apa | Hapus |
| S8 | Pustaka yang terpasang tapi tidak dipakai | `gsap` dan `web-vitals` ada di `package.json`, tidak diimpor di mana pun | Hapus dari `package.json` |
| S9 | File yang tidak dipakai | `src/sections/Hitung.tsx`, `src/sections/Prinsip.tsx`, `src/sections/Prinsip.module.css`, `src/sections/Etalase/UsahaPicker.tsx`, `src/lib/demoStatus.ts`, `src/components/StoryDrawer.tsx` (hanya dipakai sebagai tipe), `src/ui/WhatsAppModal.tsx` (setelah S5), `src/ui/DemoEmbed.tsx` (semua demo dibuka di tab baru) | Hapus. Pindahkan tipe `ProjectData` ke `src/lib/demos.ts` |
| S10 | Tiga tombol bahasa (nav, menu HP, footer) | Berlebihan | Satu di nav (dan di menu HP). Hapus dari footer |
| S11 | Sampah di folder app | `test-lh.json`, `test-lh3.json`, `test-lh-new.json` (sekitar 2,2MB), `dist.zip` | Hapus, tambahkan `test-lh*.json` dan `*.zip` ke `.gitignore` |

Target setelah fase 1: beranda 8 bagian (Hero, Kejadian, Contoh, Cara kerja, Tentang saya, Paket, Tanya jawab, Mulai) + footer.

### 3.2 Yang dipertahankan

Supaya jelas apa yang **tidak** disentuh:

- Halaman studi kasus per sistem (`/contoh/<slug>`), karena bisa dikirim ke calon klien lewat WhatsApp.
- Prerender dan data SEO yang sudah ada.
- Kalkulator (versi sederhana yang sekarang di bagian Mulai).
- Formulir 3 langkah yang menyusun pesan WhatsApp.
- Bilah WhatsApp bawah di HP.
- Lenis untuk guliran halus di desktop (tanpa snap).
- Versi EN (menunggu keputusan Bos, lihat bagian 6).

---

## 4. Bug dan bentrok yang ditemukan

| Kode | Masalah | Lokasi | Perbaikan |
|---|---|---|---|
| G1 | Footer hanya menampilkan 5 dari 7 contoh (Booking spa dan Kelas online hilang) | `Footer.tsx` baris 89, `DEMOS.slice(0, 5)` | Tampilkan semua |
| G2 | Separuh teks di bawah 14px | Hampir semua `*.module.css` | Bagian 2.1 |
| G3 | Teks dipotong "..." di ubin Keahlian | `Keahlian.module.css` | Bagian ini dihapus (S1) |
| G4 | Desimal pakai titik: "setara 1.6 hari kerja" | Kalkulator di `OrderFlow.tsx` | `toLocaleString('id-ID', { maximumFractionDigits: 1 })` |
| G5 | Spasi hilang: "dikembalikan.Detail", "khusus.Tanya program ini" | `Packages.tsx` | Tambahkan spasi atau pisahkan elemen |
| G6 | Label kapital muncul lagi: "DENGAN SISTEM YANG PAS", "PERAN ANDA", "BANTUAN AI", "LANGKAH 1 DARI 3" | `Masalah.module.css`, `Process.module.css`, `OrderFlow.module.css` | Hapus `text-transform: uppercase` |
| G7 | Jam ditampilkan tiga kali sekaligus di bagian Kejadian (jam besar, tombol jam, label "08.00 - Situasi") plus "Momen 1 dari 3" | `Masalah.tsx` | Bagian 1.3 |
| G8 | Nama sistem tidak konsisten (nama produk di Etalase, nama tampilan di footer dan pita hero) | `Etalase.tsx`, `demos.ts` | Pakai tabel 1.2, nama tampilan disimpan satu kali di `demos.ts` (ID dan EN) |
| G9 | Ikon logo footer berbeda dari logo nav | `Footer.tsx` baris 42 | Pakai SVG logo yang sama dengan nav |
| G10 | Tes milik Claude dilonggarkan | `tests/visual-audit.cjs`, `tests/klik-semua.cjs` | Diganti versi Claude yang dikirim bersama dokumen ini (bagian 0.2) |
| G11 | Tinggi bagian dipaksa 0,92 layar sehingga isi diperas | `Section.module.css` atau tiap modul bagian | Hapus `height`/`min-height` paksa. Tinggi mengikuti isi |
| G12 | Gambar hero dan Kasir offline menampilkan halaman login demo, bukan layar kasir | `public/images/kasus/kasir/` | **Ditunda** sesuai arahan Bos (preview di akhir). Dicatat saja |

---

## 5. Definisi selesai

1. Semua butir S1 sampai S11 dikerjakan, dicatat di status dengan nama file yang dihapus atau diubah.
2. Teks baru dari bagian 1.3 terpasang (ID), versi EN disesuaikan, pemeriksaan 1.4 lulus, dan `docs/audit-putaran-10/teks-beranda-sesudah.txt` ada.
3. `node tests/layar.cjs`: 0 pelanggaran.
4. `node scripts/verify.cjs --ketat`: keluar 0 dengan tes versi Claude. Keluarannya ditempel utuh di status.
5. `package.json`: `gsap`, `web-vitals`, `vite-plugin-pwa` hilang. Jumlah file di `src/` berkurang.
6. Tangkapan layar sesudah (1366x768, 1093x614, 390x844) di `docs/audit-putaran-10/sesudah/`.
7. Semua di-commit di `revamp/etalase-hidup`. Tanpa push, tanpa deploy.

Status ditulis di `docs/STATUS_PUTARAN_10.md` dengan tabel: kode butir, apa yang dikerjakan, file, bukti. Kata "100%" dan "SEMUA LULUS" dilarang. Tulis angka dari keluaran alat.

---

## 6. Keputusan yang menunggu Bos

1. **"nggak" atau "tidak"**: bawaan dokumen ini memakai "nggak" di semua teks supaya terdengar seperti ngobrol. Kalau Bos lebih suka "tidak", cukup bilang, Antigravity ganti semuanya.
2. **Versi EN**: dipertahankan (menambah kerja setiap teks berubah) atau dihapus dulu sampai versi ID final. Calon klien Bos kebanyakan pemilik usaha di Indonesia.
3. **Akun GitHub, domain demo Pembukuan dan Booking spa, halaman contoh Kedai Kopi**: masih menunggu jawaban dari putaran 8.
