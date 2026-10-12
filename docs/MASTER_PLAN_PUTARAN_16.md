# MASTER PLAN PUTARAN 16: TULISAN HERO YANG LEBIH NENDANG

Disusun oleh Claude, 12 Oktober 2026. Dasar rencana ini:
- Profil Bos di dokumen Project `konteks-aldy/aldy-karier-analyst-file-gawean.md`, `konteks-aldy/aldy-work-context.md`, dan `konteks-aldy/MEMORY-portofolio-sokara.md`.
- Kondisi web setelah putaran 15.
- Dua keputusan Bos (12 Oktober 2026, 20.20).

**Lingkup putaran ini hanya teks.** Tata letak, warna, animasi, dan komponen jangan diubah.

---

## 0. Status putaran 15

Putaran 15 beres, dan Claude sudah memeriksanya ulang:
- `tests/gerak.cjs` lulus 16/16.
- Semua bagian beranda muncul saat digulir dengan gerak normal.
- Chip "Coba langsung" muat satu baris di 1366.
- Butir jaminan sudah sejajar.
- Rekaman GIF sudah ada.

LCP HP 3175 ms dicatat apa adanya. Claude tidak mengejar angka ini lebih jauh: desktop sudah 100, dan sisa selisihnya berasal dari emulasi HP lambat Lighthouse.

---

## 1. Kenapa hero perlu diganti

Hero sekarang:
> **Usaha Anda punya cara sendiri. Aplikasinya yang ikut.**
> Saya Aldy dari Bandung. Saya bikinkan kasir, pembukuan, booking, absensi, atau website yang pas dengan cara kerja usaha Anda.
> Baris bukti: "7 contoh sistem / Pernah buka usaha F&B / Harga tertulis"

Masalahnya:
1. **Judulnya abstrak.** "Aplikasinya yang ikut" tidak langsung menyentuh apa yang dirasakan pemilik usaha. Dulu Bos sudah memutuskan hero dibuka dengan masalah, tapi judul sekarang tidak begitu.
2. **Pembeda utama Bos hilang.** Kalimat yang dulu Bos tulis sendiri, "Anda bicara langsung dengan saya, tanpa perantara", tidak ada lagi di hero. Padahal ini kelebihan pembuat tunggal dibanding agensi.
3. **Baris bukti lemah.** Bukti paling meyakinkan dari profil Bos, yaitu klien luar negeri sejak 2023, tidak dipakai. "Harga tertulis" bukan bukti kemampuan; sudah ada di bagian Paket, FAQ, dan gelembung WhatsApp.
4. **Di HP, nama disebut dua kali.** Kartu sapaan sudah berbunyi "Halo, saya Aldy." lalu paragraf di bawahnya dibuka lagi dengan "Saya Aldy dari Bandung."

---

## 2. Keputusan Bos (12 Oktober 2026)

1. **Judul dibuka dengan masalah**, memakai kalimat yang Bos pilih: "Masih nyatet di buku dan ngitung kas tiap malam? Biar sistem yang kerjain."
2. **Bukti dari profil yang boleh tampil di hero: hanya "klien luar negeri sejak 2023"** (laporan dan dashboard lewat Upwork dan Fiverr).
   - Nama usaha F&B dan angka omzet **tidak** ditampilkan.
   - Lulusan Undip tidak masuk hero; cukup tetap di bagian Tentang seperti sekarang.

---

## 3. Teks baru (pakai persis, jangan diparafrasekan)

Semua teks ada di `src/locales/content.ts`: objek `hero` versi ID sekitar baris 43, versi EN sekitar baris 1017.

### 3.1 Versi ID

| Kunci | Teks lama | Teks baru |
|---|---|---|
| `headline1` | Usaha Anda punya cara sendiri. | Masih nyatet di buku dan ngitung kas tiap malam? |
| `headline2` | Aplikasinya yang ikut. | Biar sistem yang kerjain. |
| `offer` | Saya Aldy dari Bandung. Saya bikinkan kasir, pembukuan, booking, absensi, atau website yang pas dengan cara kerja usaha Anda. | Saya buatkan kasir, pembukuan, jadwal karyawan, sampai toko online. Dibuat sesuai cara kerja usaha Anda, bukan template. Anda ngobrol langsung dengan saya, tanpa perantara. |
| `facts[0]` | 7 contoh sistem / bisa Anda coba sendiri | Pernah buka usaha F&B / jadi tahu repotnya tutup kas |
| `facts[1]` | Pernah buka usaha F&B / jadi saya paham repotnya | Klien luar negeri sejak 2023 / laporan dan dashboard lewat Upwork dan Fiverr |
| `facts[2]` | Harga tertulis / sebelum Anda bayar DP | 7 sistem bisa dicoba / klik dan coba sendiri, tanpa daftar |

### 3.2 Versi EN

| Kunci | Teks baru |
|---|---|
| `headline1` | Still counting cash by hand every night? |
| `headline2` | Let a system handle it. |
| `offer` | I build POS systems, bookkeeping, staff schedules, and online stores. Made to fit how your business runs, not a template. You talk to me directly, no middleman. |
| `facts[0]` | Ran my own F&B business / I know the end-of-day cash count |
| `facts[1]` | Overseas clients since 2023 / reports and dashboards via Upwork and Fiverr |
| `facts[2]` | 7 systems to try / click and try them yourself, no sign-up |

