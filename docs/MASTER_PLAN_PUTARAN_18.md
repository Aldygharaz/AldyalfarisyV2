# MASTER PLAN PUTARAN 18: DARI WEB RAPI KE WEB YANG MENDATANGKAN CHAT

Disusun oleh Claude, 25 Oktober 2026, setelah:
- membangun ulang kode laptop hasil putaran 17,
- menjalankan `npm run verify:ketat`,
- mengukur kecepatan HP dengan dua cara (simulasi Lighthouse dan throttling sungguhan),
- membaca seluruh teks beranda dan 14 halaman contoh sistem (ID dan EN),
- membuat purwarupa perbaikan di salinan kode, lalu mengujinya sampai lulus.

Dokumen ini untuk Antigravity (bagian 3 sampai 6) dan untuk Bos (bagian 0, 2, 7, 8). Ringkasan untuk Bos juga ada dalam PDF.

---

## 0. Ringkasan untuk Bos

**Kondisi sekarang.** Secara teknis web sudah rapi: 14 dari 15 kelompok tes lulus, tampilan aman di 10 ukuran layar, dan skor desktop 100. Kalau tujuannya "10x lebih bagus dilihat", sisa ruangnya kecil. Polesan tambahan paling-paling menaikkan sedikit.

**Yang bisa naik 10x adalah hasilnya: jumlah chat WhatsApp dari pemilik usaha yang serius.** Rumusnya:

> chat masuk = jumlah pengunjung × persen yang menekan WhatsApp × persen chat yang jadi proyek

Saat ini ketiganya lemah. Penyebabnya bukan desain:
1. **Pengunjung hampir nol.** Versi baru ini masih di laptop (branch `revamp/etalase-hidup`) dan belum pernah dirilis. Sebagus apa pun, belum ada pemilik usaha yang melihatnya.
2. **Bukti masih berupa klaim.** "Klien luar negeri sejak 2023" tertulis, tapi belum ada ulasan atau tautan yang bisa dicek pengunjung.
3. **Belum bisa diukur.** Event klik di Vercel paket gratis tidak tercatat. Bos belum bisa tahu chat datang dari tombol mana atau dari video mana.
4. **Halaman contoh sistem belum siap jadi pintu masuk dari Google.** Judul tab tertimpa jadi judul umum, dan versi Inggrisnya masih penuh istilah teknis.

**Rencananya empat tahap:**

| Tahap | Isi | Siapa | Butuh keputusan Bos? |
|---|---|---|---|
| Putaran 18 | Bereskan bug SEO, lag di HP, teks EN halaman contoh, penanda sumber chat | Antigravity (patch dari Claude sudah siap) | Tidak |
| Rilis | Web baru tayang di aldyalfarisy.my.id | Antigravity, setelah Bos izinkan | **Ya (K1)** |
| Putaran 19 | Bukti nyata (ulasan, video perkenalan, program klien pertama) dan halaman contoh jadi pintu masuk Google | Antigravity, teks dari Claude | Ya (K2 sampai K5) |
| Putaran 20 | Halaman panduan untuk Google dan bahan konten, tombol "Tanya Aldy" di 7 demo | Antigravity | Ya (K6) |

Di luar kode, ada pekerjaan Bos yang dampaknya paling besar: menyiapkan WhatsApp Business, mencatat chat masuk, dan memasang tautan `?dari=` di bio dan video (bagian 7).

**Keputusan yang Claude butuhkan dari Bos:**
- **K1.** Boleh rilis (gabung ke `main` dan deploy ke Vercel) setelah putaran 18 lulus?
- **K2.** Ulasan Upwork atau Fiverr: teks asli, negara, bintang, bulan dan tahun, dan tautan profil. Satu sampai tiga ulasan sudah cukup.
- **K3.** Menerima klien di luar Bandung (kerja jarak jauh lewat video call)?
- **K4.** Program klien pertama: berapa slot, dan apa yang klien berikan sebagai gantinya (misalnya izin dijadikan contoh nyata dan testimoni jujur)? Angka potongan tetap tidak ditulis di web.
- **K5.** Mau merekam video perkenalan 60 detik? Naskahnya ada di bagian 7.4.
- **K6.** Boleh menambah tombol kecil "Tanya Aldy" di 7 aplikasi demo? Demo ada di repo terpisah.
- **K7.** Tautan footer sudah benar: github.com/aldyalfarisy, linkedin.com/in/aldyalfarisy, dan channel YouTube UCiIKlj45e1euRR1Y-wxMz1w?

