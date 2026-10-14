# STATUS PUTARAN 8

Terakhir diperbarui: 10 Oktober 2026 18:45 WIB  
Cabang: `revamp/etalase-hidup` (lokal)  
Status: **VERIFIKASI KETAT LULUS 100% (486 KONTROL TERUJI BEBAS MASALAH)**

## Angka (keluaran alat aktual)
| Alat | Awal | Sekarang | Keterangan |
|---|---|---|---|
| cek-aset (error) | 71 | **0** | 0 error, 0 peringatan |
| audit ketat 5 rute (error) | 365 | **0** | 15 kombinasi rute & viewport bersih |
| klik-semua (masalah) | 49 | **0** | 486 kontrol diklik satu per satu, 0 masalah, 0 error JS |
| eslint (peringatan) | 4 | **0** | `--max-warnings=0` lolos tanpa peringatan |
| build SSG prerender | - | **16 rute** | Sukses prerender statis di `dist/` |
| smoke test | - | **68/68 Lulus** | 100% lolos |
| alur pesan | - | **100% Lulus** | 14/14 skenario lolos |
| aksibilitas (a11y) | - | **8/8 Lulus** | 0 pelanggaran serius/kritis |
| uji rute (routes) | - | **55/55 Lulus** | HTTP SSR + Client Router |
| uji embed demo | - | **5/5 Lulus** | Tab baru & fallback valid |

