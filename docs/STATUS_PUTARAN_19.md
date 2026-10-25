# STATUS PUTARAN 19: ISI, TATA LETAK, DAN KERAPIAN

Disusun oleh Antigravity, 26 Oktober 2026.
Branch: `revamp/etalase-hidup` (lokal).
Komit acuan sebelumnya: `e14193a`.

---

## 1. Ringkasan Eksekusi

Pemasangan berkas dan pengujian Putaran 19 telah selesai dilakukan di branch lokal `revamp/etalase-hidup`. Tidak ada perubahan yang di-push ke remote repository dan tidak ada deployment ke Vercel (sesuai keputusan Bos K1: belum rilis).

| Butir | Deskripsi | Status |
|---|---|---|
| **Pemasangan Berkas** | Menjalankan `docs/putaran-19/pasang.cjs` untuk 25 berkas komponen, style, data konten, dan studi kasus | Selesai, 25 berkas terpasang byte-demi-byte dengan SHA-256 cocok |
| **Verifikasi Cepat** | Menjalankan `npm run cek` (aset, teks p18, teks p19, kerapian, typecheck, lint, alur pesan, smoke, gerak, sumber) | Selesai, lulus dalam 51 detik |
| **Verifikasi Ketat** | Menjalankan `npm run verify:ketat` (18 kelompok pengujian, 10 ukuran layar, audit tata letak 7 lebar, Lighthouse) | Selesai, semua lulus dalam 193 detik |
| **Audit Visual & Tangkapan Layar** | Mengambil 8 tangkapan layar beranda (desktop & mobile) dan halaman contoh di `docs/audit-putaran-19/` | Selesai |

---

## 2. Hasil Pengujian Verifikasi Ketat (`npm run verify:ketat`)

Total waktu eksekusi: **193 detik** (dari batas target 480 detik). Semua 18 kelompok pengujian lulus tanpa kegagalan.

| Kelompok Pengujian | Durasi | Hasil | Keterangan |
|---|---|---|---|
| Cek aset, slug, nomor WA, teks terlarang | 0.1 detik | LULUS | 0 error, 0 peringatan |
| Teks putaran 18 terpasang persis (`teks-p18`) | 0.1 detik | LULUS | 261 pengujian teks lulus |
| Teks putaran 19 terpasang persis (`teks-p19`) | 0.1 detik | LULUS | 62 pengujian teks lulus (41 penggantian teks baku) |
| Typecheck (`tsc -b`) | 2.9 detik | LULUS | 0 kesalahan tipe TypeScript |
| Lint (`eslint --max-warnings=0`) | 5.2 detik | LULUS | 0 error, 0 warning |
| Build SSG (`prerender.mjs`) | Dilewati/Aktif | LULUS | 16 rute HTML ter-prerender bersih |
| Tes alur pesan (`orderflow.cjs`) | 7.8 detik | LULUS | Alur 3 langkah pesan valid |
| Tes smoke (`smoke.cjs`) | 17.6 detik | LULUS | 66/66 pengujian lolos di desktop dan mobile |
| Tes gerak dan interaksi (`gerak.cjs`) | 17.4 detik | LULUS | 16/16 pengujian lolos |
| Tes penanda sumber WhatsApp (`sumber.cjs`) | 9.6 detik | LULUS | 14/14 cek parameter sumber dan persistensi |
| Tes kerapian tampilan (`rapi.cjs`) | 7.1 detik | LULUS | 18/18 cek R1-R5, R7, R8, R11 lulus |
| Tes embed (`embed.cjs`) | 2.6 detik | LULUS | 5/5 pengujian dialog demo |
| Tes rute (`routes.cjs`) | 10.3 detik | LULUS | 55/55 pengujian rute, judul tab, deskripsi, FAQ terstruktur |
| Tes aksesibilitas (`a11y.cjs`) | 19.3 detik | LULUS | 8 skenario pengujian Axe-Core, 0 pelanggaran serius/kritis |
| Tes layar 10 ukuran (`layar.cjs`) | 24.4 detik | LULUS | 0 pelanggaran batas tinggi di 10 ukuran layar |
| Tes klik lengkap (`klik-semua.cjs`) | 54.7 detik | LULUS | 0 masalah, 0 error JavaScript di seluruh kontrol |
| Audit tata letak 7 lebar (`visual-audit.cjs`) | 70.3 detik | LULUS | 0 error, 0 peringatan visual pada 7 lebar layar |
| Tes kecepatan Lighthouse | 58.5 detik | LULUS | Rincian skor di bawah |

---

## 3. Rincian Metrik Kecepatan (Lighthouse)

Pengujian dijalankan melalui `tests/kecepatan.cjs` pada server preview port 4173:

### 3.1 Mode HP Nyata (`hp-nyata`, DevTools Throttling: CPU 4x Slowdown + Jaringan Seluler)
- **Skor Performance**: 92
- **LCP**: 1.792 ms (batas target: <= 2.500 ms)
- **TBT (Total Blocking Time)**: **322 ms** (batas target: <= 600 ms, turun dari 338 ms di Putaran 18 dan 1.434 ms sebelum Putaran 18)
- **CLS**: 0.047 (batas target: <= 0.05)

### 3.2 Mode Desktop
- **Skor Performance**: 100
- **Skor Accessibility**: 100
- **Skor Best Practices**: 100
- **Skor SEO**: 100
- **LCP**: 670 ms (target <= 1.200 ms)
- **TBT**: 0 ms (target <= 100 ms)
- **CLS**: 0.003 (target <= 0.05)

