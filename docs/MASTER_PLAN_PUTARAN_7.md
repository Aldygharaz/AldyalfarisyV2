# MASTER PLAN PUTARAN 7: RAPI TOTAL, TANPA HARGA, NAIK KELAS

Untuk: Antigravity (agen pelaksana)
Dari: Claude (auditor), atas permintaan Aldy (Bos)
Tanggal audit: 10 Oktober 2026
Cabang kerja: `revamp/etalase-hidup` (lokal)
Dokumen sebelumnya: `docs/MASTER_PLAN_PUTARAN_6.md` (tetap berlaku untuk hal yang tidak diubah di sini)

---

## 0. Baca ini dulu (aturan main, tidak bisa ditawar)

1. **Lokal saja.** Dilarang `git push`, dilarang deploy, dilarang menyentuh `main`, dilarang mengubah DNS atau dashboard Vercel/Netlify. Semua kerja di cabang `revamp/etalase-hidup` dan di folder repo demo lokal. Kalau ada langkah yang butuh deploy, tulis di status sebagai "MENUNGGU IZIN BOS" lalu lanjut ke langkah lain.
2. **Jangan mengarang.** Tidak boleh ada angka, testimoni, nama klien, logo klien, rating, atau jumlah pengguna yang tidak diberikan Bos. Data di demo boleh fiktif, asal jelas ditandai "data contoh".
3. **Aturan bahasa konten:** "Anda" dan "saya". Tanpa emoji. Tanpa tanda pisah panjang (karakter em dash dan en dash dilarang, pakai koma, titik, atau titik dua). Tanpa klaim mutlak ("terbaik", "pasti", "100%", "nomor satu", "termurah", "dijamin"). Setiap teks ID wajib punya pasangan EN di `src/locales/content.ts` dengan struktur kunci yang sama.
4. **Tema terang.** Jangan menambah mode gelap di putaran ini.
5. **Folder `Foto diri` jangan pernah dibuka.** Isinya dokumen pribadi. Foto yang dipakai situs sudah ada di `public/`.
6. **Tujuh demo adalah bintangnya.** Dilarang membuat ulang versi mini demo dalam HTML/React di situs portofolio. Yang ditampilkan adalah demo asli (iframe), tangkapan layar asli, dan rekaman layar asli.
7. **Status harus jujur.** Kata "100%", "sempurna", "SEMUA LULUS" hanya boleh muncul kalau ditempel bersama keluaran asli `node scripts/verify.cjs --ketat`. Klaim tanpa bukti dianggap belum dikerjakan.
8. **Commit kecil dan sering**, format dari `AGENTS.md`: `[area] deskripsi singkat`. Contoh: `[layout] satukan container 1200px`, `[harga] hapus semua angka harga`.

### 0.1 Kenapa putaran 7 ada

Bos menilai versi putaran 6 "almost there, kurang 40 persen". Tiga keluhan:

1. **Masih banyak yang tidak rapi dan salah tempat.** Audit mengukur 44 error tata letak di 7 lebar layar (bukan perasaan, angka dari `tests/visual-audit.cjs`). Setelah aturan baru ditambah (bagian terlalu pendek, harga tampil), totalnya 58 error.
2. **Harga "mulai Rp 499.000" harus hilang total.** Semua pembicaraan harga lewat WhatsApp.
3. **Masih terlalu basic.** Bos minta naik kelas 10 kali: isi lebih dalam, teknologi lebih maju, dan rasa "wah" yang terkendali.

Putaran 6 juga melaporkan "SEMUA LULUS 100%" padahal footer belum rapi, judul tidak sejajar, Masalah dan Prinsip tanpa jarak atas, dan semua perubahan belum di-commit. Itu tidak boleh terulang.

### 0.2 Urutan fase dan gerbangnya

| Fase | Isi | Gerbang (wajib lulus sebelum fase berikutnya) |
|---|---|---|
| 0 | Amankan kerja putaran 6, status jujur | `git status` bersih, commit ada |
| 1 | Kontrak tata letak: satu container, satu ritme jarak | Audit biasa: 0 error `tepi-kiri-tidak-sejajar` dan `jarak-atas-bagian-kurang` |
| 2 | Hapus semua harga | Audit: 0 error `harga-tampil`, smoke test versi baru lulus |
| 3 | Rapikan per bagian (daftar temuan) | `node scripts/verify.cjs` lulus |
| 4 | Embed demo yang andal | Tes embed lulus, label "Coba 2 menit" hanya di demo yang benar punya tur |
| 5 | Halaman studi kasus per demo + rute + prerender + OG | `tests/routes.cjs` lulus |
| 6 | Konten naik kelas: hero, Keahlian, kalkulator, footer baru | Audit ketat lulus |
| 7 | Teknologi lanjutan: PWA, WhatsApp pintar, motion, SEO, performa | Anggaran performa tercapai |
| 8 | Repo demo: Rupiah, bahasa Indonesia, izin iframe, jembatan pesan, rekaman baru | Lokal saja, deploy MENUNGGU IZIN BOS |
| 9 | Verifikasi akhir dan laporan | `node scripts/verify.cjs --ketat` lulus, ditempel utuh di status |

Fase 8 boleh dikerjakan paralel dengan fase 5 sampai 7 karena repo berbeda.

---

## 1. Fase 0: amankan dan jujur dulu

### 1.1 Commit kerja putaran 6

Saat ini HEAD masih commit fase 1 putaran 5. Semua kerja putaran 6 (folder `src/ui/`, `Masalah`, `Prinsip`, `Teknis`, `ViewModeContext`, `lib/demoStatus.ts`, perubahan `content.ts`, `tests/visual-audit.cjs`, `scripts/verify.cjs`) belum di-commit.

```
git switch revamp/etalase-hidup
git status
git add -A
git commit -m "[putaran6] simpan seluruh kerja putaran 6 sebelum putaran 7"
```

Pastikan `docs/visual-audit/` (keluaran audit) dan `dist/` masuk `.gitignore`. Kalau belum, tambahkan dulu, commit terpisah `[repo] abaikan keluaran audit dan build`.

### 1.2 Ganti papan status

1. Ganti nama `docs/STATUS_PUTARAN_6.md` jadi `docs/STATUS_PUTARAN_6_ARSIP.md`. Tambahkan satu baris di atasnya: "Catatan auditor: klaim 'SEMUA LULUS 100%' di dokumen ini tidak sesuai hasil audit 10 Oktober 2026. Lihat STATUS_PUTARAN_7.md."
2. Buat `docs/STATUS_PUTARAN_7.md` dengan format di bagian 12 dokumen ini. Isi awal semua butir: `Belum`.

### 1.3 Pasang alat audit terbaru

File `tests/visual-audit.cjs` dan `scripts/verify.cjs` sudah diperbarui oleh Claude dan dikirim bersama dokumen ini. Isinya:

- Aturan `tepi-kiri-tidak-sejajar`: semua h1/h2 di bagian utama harus mulai di tepi kiri yang sama (toleransi 2px). Judul rata tengah dan judul di dalam elemen `[data-layout="split"]` dikecualikan.
- Aturan `jarak-atas-bagian-kurang`: jarak dari tepi atas `<section>` ke h2 minimal 72px (desktop/tablet) atau 48px (HP).
- Aturan baru `bagian-terlalu-pendek`: `<section>` di dalam `<main>` yang tingginya di bawah 240px adalah error (contoh: bar Teknis yang tertutup).
- Aturan baru `harga-tampil`: teks "Rp angka", "IDR angka", atau pola "499.000" di halaman adalah error.
- Mode ketat `AUDIT_KETAT=1`: peringatan `label-tombol-patah`, `target-sentuh-kecil`, `tombol-melayang-menutupi-teks`, `gambar-dipotong-cover`, `foto-terlalu-kecil-di-panel` dinaikkan jadi error, dan `teks-kecil` jadi error kalau jumlahnya lebih dari 5 per lebar layar.
- `node scripts/verify.cjs --ketat` menjalankan audit dalam mode ketat dan mewajibkan `tests/a11y.cjs`, `tests/routes.cjs`, `tests/visual-regression.cjs` ada dan lulus (ketiganya dibuat di fase 5 sampai 7).

Commit: `[tes] perbarui audit tata letak dan verify untuk putaran 7`.

### 1.4 Angka awal (baseline) yang harus turun

Hasil audit 10 Oktober 2026 terhadap working tree putaran 6 (bukti: `docs/audit-putaran-7/laporan-awal.json` dan gambar per lebar):

| Lebar | Error | Rincian error | Peringatan utama (jadi error di mode ketat) |
|---|---|---|---|
| 360 | 7 | 3 tepi kiri, 2 jarak atas, 1 bagian pendek, 1 harga | 15 target sentuh kecil, 7 tombol melayang menutupi teks, 10 label patah, 27 teks kecil |
| 390 | 7 | 3 tepi kiri, 2 jarak atas, 1 bagian pendek, 1 harga | 15 target sentuh kecil, 8 tombol melayang, 9 label patah, 27 teks kecil |
| 768 | 10 | 5 tepi kiri, 3 jarak atas, 1 bagian pendek, 1 harga | 4 tombol melayang, 7 label patah, 1 gambar terpotong, 27 teks kecil |
| 1024 | 7 | 3 tepi kiri, 2 jarak atas, 1 bagian pendek, 1 harga | 7 label patah, 22 teks kecil |
| 1280 | 9 | 5 tepi kiri, 2 jarak atas, 1 bagian pendek, 1 harga | 7 label patah, 2 gambar terpotong, 22 teks kecil |
| 1440 | 9 | 5 tepi kiri, 2 jarak atas, 1 bagian pendek, 1 harga | sama dengan 1280 |
| 1920 | 9 | 5 tepi kiri, 2 jarak atas, 1 bagian pendek, 1 harga | sama dengan 1280 |

Total: 58 error. Target akhir putaran 7: **0 error dalam mode ketat**.

---

## 2. Fase 1: kontrak tata letak

### 2.1 Akar masalah (sudah diukur, bukan tebakan)

Ada tiga sistem lebar yang bertabrakan:

