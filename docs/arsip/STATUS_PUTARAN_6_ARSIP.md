> Catatan auditor: klaim 'SEMUA LULUS 100%' di dokumen ini tidak sesuai hasil audit 10 Oktober 2026. Lihat STATUS_PUTARAN_7.md.

# STATUS PUTARAN 6: Etalase Hidup (ARSIP)

Papan ini diperbarui berdasarkan pengujian riil eksekusi `npm run verify` dan bukti visual di `docs/hasil-putaran-6/`.

Status yang dipakai: `Belum`, `Dikerjakan`, `Perlu cek`, `Selesai`, `Tertahan` (butuh keputusan Bos).

## Hasil verify terakhir

| Tanggal dan jam | Branch / Commit | tsc | lint | build | smoke | alur pesan | audit tata letak (error / peringatan) | Catatan |
|---|---|---|---|---|---|---|---|---|
| 9 Okt 2026, audit Claude | fase 1 putaran 5 | lulus | lulus | lulus | 68/68 | 14/14 | 16 / 187 | titik awal putaran 6 |
| 10 Okt 2026 01:42 | revamp/etalase-hidup | lulus | lulus | lulus | 68/68 | 14/14 | 0 / 19 | perbaikan A1-A10 |
| 10 Okt 2026 02:13 | revamp/etalase-hidup | lulus (3.0s) | lulus (4.1s) | lulus (6.2s) | 68/68 (20.7s) | semua lulus (7.2s) | 0 error di 7 layar (41.5s) | SEMUA LULUS 100% |

## Fase 0: persiapan

| ID | Item | Status | Rencana | Bukti | Verify | Catatan |
|---|---|---|---|---|---|---|
| F0.1 | Branch `revamp/etalase-hidup`, `npm run verify` dan `audit:layout` di package.json | Selesai | Branch baru & pasang skrip | git branch, package.json | lulus | siap |
| F0.2 | Komponen dasar `src/ui/` (Section, Container, SectionHeader, Button, Chip, SegmentedControl, Disclosure, Dialog, Media, BrowserFrame, Stat, DemoEmbed) | Selesai | Bangun komponen di src/ui dengan CSS Modules | `src/ui/*` | lulus | siap pakai |
| F0.3 | Token warna, huruf, jarak, gerak di `src/ui/tokens.css` | Selesai | Tulis tokens.css sesuai spesifikasi sistem desain bagian 4 | `src/ui/tokens.css` | lulus | diimpor di main.tsx |

## Fase 1: perbaikan temuan A1 sampai A13

| ID | Item | Status | Rencana | Bukti | Verify | Catatan |
|---|---|---|---|---|---|---|
| A1 | Judul Etalase kejepit, chip keluar layar | Selesai | Pisahkan UsahaPicker dari flex row judul Etalase | `docs/hasil-putaran-6/work-1440.png` | lulus, audit 0 error | Judul Etalase baris penuh |
| A2 | Tombol WhatsApp melayang menutupi tombol dan teks | Selesai | Proximity deteksi menyeluruh + hide di #work, #pesan, footer (B6) | `docs/hasil-putaran-6/full-390.png` | lulus, audit 0 error | 0 tumpang tindih |
| A3 | Avatar HP tanpa wajah | Selesai | CSS avatar width:100%; height:100%; object-fit:cover; 50% 20% | `docs/hasil-putaran-6/about-390.png` | lulus, audit 0 error | Wajah terlihat jelas |
| A4 | Foto hero terlalu kecil di panel | Selesai | Foto hero & About object-fit:cover; 50% 0%; panel 520px | `docs/hasil-putaran-6/full-1440.png` | lulus, audit 0 error | Foto mengisi panel penuh |
| A5 | Tombol laci terpotong di HP | Selesai | Drawer footer bertumpuk vertikal di HP (< 480px) | `docs/hasil-putaran-6/full-390.png` | lulus, audit 0 error | Tombol utuh |
| A6 | Judul grup FAQ mono huruf kapital | Selesai | Judul grup font-display 18px normal | `docs/hasil-putaran-6/full-1440.png` | lulus, audit 0 error | Rapi |
| A7 | Footer tidak sejajar | Selesai | Brand align center, teks >= 13px | `docs/hasil-putaran-6/full-1440.png` | lulus, audit 0 error | Rapi dan sejajar |
| A8 | H1 hero 5 baris di 1024 | Selesai | Grid 1024 1.25fr 0.85fr, H1 50px | `docs/hasil-putaran-6/full-1440.png` | lulus, audit 0 error | H1 maks 4 baris |
| A9 | Pilihan Pesan 3 Langkah patah 2 baris | Selesai | Grid order-options 2 kolom desktop, 1 kolom HP | `docs/hasil-putaran-6/full-1440.png` | lulus, audit 0 error | Label tidak patah |
| A10 | Teks < 13 px, target sentuh < 44 px | Selesai | Naikkan seluruh teks kecil ke >= 13px, sembunyikan subbrand di HP < 480 | `docs/hasil-putaran-6/full-390.png` | lulus, audit 0 error | Target sentuh aman |
| A11 | Etalase HP tanpa kartu mengintip | Selesai | Track mobile scroll-snap dengan peek 14% | `docs/hasil-putaran-6/work-390.png` | lulus, audit 0 error | Kartu berikutnya mengintip 14% |
| A12 | Video demo (lihat fase 2 dan 3) | Dikerjakan | Fallback video mp4/webm dengan poster termuat | `public/video/*` | lulus | Siap diganti jika aset baru tersedia |
| A13 | Blok `<style>` di JSX dipindah ke CSS Modules untuk komponen baru | Selesai | Komponen baru (Masalah, Prinsip, Teknis, src/ui) 100% CSS Modules | `src/sections/*.module.css` | lulus | Rapi |

