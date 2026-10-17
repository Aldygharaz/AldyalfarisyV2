# MASTER PLAN PUTARAN 17: ISI, TULISAN, DAN SUSUNAN BAGIAN

Disusun oleh Claude, 17 Oktober 2026. Sumbernya:
- Seluruh teks yang tampil di beranda ID, beranda EN, dan halaman contoh (dibaca dari web yang dibangun dari kode laptop).
- Isi `src/locales/content.ts` dan `src/lib/caseStudies.ts`.
- Profil Bos di dokumen Project `konteks-aldy/`.

**Lingkup putaran ini: isi dan tulisan.** Tampilan pratinjau demo diurus Bos sendiri. Desain, warna, dan animasi jangan diubah, kecuali satu perpindahan urutan bagian (S1).

---

## 0. Penilaian singkat

Isi web sekarang sudah sampai ke pemilik usaha:
- Hero dibuka dengan masalah yang dirasakan.
- Tujuh demo asli menjadi bintangnya.
- Cerita "Saya pernah di posisi Anda" terasa manusiawi.
- FAQ menjawab ketakutan yang nyata ("Saya gaptek", "Takut mahal", "Sudah pernah kecewa").
- Gaya "nggak" dan kalimat pendek sudah konsisten di beranda ID.

Yang tersisa ada empat jenis:
1. **Salah ketik dan pelanggaran aturan tulisan** (bagian 1). Kecil, tapi terlihat oleh pembaca teliti.
2. **Versi EN tidak setara dengan ID** (bagian 2). Ada bagian EN yang masih memakai teks lama, ada yang memakai "we", dan nama sistem tidak seragam.
3. **Bukti kepercayaan masih tipis** (bagian 3). Ini peningkatan terbesar yang bisa dilakukan tanpa menambah fitur.
4. **Susunan bagian dan teks mati** (bagian 4).

---

## 1. Perbaikan tulisan ID (wajib)

| No | Lokasi | Sekarang | Ganti jadi |
|---|---|---|---|
| T1 | `content.ts`, `masalah.moments.klinik[1].fix` | "...otomatis dapat jadwalnyanya." | "...otomatis dapat jadwalnya." |
| T2 | `content.ts`, `process.steps[1].desc` | "Kalau cocok, harganya kita tulis dan sepakati." | "Kalau cocok, harganya saya tulis dan Anda setujui." (aturan: tanpa "kita") |
| T3 | `caseStudies.ts`, teks "Yang saya buat" kasir | "Ada internet atau tidak, transaksi jalan terus. Barcode di-scan langsung tercatat, tidak perlu klik kolom pencarian dulu." | "Ada internet atau nggak, transaksi jalan terus. Barcode di-scan langsung tercatat, nggak perlu klik kolom pencarian dulu." |
| T4 | `caseStudies.ts`, semua paragraf cerita | Masih ada 2 kata "tidak" di kalimat ngobrol | Ganti ke "nggak". Label, tombol, dan judul tetap boleh "tidak". |
| T5 | `content.ts` dan `caseStudies.ts`, catatan demo toko online | "Coba kode promo DISKON10 atau GRATISONGKIR." | **Cek dulu di demo kavana**, kode mana yang benar-benar berlaku. Catatan lama menyebut `KAVANA10`. Tulis kode yang terbukti jalan, dan catat hasil ceknya di status. |

Setelah selesai, jalankan:
```
grep -rn "nyanya\|\bkita\b\|\bkami\b" src/locales/content.ts src/lib/caseStudies.ts
```
Bagian ID harus kosong.

---

## 2. Versi EN setara dengan ID (wajib)

Keputusan Bos: versi Inggris tetap ada. Jadi isinya harus setara, bukan sisa versi lama.

### 2.1 Bagian "Cara kerja" EN masih teks lama

EN sekarang lebih panjang dari ID, memakai "we", dan langkah 3 menonjolkan AI. Ganti `process` versi EN menjadi:

| Kunci | Teks EN baru |
|---|---|
| `title` | How it works |
| `subtitle` | Four steps. You always know where things stand. |
| `steps[0]` | **Talk first.** Tell me how your business runs and which part wears you out most. No need to prepare anything. |
| `steps[1]` | **See the design.** I show you the screens and the flow first. If it fits, I put the price in writing and you approve it. Only then comes the deposit. |
| `steps[2]` | **The system gets built.** A first version you can try is usually ready in 1 to 2 weeks. You try it, I fix it. |
| `steps[3]` | **Installed and taught.** I install it and train your team until they are comfortable. For the first month I support you at no extra cost. |
| `deliverables` | Samakan jumlah dan isinya dengan ID (5 butir): "A system installed and tested with your team", "Training for your team", "30 days of support after launch", "A written guide on how to use it", "Code, hosting, and domain are yours after full payment". Hapus butir keenam "Replies usually within one working day"; itu sudah tampil di penanda jam kerja. |

Cari juga sisa "we", "our", atau "us" di seluruh teks EN, lalu ganti dengan "I" atau "you". Contohnya "You try the first version before we continue" di `content.ts` sekitar baris 1426. Baris itu ada di `aiFlow`, yang sebenarnya teks mati dan ikut dihapus di S2.

### 2.2 Bagian Tentang EN

- `p3` EN masih menyebut "worked as a data analyst". Bos tidak pernah punya jabatan data analyst formal; yang ada pekerjaan freelance. Ganti `p1` sampai `p3` EN dengan terjemahan teks ID baru di bagian 3.2.

### 2.3 Lima FAQ teratas EN berbeda dengan ID

`FAQ.tsx` baris 26 sampai 40 memilih lima pertanyaan teratas dengan regex. Untuk EN, pertanyaan "What if the system has a problem..." tidak cocok dengan pola `/bermasalah|issues|trouble/`, jadi yang tampil malah pertanyaan lain.

Perbaikan: beri setiap item FAQ kunci `id` di `content.ts`, versi ID dan EN memakai id yang sama: `biaya`, `harga-tidak-ditulis`, `cara-bayar`, `kalau-tidak-cocok`, `lama`, `bermasalah`, `karyawan`, `gaptek`, `pernah-kecewa`, `pakai-ai`, `aplikasi-jadi`, `data`, `pindah-vendor`, `contoh-sungguhan`. Lalu `topFiveQuestions` memilih berdasarkan daftar id `['biaya', 'harga-tidak-ditulis', 'lama', 'bermasalah', 'data']`, bukan regex. Urutan item EN di dalam grup juga disamakan dengan ID.

### 2.4 Nama sistem dan menu EN harus seragam

| Tempat | Sekarang | Jadi |
|---|---|---|
| Etalase dan footer EN | "Accounting" | "Bookkeeping" (sama dengan chip hero) |
| Etalase EN | "Shops, marts, cafes" | "Shops, minimarkets, cafes" |
| Footer EN, menu | "Live demos" | "Sample systems" (sama dengan menu atas) |
| Footer EN, judul kolom | "Samples" | "Sample systems" |
| Footer EN | "Apps and websites for business." | "Apps and websites for businesses." |
| Bagian Mulai EN | "Cancel anytime with partial refund" | "You can stop midway" |
| Bagian Mulai EN | "Free consultation" | "Free to chat" |

Setelah selesai, buka `/en` dari atas sampai bawah. Satu sistem harus selalu memakai nama yang sama di hero, etalase, halaman contoh, dan footer.

---

## 3. Bukti kepercayaan (peningkatan terbesar)

Pengunjung yang belum kenal Bos bertanya: "Orang ini beneran bisa, dan pernah dibayar orang lain?" Sekarang jawabannya hanya satu baris di hero ("Klien luar negeri sejak 2023") dan satu baris di linimasa. Padahal itu bukti paling kuat yang Bos punya, dan bukti itu nyata.