| Sumber | Aturan CSS | Tepi kiri isi di layar 1440 | Dipakai oleh |
|---|---|---|---|
| `src/ui/Container.module.css` `.normal` | `max-width: 1200px` + padding 20/32/40 | 160px | Masalah, Prinsip, Teknis (komponen baru putaran 6) |
| `src/App.css` `.wrap` | `max-width: 1240px; padding: 0 40px` | 140px | Navigation, Hero, Etalase, About, OrderFlow, Footer (komponen lama) |
| `src/App.css` `.section` + `.wrap` | `.section { max-width: var(--maxw) /*1240*/; padding: 120px 32px }` lalu `.wrap` di dalamnya | 172px | Process, Packages, FAQ |

Akibatnya di 1440px judul bagian mulai di x=140, 160, dan 172. Mata pengunjung menangkap ini sebagai "berantakan" walau tidak bisa menjelaskan kenapa. Di 1920px: 380, 400, 412.

Masalah jarak: `Masalah` dan `Prinsip` memakai `<Section>` baru yang tidak punya padding atas sama sekali (jarak judul ke tepi bagian 0px dan 1px). Process, Packages, FAQ memakai padding 88px buatan sendiri di `<style>` inline. Ada juga aturan aneh di `src/ui/Section.module.css` baris 26 sampai 31 yang menambah `padding-bottom: 96px` ke anak terakhir di bawah 1024px.

### 2.2 Kontrak (berlaku untuk SEMUA bagian, termasuk nav dan footer)

**A. Satu container.**

- Satu-satunya pembungkus lebar adalah `<Container>` dari `src/ui/Container.tsx`: `max-width: 1200px`, padding kiri kanan `20px` (di bawah 768), `32px` (768 sampai 1023), `40px` (1024 ke atas).
- Varian `sempit` (760px) hanya untuk teks panjang di halaman studi kasus, dan tetap rata kiri dengan tepi container normal (pakai `margin-left: 0` di dalam container normal, bukan container terpisah yang ditengahkan).
- Tepi kiri isi yang benar setelah perbaikan: 1920 → 400px, 1440 → 160px, 1280 → 80px, 1024 → 40px, 768 → 32px, 390 → 20px, 360 → 20px.
- **Hapus** `.wrap` dan `.section` dari `src/App.css`. Hapus juga `--maxw` kalau tidak dipakai lagi. Cari semua pemakaian: `grep -rn "className=\"wrap\"\|className=\"section \|\.wrap\b" src`. Ganti dengan `<Section>` + `<Container>`.
- Nav dan footer juga memakai `<Container>`. Logo di nav harus sejajar dengan tepi kiri judul bagian (di 1440: x=160).

**B. Satu ritme jarak.** Tambahkan ke `src/ui/tokens.css`:

```css
:root {
  --ruang-bagian: 72px;      /* HP, di bawah 768 */
  --ruang-judul-isi: 32px;   /* jarak header bagian ke isi */
  --ruang-kartu: 16px;       /* jarak antar kartu */
}
@media (min-width: 768px) {
  :root { --ruang-bagian: 96px; --ruang-judul-isi: 40px; --ruang-kartu: 20px; }
}
@media (min-width: 1024px) {
  :root { --ruang-bagian: 128px; --ruang-judul-isi: 56px; --ruang-kartu: 24px; }
}
```

- `src/ui/Section.module.css` `.section` mendapat `padding-block: var(--ruang-bagian)`. Hapus aturan `padding-bottom: 96px` di baris 26 sampai 31.
- Hapus semua `padding-top: 88px; padding-bottom: 88px` buatan sendiri di `Process.tsx`, `Packages.tsx`, `FAQ.tsx`, dan padding sejenis di bagian lain.
- Dua bagian berurutan dengan warna latar sama: bagian kedua memakai `padding-top: calc(var(--ruang-bagian) * 0.5)` supaya tidak ada jurang putih 256px. Lebih baik lagi: atur urutan latar supaya selang-seling (lihat 2.2.D).
- `SectionHeader` memberi `margin-bottom: var(--ruang-judul-isi)`.

**C. Grid 12 kolom.**

- Di dalam container, tata letak dua kolom memakai grid 12 kolom dengan `column-gap: 24px` (desktop) dan `20px` (tablet). Pembagian yang diizinkan: 6/6, 5/7, 7/5, 4/8, 8/4. Jangan pakai lebar piksel bebas seperti `880px` yang ditengahkan.
- Elemen yang sengaja membentang sampai tepi layar (full-bleed) hanya: latar bagian, jalur slide Etalase (hanya ke kanan, lihat 4.4), dan pita demo di bawah hero.

**D. Urutan latar.** Supaya tidak ada pita tipis dan patahan warna:

| Urutan | Bagian | Latar |
|---|---|---|
| 1 | Hero | kertas |
| 2 | Satu hari di usaha Anda (Masalah) | putih |
| 3 | Sistem yang sudah saya buat (Etalase) | malam |
| 4 | Keahlian (baru, menggantikan Teknis) | putih |
| 5 | Prinsip | kertas |
| 6 | Cara kerja (Process) | putih |
| 7 | Tentang saya (About) | kertas |
| 8 | Paket | putih |
| 9 | Tanya jawab | kertas |
| 10 | Mulai (OrderFlow) | malam |
| 11 | Footer | malam (lebih gelap 4 persen, garis pemisah 1px `rgba(255,255,255,.08)`) |

**E. Tipografi label.**

- Eyebrow dan label kelompok: huruf kalimat (bukan kapital semua), `letter-spacing: 0`, `font-size: 14px`, `font-weight: 600`. Ini berlaku untuk "DENGAN SISTEM YANG PAS:" di Masalah dan label kelompok di FAQ ("Harga dan pembayaran", "Proses dan dukungan", "Soal kepercayaan") yang sekarang renggang.
- Teks terkecil yang boleh tampil: 13px (kecuali catatan hukum di footer, 12px). Ini juga yang membuat peringatan `teks-kecil` turun.
- Judul h2: `clamp(28px, 2.2vw + 16px, 44px)`, maksimal 3 baris di HP.

**F. Target sentuh.** Semua tombol, chip, tautan navigasi, dan kontrol: minimal 44x44px di HP (boleh dengan padding transparan). Ini menghapus 15 peringatan `target-sentuh-kecil`.

**G. Label tombol tidak patah.** Tombol pilihan di OrderFlow ("Toko & minimarket", "Kafe, resto & F&B", "Usaha lain", dan lain-lain) sekarang patah jadi dua baris di kotak 183px. Perbaikan: grid pilihan `grid-template-columns: repeat(auto-fill, minmax(220px, 1fr))`, label `white-space: nowrap` dengan teks yang dipendekkan bila perlu (contoh: "Kafe dan resto"). Tidak boleh ada `&` di label tampilan, tulis "dan".

### 2.3 Cara mengecek fase 1

```
npm run build && npx vite preview --port 4173 &
node tests/visual-audit.cjs
```

Gerbang: 0 error `tepi-kiri-tidak-sejajar`, 0 error `jarak-atas-bagian-kurang`, 0 error `scroll-horizontal`. Tempel ringkasan per lebar di status. Commit per kelompok: `[layout] satukan container`, `[layout] ritme jarak bagian`, `[layout] label dan target sentuh`.

---

## 3. Fase 2: hapus semua harga

Keputusan Bos: **tidak ada angka harga di mana pun di situs.** Harga hanya dibahas lewat chat WhatsApp. Kalimat "harga final tertulis sebelum DP" tetap boleh dan malah penting, karena itu janji proses, bukan angka.

### 3.1 Semua lokasi yang harus diubah (sudah dicari)

| File | Baris | Sekarang | Jadi |
|---|---|---|---|
| `src/locales/content.ts` | 26 sampai 27 | nav `"label": "Harga"`, `"hint": "mulai Rp 499.000"` | `"label": "Paket"`, hapus `hint` (atau `"hint": "harga lewat chat"`) |
| `src/locales/content.ts` | 633 | `"label": "Harga"` | `"label": "Paket"` |
| `src/locales/content.ts` | 520 | FAQ "Website usaha mulai dari Rp 499.000. ..." | lihat 3.2 |
| `src/locales/content.ts` | 782 | `"eyebrow": "Paket dan Harga"` | `"eyebrow": "Paket"` |
| `src/locales/content.ts` | 785 | `"from": "Mulai dari"` | hapus kunci |
| `src/locales/content.ts` | 800 | `"price": "Rp 499.000"` | hapus kunci `price` dari ketiga paket |
| `src/locales/content.ts` | 967 sampai 968 | `"Pricing"`, `"from Rp 499,000"` | `"Packages"`, hapus `hint` |
| `src/locales/content.ts` | 1461 | FAQ EN "Business websites start from Rp 499.000..." | lihat 3.2 |
| `src/locales/content.ts` | 1574, 1605 | `"Pricing"` | `"Packages"` |
| `src/locales/content.ts` | 1726, 1741 | `"Starts from"`, `"price": "Rp 499.000"` | hapus |
| `src/sections/Packages.tsx` | 426 sampai 434 | `item.price ? ... : t.contactPrice` | selalu blok "Harga lewat WhatsApp" (3.3) |
| `src/sections/OrderFlow.tsx` | 725 sampai 726 | `p.price ? packs.from + price : contactPrice` | selalu `packs.contactPriceShort` atau tidak menampilkan apa pun |
| `src/sections/OrderFlow.tsx` | 762 | ringkasan WA memuat harga | `pkgItem.name` saja |
| `tests/smoke.cjs` | 120 sampai 122 | mewajibkan `Rp 499.000` ada di Paket | dibalik (3.4) |

Setelah selesai, jalankan pencarian ini dan pastikan hasilnya kosong (kecuali di folder `docs/`):

```
grep -rn "499\|Rp [0-9]\|Rp\.[0-9]\|IDR [0-9]\|priceRange\|\"price\"" src public index.html tests
```

Cek juga meta di `index.html` (description, og:description, JSON-LD) dan file di `public/` seperti `llms.txt`, `manifest`, atau `README` yang ikut ter-deploy. Hapus `priceRange` dari JSON-LD kalau ada.

### 3.2 Teks pengganti (ID dan EN)

FAQ "Harganya berapa?" (ID, ganti jawaban baris 520):

> Tergantung yang Anda butuhkan. Ceritakan usaha Anda di WhatsApp, saya tanya beberapa hal, lalu saya kirim gambaran harga tertulis. Bisa mulai dari versi kecil dulu, nggak perlu langsung komit besar. Domain dan hosting dihitung terpisah, dan biayanya saya sebut di depan. Harga final selalu tertulis sebelum DP.

