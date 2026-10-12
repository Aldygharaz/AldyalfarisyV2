# Laporan Status Putaran 16: Tulisan Hero yang Lebih Nendang

Disusun: 12 Oktober 2026.
Branch: `revamp/etalase-hidup` (lokal).
Hasil akhir: SEMUA LULUS pengujian. Tanpa push ke remote, tanpa deploy ke Vercel, branch `main` tidak disentuh.

---

## 1. Yang Dikerjakan

Semua butir dari `docs/MASTER_PLAN_PUTARAN_16.md` telah diselesaikan:

1. **Pembaruan Teks Hero (Bagian 3)**:
   - **Versi ID** (`src/locales/content.ts`):
     - `headline1`: "Masih nyatet di buku dan ngitung kas tiap malam?"
     - `headline2`: "Biar sistem yang kerjain."
     - `offer`: "Saya buatkan kasir, pembukuan, jadwal karyawan, sampai toko online. Dibuat sesuai cara kerja usaha Anda, bukan template. Anda ngobrol langsung dengan saya, tanpa perantara."
     - `facts[0]`: "Pernah buka usaha F&B" / "jadi tahu repotnya tutup kas"
     - `facts[1]`: "Klien luar negeri sejak 2023" / "laporan dan dashboard lewat Upwork dan Fiverr"
     - `facts[2]`: "7 sistem bisa dicoba" / "klik dan coba sendiri, tanpa daftar"
   - **Versi EN** (`src/locales/content.ts`):
     - `headline1`: "Still counting cash by hand every night?"
     - `headline2`: "Let a system handle it."
     - `offer`: "I build POS systems, bookkeeping, staff schedules, and online stores. Made to fit how your business runs, not a template. You talk to me directly, no middleman."
     - `facts[0]`: "Ran my own F&B business" / "I know the end-of-day cash count"
     - `facts[1]`: "Overseas clients since 2023" / "reports and dashboards via Upwork and Fiverr"
     - `facts[2]`: "7 systems to try" / "click and try them yourself, no sign-up"

2. **Penyelarasan Teks Terkait (Bagian 4)**:
   - **Bagian Tentang, Linimasa 2023**:
     - ID: "Mulai bikin laporan dan dashboard untuk klien luar negeri lewat Upwork dan Fiverr"
     - EN: "Started building reports and dashboards for overseas clients via Upwork and Fiverr"
   - **Gambar Pratinjau Tautan (OG Image)**:
     - `scripts/make-og-image.cjs` diperbarui dengan judul baru dan dieksekusi ulang (`node scripts/make-og-image.cjs`). Seluruh berkas gambar OG di `public/` dan `public/og/` berhasil diperbarui.
     - `index.html`: `og:image:alt` diperbarui menjadi "Aldy Alfarisy, pembuat aplikasi dan website untuk usaha. Masih nyatet di buku dan ngitung kas tiap malam? Biar sistem yang kerjain."
   - **Deskripsi Meta**:
     - `index.html` dan `src/entry-server.tsx` (SSG Prerender):
       - ID: "Saya buatkan kasir, pembukuan, jadwal karyawan, sampai toko online sesuai cara kerja usaha Anda. Ngobrol langsung dengan saya, tanpa perantara. Harga jelas sebelum bayar."
       - EN: "I build POS systems, bookkeeping, staff schedules, and online stores that fit how your business runs. Talk to me directly, no middleman. Clear pricing before you pay."
   - **Pemeriksaan Sisa Teks Lama**:
     - Pencarian frasa `punya cara sendiri` dan `its own way` di seluruh `src/`, `scripts/`, `public/`, dan `index.html` menghasilkan 0 temuan (bersih total).

3. **Penyesuaian Tata Letak Responsif Mobile**:
   - Di desktop (1920, 1536, 1440, 1366, 1280, 1093, 1024, 910), hero menempati tepat 1.00 layar tanpa meluber dan tanpa memotong tombol maupun pita bukti.
   - Pada resolusi HP (390x844 dan 360x780), penyesuaian padding navigasi, jarak grid, serta ukuran teks mobile pada `IntroHero.module.css` berhasil menjaga rasio tinggi `introHero` berada dalam anggaran (390: 1.07 layar, 360: 1.16 layar, anggaran maksimal 1.15 + toleransi 0.02).

---

## 2. Bukti Audit Visual (`docs/audit-putaran-16/`)

Tiga tangkapan layar telah dibuat dan disimpan:
1. `docs/audit-putaran-16/hero-1366-id.png` (resolusi 1366x768 versi ID).
2. `docs/audit-putaran-16/hero-1366-en.png` (resolusi 1366x768 versi EN).
3. `docs/audit-putaran-16/hero-390-id.png` (resolusi 390x844 versi ID).

---

## 3. Hasil Pengujian Otomatis

### A. Pengujian Cepat (`npm run cek`)
Total waktu 33 detik (target 60 detik) — SEMUA LULUS:
- Cek aset, slug, nomor WA, teks terlarang: LULUS (0.1 detik)
- Typecheck (`tsc -b`): LULUS (3.0 detik)
- Lint (`eslint`): LULUS (4.9 detik)
- Tes alur pesan: LULUS (7.2 detik, 16/16 cek)
- Tes smoke: LULUS (17.0 detik, 66/66 cek)
- Tes gerak dan interaksi: LULUS (17.8 detik, 16/16 cek)

### B. Pengujian Layar Penuh (`node tests/layar.cjs`)
Semua 10 ukuran resolusi LULUS (0 pelanggaran):
- 1920x1080: introHero 1.00 (halaman 5.8 layar)
- 1536x864: introHero 1.00 (halaman 6.9 layar)
- 1440x900: introHero 1.00 (halaman 6.7 layar)
- 1366x768: introHero 1.00 (halaman 7.6 layar)
- 1280x720: introHero 1.00 (halaman 8.0 layar)
- 1093x614: introHero 1.00 (halaman 8.0 layar)
- 1024x576: introHero 1.00 (halaman 8.6 layar)
- 910x512: introHero 1.00 (halaman 9.7 layar)
- 390x844: introHero 1.07 (halaman 10.6 layar)
- 360x780: introHero 1.16 (halaman 12.0 layar)

### C. Pengujian Verifikasi Standar (`npm run verify`)
Total waktu 93 detik (target 180 detik) — SEMUA 13 SUITE LULUS:
- Cek aset: LULUS (0.1 dtk)
- Typecheck: LULUS (2.8 dtk)
- Lint: LULUS (4.5 dtk)
- Build SSG: LULUS (0.0 dtk, dist/ fresh)
- Tes alur pesan: LULUS (7.2 dtk)
- Tes smoke: LULUS (17.0 dtk)
- Tes rute: LULUS (5.1 dtk, 55/55 rute)
- Tes embed: LULUS (2.4 dtk, 5/5 skenario)
- Tes gerak dan interaksi: LULUS (17.7 dtk, 16/16 cek)
- Tes layar (4 ukuran): LULUS (10.8 dtk, 0 pelanggaran)
- Tes aksesibilitas (axe-core): LULUS (19.1 dtk, 8/8 skenario, 0 pelanggaran serius/kritis)
- Tes klik semua: LULUS (36.7 dtk, 0 masalah, 0 error JS)
- Audit tata letak (3 lebar): LULUS (49.4 dtk, 0 error, 0 peringatan)

---

## 4. Status Lingkungan & Branch

- Branch aktif: `revamp/etalase-hidup`
- Status git: Perubahan siap di-commit.
- Batasan keselamatan: Tidak ada push ke remote, tidak ada deploy, branch `main` tidak disentuh.