---

## 1. Hasil audit

### 1.1 Tes

`npm run verify:ketat` pada kode laptop hasil putaran 17: semua lulus, **kecuali kecepatan**. Angka kecepatan dibahas di bawah. Tidak ada tes atau skrip yang diubah Antigravity sejak putaran 17.

### 1.2 Kecepatan: angka lama meleset, tapi ada lag sungguhan

| Pengukuran beranda di HP | LCP (konten utama tampil) | TBT (halaman macet) |
|---|---|---|
| Lighthouse simulasi (cara lama) | 3.146 ms, gagal | 112 ms |
| Diukur langsung, CPU 4x lebih lambat dan jaringan HP | **912 ms** | - |
| Lighthouse throttling sungguhan | 2.359 ms, lulus | **1.434 ms, gagal berat** |
| Purwarupa Claude, throttling sungguhan | 2.097 ms | **625 ms** |

Artinya:
- **"LCP HP 3 detik" yang gagal sejak putaran 9 ternyata salah ukur.** Gambar hero sudah tampil di 0,9 detik dan tidak diganti saat JavaScript jalan. Angka 3,1 detik berasal dari perkiraan matematis Lighthouse (mode simulasi), bukan dari halaman sebenarnya.
- **Masalah yang nyata adalah TBT 1,4 detik.** Di HP murah, setelah halaman tampil, ada jeda sekitar satu detik sebelum halaman bisa digulir dan disentuh dengan lancar. Inilah "lag" yang terasa.
- Penyebab yang sudah terbukti:
  - **Lenis** (guliran halus) menjalankan `requestAnimationFrame` setiap frame tanpa henti, juga di HP. Padahal di HP guliran bawaan browser sudah halus.
  - **`backdrop-filter: blur(18px)` di navbar.** Blur ini digambar ulang setiap kali halaman digulir.
  - Dengan dua perbaikan itu, kerja "Style & Layout" turun dari 2.171 ms ke 1.182 ms dan "Rendering" dari 1.207 ms ke 479 ms. Totalnya, TBT turun 56%.
- Dua cara yang sudah Claude coba lalu **ditolak**:
  - `content-visibility: auto` membuat 3 cek gagal (FAQ dan penanda jam kerja tidak terbaca).
  - Membungkus tiap bagian dengan `<Suspense>` tidak mengubah angka.

### 1.3 Bug dan masalah isi