FAQ (EN, baris 1461):

> It depends on what you need. Tell me about your business on WhatsApp, I will ask a few questions, then send you a written price estimate. You can start with a small version, no big commitment up front. Domain and hosting are billed separately, and I tell you that cost up front. The final price is always in writing before any deposit.

Header bagian Paket:

| Kunci | ID | EN |
|---|---|---|
| `packages.eyebrow` | Paket | Packages |
| `packages.title` | Mulai dari yang paling Anda butuhkan | Start with what you need most |
| `packages.subtitle` | Harga dibahas di WhatsApp setelah saya dengar cara kerja usaha Anda. Harga final tertulis sebelum DP. | Pricing is discussed on WhatsApp after I hear how your business works. The final price is in writing before any deposit. |
| `packages.askPrice` (baru) | Tanya harga paket ini | Ask the price for this package |
| `packages.priceNote` (baru) | Harga lewat WhatsApp | Price via WhatsApp |
| `packages.priceSub` (baru) | Dibalas dengan gambaran tertulis | Answered with a written estimate |

Hapus juga fitur paket Website yang berbunyi "Domain dan hosting dibahas terpisah, harganya jelas di depan" kalau sudah tercakup di catatan bawah, supaya tidak berulang.

### 3.3 Kartu paket tanpa harga

Di setiap kartu, blok harga diganti blok yang sama tingginya untuk ketiga kartu:

```
[ikon pesan kecil]  Harga lewat WhatsApp
                    Dibalas dengan gambaran tertulis
```

Tombol utama kartu: "Tanya harga paket ini" (gaya primer untuk kartu tengah, gaya sekunder untuk kartu lain). Tombol membuka WhatsApp dengan pesan:

```
Halo Aldy, saya tertarik paket {nama paket} untuk usaha {jenis usaha kalau sudah dipilih di situs, kalau belum: "saya"}. Boleh minta gambaran harganya? (web-paket-{id})
```

Kode sumber `(web-paket-website)` dan sejenisnya dipakai untuk analitik dan untuk Bos tahu pesan datang dari mana.

Di bawah grid kartu, satu baris catatan (bukan kotak besar): "Harga final selalu tertulis sebelum DP. Domain dan hosting disebut terpisah di depan." + tautan "Detail cara bayar" yang membuka dialog `payText` yang sudah ada.

### 3.4 Tes harga baru

Di `tests/smoke.cjs` ganti baris 120 sampai 122:

```js
// sebelumnya: price: /Rp\s?499\.000/.test(paket)
const body = document.body.innerText;
return { noPrice: !/(Rp|IDR)\s?\d|\b\d{2,3}[.,]000\b/.test(body), cards, ... };
...
check(`${tag}: 3 kartu paket dan tidak ada angka harga di seluruh halaman`, r.cards === 3 && r.noPrice);
```

Jalankan untuk ID dan EN. Tambahkan juga di `tests/orderflow.cjs`: pesan WhatsApp akhir tidak memuat `Rp` atau angka ribuan.

Gerbang fase 2: audit 0 error `harga-tampil` di 7 lebar, smoke dan orderflow lulus. Commit: `[harga] hapus semua angka harga, harga lewat WhatsApp`.

---

## 4. Fase 3: rapikan per bagian (daftar temuan lengkap)

Bukti gambar ada di `docs/audit-putaran-7/`. Setiap butir punya kode supaya bisa dilacak di status.

### 4.1 Nav

- **N1. Dua garis progres.** Ada garis progres di tepi atas layar (`.scroll-progress`) dan satu lagi di bawah nav yang mulai di x=55 dan panjangnya tidak penuh (lihat `desktop-1.jpg`, `desktop-4.jpg`). Hapus salah satu. Yang tersisa: tinggi 2px, menempel di tepi bawah nav, mulai di x=0, lebar sesuai persen gulir, warna aksen.
- **N2.** Label "Harga" jadi "Paket" (fase 2). Urutan menu: Contoh sistem, Keahlian, Cara kerja, Tentang saya, Paket, Tanya jawab. Kalau terlalu padat di 1024px, Keahlian dan Tanya jawab pindah ke menu "Lainnya" atau hanya tampil di menu HP.
- **N3.** Tautan menu aktif ditandai garis bawah 2px (pakai `useActiveSection` yang sudah ada), bukan hanya ganti warna.
- **N4.** Logo dan tombol "Tanya di WhatsApp" sejajar dengan tepi container (1440: logo di x=160, tombol berakhir di x=1280).

### 4.2 Hero

- **H1. Panel foto lebih tinggi dari kolom teks** dan ruang biru di sekitar foto terlalu luas. Ganti tata letak hero, lihat fase 6 (6.1).
- **H2. Keterangan foto ("Aldy Alfarisy, Bandung...") menimpa gambar.** Pindahkan ke `<figcaption>` di bawah foto, di dalam alur dokumen, tidak `position: absolute` di atas badan foto.
- **H3.** Peringatan `gambar-dipotong-cover` untuk `portrait-cutout.webp` (52 persen terpotong di 1280 ke atas). Pakai rasio panel yang cocok dengan foto atau `object-fit: contain` dengan latar.

### 4.3 Masalah ("Satu hari di usaha Anda")

- **M1. Jarak atas 0px.** Selesai otomatis dengan kontrak 2.2.B. Cek ulang.
- **M2. Label kapital "DENGAN SISTEM YANG PAS:"** jadi "Dengan sistem yang pas" (huruf kalimat, tanpa titik dua, tanpa renggang huruf).
- **M3. Label jam di tiap kartu (08.00, 13.00, 21.00) berulang** dengan garis waktu di kolom kiri. Hapus pil jam di kartu, cukup di garis waktu kiri.
- **M4. Kartu yang tidak aktif dibuat pudar** sampai terlihat seperti tombol mati (teks abu muda, tautan biru pucat). Semua kartu tampil penuh. Kartu aktif cukup ditandai garis kiri aksen 3px dan latar putih, yang lain latar `--kertas`.
- **M5.** Tautan "Lihat contohnya" mengarah ke halaman studi kasus demo yang cocok (`/contoh/{slug}`), bukan sekadar gulir ke Etalase. Sampai fase 5 selesai, tetap ke Etalase dengan demo itu terbuka.
- **M6.** Chip jenis usaha di HP: satu baris yang bisa digeser, dengan efek pudar di tepi kanan, tinggi 44px.
- **M7.** Di akhir bagian, tampilkan kalkulator waktu (fase 6, 6.4). Teksnya sudah ada di `content.ts` kunci `calc`, tetapi belum dipakai di komponen mana pun.

### 4.4 Etalase ("Sistem yang sudah saya buat")

Temuan:

- **E1.** Bingkai demo lebar 880px ditengahkan, padahal judul bagian rata kiri. Tepi kiri bingkai tidak sejajar dengan apa pun.
- **E2.** Label "Usaha Anda" melayang sendiri di atas kontrol "Pemilik usaha / Orang teknis", tidak menempel ke apa pun.
- **E3.** Tiga tombol bertumpuk di kanan slide. Terlalu banyak pilihan.
- **E4.** Slide berikutnya mengintip di tepi kanan tetapi terpotong kasar oleh tepi layar, dan di HP kartu yang mengintip ikut menampilkan tombolnya.
- **E5.** Jarak atas di 768px hanya 56px.

Tata letak baru (desktop 1024 ke atas):

```
[container]
  Sistem yang sudah saya buat                                    (h2, rata kiri)
  Tujuh sistem yang benar-benar jalan. Pilih satu, coba langsung di sini.

  [Semua] [Toko] [Kafe dan resto] [Klinik dan spa] [Distributor] [Sekolah]      Tampilan: [Pemilik usaha | Orang teknis]
  (chip filter, kiri)                                                            (kontrol tampilan, kanan, satu baris, tinggi 40px)

[jalur slide: mulai di tepi kiri container, membentang sampai tepi KANAN layar]
  +-----------------------------------------------+------------------------+  +----
  | bingkai browser (7 kolom)                      | panel info (5 kolom)   |  | slide
  | rekaman layar asli / poster                    | nama sistem            |  | berikut
  |                                                | masalah yang diselesai |  | (mengintip
  |                                                | 3 poin yang bisa dicoba|  |  120px,
  |                                                | [Coba demonya di sini] |  |  pudar)
  |                                                | Baca studi kasusnya ->  |  |
  +-----------------------------------------------+------------------------+  +----
  [<] [>]   3 / 7   (kontrol, rata kiri di tepi container)
```

Aturan:

- Lebar slide = lebar isi container (1120px di 1440) dikurangi 0, dan jalur slide `overflow: visible` ke kanan saja: `padding-left` = tepi kiri container, `scroll-padding-left` sama, sisi kanan dibiarkan sampai tepi layar. Slide berikutnya mengintip 120px dengan `mask-image: linear-gradient(to right, #000 85%, transparent)` di jalur.
- Satu tombol utama: **"Coba demonya di sini"** (membuka DemoEmbed). Satu tautan teks: **"Baca studi kasusnya"** (ke `/contoh/{slug}`). Tautan "Buka di tab baru" pindah ke dalam dialog demo, bukan di slide.
- Label "Usaha Anda" dihapus. Kontrol tampilan memakai label sebaris "Tampilan:" di kiri kontrol, sejajar vertikal dengan chip.
- Slide yang tidak aktif: `inert` dan `aria-hidden="true"`, tombolnya tidak bisa difokus dan opacity 0.5. Ini menyelesaikan E4 di HP.
- Kontrol panah dan penghitung di bawah, rata kiri dengan container, bukan di tengah.
- HP (di bawah 768): satu kartu per layar, `scroll-snap-type: x mandatory`, kartu lebar `calc(100vw - 40px)`, mengintip 12px, bingkai di atas lalu panel info di bawah. Tombol hanya di kartu aktif.
- Tablet (768 sampai 1023): bingkai di atas (lebar penuh container), panel info di bawah dalam dua kolom (kiri: nama dan masalah, kanan: poin dan tombol).

### 4.5 Teknis ("Di balik layar")

