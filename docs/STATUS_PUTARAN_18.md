# STATUS PUTARAN 18: DARI WEB RAPI KE WEB YANG MENDATANGKAN CHAT

Disusun oleh Antigravity, 25 Oktober 2026.
Branch: `revamp/etalase-hidup` (lokal).
Komit acuan sebelumnya: `354eb4a`.

---

## 1. Ringkasan Eksekusi

Semua pekerjaan Putaran 18 telah diselesaikan di branch lokal `revamp/etalase-hidup`. Tidak ada perubahan yang di-push ke remote repository dan tidak ada deployment ke Vercel (menunggu keputusan Bos K1).

| Butir | Deskripsi | Status |
|---|---|---|
| **P0** | Pasang patch Claude (`docs/putaran-18/patch-claude-p18.patch`) | Selesai, 17 berkas terpasang bersih tanpa konflik |
| **P1** | Optimasi lag HP: interval hero idle, StatusJamKerja idle, useMuncul layout decoupling | Selesai, TBT `hp-nyata` turun ke 338 ms (target <= 600 ms) |
| **P2** | Pembersihan: sitemap lama dipindahkan ke arsip `docs/arsip/sitemap-lama.xml` | Selesai |
| **P3** | Laporan status dan 3 tangkapan layar audit di `docs/audit-putaran-18/` | Selesai |

---

## 2. Hasil Pengujian Verifikasi Ketat (`npm run verify:ketat`)

Total waktu eksekusi: **181 detik** (dari batas target 480 detik). Semua 16 kelompok pengujian lulus.

| Kelompok Pengujian | Durasi | Hasil | Keterangan |
|---|---|---|---|
| Cek aset, slug, nomor WA, teks terlarang | 0.1 detik | LULUS | 0 error, 0 peringatan |
| Teks putaran 18 terpasang persis (`teks-p18`) | 0.1 detik | LULUS | 261 pengujian teks lulus, istilah teknis terlarang bersih |
| Typecheck (`tsc -b`) | 2.9 detik | LULUS | 0 kesalahan tipe TypeScript |
| Lint (`eslint --max-warnings=0`) | 4.6 detik | LULUS | 0 error, 0 warning |
| Build SSG (`prerender.mjs`) | Dilewati/Aktif | LULUS | 16 rute HTML ter-prerender dengan metadata baku |
| Tes alur pesan (`orderflow.cjs`) | 7.8 detik | LULUS | Alur 3 langkah pesan valid, penanda format baru |
| Tes smoke (`smoke.cjs`) | 17.4 detik | LULUS | 66/66 pengujian lolos di desktop dan mobile |
| Tes gerak dan interaksi (`gerak.cjs`) | 17.6 detik | LULUS | 16/16 pengujian lolos |
| Tes penanda sumber WhatsApp (`sumber.cjs`) | 9.6 detik | LULUS | 14/14 cek parameter `?dari=`, `utm_source`, dan gelembung |
| Tes embed (`embed.cjs`) | 2.6 detik | LULUS | 5/5 pengujian dialog demo |
| Tes rute (`routes.cjs`) | 10.4 detik | LULUS | 55/55 pengujian rute, judul tab, deskripsi, FAQ terstruktur |
| Tes aksesibilitas (`a11y.cjs`) | 19.2 detik | LULUS | 8 skenario pengujian Axe-Core, 0 pelanggaran |
| Tes layar 10 ukuran (`layar.cjs`) | 24.5 detik | LULUS | 0 pelanggaran batas tinggi di seluruh viewport |
| Tes klik lengkap (`klik-semua.cjs`) | 58.0 detik | LULUS | 0 masalah, 0 error JavaScript |
| Audit tata letak 7 lebar (`visual-audit.cjs`) | 69.8 detik | LULUS | 0 error, 0 peringatan visual |
| Tes kecepatan Lighthouse | 53.4 detik | LULUS | Rincian skor di bawah |

---

## 3. Rincian Metrik Kecepatan & Evaluasi TBT HP

Pengujian dijalankan melalui `tests/kecepatan.cjs` pada server preview port 4173:

### 3.1 Mode HP Nyata (`hp-nyata`, Throttling Sungguhan DevTools: CPU 4x Slowdown + Jaringan Seluler)
- **Skor Performance**: 91
- **LCP**: 1.797 ms (batas target: <= 2.500 ms)
- **TBT (Total Blocking Time)**: **338 ms** (batas target: <= 600 ms)
- **CLS**: 0.038 (batas target: <= 0.05)

### 3.2 Perkembangan TBT HP Nyata
1. Kondisi Awal (sebelum Putaran 18): 1.434 ms (lag terasa berat di perangkat seluler kelas menengah ke bawah).
2. Setelah Patch Claude P0 (Lenis nonaktif di touch, navbar blur nonaktif di mobile): 625 ms.
3. Setelah Langkah P1.1 (IntroHero idle start): 580 ms.
4. Setelah Langkah P1.2 (StatusJamKerja idle evaluation): 490 ms.
5. Setelah Langkah P1.3 (useMuncul synchronous layout decoupling): **338 ms**.

Total reduksi TBT sejak kondisi awal mencapai penurunan sebesar 1.096 ms (pengurangan beban blocking thread utama sebesar 76%).