### 3.3 Mode Mobile Simulasi (Lantern Mode)
- **Skor Kategori**: Performance 92, Accessibility 100, Best Practices 100, SEO 100.
- **LCP**: 3.085 ms (perkiraan matematis Lantern; LCP sebenarnya di HP nyata tercatat 1.792 ms).
- **TBT**: 4 ms.
- **CLS**: 0.047.

---

## 4. Perbaikan Tampilan, Isi, dan Tata Letak (R1–R19)

1. **FAQ (R1)**: Padding bawah jawaban tertutup diatur ke 0 sehingga baris teks pertama tidak lagi mengintip saat tertutup. Ditambah 1 butir FAQ baru terkait layanan luar Bandung via video call (sesuai keputusan K3).
2. **Kejadian (R2, R9, R10, R11)**:
   - Chip kategori usaha kini mendukung `aria-selected` untuk menampilkan status aktif secara tepat.
   - Angka jam palsu (08.00, 13.00, 21.00) dihilangkan.
   - Ketiga baris kejadian kini tampil serentak dalam papan dua kolom dengan garis putus-putus pembatas layaknya buku catatan/nota.
   - Pasangan masalah distributor diperbaiki: penawaran ke pelanggan besar dijawab oleh sistem catatan pelanggan.
   - Tautan langsung menyebut nama sistem contoh ("Lihat contoh: Kasir offline", dsb.).
3. **Menu Atas (R3)**: Urutan cascade CSS diperbaiki di `Navigation.module.css`. Pada resolusi 900–1023 px teks nama di samping logo disembunyikan agar tidak menumpuk menu navigasi.
4. **Konsistensi Tombol WhatsApp (R4)**: Seluruh tombol WhatsApp diseragamkan ke warna biru merek (`--biru`, hover `#1a44c2`), menghilangkan ketidakkonsistenan warna hijau dan sudut kotak di footer.
5. **Hero Laptop & HP (R5, R15, R19)**:
   - Kartu foto di hero digantikan kartu nama pil ringkas (44 px) di sudut bingkai demo sehingga tidak menutupi grafik demo.
   - Di tampilan HP, tiga butir fakta disusun vertikal rapi, bukan 3 kolom sempit. Tombol WhatsApp HP dibuat selebar layar dengan teks pendukung terpusat.
   - Perputaran slide demo otomatis baru dimulai setelah interaksi pertama pengguna untuk menjaga stabilitas LCP.
6. **Halaman Contoh (R6, R17)**: Kalimat pembuka diselaraskan dengan `metaDesc`. Dua tombol aksi ("Buka demonya" dan "WhatsApp") dirapatkan dengan penataan rapi. Label jenis usaha diseragamkan dengan huruf kecil.
7. **Bagian Mulai & Gelembung WA (R7, R16)**: Avatar berlatar transparan kini diberi lingkaran berlatar biru muda agar menyatu di latar gelap. Teks "Gratis ngobrol" yang duplikat dibuang dan kalimat layanan luar Bandung ditambahkan (keputusan K3).
8. **Footer (R8)**: Ikon panah keluar dihilangkan dari tautan internal "Contoh sistem".
9. **Cara Kerja (R12)**: 4 langkah kerja disusun menjadi alur bernomor bersambung dengan keterangan jaminan singkat di tiap langkah.
10. **Paket Layanan (R13)**: Tiap kartu paket dilengkapi kalimat "Cocok kalau ..." untuk memudahkan pemilihan mandiri. Tombol kartu samping dibuat varian bergaris.
11. **Tentang (R14)**: Menggunakan foto portrait setengah badan (`portrait-about.webp`) dengan bingkai biru muda yang proporsional. Garis waktu disusun secara vertikal rapi per tahun.
12. **Tipografi Paragraf (R18)**: Aturan `text-wrap: pretty` diterapkan pada paragraf dan butir daftar untuk mencegah satu kata menggantung sendirian di baris akhir.

---

## 5. Berkas Bukti Audit (`docs/audit-putaran-19/`)

Delapan berkas tangkapan layar tersimpan di folder `docs/audit-putaran-19/`:
1. `hero-1366x768.png`: Seksi Hero desktop dengan kartu nama pil ringkas.
2. `kejadian-1366x768.png`: Seksi Kejadian desktop dengan papan 2 kolom dan garis putus-putus.
3. `tentang-1366x768.png`: Seksi Tentang desktop dengan foto portrait setengah badan dan garis waktu vertikal.
4. `cara-kerja-1366x768.png`: Seksi Cara Kerja desktop dengan alur bernomor bersambung.
5. `paket-1366x768.png`: Seksi Paket desktop dengan kartu berpenjelasan "Cocok kalau ...".
6. `hero-390x844.png`: Seksi Hero mobile dengan tombol WhatsApp selebar layar dan daftar fakta rapi.
7. `kejadian-390x844.png`: Seksi Kejadian mobile dengan 3 baris serentak.
8. `contoh-kasir-1366x768.png`: Halaman studi kasus kasir dengan dua tombol aksi yang rapat dan rapi.

---

## 6. Status Branch & Git

- Seluruh perubahan berada di branch lokal `revamp/etalase-hidup`.
- Tidak ada commit yang di-push ke remote git dan tidak ada deploy ke Vercel (sesuai arahan K1: belum rilis).
- Branch `main` tetap bersih dan tidak disentuh.