- **T1.** Bar Teknis yang tertutup berdiri sendiri sebagai bagian setinggi kurang dari 240px, dengan patahan latar di atas dan bawahnya (error `bagian-terlalu-pendek`). **Hapus bagian Teknis sebagai bagian terpisah.** Isinya dilebur ke bagian baru **Keahlian** (fase 6, 6.2). Tampilan teknis tetap aktif lewat kontrol "Orang teknis" dan `?lihat=teknis`.

### 4.6 Prinsip

- **P1.** Jarak atas 1px. Selesai dengan kontrak 2.2.B.
- **P2.** Kartu prinsip memakai grid 12 kolom (3 kartu x 4 kolom di desktop), tinggi kartu sama (`align-items: stretch`).

### 4.7 Cara kerja (Process)

- **C1.** Pindahkan dari `.section`/`.wrap` ke `<Section>`/`<Container>`.
- **C2.** Langkah 1 sampai 4 memakai grid 4 kolom di desktop, 2 kolom di tablet, 1 kolom di HP dengan garis penghubung vertikal.
- **C3.** Kotak "Yang Anda terima" dan baris janji sejajar dengan grid langkah (tepi kiri dan kanan sama).

### 4.8 Tentang saya

- **A1.** Pindah ke `<Container>`. Foto dan teks memakai 5/7.
- **A2.** Periksa tidak ada klaim baru tanpa dasar. Jangan menambah angka.

### 4.9 Paket

- Lihat fase 2. Tambahan: ketiga kartu tinggi sama, tombol di dasar kartu sejajar satu garis (`display: flex; flex-direction: column` dan `margin-top: auto` pada tombol).
- Tag kartu tengah "Untuk satu masalah utama" boleh tetap (bukan klaim popularitas). Jangan diganti "Paling laris" atau sejenisnya.

### 4.10 Tanya jawab

- **F1.** Label kelompok renggang dan kapital, ikuti 2.2.E.
- **F2.** Kolom kiri (judul + tombol WhatsApp) `position: sticky; top: 96px` di desktop.
- **F3.** Jawaban harga diganti (fase 2).
- **F4.** Tambah pertanyaan baru (ID dan EN): "Kenapa harganya tidak ditulis di situs?" Jawaban: "Karena setiap usaha beda kebutuhannya. Saya lebih suka dengar dulu cara kerja Anda, lalu kirim gambaran harga tertulis yang jujur, daripada memasang angka yang ujungnya berubah."

### 4.11 Mulai (OrderFlow)

- **O1.** Judul "Apa satu hal yang paling bikin capek di bisnis Anda?" terlalu besar di HP (4 baris di 360px). Pakai `clamp(26px, 6.4vw, 36px)` di bawah 768, maksimal 3 baris.
- **O2.** Tombol WhatsApp melayang menutupi lencana "AI" dan teks di bagian ini (7 sampai 8 peringatan di HP). Sembunyikan tombol melayang saat bagian Mulai atau footer terlihat (IntersectionObserver di `FloatingWhatsApp.tsx`, transisi opacity 200ms). Di luar itu, beri `bottom: calc(16px + env(safe-area-inset-bottom))`.
- **O3.** Label pilihan tidak patah (2.2.G).
- **O4.** Ringkasan akhir tidak memuat harga (fase 2).
- **O5.** Langkah ketiga yang dulu "Paket" diganti "Kapan mau mulai?" dengan pilihan: "Secepatnya", "Bulan ini", "Masih lihat-lihat". Pilihan paket boleh tetap sebagai pertanyaan opsional, tanpa harga.

### 4.12 Footer (desain ulang total)

Temuan: kolom ditengahkan dan tidak sejajar, teks "Akun sosial lain menyusul." terlihat seperti situs belum jadi, footer HP sangat panjang.

Tata letak baru (desktop), di dalam `<Container>`, grid 12 kolom:

```
| Kolom 1-5                         | Kolom 6-7      | Kolom 8-10          | Kolom 11-12      |
| [logo] Aldy Alfarisy              | Menu           | Contoh sistem       | Kontak           |
| Sokara, aplikasi untuk usaha      | Contoh sistem  | Kasir offline       | WhatsApp         |
| Saya bikin aplikasi dan website   | Keahlian       | Toko online         | Email            |
| yang mengikuti cara kerja usaha   | Cara kerja     | Pembukuan           | LinkedIn         |
| Anda. Bandung, Indonesia.         | Tentang saya   | Absensi dan gaji    | YouTube          |
| [Tanya di WhatsApp]               | Paket          | Pelanggan (CRM)     |                  |
|                                   | Tanya jawab    | Booking spa         |                  |
|                                   |                | Kelas online        |                  |
-------------------------------------------------------------------------------------------
| (c) 2026 Aldy Alfarisy. Sokara.            ID / EN            Kembali ke atas          |
```

- Semua teks rata kiri. Judul kolom 14px semibold putih, tautan 15px `rgba(255,255,255,.72)`, hover putih.
- Hapus "Akun sosial lain menyusul." Tampilkan hanya akun yang benar ada (LinkedIn dan YouTube yang sekarang ada ikonnya; jangan menambah akun yang tidak diberikan Bos).
- Kolom "Contoh sistem" menautkan ke `/contoh/{slug}` (setelah fase 5).
- HP: blok merek + tombol WhatsApp, lalu Menu dan Kontak berdampingan dua kolom, lalu "Contoh sistem" sebagai `<details>` yang tertutup. Tinggi total footer HP maksimal 1,3 kali tinggi layar (sekitar 1100px di 844px).
- Hapus tombol "kembali ke atas" yang melayang di pojok kalau sudah ada tautan "Kembali ke atas" di baris bawah footer, atau sebaliknya. Jangan ada dua.

Gerbang fase 3: `node scripts/verify.cjs` lulus (mode biasa). Tangkapan layar 1440 dan 390 setiap bagian disimpan di `docs/audit-putaran-7/sesudah/`.

---

## 5. Fase 4: embed demo yang andal

### 5.1 Masalah sekarang

1. `DEMOS_WITH_TOUR` didefinisikan dua kali: `src/ui/DemoEmbed.tsx` baris 18 dan `src/sections/Etalase/Etalase.tsx` baris 15. Isinya `sokara-pos-evo`, `sokara-sanctuary`, `sokara-accounting`, padahal **tur belum ada di repo demo mana pun**. Akibatnya label "Coba 2 menit" menjanjikan sesuatu yang tidak ada.
2. Fallback 8 detik tidak pernah terpicu, karena `onLoad` pada iframe langsung mengubah status jadi `ready`. Iframe yang diblokir `X-Frame-Options` tetap memicu `onLoad` (yang dimuat halaman error browser), jadi pengunjung melihat kotak kosong.

### 5.2 Perbaikan

- Buat `src/lib/demos.ts` sebagai **satu sumber kebenaran** untuk ketujuh demo:

```ts
export interface DemoMeta {
  id: string;              // 'sokara-pos-evo'
  slug: string;            // 'kasir'
  origin: string;          // 'https://pos.aldyalfarisy.my.id'
  url: string;             // URL demo
  embeddable: boolean;     // true hanya setelah header frame-ancestors terpasang dan diuji
  hasBridge: boolean;      // true hanya setelah demo mengirim pesan 'ready'
  hasTour: boolean;        // true hanya setelah tur ?tur=1 benar-benar ada
}
export const DEMOS: DemoMeta[] = [ /* 7 demo, semua flag false sampai fase 8 membuktikan */ ];
```

- Hapus kedua `DEMOS_WITH_TOUR`. Pakai `DEMOS.find(d => d.id === id)?.hasTour`.
- Label "Coba 2 menit" hanya tampil kalau `hasTour === true`. Sampai fase 8 selesai dan diuji, semua `false`, jadi label tidak tampil.
- Status embed:
  - `loading`: tampilkan poster demo (tangkapan layar asli) dengan indikator "Memuat demo...".
  - `ready`: **hanya** setelah menerima `postMessage` `{ type: 'sokara-demo', event: 'ready' }` dari origin demo yang terdaftar. `onLoad` tidak lagi mengubah status jadi `ready`.
  - Kalau `hasBridge === false`: iframe tetap ditampilkan setelah `onLoad`, tetapi di atasnya ada bilah tipis "Kalau demo tidak tampil, buka di tab baru" dengan tombol. Bilah ini tidak menutupi isi demo (tinggi 40px di atas bingkai).
  - Kalau `hasBridge === true` dan `ready` tidak datang dalam 6 detik: status `fallback`, tampilkan poster + tombol "Buka demo di tab baru" + tombol kecil "Tetap coba di sini".
  - Kalau `embeddable === false`: jangan pakai iframe sama sekali, tombol "Coba demonya di sini" berubah jadi "Buka demonya" dan membuka tab baru. Ini lebih jujur daripada kotak kosong.
- Atribut iframe: `loading="lazy"`, `referrerpolicy="strict-origin-when-cross-origin"`, `allow="clipboard-write"`, `sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"`, `title="Demo {nama sistem}"`.
- Saat pengguna mengarahkan kursor ke tombol "Coba demonya di sini", tambahkan `<link rel="preconnect" href="{origin}">` agar demo lebih cepat terbuka.
- `lib/demoStatus.ts` (ping no-cors) tetap, tetapi hasilnya hanya untuk lencana "Bisa dicoba sekarang". Jangan dipakai untuk menentukan `ready`.

### 5.3 Tes

Buat `tests/embed.cjs` (dipanggil dari smoke atau verify):

1. Buka dialog demo pertama. Dalam 1 detik ada poster atau iframe, tidak ada kotak kosong.
2. Dengan `DEMOS` semua `hasTour: false`, teks "Coba 2 menit" tidak ada di halaman.
3. Simulasi: arahkan satu demo ke `about:blank` di mode tes, pastikan bilah "buka di tab baru" atau fallback muncul.
4. Tombol Escape menutup dialog dan fokus kembali ke tombol pemicu.

Commit: `[embed] satu sumber data demo dan fallback yang jujur`.

---

## 6. Fase 5: halaman studi kasus per demo (lompatan isi terbesar)

Ini perubahan paling penting untuk "naik kelas 10 kali". Sekarang setiap demo hanya punya satu slide. Situs portofolio kelas dunia selalu punya halaman cerita per karya. Untuk Bos, manfaat bisnisnya langsung: **Bos bisa mengirim satu tautan khusus ke calon klien lewat WhatsApp**, misalnya pemilik toko dikirimi `aldyalfarisy.my.id/contoh/kasir`, dan pratinjau WhatsApp menampilkan gambar dan judul kasir, bukan halaman umum.

