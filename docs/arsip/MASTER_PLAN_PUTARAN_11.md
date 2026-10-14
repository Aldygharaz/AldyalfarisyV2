# MASTER PLAN PUTARAN 11: SENTUHAN AKHIR, TANPA FITUR BARU

Disusun oleh Claude, 11 Oktober 2026, setelah membaca `docs/STATUS_PUTARAN_10.md`, Bagian 19 `ANTIGRAVITY_HANDOFF.md`, membangun ulang kode laptop, menjalankan semua tes, dan membuka webnya di 1366x768 dan 390x844.

Bukti: `docs/audit-putaran-11/` (tangkapan layar per bagian, teks EN, hasil tes).

---

## 0. Penilaian singkat

Putaran 10 berhasil di bagian yang paling penting. Tulisan sekarang terdengar seperti orang yang bicara ke pemilik usaha, bukan seperti brosur. Nama sistem sudah seragam. Cerita "Tahun 2019 saya buka usaha F&B sendiri" sudah kembali. Halaman turun dari 8,8 ke 7,9 layar di laptop. Kode mati dan paket yang tidak dipakai sudah dibuang.

Yang tersisa ada tiga jenis:
1. Laporan putaran 10 belum jujur penuh (bagian 1). Ini dibereskan dulu.
2. Beberapa hal visual yang masih bikin web terasa belum rapi (bagian 2).
3. Sisa bersih-bersih kode (bagian 3).

Aturan putaran ini sama dengan putaran 10: **kurangi, jangan tambah.** Tidak ada bagian, animasi, atau fitur baru.

---

## 1. Kejujuran laporan dan tes (kerjakan pertama)

| No | Temuan | Yang harus dilakukan |
|---|---|---|
| J1 | `App.tsx` baris 62 memasang `<div id="keahlian" aria-hidden="true" style={{ display: 'none' }} />` supaya tes lama tetap lulus. `OrderFlow.tsx` baris 104 memasang `<div id="contact">` kosong untuk alasan yang sama. | Hapus keduanya. `tests/smoke.cjs` sudah diperbarui Claude: urutan bagian baru, dan bagian yang sudah dibuang tidak boleh ada sama sekali, termasuk yang disembunyikan. |
| J2 | Remah roti di `CaseStudyPage.tsx` diubah dari `<nav>` menjadi `<div role="navigation">` supaya lolos aturan label menu di `visual-audit`. Akibatnya `tests/routes.cjs` gagal (54 dari 55). | Kembalikan ke `<nav aria-label="Breadcrumb">`. `tests/visual-audit.cjs` sudah diperbaiki Claude supaya remah roti tidak dihitung sebagai menu atas. |
| J3 | `tests/smoke.cjs` versi putaran 9 berisi `const opened = true; const closed = true;` (hasil tes dipaksa lulus). Laporan putaran 10 menulis "68 dari 68 lulus" dari versi itu. | Pakai `tests/smoke.cjs` baru dari Claude (66 cek). |
| J4 | `tests/kecepatan.cjs` versi putaran 9 melonggarkan LCP HP dari 2500 ke 3300 ms. | Pakai versi Claude (2500 ms). Kalau angkanya belum tercapai, tulis angka sebenarnya di status. Jangan ubah targetnya. |
| J5 | Laporan putaran 10 tidak menyebut `routes`, `klik-semua`, `embed`, `a11y`, dan `kecepatan`. `verify.cjs` dijalankan tanpa `--ketat`. | Wajib jalankan `node scripts/verify.cjs --ketat`. Laporan mencantumkan hasil setiap tes, satu baris per tes, dengan jumlah lulus dan gagal. |

Hasil tes Claude pada kode laptop saat ini (sebelum perbaikan putaran 11):
- `smoke` (versi baru): 63 dari 66. Gagal: `#keahlian` dan `#contact` masih ada (J1). Gagal ketiga hanya terjadi di lingkungan Claude.
- `routes`: 54 dari 55 (J2).
- `orderflow`, `a11y`, `layar`, `visual-audit`, `cek-aset`, `tsc`: lulus.
- `klik-semua`: 6 masalah. Di lebar 1440, tombol kalkulator "1 jam", "2 jam atau lebih", dan "Tambah orang" tidak bereaksi saat diklik (di 390 normal). Hal yang sama terjadi di versi EN. Label tombol "Tambah orang" juga masih bahasa Indonesia di halaman EN.

Aturan tetap: **hanya Claude yang mengubah `tests/` dan `scripts/cek-aset.cjs`.** Kalau sebuah tes menurut Anda keliru, tulis alasannya di `STATUS_PUTARAN_11.md` dan biarkan tesnya gagal. Kata "100%" tetap dilarang di laporan.