| # | Temuan | Dampak |
|---|---|---|
| A1 | `LocaleContext.tsx` menimpa judul tab dan deskripsi setiap halaman contoh menjadi judul umum begitu JavaScript jalan. Saat kembali ke beranda lewat tombol Back, judul halaman contoh malah tertinggal. | Tujuh halaman contoh tampil di Google dengan judul yang sama, jadi tidak bisa bersaing di pencarian. |
| A2 | Deskripsi halaman contoh hanya mengulang judul ("Kasir yang tetap jalan walau internet mati"). | Cuplikan di Google tidak menjelaskan apa-apa. |
| A3 | Data terstruktur FAQ untuk Google di beranda menulis "rata-rata 2 sampai 4 minggu", padahal web menulis versi awal 1 sampai 2 minggu. Jawaban kedua juga berisi istilah teknis. | Google bisa menampilkan janji yang berbeda dari isi web. |
| A4 | Versi EN 7 halaman contoh masih bahasa developer: "immutable price order snapshots", "client-side exam caching", "PWA", "Kanban", "Live System". Ada juga klaim berlebihan seperti "learn in minutes", "conflicts vanish", dan "payroll runs in minutes". | Melanggar aturan bahasa awam dan aturan tanpa klaim absolut. Pengunjung luar negeri mendapat kualitas yang jauh di bawah versi ID. |
| A5 | Sisa istilah teknis di versi ID: "lewat PWA offline-first", "distributor D2C", "B2B", "corporate training". Ada juga dua kalimat hasil yang terdengar seperti hasil klien sungguhan ("keluhan jadwal berkurang banyak"). | Sama dengan A4. |
| A6 | Penanda chat WhatsApp tidak rapi: `(web-package_website)`, `(web-kasus-kasus_kasir)`, `(web-orderflow_direct)`. Gelembung pratinjau menampilkan `(web-lain-belum)` ke pengunjung. | Kata "belum" terbaca seperti error, dan penanda sulit dihitung. |
| A7 | Penanda belum mencatat sumber trafik (TikTok, Instagram, dan seterusnya). | Bos tidak bisa tahu konten mana yang mendatangkan chat. |
| A8 | Bagian Tentang: tiga paragraf baru digabung jadi satu blok. Footer ID "Contoh", padahal EN "Sample systems". Alt foto EN masih "software engineer". | Kecil, tapi terlihat tidak konsisten. |
| A9 | `window.va(...)` di `bukaWhatsApp` dan 7 nama event yang tidak pernah dipakai. Event kustom Vercel juga hanya tercatat di paket Pro. | Kode mati, dan memberi kesan ada pengukuran padahal tidak ada. |
| A10 | `public/sitemap.xml` hanya berisi `/` dan bertanggal 4 Oktober. Yang benar dibuat otomatis di `dist/` (16 alamat). | Membingungkan siapa pun yang membaca folder `public`. |

Catatan untuk laporan putaran 17: laporan menulis "tanpa regresi" dan itu memang benar. Temuan A1 sampai A5 sudah ada sejak sebelum putaran 17, hanya belum ada tes yang menangkapnya. Sekarang ada.

---

## 2. Peta 10x

| Tuas | Sekarang | Setelah rencana ini |
|---|---|---|
| **Pengunjung** | Hampir nol (belum rilis) | Rilis. 7 halaman contoh jadi pintu masuk Google dengan judul yang dicari orang. Bio dan video mengarah ke halaman yang tepat dengan `?dari=`. Nanti ditambah halaman panduan. |
| **Percaya** | Klaim tanpa bukti yang bisa dicek | Ulasan asli dengan tautan profil, video perkenalan, dan program klien pertama yang jelas pertukarannya. Klien pertama kemudian menjadi contoh nyata. |
| **Menekan WhatsApp** | Sudah baik: tombol jelas, pesan terisi, jam kerja tampil | Dijaga. HP murah tidak lag lagi, dan pengunjung dari demo bisa kembali lewat tombol "Tanya Aldy". |
| **Chat jadi proyek** | Tergantung cara membalas | WhatsApp Business dengan balasan cepat yang selaras dengan web, label tahap, dan catatan chat mingguan |
| **Mengukur** | Tidak ada | Setiap chat membawa kode lokasi dan sumber, misalnya `(web-kasus-kasir-tiktok)`. Bos mencatatnya di satu tabel. |

---

## 3. Putaran 18: kerjakan sekarang (Antigravity)

### P0. Pasang patch Claude (kerjakan pertama)

Claude sudah membuat dan menguji perbaikan untuk A1 sampai A9 di salinan kode laptop. Hasilnya, `npm run verify:ketat` lulus semua kecuali TBT 625 ms (target 600).

```
cmd /c git apply --check docs/putaran-18/patch-claude-p18.patch
cmd /c git apply docs/putaran-18/patch-claude-p18.patch
```

Kalau `--check` gagal, **jangan** mengetik ulang isinya secara manual. Laporkan pesan errornya. Patch dibuat dari kode laptop per 17 Oktober (mtime `src/locales/content.ts` 1792194721126), jadi seharusnya cocok.

Isi patch (17 berkas):