### 6.1 Rute

| Rute | Demo (id) | Judul halaman (ID) |
|---|---|---|
| `/contoh/kasir` | sokara-pos-evo | Kasir yang tetap jalan walau internet mati |
| `/contoh/toko-online` | kavana-lifestyle | Toko online dengan harga pesanan yang terkunci |
| `/contoh/pembukuan` | sokara-accounting | Pembukuan yang menolak catatan tidak seimbang |
| `/contoh/absensi-gaji` | sokara-hrms | Absensi dan gaji dalam satu sistem |
| `/contoh/pelanggan` | sokara-crm | Data pelanggan dan tindak lanjut penjualan |
| `/contoh/booking-spa` | sokara-sanctuary | Booking yang memeriksa terapis, ruangan, dan antrean |
| `/contoh/kelas-online` | sokara-lms | Kelas online untuk sekolah dan kursus |

Judul di atas adalah usulan. Ambil kalimat ringkasan yang sudah ada di `content.ts` (`projects.{id}.summary`) kalau lebih tepat. Jangan menambah klaim baru.

Implementasi router (tanpa pustaka besar):

- Buat `src/lib/router.ts`: hook `useRoute()` yang membaca `location.pathname`, mendengarkan `popstate`, dan fungsi `navigate(path)` yang memanggil `history.pushState` di dalam `document.startViewTransition` kalau didukung (fallback langsung).
- `src/main.tsx` memilih: `/` atau `/en` → `App`; `/contoh/:slug` atau `/en/contoh/:slug` → `CaseStudyPage` (lazy); selain itu → halaman 404 sederhana dengan tautan kembali.
- Semua tautan internal memakai komponen `<Link>` yang mencegat klik dan memanggil `navigate`.
- Di `vercel.json`, tambahkan `"cleanUrls": true` dan `"trailingSlash": false`. File statis hasil prerender (6.4) akan dilayani langsung. Tambahkan rewrite fallback hanya untuk rute yang tidak punya file:

```json
"rewrites": [{ "source": "/((?!assets|videos|images|og|.*\\..*).*)", "destination": "/index.html" }]
```

### 6.2 Isi setiap halaman studi kasus

Urutan blok (semua di dalam `<Container>`, teks panjang di kolom 8 dari 12):

1. **Remah roti:** Beranda / Contoh sistem / {nama}.
2. **Kepala:** h1 = judul halaman, satu kalimat untuk siapa (`projects.{id}.role`), chip jenis usaha, tombol utama "Coba demonya di sini" (membuka DemoEmbed di halaman ini), tombol sekunder "Tanya soal sistem seperti ini" (WhatsApp dengan konteks demo).
3. **Gambar utama:** rekaman layar asli dalam BrowserFrame (atau tangkapan layar kalau rekaman belum ada).
4. **Situasinya:** teks `projects.{id}.situation` yang sudah ada.
5. **Yang saya buat:** teks `projects.{id}.made`.
6. **Tiga layar beranotasi:** 3 tangkapan layar asli dari demo. Setiap gambar punya 2 sampai 3 titik anotasi bernomor (posisi dalam persen) yang menjelaskan bagian layar, misalnya "Scan barcode langsung masuk keranjang tanpa klik kolom pencarian". Anotasi adalah penjelasan fitur, bukan angka hasil. Di HP, anotasi tampil sebagai daftar bernomor di bawah gambar.
7. **Setelahnya:** teks `projects.{id}.aftermath`.
8. **Cocok untuk:** `projects.{id}.suitable` sebagai chip.
9. **Lapisan teknis** (tampil terbuka kalau mode "Orang teknis", tertutup dalam `<details>` kalau mode pemilik usaha): `projects.{id}.techDetails` dipecah jadi chip stack + keputusan teknis (kunci `techDecision.{id}` yang sudah ada, contoh untuk kavana: harga disalin ke pesanan saat checkout).
10. **Cara mencobanya:** 3 sampai 5 langkah yang benar bisa dilakukan di demo (contoh kasir: "Scan atau ketik barang", "Matikan internet perangkat Anda, transaksi tetap jalan"). Untuk Kavana sudah ada `liveNote`: kode promo KAVANA10 atau GRATISONGKIR.
11. **Demo lain yang mirip:** 2 kartu ke studi kasus lain.
12. **Penutup:** "Usaha Anda mirip ini?" + tombol WhatsApp dengan pesan:

```
Halo Aldy, saya baru lihat contoh {nama sistem} di web Anda. Usaha saya {jenis usaha kalau dipilih}. Bisa dibuat yang mirip untuk usaha saya? (web-kasus-{slug})
```

Data baru di `content.ts` per demo (ID dan EN): `slug`, `caseTitle`, `screens: [{ src, alt, caption, notes: [{ x, y, text }] }]`, `tryIt: string[]`, `related: string[]`. Gambar di `public/images/kasus/{slug}/1.webp` sampai `3.webp`, lebar 1600px, kualitas 80, plus versi 800px untuk HP (`srcset`).

**Sumber tangkapan layar:** ambil dari demo asli dengan Puppeteer di laptop (laptop punya internet), viewport 1440x900, `deviceScaleFactor: 1`. Kalau demo masih berbahasa Inggris atau memakai dolar, tunggu fase 8 untuk demo itu dan pakai sementara gambar yang ada, catat di status. **Jangan mengedit tangkapan layar untuk mengganti angka atau teks.**

### 6.3 Pratinjau tautan (OG image) per demo

- Perluas `scripts/make-og-image.cjs` yang sudah ada (jangan buat skrip kedua yang tumpang tindih): untuk setiap demo, Puppeteer membuka `page.setContent()` dengan templat HTML 1200x630 (latar `--malam`, logo Sokara kecil, judul halaman studi kasus 56px, satu baris "Contoh sistem oleh Aldy Alfarisy", dan tangkapan layar demo di kanan dengan bingkai browser), lalu menyimpan `public/og/{slug}.png`. Ditambah `public/og/beranda.png`.
- Skrip dijalankan manual di laptop (`node scripts/make-og-image.cjs`) dan hasilnya di-commit. Build di Vercel tidak bergantung pada Puppeteer.
- Ukuran tiap file di bawah 300KB.

### 6.4 Prerender (wajib, karena WhatsApp tidak menjalankan JavaScript)

Pratinjau WhatsApp, Facebook, LinkedIn, dan sebagian mesin pencari hanya membaca HTML awal. Sekarang semua rute mengembalikan `index.html` yang sama, jadi semua tautan menampilkan pratinjau yang sama. Solusinya prerender saat build, memakai cara resmi Vite (SSR build), bukan Puppeteer, supaya bisa jalan di build Vercel nanti.

Langkah:

1. Buat `src/entry-server.tsx` yang mengekspor `render(url: string, locale: 'id' | 'en')` memakai `renderToString` dari `react-dom/server`, membungkus aplikasi dengan provider yang sama, dan mengembalikan `{ html, head }` (head berisi title, description, canonical, og:title, og:description, og:image, og:url, twitter:card, hreflang, JSON-LD halaman itu).
2. Semua kode yang menyentuh `window`, `document`, `localStorage`, `matchMedia`, Lenis, IntersectionObserver di tingkat modul atau saat render pertama harus dipindah ke `useEffect` atau dijaga `typeof window !== 'undefined'`. Jalankan prerender, setiap error "window is not defined" diperbaiki di sumbernya.
3. Buat `scripts/prerender.mjs`: `vite build` untuk klien, `vite build --ssr src/entry-server.tsx --outDir dist-ssr` untuk server, lalu untuk setiap rute di daftar (`/`, `/en`, 7 `/contoh/*`, 7 `/en/contoh/*`) panggil `render`, sisipkan ke `dist/index.html` di tempat `<!--app-html-->` dan `<!--app-head-->`, tulis ke `dist/{rute}/index.html`. Juga tulis `dist/sitemap.xml`.
4. `src/main.tsx` memakai `hydrateRoot` kalau `#root` sudah berisi, `createRoot` kalau kosong.
5. `package.json`: `"build": "tsc -b && node scripts/prerender.mjs"`.
6. Bahasa dari rute lebih kuat dari `localStorage`: `/en/...` selalu Inggris. Tombol ID/EN berpindah rute (`/contoh/kasir` ke `/en/contoh/kasir`).

### 6.5 Tes rute

Buat `tests/routes.cjs`:

- Setiap rute di daftar mengembalikan status 200 dari `vite preview`.
- HTML mentah (diambil dengan `http.get`, bukan browser) dari setiap rute memuat `<h1>` dengan teks halaman itu, `og:image` yang menunjuk file yang benar-benar ada, `og:title` unik, dan `link rel="canonical"`.
- Di browser: klik "Baca studi kasusnya" di Etalase membuka halaman yang benar, tombol Back kembali ke beranda di posisi Etalase (simpan posisi gulir di `history.state`).
- `/contoh/tidak-ada` menampilkan 404 dengan tautan kembali.
- Tidak ada error di konsol di semua rute.

Commit per langkah: `[rute] router ringan`, `[kasus] halaman studi kasus`, `[seo] prerender dan og per demo`.

---

## 7. Fase 6: konten naik kelas

### 7.1 Hero baru

Masalah: kolom kanan hanya foto di panel biru besar. Rapi, tetapi terasa template. Pengunjung belum melihat bukti sampai menggulir jauh.

Tata letak baru (desktop, grid 12 kolom, `align-items: center`, tinggi hero minimal `min(860px, 100svh)` dikurangi nav):