### 3.3 Kenapa kalimat ini

- **Judul** menyebut dua kebiasaan yang hampir semua pemilik usaha kecil alami: mencatat di buku dan menghitung kas setiap malam. Kalimat kedua langsung memberi jalan keluar. Bahasanya ngobrol ("nyatet", "ngitung", "kerjain"), sesuai gaya yang sudah disepakati.
- **Paragraf** diambil dari kalimat yang dulu Bos tulis sendiri, dipendekkan: apa yang dibuat, bahwa bentuknya sesuai cara kerja dan bukan template, dan bahwa Anda bicara langsung tanpa perantara. Nama dan kota tidak perlu diulang, karena kartu foto di desktop dan kartu sapaan di HP sudah menyebutnya.
- **Baris bukti** sekarang berisi tiga alasan percaya yang berbeda:
  - Pernah di posisi pemilik usaha.
  - Sudah dibayar klien sungguhan, termasuk klien luar negeri.
  - Bisa dibuktikan sekarang juga lewat tujuh demo.

### 3.4 Cek tata letak (sudah Claude ukur di salinan kode laptop)

Judul baru menempati 3 baris di 1366x768, 1280x720, 1093x614, dan 390x844. Ini sama dengan judul lama di 1366, jadi hero tetap muat di layar pertama. Judul EN sengaja dibuat lebih pendek dari terjemahan harfiahnya. Versi "Still writing it all in a notebook and counting cash every night?" menjadi 4 baris di 1366. Versi yang dipakai menempati 3 baris di 1366, 1093, dan 390, dan 2 baris di 1280.

Setelah teks diganti, jalankan `node tests/layar.cjs` untuk memastikan tombol utama dan baris "Coba langsung" tetap terlihat tanpa menggulir. Kalau di satu ukuran judul menjadi 4 baris, **jangan mengubah teks**. Turunkan `font-size` maksimum `.heroTitleMain` (`IntroHero.module.css` baris 109) dari 48px ke 44px, lalu laporkan.

---

## 4. Teks lain yang harus diselaraskan

Supaya satu halaman tidak saling bertentangan:

1. **Bagian Tentang, linimasa 2023** (`content.ts` sekitar baris 498 untuk ID dan 1473 untuk EN):
   - ID: "Mulai mengerjakan analisis data dan laporan usaha untuk klien freelance" diganti "Mulai bikin laporan dan dashboard untuk klien luar negeri lewat Upwork dan Fiverr".
   - EN: "Started doing data analysis and business reports for freelance clients" diganti "Started building reports and dashboards for overseas clients via Upwork and Fiverr".
2. **Gambar pratinjau tautan (OG).**
   - `scripts/make-og-image.cjs` baris 84 masih memakai judul lama. Ganti dengan "Masih nyatet di buku dan ngitung kas tiap malam? Biar sistem yang kerjain.", jalankan `node scripts/make-og-image.cjs`, lalu cek bahwa `public/og-image.jpg` terbaca dan tidak terpotong.
   - `index.html` baris 19 (`og:image:alt`) diganti "Aldy Alfarisy, pembuat aplikasi dan website untuk usaha. Masih nyatet di buku dan ngitung kas tiap malam? Biar sistem yang kerjain."
3. **Deskripsi meta** (`index.html` baris 7, 15, dan 27, serta padanannya di prerender untuk `/en` kalau ada) diganti:
   - ID: "Saya buatkan kasir, pembukuan, jadwal karyawan, sampai toko online sesuai cara kerja usaha Anda. Ngobrol langsung dengan saya, tanpa perantara. Harga jelas sebelum bayar."
   - EN: "I build POS systems, bookkeeping, staff schedules, and online stores that fit how your business runs. Talk to me directly, no middleman. Clear pricing before you pay."
4. Cari sisa teks lama di seluruh `src/`, `scripts/`, dan `index.html` dengan `grep -rn "punya cara sendiri\|its own way"`. Hasilnya harus kosong.

---

## 5. Jangan

- Mengubah teks lain di hero: tombol, penanda jam kerja, kartu sapaan HP, dan keterangan di bawah frame tetap seperti sekarang.
- Menampilkan nama usaha F&B, angka omzet, IPK, atau jumlah subscriber.
- Menambah kata "terbaik", "profesional", "berpengalaman", atau klaim sejenis.
- Menambah elemen baru di hero.

---

## 6. Definisi selesai

1. Teks bagian 3 terpasang persis, di ID dan EN.
2. Teks bagian 4 diselaraskan, dan `grep` di bagian 4 butir 4 kosong.
3. `npm run cek` lulus. `node tests/layar.cjs` lulus.
4. Tangkapan layar hero sesudah perubahan disimpan di `docs/audit-putaran-16/`: 1366x768 ID, 1366x768 EN, dan 390x844 ID.
5. `docs/STATUS_PUTARAN_16.md` ditulis dari hasil sebenarnya. Tanpa kata "100%".
6. Tetap lokal: tanpa push, tanpa deploy, tanpa menyentuh `main`.