| Berkas | Perubahan |
|---|---|
| `src/lib/metaHalaman.ts` (baru) | Satu-satunya tempat yang menentukan judul tab, deskripsi, dan gambar pratinjau. Dipakai saat prerender dan setiap rute berganti. |
| `src/main.tsx` | `RootApp` memanggil `terapkanMeta(metaHalaman(route))` setiap rute berganti, lalu memasang `pasangPenandaSumber()`. |
| `src/context/LocaleContext.tsx`, `src/pages/CaseStudyPage.tsx` | Tidak lagi menulis `document.title` atau meta. Label EN halaman contoh diganti. |
| `src/entry-server.tsx` | Memakai `metaHalaman`, meng-escape judul dan deskripsi, dan membuat data terstruktur FAQ dari 5 FAQ yang tampil. |
| `src/lib/caseStudies.ts` | Kolom baru `seoTitle` dan `metaDesc` (ID dan EN). Teks EN 7 halaman contoh ditulis ulang, ditambah perbaikan istilah teknis ID. Semua sesuai `docs/putaran-18/teks-baru.json`. |
| `src/lib/demos.ts` | "HR & Payroll" menjadi "Attendance and payroll". |
| `src/lib/sumber.ts` (baru) | Membaca `?dari=` atau `?utm_source=`, membersihkannya (a-z dan minus, maksimal 20 huruf), lalu menyimpannya di sessionStorage. Akhiran ditempel ke tautan WhatsApp tepat saat diklik, jadi HTML prerender tetap sama dan tidak ada hydration mismatch. |
| `src/lib/whatsapp.ts` | Penanda alur pesan menjadi `(web-pesan-<usaha>[-<paket>])` tanpa "belum". `window.va` mati dihapus. `bukaWhatsApp` ikut menempel sumber. |
| `src/sections/OrderFlow.tsx` | Sumber dibaca dengan `useSyncExternalStore`, dengan nilai server `''`, supaya gelembung sama dengan tautan kirim. Penanda tombol langsung menjadi `pesan-langsung`. |
| `src/sections/Packages.tsx` | Penanda menjadi `paket-website`, `paket-aplikasi`, `paket-lengkap`. |
| `src/hooks/useLenisScroll.ts` | Lenis tidak dinyalakan di layar sentuh (`pointer: coarse`) dan saat "kurangi gerak" aktif. |
| `src/sections/Navigation.module.css` | Di bawah 1024px, navbar memakai warna padat tanpa blur. |
| `src/sections/About.tsx`, `About.module.css` | Dua paragraf: cerita (p1 dan p2), lalu kalimat soal AI (p3). Tinggi bagian Tentang di 910x512 menjadi 1,24 layar (batas 1,25). |
| `src/sections/Footer.tsx` | Judul kolom ID menjadi "Contoh sistem". |
| `src/lib/analytics.ts` | 7 nama event yang tidak dipakai dihapus. |

Setelah patch terpasang, jalankan `npm run cek`. Hasilnya harus lulus semua, termasuk dua tes baru: `teks-p18` dan `sumber`.

### P1. Turunkan lag HP sampai TBT 600 ms atau kurang

Target diukur `tests/kecepatan.cjs` mode `hp-nyata`. Angka setelah patch: 625 ms. Kerjakan berurutan, ukur setelah setiap langkah, dan catat angkanya:

1. **Slide hero baru mulai berganti setelah halaman tenang.**
   - Di `IntroHero.tsx`, `setInterval` pergantian slide 5 detik sekarang langsung jalan.
   - Ubah supaya interval baru dimulai setelah event `load` ditambah `requestIdleCallback`. Pakai fallback `setTimeout` 3000 ms kalau `requestIdleCallback` tidak ada.
   - Perilaku hover dan "kurangi gerak" jangan diubah.
2. **`StatusJamKerja`.** Pindahkan perhitungan pertama (`Intl.DateTimeFormat`) ke `requestIdleCallback`. Teks prerender tetap seperti sekarang.
3. **`useMuncul`.**
   - Sekarang `getBoundingClientRect()` dipanggil per elemen saat pendaftaran, dan setiap panggilan bisa memaksa layout ulang.
   - Ganti dengan satu kali baca `window.innerHeight` di awal. Daftarkan semua elemen ke IntersectionObserver, lalu biarkan callback pertama IntersectionObserver yang menandai elemen yang sudah terlihat.
   - `tests/gerak.cjs` harus tetap 16/16.