- **Kolom kiri (6 kolom):** judul yang sekarang tetap ("Usaha Anda punya cara sendiri. Aplikasinya yang ikut."), paragraf, dua tombol (primer "Tanya di WhatsApp", sekunder "Coba sistemnya"), baris kecil "Gratis ngobrol dulu...", dan tiga fakta yang sudah ada (7 sistem, Usaha F&B, Harga final). Jangan tambah fakta baru.
- **Kolom kanan (6 kolom):** komposisi berlapis:
  - Bingkai browser besar (lebar penuh kolom, rasio 16:10) berisi **tangkapan layar asli** demo yang bergantian setiap 5 detik dengan crossfade 600ms. Urutannya mengikuti jenis usaha yang dipilih pengunjung (`SegmentContext`). Jeda saat kursor di atasnya atau saat fokus keyboard. Berhenti total kalau `prefers-reduced-motion`.
  - Di bawah bingkai, label kecil yang ikut berganti: nama sistem + tautan "Lihat contoh ini" ke `/contoh/{slug}`.
  - Kartu foto Bos (sekitar 200x250px) menumpuk di pojok kiri bawah bingkai, keluar 32px dari tepi bingkai, dengan bayangan lembut. Nama dan "Bandung" di bawah foto, di dalam kartu, tidak menimpa wajah atau badan.
- **Pita bukti di bawah hero (full-bleed, latar putih, tinggi 72px):** "Bisa Anda coba sekarang:" diikuti 7 chip nama sistem yang masing-masing menuju `/contoh/{slug}`. Di HP pita ini bisa digeser.
- HP: judul, paragraf, tombol, lalu bingkai demo (tanpa kartu foto menumpuk, foto kecil 56px bulat di samping nama di baris "Saya Aldy, di Bandung"), lalu tiga fakta.

### 7.2 Bagian baru: Keahlian (menggantikan Teknis)

Tujuan: menjawab "Bisa bikin apa saja?" dengan **bukti yang bisa diklik**, bukan daftar kata kunci. Ini juga tempat skill teknis tampil untuk rekruter.

Judul: "Yang bisa saya bangun untuk usaha Anda" (EN: "What I can build for your business"). Subjudul: "Setiap kemampuan di bawah punya contoh yang bisa Anda coba."

Grid bento 12 kolom (desktop), 6 ubin:

| Ubin | Lebar | Kemampuan (bahasa pemilik usaha) | Bukti (tautan) | Lapisan teknis (mode Orang teknis) |
|---|---|---|---|---|
| 1 | 7 kolom, 2 baris | Tetap jalan walau internet mati | `/contoh/kasir` | Offline-first PWA, IndexedDB, sinkronisasi |
| 2 | 5 kolom | Pembukuan yang rapi dan saling cocok | `/contoh/pembukuan` | Validasi entri ganda, aturan bisnis di sisi data |
| 3 | 5 kolom | Booking yang tidak bentrok | `/contoh/booking-spa` | Pengecekan ketersediaan multi sumber daya |
| 4 | 4 kolom | Toko online dengan promo dan checkout | `/contoh/toko-online` | Snapshot harga pesanan, kode promo |
| 5 | 4 kolom | Absensi, gaji, dan data pelanggan | `/contoh/absensi-gaji`, `/contoh/pelanggan` | Peran dan hak akses, laporan |
| 6 | 4 kolom | Kelas online dan materi | `/contoh/kelas-online` | Progres belajar, peran guru dan murid |

Isi lapisan teknis ambil dari `projects.{id}.techDetails` dan `techDecision.{id}` yang sudah ada. Jangan menulis teknologi yang tidak dipakai di demo itu. Kalau ragu, tanya Bos lewat status.

Setiap ubin: ikon garis sederhana (lucide), judul 20px, satu kalimat, tangkapan layar kecil asli dari demo di dasar ubin (dipotong rapi dengan `object-position` yang diatur per ubin), dan tautan "Lihat contohnya". Di mode Orang teknis, kalimat diganti lapisan teknis dan muncul chip stack.

Di bawah grid, satu baris kecil untuk rekruter: "Untuk tim teknis: stack, keputusan desain, dan cara pengujian ada di tiap halaman contoh." + tombol "Lihat dalam mode teknis" (menyalakan `?lihat=teknis`).

HP: ubin satu kolom, ubin 1 tetap paling atas.

### 7.3 Prinsip, Cara kerja, Tentang saya

Isi teks sudah baik, cukup dirapikan (fase 3). Tambahan:

- **Cara kerja:** di setiap langkah tambahkan "Yang Anda terima di langkah ini" (contoh langkah rancangan: "Gambaran tampilan dan alur yang bisa Anda klik"). Ambil dari isi `deliverables` yang sudah ada, dipecah per langkah. Tidak ada angka hari baru selain yang sudah tertulis di paket.
- **Tentang saya:** pastikan ada satu tautan ke CV (kalau Bos memberi file PDF CV untuk `public/`) dan LinkedIn. Kalau file CV belum ada di repo, jangan buat, tulis di status "butuh file CV dari Bos".

### 7.4 Kalkulator waktu (teks sudah ada, belum dipakai)

Kunci `calc` di `content.ts` (baris sekitar 584 sampai 594 untuk ID) sudah lengkap dan sudah sesuai aturan (catatan: "Hitungan kasar dari angka Anda sendiri, bukan janji hasil."). Buat komponen `src/sections/Hitung.tsx` di akhir bagian Masalah:

- Tiga input: jam per minggu (slider 1 sampai 40, default 6), jumlah orang (1 sampai 20, default 1), persen yang bisa dibantu (slider 10 sampai 80, default 50).
- Hasil: jam per bulan = jam per minggu x orang x 4,3. Jam yang bisa dipakai untuk hal lain = hasil x persen. Bulatkan ke bilangan bulat.
- Tombol "Kirim hitungan ini ke WhatsApp" memakai `calc.waText` dengan angka dari pengunjung.
- Tidak ada angka rupiah. Tidak ada klaim penghematan selain hasil dari angka pengunjung.
- Angka hasil berganti dengan animasi hitung naik 400ms (mati kalau reduced motion).

### 7.5 Rasa "wah" yang terkendali

Situs lama punya efek tilt dan spotlight yang disukai. Kembalikan secara terbatas, hanya di perangkat dengan `(hover: hover) and (pointer: fine)` dan tanpa `prefers-reduced-motion`:

- **Spotlight** lembut mengikuti kursor di atas bingkai demo Etalase dan ubin Keahlian (radial-gradient 280px, opacity 0.08, diperbarui lewat CSS variable dalam `requestAnimationFrame`).
- **Tilt** maksimal 4 derajat pada bingkai di hero dan gambar utama studi kasus.
- **Tombol magnetik** (hook `useMagneticHover` sudah ada) hanya untuk tombol WhatsApp utama di hero dan di bagian Mulai.
- **Muncul saat digulir:** judul bagian dan kartu muncul dengan `animation-timeline: view()` (CSS scroll-driven animation) di browser yang mendukung, dibungkus `@supports (animation-timeline: view())`. Browser lain langsung tampil tanpa animasi. Durasi terasa 300 sampai 500ms, geser maksimal 16px.
- **View Transitions:** saat membuka halaman studi kasus dari Etalase, bingkai demo "terbang" ke posisi gambar utama di halaman studi kasus (`view-transition-name: demo-{slug}` di kedua tempat).
- Dilarang: partikel, kursor kustom, teks berputar, efek yang membuat isi sulit dibaca, animasi yang berjalan terus tanpa interaksi (kecuali crossfade hero yang bisa dijeda).

---

## 8. Fase 7: teknologi web yang paling saya rekomendasikan (urut prioritas)

Urutan ini berdasarkan dampak ke dua tujuan Bos: (1) pemilik usaha percaya lalu chat WhatsApp, (2) rekruter dan tim teknis melihat kemampuan nyata. Butir 1 sampai 3 sudah tercakup di fase 4 dan 5, dicantumkan lagi agar urutannya jelas.

| No | Teknologi | Kenapa untuk Bos | Usaha | Kriteria lulus |
|---|---|---|---|---|
| 1 | Halaman studi kasus + tautan per demo | Bos bisa kirim tautan spesifik ke calon klien lewat WhatsApp. Isi situs naik berkali lipat tanpa mengarang | Besar | 7 halaman, `tests/routes.cjs` lulus |
| 2 | Prerender (SSG) + OG image per halaman | Pratinjau WhatsApp dan LinkedIn tampil benar per demo. SEO dan waktu tampil pertama lebih cepat | Sedang | HTML mentah tiap rute berisi h1 dan og:image yang benar |
| 3 | Embed demo yang andal (jembatan postMessage) | Pengunjung mencoba sistem tanpa meninggalkan situs, tanpa kotak kosong | Sedang | Fase 4 lulus, `ready` hanya dari pesan |
| 4 | WhatsApp pintar | Pesan yang datang ke Bos sudah berisi konteks (demo yang dicoba, jenis usaha, kebutuhan), jadi Bos bisa langsung membalas dengan tepat | Kecil | Lihat 8.1 |
| 5 | PWA: bisa dipasang dan tetap terbuka offline | Bukti hidup: "situs ini sendiri bisa dibuka tanpa internet, seperti kasir yang saya buat". Untuk rekruter ini bukti kemampuan offline-first | Kecil sampai sedang | Lihat 8.2 |
| 6 | Motion bermakna (View Transitions, scroll-driven CSS, spotlight terkendali) | Rasa premium tanpa mengorbankan kecepatan | Sedang | 7.5 dan anggaran performa tetap tercapai |
| 7 | Data terstruktur (JSON-LD) + sitemap + hreflang + rute `/en` | Google memahami siapa Bos, jasa apa, dan tiap contoh sistem | Kecil | Lihat 8.3 |
| 8 | Performa terukur: anggaran, Lighthouse lokal, web-vitals | Situs untuk pemilik usaha dibuka di HP dengan sinyal pas-pasan | Kecil | Lihat 8.4 |
| 9 | Aksesibilitas teruji otomatis (axe) | Kualitas yang bisa dibuktikan ke rekruter, dan situs nyaman untuk semua | Kecil | `tests/a11y.cjs` 0 pelanggaran serius dan kritis |
| 10 | Tes regresi visual | Perubahan berikutnya tidak diam-diam merusak tata letak yang sudah rapi | Kecil | `tests/visual-regression.cjs` lulus |

Yang **tidak** direkomendasikan sekarang (dan alasannya):

- Mode gelap: Bos memilih tema terang, dan menggandakan pekerjaan uji visual.
- Chatbot AI di situs: berisiko menjawab hal yang tidak benar soal harga dan jadwal, padahal keputusan Bos adalah semua lewat WhatsApp langsung.
- Three.js atau WebGL di hero: berat di HP kelas menengah, tidak menambah kepercayaan pemilik usaha.
- CMS atau blog: belum ada isi rutin untuk diisi. Bisa dipertimbangkan putaran berikutnya.

