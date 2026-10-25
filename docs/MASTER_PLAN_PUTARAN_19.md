# MASTER PLAN PUTARAN 19: ISI, TATA LETAK, DAN KERAPIAN

Disusun oleh Claude, 26 Oktober 2026. Dasarnya:
- Permintaan Bos (25 Oktober 2026, 23.50): "untuk upgrade nya ada di performance yah, padahal aku juga mau di upgrade di area isi, layout, aesthethic kerapihan".
- Keputusan Bos K1 sampai K7 di `ANTIGRAVITY_HANDOFF.md` bagian 36.
- Audit visual: setiap bagian dipotret di laptop 1366x768 dan HP 390x844, ditambah ukuran 910x512, 1024x576, dan 360x780.

**Semua perubahan di plan ini sudah dibuat dan diuji Claude di salinan kode laptop hasil putaran 18.**
- `npm run verify:ketat` lulus semua, termasuk dua tes baru.
- LCP HP nyata 1.892 ms dan TBT 405 ms (target 2.500 dan 600).

Antigravity tinggal memasang 25 berkas dengan skrip yang aman (bagian 4), lalu memverifikasi.

Gambar sebelum dan sesudah tiap bagian ada di `docs/putaran-19/Plan Putaran 19 - Isi dan Tampilan.pdf`.

---

## 0. Ringkasan untuk Bos

Putaran 18 mengurus kecepatan dan SEO. Putaran ini mengurus yang Bos minta: **isi, tata letak, dan kerapian**.

**Bug tampilan yang ditemukan dan sudah diperbaiki:**
1. **FAQ:** jawaban yang tertutup masih mengintip setengah baris.
2. **Kejadian:** chip jenis usaha yang sedang dipilih tidak pernah tampak terpilih. Semuanya putih.
3. **Laptop yang di-zoom (lebar 910):** menu atas saling menumpuk. "Aldy Alfarisy" menimpa "Contoh sistem".
4. **Tombol WhatsApp punya tiga warna berbeda:** biru di beranda, hijau di halaman contoh, dan sudut kotak di footer.
5. **Kartu foto di hero menutupi 14% layar demo,** tepat di bagian grafik.
6. **Halaman contoh:**
   - Kalimat pembukanya terpotong ("Kasir yang jalan penuh di perangkatnya sendiri.").
   - Dua tombolnya berjauhan.
7. **Foto kecil di bagian Mulai** tampak seperti kepala melayang di latar gelap.

**Isi yang tidak nyambung dan sudah dibetulkan:**
1. **Jam di bagian Kejadian tidak cocok dengan kejadiannya.**
   - "08.00" dipasangkan dengan "Jam makan siang antrean numpuk".
   - Untuk distributor dan sekolah, kejadiannya memang bukan kejadian jam tertentu.
   - Jamnya dibuang, dan ketiga kejadian sekarang tampil sekaligus.
2. **Satu pasangan masalah dan solusi tidak nyambung.** "Untung bersih baru ketahuan tanggal 10" dijawab dengan "papan calon pembeli". Kejadiannya diganti jadi "Penawaran ke pelanggan besar nggak jelas sudah sampai mana", yang memang dijawab oleh sistem catatan pelanggan.

**Tata letak yang dirapikan:**
- **Kejadian:** tiga kontrol terpisah (chip, tombol jam, kartu dengan tombol "Kejadian berikutnya") menjadi satu papan dua kolom. Kiri kejadiannya, kanan perubahannya, dengan garis putus-putus seperti buku catatan. Tautannya menyebut nama contohnya ("Lihat contoh: Kasir offline").
- **Cara kerja:**
  - Empat kartu kembar menjadi satu alur bernomor yang bersambung.
  - Tiap langkah punya keterangan singkat: Gratis, Harga tertulis sebelum DP, Versi pertama 1 sampai 2 minggu, Didampingi 30 hari.
- **Paket:**
  - Tiap kartu punya kalimat "Cocok kalau ..." supaya pengunjung bisa memilih sendiri.
  - Hanya kartu tengah yang tombolnya biru penuh.
- **Tentang:**
  - Foto yang sama dipotong setengah badan, jadi wajah terlihat jelas.
  - Garis waktu jadi daftar rapi, satu baris per tahun.
- **Hero:**
  - Kartu foto menjadi kartu nama kecil di sudut atas bingkai.
  - Di HP, tiga fakta jadi daftar, bukan tiga kolom sempit yang masing-masing 4 baris.
  - Tombol WhatsApp di HP dibuat selebar layar.