4. Kalau masih di atas 600 ms, rekam profil di Chrome DevTools:
   - Tab Performance, CPU 4x slowdown, muat ulang beranda di ukuran 390x844.
   - Tulis 3 tugas terpanjang setelah hidrasi (nama fungsi dan durasinya) di status.
   - **Jangan** mencoba trik lain di putaran ini.

**Dilarang** untuk mengejar angka:
- Menunda hidrasi dengan `setTimeout`.
- Menghapus fitur atau bagian.
- Mengubah target atau mode di `tests/kecepatan.cjs`.
- Memakai `content-visibility`.

### P2. Bersih-bersih kecil

1. Hapus `public/sitemap.xml`. `scripts/prerender.mjs` sudah membuat `dist/sitemap.xml` berisi 16 alamat.
2. Setelah Bos menjawab K7: tambahkan `https://github.com/aldyalfarisy` ke `sameAs` di `index.html` dan `entry-server.tsx`, kalau tautannya memang benar.
3. Jangan menambah apa pun yang lain di putaran ini.

### P3. Laporan

1. `docs/STATUS_PUTARAN_18.md`:
   - Tulis angka sebenarnya dari `npm run verify:ketat`.
   - Tulis TBT `hp-nyata` sebelum dan sesudah setiap langkah P1.
   - Sebut berkas yang diubah untuk setiap butir.
   - Tanpa kata "100%" dan tanpa "seluruh ... secara menyeluruh".
2. Simpan tangkapan layar di `docs/audit-putaran-18/`:
   - Halaman `/en/contoh/kasir` di 1366x768.
   - Tab browser yang menunjukkan judul "Offline POS App for Shops and Cafes | Aldy Alfarisy".
   - Gelembung WhatsApp di langkah 1 bagian Mulai (tanpa "belum").

### Definisi selesai putaran 18

1. Patch terpasang, P1 dan P2 dikerjakan.
2. `npm run verify:ketat`: semua lulus. Kalau TBT masih di atas 600, tulis angka dan profilnya (P1 langkah 4). Kegagalan itu boleh dilaporkan apa adanya.
3. Tetap lokal: tanpa push, tanpa deploy, tanpa menyentuh `main`. Rilis hanya setelah Bos menjawab K1.

---

## 4. Putaran 19 (setelah Bos menjawab K2 sampai K5)

Claude akan menulis teks persisnya di `MASTER_PLAN_PUTARAN_19.md`. Bagian ini menjelaskan bentuknya supaya Bos bisa memutuskan.

### 4.1 Kartu ulasan klien (K2)

- **Letak:** di bagian Tentang, di bawah garis waktu. Fakta hero "Klien luar negeri sejak 2023" menjadi tautan ke kartu ini (`#ulasan`), jadi klaimnya bisa langsung dicek.
- **Isi kartu:**
  - Kutipan asli (biasanya bahasa Inggris), dengan terjemahan ID kecil di bawahnya untuk versi ID.
  - Nama atau inisial klien sesuai yang tampil di platform.
  - Negara, bintang, bulan dan tahun.
  - Tombol "Lihat di Upwork" atau "Lihat di Fiverr" yang membuka profil Bos.
- **Aturan:**
  - Hanya ulasan asli. Teks tidak diedit kecuali dipotong, dan potongan ditandai "...".
  - Tidak ada foto klien.
  - Kalau Bos belum memberi bahan, kartu tidak dibuat.

### 4.2 Program klien pertama yang jelas (K4)

Teks sekarang, "Program klien pertama: potongan khusus. Tanya programnya", masih kabur. Usulan bentuknya (angka dari Bos):

> **Program klien pertama.** Untuk [N] usaha pertama ada potongan khusus. Gantinya, saya boleh menjadikan hasilnya contoh nyata di web ini, dan Anda memberi ulasan jujur setelah sistem berjalan. Sisa slot: [N].

Kalimat ini jujur soal pertukarannya. Klien pertama yang sukses akan menjadi bukti paling kuat di web. Sisa slot diubah manual oleh Bos di `content.ts`, tanpa hitung mundur palsu.

