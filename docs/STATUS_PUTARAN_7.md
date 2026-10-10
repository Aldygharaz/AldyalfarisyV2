# STATUS PUTARAN 7

Terakhir diperbarui: 10 Oktober 2026 10:48 WIB  
Commit terakhir: 56f401b [putaran6] simpan seluruh kerja putaran 6 sebelum putaran 7  

## Ringkasan jujur
- Selesai dan terverifikasi: 1 dari 65 butir
- Sedang dikerjakan: Fase 0 & Fase 1
- Belum: 64 butir
- Menunggu izin Bos: Deploy repo demo, Vercel Speed Insights, persetujuan tampilan baru untuk baseline visual regression, merge ke main
- Butuh bahan dari Bos: File CV PDF (opsional untuk Tentang Saya)

## Tabel butir

| Kode | Butir | Status | Bukti |
|---|---|---|---|
| F0.1 | Commit kerja putaran 6 | Selesai terverifikasi | commit 56f401b |
| F0.2 | Ganti papan status (arsip P6, buat P7) | Sedang dikerjakan | docs/STATUS_PUTARAN_6_ARSIP.md & docs/STATUS_PUTARAN_7.md |
| F0.3 | Pasang alat audit terbaru (visual-audit & verify --ketat) | Selesai terverifikasi | tests/visual-audit.cjs & scripts/verify.cjs |
| L1 | Satu container 1200px untuk semua bagian (hapus .wrap dan .section) | Belum | |
| L2 | Satu ritme jarak bagian (--ruang-bagian: 72/96/128px) | Belum | |
| L3 | Grid 12 kolom konsisten | Belum | |
| L4 | Urutan latar selang-seling tanpa jurang putih | Belum | |
| L5 | Tipografi label (huruf kalimat, teks >= 13px) | Belum | |
| L6 | Target sentuh >= 44x44px di HP | Belum | |
| L7 | Label tombol pilihan tidak patah (auto-fill minmax 220px) | Belum | |
| HGA1 | Hapus semua angka harga di teks ID dan EN | Belum | |
| HGA2 | Hapus price dari JSON-LD dan meta deskripsi | Belum | |
| HGA3 | Kartu paket selalu tampilkan "Harga lewat WhatsApp" | Belum | |
| HGA4 | Tes smoke dan orderflow dibalik: tolak angka harga | Belum | |
| N1 | Satu garis progres menempel di bawah nav | Belum | |
| N2 | Label nav "Paket", urutan menu rapi | Belum | |
| N3 | Menu aktif bergaris bawah 2px aksen | Belum | |
| N4 | Logo dan tombol CTA nav sejajar container (1440: x=160, x=1280) | Belum | |
| H1 | Tata letak hero baru (bingkai demo + kartu foto menumpuk) | Belum | |
| H2 | Keterangan foto di bawah gambar (bukan absolute menimpa) | Belum | |
| H3 | Panel foto proporsional bebas crop kepala | Belum | |
| M1 | Masalah: jarak atas bagian sesuai ritme | Belum | |
| M2 | Label kalimat "Dengan sistem yang pas" | Belum | |
| M3 | Hapus pil jam berulang di kartu momen | Belum | |
| M4 | Kartu momen tidak pudar mati, kartu aktif beraksen | Belum | |
| M5 | Tautan "Lihat contohnya" ke studi kasus demo terkait | Belum | |
| M6 | Chip jenis usaha HP satu baris geser dengan fade | Belum | |
| M7 | Integrasi kalkulator waktu di akhir bagian Masalah | Belum | |
| E1 | Bingkai demo rata kiri sejajar grid 12 kolom | Belum | |
| E2 | Kontrol "Tampilan:" sebaris dengan chip, hapus label melayang | Belum | |
| E3 | Satu tombol utama "Coba demonya di sini" + tautan "Baca studi kasusnya" | Belum | |
| E4 | Slide tidak aktif inert & aria-hidden, peek 120px rapi | Belum | |
| E5 | Jarak atas Etalase sesuai ritme (72/96/128px) | Belum | |
| T1 | Bagian Teknis dilebur ke bagian Keahlian | Belum | |
| P1 | Jarak atas Prinsip sesuai ritme | Belum | |
| P2 | Kartu prinsip grid 12 kolom (3x4), tinggi sama rata | Belum | |
| C1 | Cara Kerja pindah ke Section + Container | Belum | |
| C2 | Langkah 1-4 grid 4 kolom desktop, 2 tablet, 1 HP bergaris | Belum | |
| C3 | Kotak deliverables sejajar grid langkah | Belum | |
| A1 | Tentang Saya pindah ke Container grid 5/7 | Belum | |
| A2 | Verifikasi tanpa klaim fiktif / angka tanpa dasar | Belum | |
| PK1 | Ketiga kartu paket tinggi sama, tombol sejajar di dasar | Belum | |
| F1 | FAQ: label kelompok huruf kalimat, tanpa kapital renggang | Belum | |
| F2 | FAQ: kolom kiri sticky di desktop | Belum | |
| F3 | FAQ: jawaban harga diganti negosiasi WhatsApp | Belum | |
| F4 | FAQ: pertanyaan baru "Kenapa harganya tidak ditulis di situs?" | Belum | |
| O1 | OrderFlow: judul clamp(26px, 6.4vw, 36px) maks 3 baris di HP | Belum | |
| O2 | OrderFlow: tombol WA melayang disembunyikan saat Mulai/Footer terlihat | Belum | |
| O3 | OrderFlow: label pilihan tidak patah | Belum | |
| O4 | OrderFlow: ringkasan WhatsApp tanpa angka harga | Belum | |
| O5 | OrderFlow: langkah 3 ganti ke "Kapan mau mulai?" | Belum | |
| FT1 | Footer: desain ulang total grid 12 kolom rata kiri | Belum | |
| FT2 | Footer: hapus teks "menyusul", tautkan demo ke /contoh/{slug} | Belum | |
| FT3 | Footer: HP kompak (blok merek + Menu/Kontak + details contoh) | Belum | |
| EM1 | src/lib/demos.ts sebagai satu sumber kebenaran (DEMOS) | Belum | |
| EM2 | Status embed loading -> ready hanya dari postMessage | Belum | |
| EM3 | Label "Coba 2 menit" hanya aktif bila hasTour === true | Belum | |
| EM4 | Fallback bilah buka tab baru bila bridge belum terpasang | Belum | |
| R1 | Router ringan src/lib/router.ts dengan View Transitions | Belum | |
| R2 | 7 halaman studi kasus /contoh/{slug} dan /en/contoh/{slug} | Belum | |
| R3 | Tangkapan layar demo beranotasi per studi kasus | Belum | |
| R4 | Skrip make-og-image.cjs menghasilkan OG image per demo | Belum | |
| R5 | Prerender SSG (entry-server.tsx & prerender.mjs) untuk SEO & WA preview | Belum | |
| R6 | Suite pengujian rute tests/routes.cjs | Belum | |
| K1 | Bagian baru: Keahlian (grid bento 6 ubin bukti) | Belum | |
| K2 | Hero baru: komposisi demo crossfade + kartu foto + pita bukti | Belum | |
| K3 | Komponen kalkulator waktu src/sections/Hitung.tsx | Belum | |
| K4 | Efek "wah" terkendali: spotlight, tilt 4deg, magnetik, scroll animation | Belum | |
| X1 | WhatsApp pintar dengan dialog QR desktop (src/lib/whatsapp.ts) | Belum | |
| X2 | PWA offline-first via vite-plugin-pwa | Belum | |
| X3 | Data terstruktur JSON-LD, sitemap.xml, robots.txt | Belum | |
| X4 | Anggaran performa Lighthouse (Desktop >= 97, HP >= 90) | Belum | |
| X5 | Pengujian aksesibilitas tests/a11y.cjs (@axe-core/puppeteer) | Belum | |
| X6 | Pengujian regresi visual tests/visual-regression.cjs (pixelmatch) | Belum | |
| D1-D7 | Lokalisasi repo demo (Rupiah, ID, header CSP iframe, bridge) | Belum | Menunggu izin Bos untuk deploy |