- **Mulai:** butir "Gratis ngobrol" dibuang karena sudah ada di kalimat di bawahnya. Dua butir yang tersisa muat satu baris.

**Keputusan K3 (klien luar Bandung) sudah masuk:**
- Pertanyaan baru di FAQ: "Usaha saya di luar Bandung, bisa?"
- Satu kalimat di bagian Mulai: "Usaha di luar Bandung bisa lewat video call."

**Yang bisa Bos pilih ulang setelah melihat PDF** (semuanya cukup diubah satu baris):
- **Foto Tentang.** Sekarang memakai foto yang sama dengan potongan setengah badan (`portrait-about.webp`). Kalau Bos lebih suka foto seluruh badan seperti dulu, kembalikan ke `portrait.webp`.
- **Warna tombol WhatsApp.** Semua dibuat biru merek. Kalau Bos lebih suka semua hijau ala WhatsApp, cukup ubah `--wa` di `tokens.css`.

---

## 1. Hasil audit

| # | Bagian | Temuan | Jenis |
|---|---|---|---|
| R1 | FAQ | Padding bawah jawaban (16px) tetap terlihat saat tertutup, jadi baris pertama jawaban mengintip. | Bug |
| R2 | Kejadian | Chip berperan sebagai tab (`aria-selected`), tapi gaya terpilih hanya membaca `aria-pressed`. | Bug |
| R3 | Menu atas | Aturan layar sempit `.navItemLink` ditulis sebelum aturan dasarnya, jadi kalah. Di 910x512 menu menumpuk. | Bug lama |
| R4 | Seluruh situs | Tombol WhatsApp: biru (`--biru`), hijau (`--wa: #15803D`), dan footer bersudut 8px berwarna `#2563EB`. | Kerapian |
| R5 | Hero laptop | Kartu foto 136x230 px menutupi 14% layar demo. | Kerapian |
| R6 | Halaman contoh | Kalimat pembuka = kalimat pertama "Yang saya buat" yang dipotong di titik pertama. Tombol berjauhan karena keterangan "Terbuka di tab baru" ikut menentukan lebar kolom tombol pertama. | Isi dan kerapian |
| R7 | Mulai dan gelembung WA | Avatar berlatar transparan tanpa lingkaran di latar gelap. | Kerapian |
| R8 | Footer | Tautan internal "Contoh sistem" memakai ikon panah keluar. | Kerapian |
| R9 | Kejadian | Jam 08.00, 13.00, 21.00 tidak cocok dengan kejadiannya (contoh: 08.00 = "Jam makan siang"). | Isi |
| R10 | Kejadian | "Untung bersih baru ketahuan tanggal 10" dijawab dengan papan calon pembeli. | Isi |
| R11 | Kejadian | Satu kejadian per layar, harus diklik 3 kali. Tiga kontrol terpisah untuk satu hal. | Tata letak |
| R12 | Cara kerja | Empat kartu kembar ditambah satu kartu lagi. Satu alur dipecah jadi kotak-kotak. | Tata letak |
| R13 | Paket | Tiga kartu, tiga tombol biru yang sama persis, tidak ada bantuan memilih. | Isi dan tata letak |
| R14 | Tentang | Foto seluruh badan kecil di kotak putih luas. Garis waktu 4 kolom sempit (kolom 2023 jadi 5 baris). | Tata letak |
| R15 | Hero HP | Tiga fakta dalam 3 kolom 120 px, masing-masing 4 sampai 5 baris. | Tata letak |
| R16 | Mulai | Tiga butir jaminan terlipat 2+1, dan "Gratis ngobrol" diulang di kalimat bawahnya. | Isi dan kerapian |
| R17 | Halaman contoh | Label jenis usaha berhuruf kapital ("Toko dan Minimarket"), berbeda dari label lain di situs. | Kerapian |
| R18 | Paragraf | Satu kata menggantung sendirian di baris terakhir (contoh: "WIB." sendirian). | Kerapian |
| R19 | Hero (kecepatan) | Saat diuji, LCP HP melonjak ke 9,5 detik. Slide kedua tampil di detik ke-9 dan terhitung sebagai "konten terbesar" karena selisih sepersekian piksel. Ini rapuh di putaran 18 juga. | Bug tersembunyi |

---

## 2. Arah tampilan