### 4.3 Video perkenalan 60 detik (K5)

- **Letak:** di bagian Tentang, menggantikan foto. Foto menjadi poster video.
- **Teknis:**
  - Tidak diputar otomatis. Diputar setelah diklik.
  - Ada teks terjemahan (subtitle) ID dan EN.
  - Berkas webm dan mp4 di bawah 4 MB, atau YouTube unlisted dengan tampilan gambar dulu (YouTube baru dimuat setelah diklik).
- Naskahnya ada di bagian 7.4. Bos yang merekam. AI tidak merekam ulang.

### 4.4 Halaman contoh sistem jadi pintu masuk Google

Setiap `/contoh/<slug>` ditambah tiga hal:
1. **"Yang bisa disesuaikan untuk usaha Anda"**: 4 butir. Contoh untuk kasir: jumlah cabang, struk dengan logo sendiri, hak akses kasir dan pemilik, laporan harian ke WhatsApp. Butir hanya menyebut hal yang memang bisa dibangun, tanpa janji hasil.
2. **3 pertanyaan khusus sistem itu**, misalnya "Bisa dipakai di HP Android?" dan "Data lama dari Excel bisa dipindah?". Ditampilkan di halaman dan dimasukkan ke data terstruktur `FAQPage` halaman itu.
3. **Kalimat lokasi** sesuai jawaban K3. Contohnya: "Saya di Bandung. Untuk usaha di luar Bandung, ngobrolnya lewat video call."

Judul tab yang dipasang di putaran 18 sudah memakai kata yang dicari orang ("Aplikasi Kasir Offline untuk Toko dan Kafe"). Kata-kata ini dugaan awal. Setelah rilis, Search Console akan menunjukkan kata yang benar-benar dipakai orang, dan judulnya disesuaikan.

### 4.5 FAQ klien luar Bandung (K3)

Satu pertanyaan baru di FAQ: "Usaha saya di luar Bandung, bisa?" Jawabannya mengikuti keputusan Bos.

---

## 5. Putaran 20 (sesudah rilis)

### 5.1 Halaman panduan (`/panduan/<slug>`)

Tiga tulisan pertama, masing-masing 600 sampai 900 kata, dengan suara Bos. Claude menulis draf dan Bos memeriksa. Tanpa statistik karangan.
1. "Kas tutup nggak cocok tiap malam: penyebab yang paling sering", mengarah ke contoh kasir dan pembukuan.
2. "Kapan usaha perlu aplikasi sendiri, dan kapan cukup aplikasi yang sudah ada". Tulisan ini jujur: kadang jawabannya "cukup pakai yang sudah ada".
3. "Menyusun jadwal shift yang adil supaya karyawan nggak kabur", mengarah ke contoh absensi.

Fungsinya dua. Pertama, pintu masuk dari Google. Kedua, bahan konten: setiap tulisan bisa dipecah jadi 3 video pendek. Secara teknis halaman ini masuk prerender, sitemap, dan `metaHalaman`, dengan penanda `(web-panduan-<slug>)`.

### 5.2 Tombol "Tanya Aldy" di 7 demo (K6)

Pengunjung yang membuka demo di tab baru sering tidak kembali ke web. Usulannya:
- Tambahkan pil kecil yang bisa ditutup di setiap demo: "Dibuat oleh Aldy. Mau yang seperti ini? Tanya di WhatsApp".
- Penanda `(web-demo-<nama>)`, ditambah tautan "Kembali ke contoh sistem".
- Detailnya sudah ada di `docs/COBA_2_MENIT_SPEC.md` bagian 1 butir 5.
- Ini dikerjakan di repo masing-masing demo, bukan di repo portofolio.

---

## 6. Rilis (setelah Bos menjawab K1)