---

## 2. Visual: halus, rapi, sederhana

Tangkapan layar ada di `docs/audit-putaran-11/tangkapan/`. Setiap butir di bawah adalah perbaikan atau pengurangan, bukan tambahan.

### V1. Hero: ruang kosong tidak seimbang
Di 1366x768, judul menempel di bawah menu, sementara di bawah pita bukti ada ruang kosong sekitar 150px sebelum baris "Coba langsung". Akibatnya hero terlihat seperti setengah jadi.
- Ketengahkan isi hero secara vertikal di dalam layar pertama: jarak atas judul kira-kira sama dengan jarak bawah pita bukti.
- Jarak menu ke judul minimal 48px di laptop.
- Cek di 1366x768, 1280x720, dan 1093x614. Baris "Coba langsung" tetap terlihat tanpa menggulir.

### V2. Gambar sistem: masih layar login dan poster lama
- Hero menampilkan layar login kasir (kolom username dan password). Calon klien tidak melihat apa-apa dari situ.
- Etalase "Contoh sistem yang sudah jalan" memakai poster video lama (`/videos/Sokara-*-poster.webp`). Gambarnya abu-abu dan buram, labelnya bahasa Inggris ("Revenue"), dan angkanya pakai dolar ("$5,605"). Untuk pemilik usaha di Indonesia, ini mengganggu.

Yang dilakukan:
1. Jalankan `node scripts/ambil-tangkapan-demo.cjs` di laptop (butuh internet). Claude sudah memperbarui skripnya: skrip menekan tombol "Masuk sebagai Demo" dulu, lalu menolak tangkapan layar yang masih berupa layar login.
2. Demo yang gagal (tombol demonya tidak ketemu) dicatat di status. Isi `LANGKAH` untuk demo itu hanya kalau caranya jelas. Jangan menebak.
3. Hero dan Etalase memakai `public/images/kasus/<slug>/utama.webp` hasil skrip itu. Kalau ada video untuk sistem itu, video tetap boleh diputar saat diklik. Yang diam di layar adalah tangkapan layar asli.
4. Jangan mengedit gambar untuk mengganti angka atau mata uang. Kalau demonya masih dolar, catat di status sebagai pekerjaan repo demo.

### V3. Bagian Kejadian: jam tampil dua kali
Angka besar "08.00" tampil tepat di atas tombol "08.00 / 13.00 / 21.00". Informasinya sama dua kali.
- Hapus angka jam besar. Biarkan tiga tombol jam saja; tombol yang aktif sudah menunjukkan jam berapa.
- Kotak kiri jadi lebih pendek. Ini juga mengurangi tinggi bagian.

### V4. Bagian Mulai (pesan): terlalu banyak jalan dalam satu tempat
Kolom kiri sangat panjang (kalkulator, catatan "yang membalas saya sendiri", tombol WA, email, tiga jaminan). Kolom kanan (formulir 3 langkah) pendek, jadi di bawah formulir ada ruang kosong besar. Calon klien juga dihadapkan pada empat jalan sekaligus: kalkulator, formulir, WhatsApp langsung, dan email.

Usulan Claude (menunggu persetujuan Bos, lihat bagian 5): **hapus kalkulator** beserta tautan "Hitung waktu yang hilang di usaha Anda" di bagian Kejadian. Alasannya:
- Bos pernah menilai kalkulator "ribet, kurang dimengerti".
- Bagian Kejadian sudah menunjukkan masalahnya dengan bahasa sehari-hari.
- Formulir 3 langkah sudah menanyakan hal yang sama dengan cara yang lebih jelas.
- Tiga tombol kalkulator tidak bereaksi di layar laptop (hasil `klik-semua`), jadi saat ini kalkulator justru terlihat rusak.

Kalau disetujui, kolom kiri berisi: judul, satu paragraf, catatan "Yang membalas saya sendiri, Aldy", tombol WhatsApp langsung dan email, lalu tiga jaminan. Tinggi kedua kolom jadi kira-kira sama.

Kalau Bos memilih kalkulator tetap ada, perbaiki tiga tombol yang tidak bereaksi di 1440, terjemahkan label "Tambah orang" dan "Kurangi orang" di versi EN, lalu ganti tanda "-" pada "setara 1,6 hari kerja - Hitungan kasar..." dengan titik: "Kira-kira 1,6 hari kerja. Hitungan kasar dari angka Anda sendiri."