## Keluaran verify terakhir
(Akan ditempel setelah eksekusi verify)

## Repo demo
| Repo | Lokasi lokal | Cabang | Rupiah/ID | Header iframe | Bridge ready | Tur | Rekaman baru | Deploy |
|---|---|---|---|---|---|---|---|---|
| sokara-pos-evo | demo/pos | portofolio/embed-dan-lokal | Belum | Belum | Belum | Belum | Belum | MENUNGGU IZIN BOS |
| kavana-lifestyle | demo/kavana | portofolio/embed-dan-lokal | Belum | Belum | Belum | Belum | Belum | MENUNGGU IZIN BOS |
| sokara-accounting | demo/accounting | portofolio/embed-dan-lokal | Belum | Belum | Belum | Belum | Belum | MENUNGGU IZIN BOS |
| sokara-hrms | demo/hrms | portofolio/embed-dan-lokal | Belum | Belum | Belum | Belum | Belum | MENUNGGU IZIN BOS |
| sokara-crm | demo/crm | portofolio/embed-dan-lokal | Belum | Belum | Belum | Belum | Belum | MENUNGGU IZIN BOS |
| sokara-sanctuary | demo/sanctuary | portofolio/embed-dan-lokal | Belum | Belum | Belum | Belum | Belum | MENUNGGU IZIN BOS |
| sokara-lms | demo/lms | portofolio/embed-dan-lokal | Belum | Belum | Belum | Belum | Belum | MENUNGGU IZIN BOS |

## Catatan dan pertanyaan untuk Bos
- Fase 0 selesai: commit putaran 6 aman di 56f401b, status putaran 6 diarsipkan, alat audit putaran 7 aktif.