### 3.1 Ulasan klien asli dari Upwork atau Fiverr (menunggu Bos)

Kalau Bos punya ulasan bintang dari klien Upwork atau Fiverr, itu **testimoni sungguhan**, bukan karangan, dan boleh ditampilkan.

**Yang perlu Bos siapkan** (lihat keputusan B1):
- 2 sampai 3 ulasan: teks aslinya (boleh dipotong, tapi tidak diubah), negara klien, bintang, dan bulan/tahun.
- Tautan profil Upwork atau Fiverr Bos, supaya pengunjung bisa memeriksa sendiri.

**Cara tampilnya:**
- Satu baris kartu kecil di dalam bagian Tentang, di bawah linimasa. Tidak membuat bagian baru.
- Judulnya: "Kata klien sebelumnya" (EN: "What past clients said").
- Setiap kartu berisi kutipan pendek (paling banyak 25 kata), lalu "Klien dari [negara], lewat [Upwork/Fiverr], [bulan tahun]".
- Di bawahnya, tautan "Lihat profil saya di Upwork" yang terbuka di tab baru.
- Ulasan berbahasa Inggris ditampilkan apa adanya di versi EN. Di versi ID, tampilkan teks asli diikuti terjemahan kecil di bawahnya.
- **Jangan** mengarang, menggabungkan, atau memoles isi ulasan. Kalau Bos belum mengirim ulasan, bagian ini tidak dibuat.

### 3.2 Teks bagian Tentang yang lebih kuat

Teks sekarang masih memakai frasa umum "bekerja mengolah data untuk beberapa usaha", dan tidak menjelaskan peran AI di sini. Ganti dengan:

**ID**
- `title`: Saya pernah di posisi Anda.
- `p1`: Tahun 2019 saya buka usaha F&B sendiri. Tiap malam ngitung kas, dan selisihnya sering nggak ketemu. Nyusun jadwal karyawan juga bikin pusing.
- `p2`: Setelah lulus Ekonomi, sejak 2023 saya bikin laporan dan dashboard untuk klien luar negeri. Usahanya beda-beda, polanya sama: orangnya sudah rajin, alatnya yang bikin repot.
- `p3`: Sekarang saya yang bikin alatnya. Kodenya saya tulis dengan bantuan AI supaya lebih cepat dan lebih terjangkau. Rancangan, aturan bisnis, dan pengujiannya tetap saya pegang sendiri.

**EN**
- `title`: I've been where you are.
- `p1`: In 2019 I opened my own F&B business. Every night I counted the cash, and the numbers often didn't add up. Building staff schedules was a headache too.
- `p2`: After my economics degree, I started building reports and dashboards for overseas clients in 2023. Different businesses, same pattern: the people work hard, the tools get in the way.
- `p3`: Now I build the tools. I write the code with help from AI, so it's faster and more affordable. The design, the business rules, and the testing stay with me.

Kenapa:
- `p1` tetap cerita pribadi.
- `p2` sekarang memuat bukti yang konkret dan konsisten dengan hero.
- `p3` menyampaikan peran AI dengan jujur, sesuai keputusan lama: AI hanya alasan "lebih cepat dan terjangkau", bukan jualan utama. Pengunjung yang skeptis soal AI mendapat jawabannya di sini, bukan baru di FAQ nomor 10.

### 3.3 FAQ tambahan: klien di luar Bandung (menunggu Bos)

Banyak calon klien yang menemukan web ini bukan orang Bandung. Kalau Bos bisa melayani jarak jauh (keputusan B2), tambahkan di grup "Proses dan dukungan":

- ID. **T:** "Saya di luar Bandung. Bisa?" **J:** "Bisa. Ngobrol dan lihat rancangan lewat WhatsApp atau video call. Pemasangan dan pelatihan dilakukan lewat layar, dan panduan tertulisnya tetap Anda terima."
- EN. **Q:** "I'm not in Bandung. Can you still help?" **A:** "Yes. You can talk to me and review the design over WhatsApp or video call. I install the system and train your team over screen sharing, and you still get the written guide."