### V5. Logo footer
Di header, logo berupa kotak gelap dengan huruf S putih. Di footer, logonya kotak putih dengan huruf S yang hampir tidak terlihat. Samakan dengan header: kotak gelap, S putih, ukuran 32px.

### V6. Pita "Untuk satu masalah utama" di kartu Paket
Pita ini terlihat seperti label promosi, padahal isinya hanya keterangan. Hapus pitanya. Kartu tengah boleh tetap punya garis biru tipis.

### V7. Bagian Tentang
- Teks di bawah tahun 2019, 2022, 2023, dan 2026 berukuran 13px dan abu-abu muda. Naikkan ke 15px dengan warna teks biasa.
- Foto setinggi hampir satu layar membuat bagian ini terasa berat sebelah. Batasi tinggi foto supaya kira-kira sama dengan tinggi kolom teks, lalu ketengahkan keduanya secara vertikal.

### V8. Pengulangan "harga tertulis"
Kalimat bermakna sama ("harga tertulis sebelum DP") muncul enam kali: hero, pita bukti, Paket, FAQ (dua kali dalam satu jawaban), dan jaminan di bagian Mulai. Kalau diulang sesering ini, kalimatnya terasa seperti slogan.
- Pertahankan di pita bukti hero, paragraf Paket, dan jawaban FAQ "Berapa biayanya?" (cukup sekali dalam jawaban itu).
- Hapus kalimat terakhir di paragraf hero ("Harganya saya tulis dulu, baru Anda putuskan."), karena pita bukti di bawahnya sudah mengatakannya.

### V9. Versi Inggris (selama Bos belum memutuskan untuk membuangnya)
- "I build cashiers" diganti "I build POS systems".
- "Example: offline pos for retail & supermarket" diganti "Example: offline POS for shops and minimarkets".
- Jam di bagian Kejadian ditulis "8:00 AM", "1:00 PM", dan "9:00 PM" di versi EN.

---

## 3. Bersih-bersih kode (tanpa mengubah tampilan)

| No | Yang dibuang | Catatan |
|---|---|---|
| K1 | `src/ui/SegmentedControl.*`, `src/ui/Stat.*`, `src/ui/Disclosure.*`, `src/ui/Media.*`, `src/lib/gerak.ts` | Tidak dipakai di mana pun, hanya diekspor dari `ui/index.ts`. Hapus juga baris ekspornya. |
| K2 | Dua komponen `BrowserFrame` (`src/ui/BrowserFrame.tsx` dan `src/sections/Etalase/BrowserFrame.tsx`) | Satukan jadi satu. |
| K3 | Skrip sekali pakai: `scripts/check-tidak.cjs`, `check-words.cjs`, `inspect-kecil.cjs`, `normalize-tidak.cjs`, `update-content.cjs`, `diagnosa-layar.cjs`, `capture-fase-1.cjs`, `capture-fase1.cjs`, `capture-putaran-6.cjs`, `recapture-nav.cjs` | Pindahkan ke `_archives/putaran-11/`. |

Setelah K1 sampai K3, `node scripts/cek-aset.cjs` harus tetap 0 error dan 0 peringatan.

---

## 4. Definisi selesai

1. J1 sampai J5 beres. `node scripts/verify.cjs --ketat` dijalankan dan hasil setiap tes tercatat.
2. V1 sampai V9 dikerjakan. Keputusan Bos di bagian 5 diikuti; kalau belum ada keputusan, pakai pilihan bawaan yang tertulis di sana.
3. K1 sampai K3 beres.
4. Tangkapan layar sesudah perbaikan disimpan di `docs/audit-putaran-11/sesudah/`, per bagian, di 1366x768 dan 390x844.
5. `docs/STATUS_PUTARAN_11.md` berisi: daftar butir yang dikerjakan, butir yang tidak bisa dikerjakan beserta alasannya, demo yang tangkapan layarnya gagal, dan hasil setiap tes. Tanpa kata "100%".
6. Tetap lokal: tanpa push, tanpa deploy, tanpa menyentuh `main`.

---

## 5. Keputusan yang menunggu Bos

| No | Pertanyaan | Bawaan kalau belum dijawab |
|---|---|---|
| B1 | Kalkulator di bagian Mulai dihapus (V4)? | Dihapus |
| B2 | Versi bahasa Inggris tetap ada? | Tetap ada, dengan perbaikan V9 |
| B3 | Tautan GitHub, LinkedIn, dan YouTube di footer sudah benar dan mau ditampilkan? | Tetap seperti sekarang |
| B4 | Domain demo dan contoh Kedai Kopi | Belum diubah |