- **Satu tombol utama, satu warna.** Biru merek (`--biru`) untuk semua tombol aksi, termasuk WhatsApp. Tombol kedua selalu bergaris.
- **Satu momen khas, sisanya tenang.** Papan Kejadian dengan garis putus-putus antarbaris (seperti buku catatan atau nota) menjadi ciri halaman. Ini sesuai judul hero "Masih nyatet di buku". Bagian lain tidak diberi hiasan baru.
- **Struktur = informasi.**
  - Nomor hanya dipakai di Cara kerja, karena isinya memang urutan.
  - Kepala kolom hanya di papan Kejadian, karena isinya memang perbandingan dua sisi.
- **Huruf kecil (sentence case)** di semua label.

---

## 3. Rincian perubahan

Teks baru persisnya ada di `docs/putaran-19/teks-baru.json` (41 penggantian). Kodenya ada di `docs/putaran-19/berkas/`, dan diff yang mudah dibaca ada di `docs/putaran-19/perubahan-untuk-dibaca.diff`.

| Bagian | Berkas | Perubahan |
|---|---|---|
| Warna | `ui/tokens.css`, `index.css`, `ui/Button.module.css` | `--wa` = `var(--biru)`. Hover `#1a44c2`. |
| Paragraf | `index.css` | `p, li { text-wrap: pretty }` |
| Hero | `IntroHero.tsx`, `IntroHero.module.css` | Kartu nama pil 44 px (avatar, nama, kota) di sudut kanan atas bingkai. Fakta 3 kolom sama lebar (laptop) atau daftar (HP). Tombol WA di HP selebar layar, "Lihat contohnya" di tengah bawahnya. Keterangan bingkai di HP tanpa tautan "Lihat" (chip "Coba langsung" tepat di bawahnya menuju halaman yang sama). **Slide baru berganti setelah interaksi pertama pengunjung** (R19). |
| Kejadian | `Masalah.tsx`, `Masalah.module.css`, `content.ts` | Papan dua kolom dengan 3 baris. Jam dibuang. Lead baru. Pasangan distributor ke-3 diganti. Tautan menyebut nama contohnya. |
| Chip | `ui/Chip.tsx`, `ui/Chip.module.css` | Gaya terpilih juga untuk `aria-selected`. Ada prop `aria-controls`. |
| Tentang | `About.tsx`, `About.module.css` | `portrait-about.webp` (potongan setengah badan dari foto yang sama) di panel biru muda. Garis waktu tegak. |
| Cara kerja | `Process.tsx`, `Process.module.css`, `content.ts` | Alur bernomor dengan garis penghubung (laptop) atau garis tegak (HP). `steps[].note` baru. "Yang Anda terima" satu bilah. |
| Paket | `Packages.tsx`, `Packages.module.css`, `content.ts` | `items[].fit` baru. Deskripsi dipendekkan. Tombol bergaris di kartu samping. Ikon catatan bawah sejajar baris pertama. Jarak dirapatkan di laptop pendek dan HP. |
| FAQ | `FAQ.module.css`, `content.ts` | Padding bawah pindah ke paragraf (R1). Pertanyaan K3 `luar-bandung` di grup "Proses dan dukungan". Totalnya kini 15 pertanyaan. 5 teratas tidak berubah. |
| Mulai | `OrderFlow.tsx`, `OrderFlow.module.css`, `ui/GelembungWA.module.css` | "Gratis ngobrol" dibuang. Kalimat K3. Avatar 44 px dengan lingkaran biru muda. |
| Menu atas | `Navigation.module.css` | Aturan layar sempit dipindah ke akhir berkas. Di 900 sampai 1023 px nama di samping logo disembunyikan. |
| Footer | `Footer.tsx`, `Footer.module.css` | Tombol WA berbentuk pil biru. Panah keluar dibuang dari tautan internal. |
| Halaman contoh | `CaseStudyPage.tsx`, `caseStudies.ts` | Kalimat pembuka = `metaDesc`. Dua tombol rapat ("Buka demonya" utama, WhatsApp bergaris), keterangan di bawah keduanya. Label jenis usaha ID berhuruf kecil. |

---

## 4. Cara memasang (Antigravity)