Urutan, oleh Antigravity:
1. `npm run verify:ketat` lulus di branch `revamp/etalase-hidup`.
2. Gabung ke `main`, lalu deploy ke Vercel seperti biasa. Simpan tag `sebelum-rilis-p18` di commit `main` yang lama supaya mudah kembali.
3. Setelah tayang, periksa:
   - Beranda, `/en`, dan 3 halaman contoh terbuka di HP sungguhan lewat data seluler.
   - Kirim tautan beranda dan `/contoh/kasir` ke WhatsApp sendiri, dan pastikan gambar pratinjau dan judulnya benar.
   - 7 tautan demo terbuka.
   - `https://www.aldyalfarisy.my.id/sitemap.xml` berisi 16 alamat.

Oleh Bos (sekali saja):
1. Daftarkan domain di Google Search Console, lalu kirim alamat sitemap.
2. Nyalakan Vercel Web Analytics untuk melihat jumlah kunjungan. Event klik tidak dibutuhkan, karena penanda di chat yang menggantikannya.

---

## 7. Bagian Bos (bukan kode, dampaknya paling besar)

### 7.1 Tautan dengan `?dari=`

Setiap tautan yang Bos pasang di luar web memakai `?dari=`. Contoh:

| Tempat | Tautan |
|---|---|
| Bio TikTok | `aldyalfarisy.my.id/?dari=tiktok` |
| Bio Instagram | `aldyalfarisy.my.id/?dari=instagram` |
| Video soal kasir | `aldyalfarisy.my.id/contoh/kasir?dari=tiktok` |
| Deskripsi YouTube | `aldyalfarisy.my.id/?dari=youtube` |
| Profil LinkedIn | `aldyalfarisy.my.id/en?dari=linkedin` |

Chat yang masuk akan berakhir dengan kode seperti `(web-hero-tiktok)` atau `(web-kasus-kasir-instagram)`. Bos langsung tahu dari mana chat itu berasal.

### 7.2 Catatan chat (satu tabel, 2 menit per chat)

| Tanggal | Kode web | Jenis usaha | Kebutuhan | Tahap | Catatan |
|---|---|---|---|---|---|
| 26 Okt | web-kasus-kasir-tiktok | Minimarket | Kasir 2 cabang | Dibalas | Minta demo stok |

Pilihan tahap: Baru, Dibalas, Telepon, Penawaran dikirim, Deal, Batal.

Setiap Senin, lihat kode mana yang paling banyak membawa chat dan deal, lalu buat lebih banyak konten jenis itu.

### 7.3 WhatsApp Business

- **Profil:** Bandung, jam kerja Senin sampai Sabtu 09.00 sampai 21.00 WIB (sama dengan web), dan tautan web.
- **Pesan di luar jam kerja:** "Terima kasih, pesannya sudah masuk. Saya balas mulai pukul 09.00 WIB, Senin sampai Sabtu."
- **Label:** samakan dengan tahap di 7.2.
- **Balasan cepat:**
  - `/halo`: "Halo, terima kasih sudah menghubungi. Saya Aldy. Boleh ceritakan singkat usahanya apa, dan bagian mana yang paling bikin repot sekarang?"
  - `/tanya3`: "Supaya gambarannya pas, boleh saya tanya 3 hal? 1) Sekarang pencatatannya pakai apa: buku, Excel, atau aplikasi lain? 2) Berapa orang yang akan memakai sistemnya? 3) Ada target kapan mulai dipakai?"
  - `/demo`: "Ini contoh yang paling mirip dengan kebutuhan Anda: [tautan]. Bisa langsung dicoba, isinya data contoh. Setelah dicoba, kabari bagian mana yang cocok dan mana yang perlu beda."
  - `/harga`: "Gambaran biayanya saya kirim tertulis setelah saya paham kebutuhannya, supaya nggak ada biaya kejutan. Bisa mulai dari versi kecil dulu. Mau ngobrol 15 menit lewat telepon atau video call?"

### 7.4 Naskah video perkenalan 60 detik (K5)

Rekam dengan HP, menghadap kamera, di tempat terang. Tidak perlu hafal; cukup poin-poinnya.