### 3.3 Mode Desktop
- **Skor Performance**: 100
- **Skor Accessibility**: 100
- **Skor Best Practices**: 100
- **Skor SEO**: 100
- **LCP**: 682 ms (target <= 1.200 ms)
- **TBT**: 0 ms (target <= 100 ms)
- **CLS**: 0.004 (target <= 0.05)

### 3.4 Mode Mobile Simulasi (Lantern Mode)
- **Skor Kategori**: Performance 92, Accessibility 100, Best Practices 100, SEO 100.
- **LCP**: 3.131 ms (perkiraan simulasi Lantern; LCP sebenarnya di HP nyata tercatat 1.797 ms).
- **TBT**: 17 ms.
- **CLS**: 0.038.

---

## 4. Daftar Berkas yang Diubah

### 4.1 Berkas Baru
1. `src/lib/metaHalaman.ts`: Sumber tunggal penentuan `title`, `description`, `canonical`, dan `ogImage` untuk SSG dan SPA client routing.
2. `src/lib/sumber.ts`: Penanganan parameter `?dari=` dan `?utm_source=`, sanitasi karakter, dan persistensi `sessionStorage`.
3. `tests/teks-p18.cjs`: Pengujian otomatis untuk menjamin 142 teks Putaran 18 terpasang tanpa istilah teknis dev.
4. `tests/sumber.cjs`: Pengujian penanda sumber trafik chat WhatsApp.

### 4.2 Berkas Modifikasi Implementasi
1. `src/sections/IntroHero.tsx`: Interval perputaran slide hero baru diaktifkan setelah event `load` dan `requestIdleCallback` selesai.
2. `src/ui/StatusJamKerja.tsx`: Evaluasi waktu operasional berbasis `Intl.DateTimeFormat` dialihkan ke fase idle untuk mencegah pemblokiran hidrasi awal.
3. `src/hooks/useMuncul.ts`: Mengeliminasi pemanggilan `getBoundingClientRect()` per elemen dalam loop pendaftaran; digantikan pembacaan `window.innerHeight` tunggal dan pendelegasian ke `IntersectionObserver`.
4. `src/main.tsx`: Integrasi penanda sumber dan sinkronisasi meta dinamis saat rute berganti.
5. `src/context/LocaleContext.tsx` & `src/pages/CaseStudyPage.tsx`: Penghapusan mutasi `document.title` manual yang sebelumnya menimpa judul halaman contoh.
6. `src/entry-server.tsx`: Penerapan `metaHalaman` pada prerender server dan perbaikan data terstruktur `FAQPage`.
7. `src/lib/caseStudies.ts`: Implementasi `seoTitle` dan `metaDesc` baru pada 7 studi kasus serta pembersihan istilah teknis dev.
8. `src/lib/demos.ts`: Penyesuaian nama resmi sistem demo.
9. `src/lib/whatsapp.ts`: Standardisasi format kode penanda WhatsApp tanpa kata rancu `belum`.
10. `src/sections/OrderFlow.tsx`: Pembacaan sumber via `useSyncExternalStore` dan perapian gelembung pesan.
11. `src/sections/Packages.tsx`: Penataan penanda paket layanan.
12. `src/hooks/useLenisScroll.ts`: Deaktivasi Lenis pada layar sentuh (`pointer: coarse`) dan preferensi pengurangan gerak.
13. `src/sections/Navigation.module.css`: Deaktivasi `backdrop-filter: blur` pada layar di bawah 1024px.
14. `src/sections/About.tsx` & `About.module.css`: Pemisahan paragraf cerita dan penataan layout responsif.
15. `src/sections/Footer.tsx`: Penyeragaman label kolom contoh sistem.
16. `src/lib/analytics.ts`: Pembersihan kode event mati.

### 4.3 Pembersihan Berkas
1. `public/sitemap.xml`: Dipindahkan ke `docs/arsip/sitemap-lama.xml` agar tidak menduplikasi `dist/sitemap.xml` yang dibuat oleh proses prerender SSG.

---

## 5. Bukti Tangkapan Layar Audit

Tiga berkas tangkapan layar telah disimpan di folder `docs/audit-putaran-18/`:
1. `docs/audit-putaran-18/halaman-en-contoh-kasir-1366x768.png`: Tampilan studi kasus kasir bahasa Inggris pada resolusi laptop 1366x768.
2. `docs/audit-putaran-18/tab-browser-judul.png`: Tampilan judul tab browser "Offline POS App for Shops and Cafes | Aldy Alfarisy" yang telah terpasang stabil.
3. `docs/audit-putaran-18/gelembung-whatsapp-mulai.png`: Pratinjau gelembung pesan WhatsApp pada langkah 1 seksi Mulai dengan format penanda bersih `(web-pesan-umum)`.

---

## 6. Status Kesiapan Rilis

Semua kriteria Definisi Selesai Putaran 18 telah tercapai:
- Patch Claude terpasang dan lolos verifikasi.
- TBT mode `hp-nyata` mencapai 338 ms (jauh di bawah batas 600 ms).
- Seluruh rangkaian pengujian `verify:ketat` berstatus hijau.
- Kode tetap berada di branch lokal `revamp/etalase-hidup` tanpa push remote dan tanpa menyentuh branch `main`.
- Rilis (penggabungan ke `main` dan deploy Vercel) menunggu keputusan resmi Bos terkait pertanyaan **K1**.