1. Dari folder app:
   ```
   cmd /c node docs/putaran-19/pasang.cjs
   ```
   - Skrip ini mencocokkan SHA-256 ke-25 berkas dengan kondisi laptop hasil putaran 18.
   - Kalau ada satu saja yang berbeda, skrip **berhenti tanpa menyalin apa pun**. Laporkan daftar yang dicetak, dan **jangan menyalin manual**.
   - Kalau cocok, berkas disalin byte demi byte. Akhir baris (CRLF di berkas yang kena patch putaran 18, LF di yang lain) tetap seperti yang diuji Claude.
   - Kenapa bukan patch: sejak `git apply` putaran 18, sebagian berkas memakai CRLF dan sebagian LF, dan patch biasa bisa gagal karena akhir baris.
2. `npm run verify:ketat`. Harus lulus semua.
   - Kalau `Tes klik semua` gagal dengan alasan `click-timeout` di 390 px, jalankan ulang sendirian dengan `node tests/klik-semua.cjs` sementara preview menyala. Di mesin Claude, kegagalan itu muncul saat mesin sibuk dan hilang saat dijalankan sendiri (0 masalah).
3. Simpan tangkapan layar di `docs/audit-putaran-19/`:
   - Beranda 1366x768 untuk bagian hero, Kejadian, Cara kerja, Paket, dan Tentang.
   - Beranda 390x844 untuk hero dan Kejadian.
   - Halaman `/contoh/kasir` 1366x768.
4. `docs/STATUS_PUTARAN_19.md` dari angka sebenarnya, tanpa "100%".
5. Tetap lokal: tanpa push, tanpa deploy, tanpa menyentuh `main` (K1: belum rilis).

**Jangan** mengubah teks di `teks-baru.json` atau berkas di `berkas/`. Kalau ada yang ingin diubah, tulis usulannya di status dan biarkan Claude yang memutuskan.

---

## 5. Yang Claude ubah di tes (Antigravity tidak mengubahnya)

- **`tests/rapi.cjs` (baru, 18 cek).** Menjaga R1 sampai R5, R7, R8, dan R11. Di kode putaran 18 tes ini gagal 14 cek, di purwarupa lulus semua.
- **`tests/teks-p19.cjs` (baru).** 41 penggantian teks harus terpasang persis dan teks lamanya hilang. Di kode putaran 18 gagal 61 dari 62 cek.
- **`tests/layar.cjs`.** Batas tinggi bagian Paket dinaikkan: 1,25 menjadi 1,45 layar (laptop), dan 1,6 menjadi 1,9 layar (HP).
  - Alasannya, tiap kartu sekarang memuat kalimat "Cocok kalau ..." yang membantu memilih.
  - Pelebihan hanya terjadi di layar kecil (910x512: 1,41, dan 360x780: 1,87). Di 1366x768 Paket 1,09 layar, masih di bawah batas lama 1,25.
  - Batas bagian lain tidak diubah.
- **`docs/putaran-18/teks-baru.json`.** Satu entri disesuaikan ke huruf kecil ("Distributor, agensi, dan jasa").
- **`scripts/verify.cjs`.** `teks-p19` dan `rapi` masuk semua tingkat.

---

## 6. Keputusan Bos yang dipakai (handoff bagian 36)

| Kode | Keputusan | Dampak di putaran ini |
|---|---|---|
| K1 | Belum rilis | Tetap lokal |
| K2 | Tidak ada ulasan | Tidak ada kartu ulasan |
| K3 | Boleh klien luar Bandung lewat video call | FAQ baru dan kalimat di bagian Mulai |
| K4 | Program klien pertama tetap | Tidak diubah |
| K5 | Tanpa video, foto tetap | Foto yang sama, hanya dipotong lebih dekat di Tentang. Bisa dikembalikan (bagian 0). |
| K6 | Tanpa tombol di demo | Tidak dikerjakan |
| K7 | GitHub tidak dicantumkan di `sameAs` | Tidak diubah |

---

## 7. Sesudah putaran ini

Pilihan berikutnya untuk Bos:
1. **Halaman contoh sebagai pintu masuk Google.** Ditambah "Yang bisa disesuaikan untuk usaha Anda" (4 butir) dan 3 pertanyaan khusus per sistem. Claude menulis teksnya.
2. **Rilis (K1)** kapan pun Bos siap. Daftar periksanya ada di `MASTER_PLAN_PUTARAN_18.md` bagian 6.

---

## 8. Jangan

- Memparafrasekan teks atau mengubah berkas di `docs/putaran-19/berkas/`.
- Menyentuh `tests/`, `scripts/verify.cjs`, atau `scripts/cek-aset.cjs`.
- Menambah angka, testimoni, atau klaim yang tidak ada.
- Membuka folder "Foto diri".
- Push, deploy, atau menyentuh `main`.