---

## 4. Susunan bagian

### S1. Pindahkan "Tentang saya" sebelum "Cara kerja"

Urutan sekarang: Hero, Kejadian, Contoh sistem, Cara kerja, Tentang, Paket, FAQ, Mulai.

Setelah melihat demo, pertanyaan pertama pengunjung biasanya "siapa yang bikin ini?", baru kemudian "gimana prosesnya?". Urutan baru:

**Hero, Kejadian, Contoh sistem, Tentang saya, Cara kerja, Paket, FAQ, Mulai.**

- Ubah urutan render di `App.tsx` dan urutan menu di `content.ts` (`nav.links`), versi ID dan EN.
- Menu atas menjadi: Contoh sistem, Tentang saya, Cara kerja, Paket, Tanya jawab.
- Latar `kertas` dan `putih` antarbagian harus tetap berselang-seling. Kalau setelah pindah ada dua bagian berwarna sama yang bertetangga, tukar `tone` bagian Tentang.
- Jalankan `node tests/layar.cjs` setelahnya.

### S2. Bersihkan teks mati di `content.ts`

Banyak kunci di `content.ts` sudah tidak dipakai komponen mana pun, misalnya `calc`, `contact`, `prinsip`, `aiFlow`, `segments.eyebrow`/`title`/`subtitle`, `hero.chips`, `hero.liveAll`, `process.promises`, `process.compare*`, dan `work.viewAs`/`viewOwner`/`viewTech`. Teks mati ini membingungkan setiap kali ada yang mencari "teks mana yang tampil".

- Cari setiap kunci di `src/` dengan `grep`. Kalau tidak dipakai, hapus dari ID dan EN sekaligus.
- `npx tsc -b` harus tetap lulus.
- Catat daftar kunci yang dihapus di status.

---

## 5. Yang sudah oke dan jangan diubah

- Hero (teks putaran 16).
- Bagian Kejadian: enam jenis usaha, tiga kejadian per usaha. Cukup perbaiki T1.
- Tiga paket dan "Program klien pertama".
- Bagian Mulai beserta gelembung WhatsApp.
- Nama tujuh sistem di versi ID.

---

## 6. Definisi selesai

1. T1 sampai T5, bagian 2, 3.2, S1, dan S2 dikerjakan. Bagian 3.1 dan 3.3 hanya kalau Bos sudah memberi bahan atau keputusan.
2. `grep` di bagian 1 kosong untuk ID. Tidak ada "we", "our", atau "us" di teks EN.
3. `npm run verify` lulus. `node tests/layar.cjs` lulus setelah S1.
4. Simpan teks lengkap beranda ID dan EN sesudah perubahan di `docs/audit-putaran-17/teks-beranda-id.txt` dan `teks-beranda-en.txt` (ambil dari `innerText` halaman), supaya Claude bisa membandingkannya.
5. `docs/STATUS_PUTARAN_17.md` ditulis dari hasil sebenarnya. Tanpa kata "100%".
6. Tetap lokal: tanpa push, tanpa deploy, tanpa menyentuh `main`.

---

## 7. Keputusan yang menunggu Bos

| No | Pertanyaan | Bawaan kalau belum dijawab |
|---|---|---|
| B1 | Punya ulasan klien di Upwork atau Fiverr yang boleh ditampilkan? Kalau ya, kirim teks ulasan dan tautan profilnya. | Bagian 3.1 tidak dibuat |
| B2 | Mau melayani klien di luar Bandung secara jarak jauh? | FAQ 3.3 tidak ditambahkan |
| B3 | Tautan GitHub, LinkedIn, dan YouTube di footer sudah benar? (`github.com/aldyalfarisy`, `linkedin.com/in/aldyalfarisy`, kanal YouTube Sokarajaya) | Dibiarkan |