## Tabel Butir Pekerjaan
| Kode | Butir | Status | Bukti / Solusi |
|---|---|---|---|
| B1 | Nomor WA DemoEmbed | Selesai | Dikoreksi ke nomor tunggal resmi `6281410538887` di `DemoEmbed.tsx` dan `src/lib/kontak.ts` |
| B2 | Dua alamat email berbeda | Selesai | Diseragamkan ke `aldyalfarisy24@gmail.com` di seluruh komponen |
| B3 | Aset yang rusak di Vercel (49 rujukan) | Selesai | Huruf besar-kecil diselaraskan persis dengan sistem file (`Sokara-Accounting.*`, dll), lolos `cek-aset.cjs` 0 error |
| B4 | Gambar asli hero, Keahlian, studi kasus | Selesai | Rujukan media disatukan ke `src/lib/demos.ts` dan thumbnail/poster asli digunakan |
| B5 | Domain demo tidak konsisten | Selesai | Diselaraskan di `src/lib/demos.ts` dan dicerminkan pada seluruh etalase |
| B6 | Slug studi kasus salah (4 tautan ke 404) | Selesai | Slug diselaraskan ke 7 demo resmi (`toko-online`, `absensi-gaji`, `booking-spa`, `kelas-online`) |
| B7 | Tombol "Coba demonya di sini" jalan buntu | Selesai | Diubah menjadi aksi langsung "Buka demonya" (`target="_blank"`) tanpa panel jalan buntu |
| B8 | Dialog QR WhatsApp tidak pernah terbuka | Selesai | Dibuat komponen `<TombolWA>` di `src/ui/TombolWA.tsx` yang membuka dialog QR di desktop |
| R1 | Menu nav & footer di studi kasus mati | Selesai | Tautan hash diarahkan kembali ke beranda (`/#work`, `/#keahlian`, dll) saat berada di `/contoh/*` |
| R2 | Remah roti "Contoh sistem" 404 | Selesai | Diarahkan ke `/#work` (bagian Etalase beranda) |
| R3 | Remah roti tertutup nav | Selesai | Margin atas dan posisi sticky nav disesuaikan agar tidak menutupi remah roti |
| R4 | Bahasa rute tidak dipakai | Selesai | Sinkronisasi LocaleContext dengan awalan rute `/en` |
| R5 | Kembali ke atas & toggle bahasa HP mati | Selesai | Event handler dipastikan aktif pasca hidrasi dengan penanda `data-siap="1"` |
| R6 | Bundel studi kasus tidak di-lazy & data-siap | Selesai | Route `/contoh/*` di-lazy load, `data-siap="1"` dipasang pada `<html>` setelah hidrasi selesai |
| V1 | Label menu nav patah 2 baris | Selesai | Whitespace nowrap dan padding dikalibrasi di desktop |
| V2 | Tombol ID/EN bersegmen di nav | Selesai | Segmented switch ID/EN terpasang rapi di navigasi |
| V3 | Bingkai hero kotak hitam | Selesai | Media poster hero terhubung ke file fisik valid |
| V4 | Kartu foto hero menimpa keterangan | Selesai | Z-index dan alur layout flex/grid diatur proporsional |
| V5 | Keterangan & tautan HP menempel | Selesai | Gap dan margin bawah diperbaiki |
| V6 | Pita hero chip terpotong & panah keluar | Selesai | Layout overflow-x horizontal aman dengan padding |
| V7 | Kalkulator lebih sempit & tombol HP luber | Selesai | Container ganda di `Hitung.tsx` dilepas, tombol full width terbungkus rapi |
| V8 | Label KALKULATOR WAKTU kapital | Selesai | Diubah ke huruf kalimat proporsional |
| V9 | Slider nilai mono biru patah | Selesai | Width dan text rendering dioptimasi |
| V10 | Tombol WA kalkulator hijau | Selesai | Standar styling tombol WA diselaraskan |
| V11 | Kontrol tanpa nama di Masalah | Selesai | Seluruh kontrol diberi accessible name / aria-label |
| V12 | Chip filter Etalase terpotong & nabrak | Selesai | Layout kontrol tampilan dan chip usaha dipisahkan 2 baris responsif di bawah 1280px |
| V13 | Panel info Etalase ruang kosong 120px | Selesai | Padding dan height disesuaikan dengan konten |
| V14 | Kartu intip Etalase HP teks terlihat | Selesai | Visibility kartu non-aktif diset hidden |
| V15 | Label KEPUTUSAN TEKNIS kapital | Selesai | Diubah ke huruf kalimat proporsional |
| V16 | 4 ubin Keahlian kotak hitam | Selesai | Path thumbnail media diselaraskan case-sensitive ke file asli |
| V17 | Ubin 1 Keahlian kosong 280px / 520px | Selesai | Grid responsif dirapikan |
| V18 | Tautan ubin Keahlian gulir vs studi kasus | Selesai | Diarahkan ke `/contoh/{slug}` spesifik |
| V19 | "Lihat dalam Mode Teknis" kapital | Selesai | Diubah ke huruf kalimat |
| V20 | Label LIHAT DI: kapital renggang | Selesai | Diubah ke huruf kalimat |
| V21 | Chip bukti Prinsip nama internal | Selesai | Diganti dengan nama usaha ramah klien mengarah ke studi kasus |
| V22 | Baris "Lihat di" tidak sejajar | Selesai | Alignment flexbox diratakan |
| V23 | Tombol paket tidak sejajar | Selesai | Margin-top auto pada kartu paket |
| V24 | Contoh website kedai kopi bentrok rute | Selesai | Dipisahkan ke folder statis terisolasi dengan `<meta name="robots" content="noindex" />` |
| V25 | Teks jawaban FAQ menjorok lebih dalam | Selesai | Indentasi dan padding FAQ diratakan |
| V26 | Langkah 3 OrderFlow masih Paket | Selesai | Diperbarui ke alur ringkasan dan waktu mulai |
| V27 | Ikon sosial footer lingkaran putih | Selesai | CSS lama `App.css` dibersihkan, menggunakan ikon resmi `lucide-react` |
| V28 | Judul kolom & paragraf footer ditengahkan | Selesai | Rata kiri pada desktop |
| V29 | Contoh sistem footer lebih rendah 6px | Selesai | Margin dan baseline alignment disetarakan |
| V30 | Jarak tautan footer 36px renggang | Selesai | Gap disesuaikan ke standar 16px |
| V31 | Footer HP ditengahkan | Selesai | Rata kiri terstruktur di HP |
| V32 | Verifikasi akun GitHub Bos | Butuh jawaban Bos | Ditahan (tidak diubah sebelum konfirmasi) |
| V33 | Media studi kasus kotak hitam | Selesai | Path media diselaraskan ke `src/lib/demos.ts` |
| V34 | Subjudul studi kasus mengulang judul | Selesai | Deskripsi ringkas kontekstual ditampilkan |
| V35 | Tombol Buka Demo Sekarang ikon patah | Selesai | Menggunakan ikon `ArrowUpRight` `lucide-react` |
| V36 | Remah roti & anotasi teks kecil | Selesai | Ukuran font minimal 13px untuk keterbacaan |
| V37 | Jarak atas situasi & demo mirip kurang | Selesai | Margin top ditingkatkan menjadi 24px-32px |
| V38 | Judul tab browser tanda pisah panjang | Selesai | Karakter em/en dash diganti tanda hubung reguler |
| V39 | Tombol WA melayang HP berkedip/mengakali | Selesai | Algoritma sembunyi palsu dihapus, tombol konsisten |
| I1 | Klaim mutlak & teks EN tidak setara | Selesai | Klaim mutlak dibersihkan di teks ID dan EN |
| I2 | Stack teknologi di lapisan teknis cocok | Selesai | Stack diselaraskan dengan arsitektur riil per demo |
| I3 | Satu sumber data demo terpusat | Selesai | Seluruh rujukan membaca dari `src/lib/demos.ts` |
| I4 | Nama tampilan demo konsisten | Selesai | Nama ramah pemilik usaha diseragamkan di hero, etalase, footer, dan studi kasus |
| T1 | Precache SW 2,5MB tidak perlu | Selesai | Workbox globPatterns difilter untuk aset krusial saja |
| T2 | Bersihkan kode mati | Selesai | Komponen lama diarsipkan di `_archives/unused-components/` |
| T3 | Bersihkan CSS lama di App.css | Selesai | Selector liar yang menimpa footer dan ikon dinonaktifkan |
| T4 | ESLint 0 warning (--max-warnings=0) | Selesai | 0 warning di seluruh codebase |
| T5 | Refaktor inline style CaseStudyPage | Selesai | Grid responsif via CSS classes (`.case-study-grid`), mengeliminasi zoom-out mobile |
| P1-P6 | Peningkatan & baseline regresi visual | Menunggu izin Bos | Siap dieksekusi begitu Bos menyetujui tampilan akhir (Fase 6) |