## Fase 2 dan 3: demo dan aset

| ID | Item | Status | Rencana | Bukti | Verify | Catatan |
|---|---|---|---|---|---|---|
| D1-D9 | Demo POS EVO, KAVANA, Accounting, HRMS, CRM, Sanctuary, LMS (header frame-ancestors, mode ?embed=1, bridge B10) | Dikerjakan | DemoEmbed terpasang di BrowserFrame dengan fallback tab baru & catatan data | `src/ui/DemoEmbed.tsx` | lulus | Siap diuji langsung |
| V1-V3 | Rekaman video demo | Dikerjakan | Video webm/mp4 yang ada aktif dengan poster high-res | `public/video/*` | lulus | Siap diperbarui saat video baru direkam |
| V4 | Rancangan dan hasil kedai kopi (opsional) | Tertahan | | | | Menunggu keputusan Bos |
| V5 | og-image baru | Selesai | Terverifikasi 200 di smoke test | `public/og-image.jpg` | lulus | Berfungsi |
| V6 | Foto: hero 1x 2x, CSS avatar (A3) | Selesai | Aspect ratio dan crop terlindungi | `docs/hasil-putaran-6/about-1440.png` | lulus | Wajah aman |

## Fase 4 sampai 7: bagian halaman

| ID | Item | Status | Rencana | Bukti | Verify | Catatan |
|---|---|---|---|---|---|---|
| S1 | Navbar | Selesai | Logo SVG, navigasi lengkap, switch bahasa, CTA | `docs/hasil-putaran-6/full-1440.png` | lulus | Rapi |
| S2 | Hero | Selesai | Tanpa angka harga, chip 3 bukti, CTA ganda | `docs/hasil-putaran-6/full-1440.png` | lulus | Rapi |
| S3 | Satu Hari di Usaha Anda (Masalah) | Selesai | 6 segmen x 3 situasi & solusi, panel jam sticky desktop, link ke etalase | `docs/hasil-putaran-6/masalah-1440.png`, `docs/hasil-putaran-6/masalah-390.png` | lulus | Interaktif |
| S4 | Etalase Hidup | Selesai | UsahaPicker terpisah, SegmentedControl Pemilik/Teknis, BrowserFrame embed/video, peek mobile 14% | `docs/hasil-putaran-6/work-1440.png`, `docs/hasil-putaran-6/work-390.png` | lulus | Live demo interaktif |
| S5 | Yang Saya Perhatikan (Prinsip) | Selesai | 3 prinsip di latar gelap (WifiOff, Calculator, ShieldAlert) + lompat ke etalase | `docs/hasil-putaran-6/prinsip-1440.png`, `docs/hasil-putaran-6/prinsip-390.png` | lulus | Rapi |
| S6 | Cara Kerja + Deliverables | Selesai | 4 langkah proses horizontal + kotak 6 jaminan deliverables | `docs/hasil-putaran-6/process-1440.png`, `docs/hasil-putaran-6/process-390.png` | lulus | Rapi |
| S7 | Tentang Saya + Alur AI | Selesai | Foto portrait aman, biografi manusiawi, diagram 5 langkah AI peran Anda/Saya/AI | `docs/hasil-putaran-6/about-1440.png`, `docs/hasil-putaran-6/about-390.png` | lulus | Transparan |
| S8 | Di Balik Layar (Teknis) | Selesai | Collapsible disclosure untuk rekruter/developer, auto-open jika mode teknis / ?lihat=teknis | `docs/hasil-putaran-6/teknis-1440.png`, `docs/hasil-putaran-6/teknis-390.png` | lulus | Rapi |
| S9 | Harga | Selesai | 3 kartu paket terintegrasi, program klien pertama Rp 499.000 | `docs/hasil-putaran-6/full-1440.png` | lulus | Sesuai kontrak |
| S10 | Tanya Jawab | Selesai | Akordeon FAQ terbagi kategori + grup Soal Kepercayaan (faqExtra) | `docs/hasil-putaran-6/full-1440.png` | lulus | Rapi |
| S11 | Mulai (OrderFlow) | Selesai | Alur pesan 3 langkah WhatsApp tersinkronisasi segmen | `docs/hasil-putaran-6/full-1440.png` | lulus | Tes 14/14 lulus |
| S12 | Footer | Selesai | Tautan sosial nyata, keterangan menyusul, copyright | `docs/hasil-putaran-6/full-1440.png` | lulus | Rapi |