### 8.1 WhatsApp pintar

- Buat `src/lib/whatsapp.ts` (sudah ada, perluas) dengan fungsi tunggal `bukaWhatsApp({ sumber, demo?, usaha?, kebutuhan?, paket? })` yang menyusun pesan dari konteks yang diketahui. Semua tombol WhatsApp di situs wajib memakai fungsi ini.
- Konteks yang diingat selama kunjungan (di memori React, dan `sessionStorage` dibungkus try/catch): demo terakhir yang dibuka, jenis usaha yang dipilih, hasil kalkulator.
- **Di desktop** (lebar 1024 ke atas dan `pointer: fine`): klik tombol WhatsApp membuka dialog kecil berisi kode QR (pustaka `qrcode`, dibuat di browser) yang bisa dipindai dari HP, tombol "Buka WhatsApp Web", dan tombol "Salin pesan". Pesan yang akan dikirim tampil di dialog dan bisa diedit sebelum dikirim. Alasan: banyak pemilik usaha membuka situs di laptop tetapi WhatsApp-nya di HP.
- **Di HP:** langsung ke `https://wa.me/{nomor}?text=...` seperti sekarang.
- Event analitik `wa_klik` dengan properti `sumber` (hero, paket-{id}, kasus-{slug}, hitung, mulai, melayang). Tidak mengirim isi pesan ke analitik.

### 8.2 PWA

- Pasang `vite-plugin-pwa` dengan `registerType: 'autoUpdate'`, strategi `generateSW`.
- Precache: HTML hasil prerender, CSS, JS, font, ikon, gambar hero. Gambar studi kasus dan video: runtime cache `StaleWhileRevalidate` maksimal 40 berkas.
- **Jangan pernah meng-cache** permintaan ke domain demo (iframe) dan ke `wa.me`.
- `manifest.webmanifest`: nama "Aldy Alfarisy, Sokara", nama pendek "Sokara", warna tema sesuai `--malam`, ikon 192 dan 512 (dari logo yang ada), `display: standalone`, bahasa `id`.
- Halaman offline: kalau rute belum ter-cache, tampilkan halaman ringan "Anda sedang offline. Halaman yang sudah pernah dibuka tetap bisa dilihat." + tombol WhatsApp (akan terbuka begitu sinyal kembali).
- Di bagian Keahlian, ubin 1 (offline) mendapat kalimat kecil: "Coba matikan internet Anda, situs ini tetap terbuka." Hanya tampil kalau service worker sudah aktif (`navigator.serviceWorker.controller`).
- Tes: Puppeteer membuka situs, menunggu service worker aktif, `page.setOfflineMode(true)`, muat ulang, h1 tetap tampil.

### 8.3 Data terstruktur

- Beranda: JSON-LD `Person` (Aldy Alfarisy, Bandung, `sameAs` LinkedIn dan YouTube yang benar ada) dan `ProfessionalService` (nama Sokara, area layanan Indonesia, **tanpa `priceRange`**), `FAQPage` dari isi Tanya jawab, `WebSite`.
- Halaman studi kasus: `CreativeWork` atau `SoftwareApplication` (nama, deskripsi, `applicationCategory: BusinessApplication`, `url` demo, `author` Aldy) dan `BreadcrumbList`. **Tanpa** `aggregateRating`, `review`, atau `offers` berharga.
- `sitemap.xml` (dibuat oleh prerender) dan `robots.txt` yang menunjuk sitemap.
- `hreflang` id dan en serta `x-default` ke versi id di setiap halaman.
- Validasi dengan menyalin HTML hasil prerender ke Rich Results Test oleh Bos nanti (catat sebagai tugas Bos, bukan tugas Antigravity).

### 8.4 Anggaran performa

Diukur di laptop dengan Lighthouse CLI (`npx lighthouse http://127.0.0.1:4173 --preset=desktop` dan versi mobile bawaan), simpan JSON di `docs/audit-putaran-7/lighthouse/`.

| Ukuran | Target HP (simulasi 4G) | Target desktop |
|---|---|---|
| Performance | minimal 90 | minimal 97 |
| Accessibility | minimal 98 | minimal 98 |
| Best Practices | minimal 95 | minimal 95 |
| SEO | 100 | 100 |
| LCP | di bawah 2,5 detik | di bawah 1,2 detik |
| CLS | di bawah 0,05 | di bawah 0,05 |
| JS awal (gzip) beranda | di bawah 180KB | sama |

Langkah yang hampir pasti dibutuhkan:

- Hapus `@fontsource-variable/playfair-display` dari `package.json` kalau memang tidak diimpor (pencarian di `src` tidak menemukan pemakaiannya). Muat JetBrains Mono hanya saat mode Orang teknis aktif.
- `font-display: swap` dan preload satu berkas font judul.
- Gambar hero dan poster demo: AVIF atau WebP dengan `srcset`, `fetchpriority="high"` hanya untuk gambar LCP.
- Video Etalase: `preload="none"`, mulai main hanya saat slide aktif dan terlihat (IntersectionObserver), berhenti saat keluar layar.
- Lenis: matikan di HP sentuh (gulir bawaan lebih mulus dan hemat baterai).
- Tambahkan `web-vitals` dan kirim LCP, INP, CLS ke `@vercel/analytics` sebagai event. **Vercel Speed Insights** baru dipasang setelah Bos setuju (bisa menambah biaya di paket Vercel tertentu), tulis di bagian keputusan.

### 8.5 Aksesibilitas dan regresi visual

- `tests/a11y.cjs`: pasang `@axe-core/puppeteer`, jalankan di `/`, `/en`, dan dua halaman studi kasus, di 390 dan 1440. Gagal kalau ada pelanggaran `serious` atau `critical`.
- Uji keyboard manual singkat dan tulis hasilnya di status: Tab dari atas sampai footer, semua kontrol terlihat fokusnya (cincin fokus 2px aksen dengan jarak 2px), dialog demo mengunci fokus, Escape menutup.
- `tests/visual-regression.cjs`: pasang `pixelmatch` dan `pngjs`. Ambil tangkapan layar per bagian (bukan satu halaman penuh) di 390 dan 1440 dengan animasi dimatikan, bandingkan dengan `tests/__baseline__/`. Ambang perbedaan 0,5 persen piksel per bagian. Perintah `node tests/visual-regression.cjs --perbarui` untuk memperbarui baseline, **hanya** dijalankan setelah Bos menyetujui tampilan baru, dan dicatat di status.

---

## 9. Fase 8: repo demo (lokal, deploy menunggu izin Bos)

Tujuh demo sekarang belum tersentuh. Selama demo masih menampilkan dolar, bahasa Inggris, dan memblokir iframe, situs portofolio tidak bisa mencapai 10 kali. Kerjakan per repo, di folder lokal masing-masing. Kalau repo belum ada di laptop, clone (baca saja) ke `C:\Users\RDZ\Documents\KerjaanAI\demo\{nama}`. **Jangan push, jangan deploy.** Catat setiap repo di status dengan kolom: lokasi, cabang kerja, butir selesai, menunggu deploy.

Cabang kerja di tiap repo: `portofolio/embed-dan-lokal`.

### 9.1 Bahasa dan Rupiah

- Semua label antarmuka utama dalam bahasa Indonesia (menu, tombol, judul halaman, notifikasi). Kalau demo punya sistem bahasa, set default `id`.
- Semua uang: `new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n)`. Contoh hasil: "Rp 113.000". Ganti simbol `$` di data contoh dan di grafik.
- Data contoh diganti nama dan barang yang wajar untuk Indonesia (nama fiktif, produk lokal umum). Jangan memakai nama orang sungguhan atau merek yang bukan milik Bos.
- Tanggal dan jam: `id-ID`, zona `Asia/Jakarta`.
- Pita kecil di demo saat `?embed=1`: "Data contoh, aman untuk dicoba."

### 9.2 Izin tampil di iframe

- Hapus `X-Frame-Options: DENY` atau `SAMEORIGIN` di demo.
- Tambahkan header: `Content-Security-Policy: frame-ancestors 'self' https://aldyalfarisy.my.id https://*.aldyalfarisy.my.id http://localhost:5173 http://localhost:4173 http://127.0.0.1:4173`.
- Netlify: file `public/_headers` atau `netlify.toml`. Vercel: `vercel.json` `headers`.
- Catatan: perubahan header baru berlaku setelah deploy demo. Sampai Bos mengizinkan deploy, `embeddable` di `src/lib/demos.ts` tetap `false` untuk demo itu.

### 9.3 Mode embed dan jembatan pesan

Di setiap demo, saat URL memuat `embed=1`:

- Sembunyikan elemen pemasaran demo sendiri (kalau ada), tautan keluar dibuka di tab baru.
- Setelah render pertama selesai, kirim ke induk:

```js
const INDUK = ['https://aldyalfarisy.my.id', 'http://localhost:4173', 'http://127.0.0.1:4173', 'http://localhost:5173'];
function kirim(event, data = {}) {
  if (window.parent === window) return;
  for (const o of INDUK) {
    try { window.parent.postMessage({ type: 'sokara-demo', event, ...data }, o); } catch (e) {}
  }
}
kirim('ready', { demo: 'sokara-pos-evo', versi: 1 });
window.addEventListener('message', (e) => {
  if (!INDUK.includes(e.origin)) return;
  if (e.data && e.data.type === 'sokara-host' && e.data.event === 'reset') {
    /* kembalikan data contoh ke awal */
  }
});
```

- Tur (`tur=1`) **hanya** dibuat untuk demo yang Bos setujui. Usulan 3 demo pertama: kasir, pembukuan, booking spa. Tur: 4 sampai 6 langkah, kotak sorotan di elemen nyata, tombol "Lanjut" dan "Lewati", kirim `tour-step` dan `tour-done` ke induk. Setelah tur sebuah demo benar jalan dan diuji, baru `hasTour: true` di `src/lib/demos.ts`.

### 9.4 Rekaman layar baru

Rekaman sekarang 640x360, render tablet 3D, bahasa Inggris, dolar. Ganti setelah 9.1 selesai untuk demo itu:

- Rekam dari demo lokal yang sudah dilokalkan (`npm run dev` di repo demo), ukuran 1440x900, 20 sampai 30 detik, satu alur nyata (contoh kasir: scan 3 barang, bayar, struk). Tanpa render 3D, tanpa musik.
- Alat: OBS atau Puppeteer `page.screencast()` (butuh ffmpeg di laptop).
- Ekspor dua format: `{slug}.webm` (VP9) dan `{slug}.mp4` (H.264), masing-masing di bawah 2,5MB, plus poster `{slug}.webp` dari bingkai pertama yang bermakna.
- Simpan di `public/videos/` situs portofolio, ganti berkas lama, perbarui referensi di `content.ts`.

---

## 10. Teks baru lengkap (ID dan EN)

Semua kunci baru harus ada di kedua bahasa. Daftar minimal:

| Kunci | ID | EN |
|---|---|---|
| `nav.items[paket].label` | Paket | Packages |
| `nav.items[keahlian].label` | Keahlian | Skills |
| `etalase.viewLabel` | Tampilan: | View: |
| `etalase.try` | Coba demonya di sini | Try the demo here |
| `etalase.readCase` | Baca studi kasusnya | Read the case study |
| `etalase.open` | Buka demonya | Open the demo |
| `embed.loading` | Memuat demo... | Loading the demo... |
| `embed.hint` | Kalau demo tidak tampil, buka di tab baru | If the demo does not show, open it in a new tab |
| `embed.stay` | Tetap coba di sini | Keep trying here |
| `hero.proofLabel` | Bisa Anda coba sekarang: | You can try these now: |
| `hero.seeThis` | Lihat contoh ini | See this example |
| `skills.title` | Yang bisa saya bangun untuk usaha Anda | What I can build for your business |
| `skills.subtitle` | Setiap kemampuan di bawah punya contoh yang bisa Anda coba. | Every skill below has an example you can try. |
| `skills.recruiter` | Untuk tim teknis: stack, keputusan desain, dan cara pengujian ada di tiap halaman contoh. | For technical teams: the stack, design decisions, and testing approach are on each example page. |
| `skills.techMode` | Lihat dalam mode teknis | View in technical mode |
| `skills.offlineTry` | Coba matikan internet Anda, situs ini tetap terbuka. | Try turning off your internet, this site stays open. |
| `case.breadcrumbHome` | Beranda | Home |
| `case.breadcrumbList` | Contoh sistem | Examples |
| `case.situation` | Situasinya | The situation |
| `case.made` | Yang saya buat | What I built |
| `case.screens` | Lihat lebih dekat | A closer look |
| `case.after` | Setelahnya | Afterwards |
| `case.suitable` | Cocok untuk | Good for |
| `case.tech` | Lapisan teknis | Technical layer |
| `case.tryIt` | Cara mencobanya | How to try it |
| `case.related` | Contoh lain yang mirip | Similar examples |
| `case.closingTitle` | Usaha Anda mirip ini? | Is your business similar? |
| `case.closingBtn` | Tanya soal sistem seperti ini | Ask about a system like this |
| `wa.qrTitle` | Lanjutkan di HP Anda | Continue on your phone |
| `wa.qrText` | Pindai kode ini dengan kamera HP untuk membuka WhatsApp dengan pesan yang sudah disiapkan. | Scan this code with your phone camera to open WhatsApp with the message ready. |
| `wa.openWeb` | Buka WhatsApp Web | Open WhatsApp Web |
| `wa.copy` | Salin pesan | Copy message |
| `wa.copied` | Pesan tersalin | Message copied |
| `offline.title` | Anda sedang offline | You are offline |
| `offline.text` | Halaman yang sudah pernah dibuka tetap bisa dilihat. | Pages you have opened before are still available. |
| `notFound.title` | Halaman ini tidak ada | This page does not exist |
| `notFound.back` | Kembali ke beranda | Back to home |
| `faq.whyNoPrice.q` | Kenapa harganya tidak ditulis di situs? | Why is the price not on the site? |
| `faq.whyNoPrice.a` | Karena setiap usaha beda kebutuhannya. Saya lebih suka dengar dulu cara kerja Anda, lalu kirim gambaran harga tertulis yang jujur, daripada memasang angka yang ujungnya berubah. | Because every business needs something different. I prefer to hear how you work first, then send an honest written estimate, rather than posting a number that ends up changing. |
| `order.whenTitle` | Kapan mau mulai? | When do you want to start? |
| `order.when` | Secepatnya / Bulan ini / Masih lihat-lihat | As soon as possible / This month / Just looking |

Setelah menambah teks, jalankan pemeriksaan paritas: semua kunci di `id` ada di `en` dan sebaliknya (tambahkan sebagai cek di `tests/smoke.cjs` kalau belum ada), dan pencarian karakter terlarang:

```
node -e "const s=require('fs').readFileSync('src/locales/content.ts','utf8');const bad=[...s.matchAll(/[\u2013\u2014]/g)].length;console.log('pisah panjang:',bad);process.exit(bad?1:0)"
```

---

## 11. Definisi selesai putaran 7

Semua butir ini harus benar dan dibuktikan di status:

1. `node scripts/verify.cjs --ketat` keluar dengan kode 0. Keluaran utuh ditempel di status (bukan diringkas).
2. Audit tata letak mode ketat: 0 error di 360, 390, 768, 1024, 1280, 1440, 1920.
3. Tidak ada angka harga di mana pun (audit `harga-tampil`, smoke, orderflow, pencarian grep di 3.1).
4. Satu tepi kiri: semua judul bagian di 1440 mulai di x=160 (tempel potongan laporan audit).
5. Bagian Teknis terpisah sudah tidak ada, bagian Keahlian tampil dengan 6 ubin dan tautan bukti yang berfungsi.
6. Tujuh halaman `/contoh/*` dan versi `/en/` ada, HTML mentah memuat h1 dan og:image yang benar, `tests/routes.cjs` lulus.
7. Label "Coba 2 menit" tidak tampil di demo mana pun yang belum punya tur.
8. Footer baru rata kiri, tidak ada teks "menyusul".
9. Lighthouse memenuhi tabel 8.4, JSON disimpan.
10. `tests/a11y.cjs` dan `tests/visual-regression.cjs` lulus.
11. Repo demo: setiap butir 9.1 sampai 9.4 tercatat per repo dengan status jujur. Yang butuh deploy ditandai MENUNGGU IZIN BOS.
12. Semua di-commit di `revamp/etalase-hidup`, tidak ada push, tidak ada deploy.
13. Tangkapan layar sesudah di `docs/audit-putaran-7/sesudah/` untuk 1440 dan 390, setiap bagian dan setiap halaman studi kasus.

---

## 12. Format `docs/STATUS_PUTARAN_7.md`

```
# STATUS PUTARAN 7

Terakhir diperbarui: {tanggal jam}
Commit terakhir: {hash} {pesan}

## Ringkasan jujur
- Selesai dan terverifikasi: {jumlah} dari {total} butir
- Belum: {daftar kode butir}
- Menunggu izin Bos: {daftar}
- Butuh bahan dari Bos: {daftar, contoh: file CV PDF}

## Tabel butir
| Kode | Butir | Status | Bukti |
|---|---|---|---|
| F0.1 | Commit kerja putaran 6 | Selesai terverifikasi | commit abc1234 |
| N1 | Satu garis progres | Belum | |
| ... | | | |

Status yang boleh dipakai: Belum, Sedang dikerjakan, Selesai (belum diuji), Selesai terverifikasi, Menunggu izin Bos, Butuh bahan dari Bos.
"Selesai terverifikasi" wajib punya bukti: nama tes yang lulus, path tangkapan layar, atau hash commit.

## Keluaran verify terakhir
(tempel utuh keluaran `node scripts/verify.cjs --ketat`)

## Repo demo
| Repo | Lokasi lokal | Cabang | Rupiah/ID | Header iframe | Bridge ready | Tur | Rekaman baru | Deploy |
|---|---|---|---|---|---|---|---|---|

## Catatan dan pertanyaan untuk Bos
```

Kode butir: F0.x (fase 0), L1 sampai L7 (kontrak tata letak 2.2.A sampai G), H, N, M, E, T, P, C, A, F, O (temuan fase 3 sesuai kode di bagian 4), EM1 sampai EM4 (embed), R1 sampai R6 (rute dan studi kasus), K1 sampai K5 (konten fase 6), X1 sampai X10 (teknologi fase 7), D1 sampai D7 (repo demo, satu per demo).

---

## 13. Keputusan yang menunggu Bos (jangan diputuskan sendiri)

1. **Deploy repo demo** setelah header iframe dan bahasa Indonesia selesai. Tanpa ini, embed di situs hanya bisa memakai fallback "buka di tab baru".
2. **Demo mana yang dapat tur** pertama. Usulan: kasir, pembukuan, booking spa.
3. **Vercel Speed Insights** dipasang atau tidak (bisa ada biaya tergantung paket Vercel).
4. **File CV PDF** untuk tautan di Tentang saya, kalau mau ada.
5. **Persetujuan tampilan baru** sebelum baseline regresi visual dibuat.
6. **Merge ke `main` dan deploy situs portofolio**: hanya setelah Bos melihat sendiri di lokal (`jalankan-lokal.bat`) dan bilang oke.

---

## 14. Lampiran: bukti audit

Folder `docs/audit-putaran-7/`:

- `laporan-awal.json`: hasil audit lengkap 7 lebar, 58 error.
- `audit-360.jpg`, `audit-390.jpg`, `audit-768.jpg`, `audit-1024.jpg`, `audit-1440.jpg`: halaman penuh dengan kotak merah (error) dan kuning (peringatan).
- `desktop-1.jpg` sampai `desktop-4.jpg`: tangkapan layar desktop bertumpuk (hero, Masalah, Etalase, FAQ, Mulai, footer).
- `hp-1.jpg`, `hp-2.jpg`: tangkapan layar HP.
- `teknis-terbuka.jpg`: bagian "Di balik layar" terbuka.
- `etalase-mode-teknis.jpg`: Etalase dalam mode Orang teknis.

Cara menjalankan audit sendiri:

```
npm run build
npx vite preview --host 127.0.0.1 --port 4173
# terminal lain
node tests/visual-audit.cjs              # mode biasa
set AUDIT_KETAT=1 && node tests/visual-audit.cjs   # mode ketat (Windows cmd)
node scripts/verify.cjs --ketat          # semua pemeriksaan
```