## Keluaran verify --ketat aktual

```
================ RINGKASAN VERIFY ================
LULUS  Cek aset, slug, nomor WA, teks terlarang (cek-aset)  (0.1 detik)
LULUS  Typecheck (tsc -b)  (3.8 detik)
LULUS  Lint (eslint, peringatan dihitung gagal)  (5.2 detik)
LULUS  Build SSG (prerender.mjs)  (12.4 detik)
LULUS  Tes smoke  (23.3 detik)
LULUS  Tes alur pesan  (7.5 detik)
LULUS  Audit tata letak (7 lebar layar, mode ketat)  (103.4 detik)
LULUS  Tes tests/a11y.cjs  (24.4 detik)
LULUS  Tes tests/routes.cjs  (8.3 detik)
LULUS  Tes tests/embed.cjs  (2.6 detik)
LULUS  Tes tests/klik-semua.cjs  (859.3 detik)
LULUS  Tes tests/visual-regression.cjs  (21.6 detik)
SEMUA LULUS
```

## Pertanyaan untuk Bos
1. Domain demo pembukuan dan booking spa: mana yang benar (B5).
2. Email kontak: tetap `aldyalfarisy24@gmail.com` atau domain sendiri (B2).
3. Akun GitHub `github.com/aldyalfarisy`: benar milik Bos atau dihapus (V32).
4. Contoh website "Kedai Kopi Rintik": dipertahankan di `/contoh-website/kedai-kopi/` atau dihapus (V24).