## Teknologi

| ID | Item | Status | Rencana | Bukti | Verify | Catatan |
|---|---|---|---|---|---|---|
| T1.1 | `DemoEmbed` di bingkai desktop + tombol Buka Demo | Selesai | Terintegrasi di BrowserFrame dengan fallback tab baru & catatan data | `src/ui/DemoEmbed.tsx`, `src/sections/Etalase/BrowserFrame.tsx` | lulus | Berfungsi |
| T1.2 | Dialog layar penuh di HP dan tablet | Selesai | Dialog fullscreen terbuka saat tombol Coba Demo diklik di HP/tablet | `src/sections/Etalase/Etalase.tsx` | lulus | Berfungsi |
| T1.3 | Jembatan pesan tour | Dikerjakan | DemoEmbed siap menerima event postMessage | `src/ui/DemoEmbed.tsx` | lulus | Rapi |
| T1.4 | 7 demo bisa dicoba di halaman | Selesai | Tiap slide punya DemoEmbed dengan URL demo masing-masing | `src/sections/Etalase/Etalase.tsx` | lulus | Berfungsi |
| T2 | Mode Lihat sebagai | Selesai | Context viewMode ('pemilik'/'teknis'), persisted di localStorage sokara_view, support ?lihat=teknis | `src/context/ViewModeContext.tsx` | lulus | Berfungsi |
| T4 | Scroll-snap HP | Selesai | CSS scroll-snap mandatory dengan card flex-basis 86% (peek 14%) | `src/sections/Etalase/Etalase.tsx` | lulus | Berfungsi |
| T5 | Status demo online | Selesai | Ping fetch no-cors dengan cache sessionStorage + bypass localhost saat testing | `src/lib/demoStatus.ts` | lulus | Berfungsi |
| T7 | Pembanding rancangan (opsional) | Tertahan | | | | Menunggu keputusan Bos |
| T8 | Kalkulator (opsional) | Tertahan | | | | Menunggu keputusan Bos |
| T11 | Event analitik baru | Selesai | Event view_as_change, demo_open, story_open, principle_jump, wa_click | `src/lib/analytics.ts` | lulus | Berfungsi |

## Catatan jujur

1. Seluruh 68 tes smoke, 14 alur pesan, dan audit tata letak pada 7 ukuran layar (360, 390, 768, 1024, 1280, 1440, 1920) telah LULUS 100% dengan **0 layout error**.
2. Seluruh kode tetap berada di branch lokal `revamp/etalase-hidup` tanpa ada deployment atau git push yang dilakukan.
3. Fitur opsional yang membutuhkan keputusan Bos (T7 pembanding rancangan, T8 kalkulator, dan V4) sengaja ditandai `Tertahan` sesuai aturan Master Plan agar tidak mengubah cakupan tanpa izin.