1. (0 sampai 5 detik) "Halo, saya Aldy, dari Bandung."
2. (5 sampai 20 detik) "Tahun 2019 saya buka usaha F&B sendiri. Tiap malam ngitung kas, dan selisihnya sering nggak ketemu. Jadi saya tahu repotnya."
3. (20 sampai 40 detik) "Sekarang saya bikin aplikasi untuk usaha: kasir, pembukuan, jadwal karyawan, sampai toko online. Di web ini ada tujuh contoh yang bisa Anda coba sendiri." (Sambil menunjukkan layar demo.)
4. (40 sampai 50 detik) "Mulainya dengan ngobrol. Saya tunjukkan rancangannya dulu, dan harganya tertulis sebelum Anda bayar."
5. (50 sampai 60 detik) "Kalau ada bagian di usaha Anda yang bikin capek, chat saya di WhatsApp. Yang balas saya sendiri."

### 7.5 Google Business Profile (setelah K3)

Profil gratis di Google Maps membantu muncul di pencarian "jasa pembuatan aplikasi Bandung". Bos perlu memutuskan alamat yang ditampilkan: alamat jalan, atau hanya area layanan tanpa alamat. Isi kategori dan jam kerja yang sama dengan web, lalu tautkan ke web dengan `?dari=google-maps`.

---

## 8. Cara tahu sudah 10x

- **Angka utama:** jumlah chat per minggu yang membawa kode `(web-...)`, dari catatan 7.2.
- **Patokan:** dua minggu pertama setelah rilis. Sebelum rilis tidak ada patokan, karena pengunjungnya hampir nol. Claude tidak menebak angkanya.
- **Angka pendukung:**
  - Persen chat yang sampai tahap Telepon.
  - Persen yang sampai Deal.
  - Kode mana yang paling banyak membawa Deal.
- **Tinjauan:** setiap 2 minggu Bos mengirim ringkasan tabel ke Claude. Claude lalu menyusun putaran berikutnya dari data itu, bukan dari tebakan.

---

## 9. Yang Claude ubah di putaran ini (Antigravity tidak mengubahnya)

- **`tests/kecepatan.cjs`:** ada mode baru `hp-nyata` (throttling sungguhan) yang menilai LCP 2500 ms dan **TBT 600 ms**.
  - LCP dan skor performance mode simulasi sekarang hanya dicatat, karena terbukti meleset (bagian 1.2).
  - Ini bukan pelonggaran: ada cek baru untuk lag yang sebelumnya lolos.
- **`tests/teks-p18.cjs` (baru, tanpa browser):** 142 penggantian teks harus terpasang persis dan teks lamanya hilang. Istilah teknis (PWA, Kanban, D2C, B2B, dan seterusnya) tidak boleh ada di bagian yang dibaca pemilik usaha.
- **`tests/sumber.cjs` (baru, 14 cek):**
  - Format penanda rapi, dan setiap lokasi tombol punya penanda sendiri.
  - `?dari=` dan `utm_source` tersimpan dan dibersihkan.
  - Akhiran tidak ganda.
  - Gelembung sama dengan tautan kirim.
  - Tidak ada hydration mismatch.
- **`tests/routes.cjs`:**
  - Judul tab dan deskripsi 16 halaman di HTML mentah harus sama dengan `teks-baru.json`.
  - Judul dan deskripsi tetap sama setelah JavaScript jalan.
  - Judul ikut berganti saat pindah halaman tanpa memuat ulang.
  - Data terstruktur FAQ harus sama dengan FAQ yang tampil.
  - Remah roti EN diterima dengan nama barunya.
- **`scripts/verify.cjs`:** `teks-p18` dan `sumber` masuk semua tingkat. Kecepatan di tingkat ketat menjalankan 3 mode.
- **`docs/putaran-18/teks-baru.json`:** sumber tunggal teks baru dan meta.
- **`docs/putaran-18/patch-claude-p18.patch`:** isi P0.

---

## 10. Jangan

- Mengubah teks di `teks-baru.json` atau memparafrasekannya.
- Menambah angka, testimoni, atau nama klien yang tidak diberikan Bos.
- Menyentuh `tests/`, `scripts/verify.cjs`, atau `scripts/cek-aset.cjs`.
- Membuka folder "Foto diri".
- Push, deploy, atau menyentuh `main` sebelum Bos menjawab K1.
