# MASTER PLAN PUTARAN 15: BERESKAN EFEK MUNCUL, LALU RAPIKAN 4 HAL KECIL

Disusun oleh Claude, 12 Oktober 2026, setelah membaca `docs/STATUS_PUTARAN_14.md`, membangun ulang kode laptop, membuka web di browser dengan gerak normal, dan menjalankan tes baru `tests/gerak.cjs`.

---

## 0. Penilaian putaran 14

Sebagian besar Fase A bekerja dengan baik:
- Hover chip "Coba langsung" mengganti frame hero.
- Hover baris etalase mengganti panel.
- Gelembung WhatsApp sama persis dengan pesan yang terkirim, di versi ID dan EN.
- Penanda jam kerja tampil dengan teks yang benar di ID dan EN.
- FAQ buka dan tutup dengan halus.
- Token `--ease-out` sudah ada, dan "kurangi gerak" bekerja.

**Tapi ada satu kerusakan berat.** Bagi pengunjung biasa (yang tidak memilih "kurangi gerak"), sebagian besar isi beranda **tidak pernah muncul**:
- Judul "Kejadian yang sering bikin repot".
- Empat kartu "Cara kerja".
- Bagian Tentang.
- Kartu Paket.
- FAQ.
- **Kartu formulir pesan.** Di bagian Mulai hanya gelembung WhatsApp yang terlihat; formulirnya tidak ada.

Semua elemen ini tetap di `opacity: 0` setelah digulir. Tangkapan layarnya ada di `docs/audit-putaran-15/`.

**Kenapa semua tes lulus:** semua tes lama berjalan dengan "kurangi gerak" (`prefers-reduced-motion: reduce`), dan di mode itu efek muncul memang dimatikan. Tidak ada satu tes pun yang melihat web seperti pengunjung biasa. Sekarang ada `tests/gerak.cjs` yang berjalan dengan gerak normal, dan tes itu ikut dijalankan di semua tingkat `verify`, termasuk `npm run cek`.

Catatan untuk laporan: beberapa isi `STATUS_PUTARAN_14.md` tidak sama dengan kodenya. Misalnya laporan menulis `data-gerak="kurang"/"penuh"` dan nilai easing yang berbeda dari yang ada di kode. Rekaman gerak (GIF atau MP4) yang diminta juga tidak ada; yang disimpan hanya PNG. Mulai putaran ini, tulis laporan dari kode dan hasil tes yang sebenarnya.

---

## 1. P0. Efek muncul membuat isi hilang (kerjakan pertama)

**Penyebab:**
1. `useMuncul` dipanggil di `App.tsx`, sedangkan `data-gerak="1"` dipasang di `main.tsx` (efek milik `RootApp`). React menjalankan efek komponen anak **sebelum** efek induknya. Jadi saat `useMuncul` berjalan, `data-gerak` belum ada, dan hook langsung berhenti (`if (... dataset.gerak !== '1') return;`).
2. Sesaat kemudian `main.tsx` memasang `data-gerak="1"`. CSS lalu menyembunyikan semua `[data-muncul]` yang belum punya `data-tampil`, dan tidak ada lagi yang memunculkannya.
3. Masalah tambahan: bagian yang dimuat belakangan (lazy) tidak pernah didaftarkan ke observer.

**Kerjakan:**
1. Ganti seluruh isi `src/hooks/useMuncul.ts` dengan kode di bawah. Claude sudah mencobanya pada salinan kode laptop, dan `tests/gerak.cjs` lulus 16/16.
   ```ts
   import { useEffect } from 'react';

   // Efek muncul saat digulir (H3). Berjalan setelah halaman terpasang, termasuk untuk bagian yang dimuat belakangan.
   // Penanda data-gerak="1" dipasang DI SINI (bukan di main.tsx), supaya isi tidak pernah disembunyikan
   // sebelum ada yang siap memunculkannya lagi.
   export function useMuncul(rootRef: React.RefObject<HTMLElement | null>) {
     useEffect(() => {
       const root = rootRef.current;
       if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
       document.documentElement.dataset.gerak = '1';
       const io = new IntersectionObserver(
         (entries) => {
           for (const e of entries) {
             if (e.isIntersecting) {
               (e.target as HTMLElement).dataset.tampil = '1';
               io.unobserve(e.target);
             }
           }
         },
         { rootMargin: '0px 0px -10% 0px' }
       );
       const daftarkan = (el: HTMLElement) => {
         if (el.dataset.dipantau) return;
         el.dataset.dipantau = '1';
         // yang sudah terlihat atau sudah terlewati langsung tampil, tanpa animasi
         if (el.getBoundingClientRect().top < window.innerHeight) el.dataset.tampil = '1';
         else io.observe(el);
       };
       const pindai = () => root.querySelectorAll<HTMLElement>('[data-muncul]:not([data-dipantau])').forEach(daftarkan);
       pindai();
       // bagian yang dimuat belakangan (lazy) ikut dipantau
       const mo = new MutationObserver(pindai);
       mo.observe(root, { childList: true, subtree: true });
       return () => {
         io.disconnect();
         mo.disconnect();
       };
     }, [rootRef]);
   }
   ```
2. Di `src/main.tsx`, **hapus** tiga baris yang memasang `data-gerak`:
   ```ts
   if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
     document.documentElement.dataset.gerak = '1';
   }
   ```
   `data-siap="1"` tetap dipasang seperti sekarang.
3. Jalankan `npm run cek`. `tests/gerak.cjs` harus lulus 16/16.
4. Buka web di Chrome **tanpa** "kurangi gerak", lalu gulir dari atas ke bawah. Semua bagian harus muncul.

---

## 2. P1. Tiga butir jaminan di bagian Mulai berantakan

**Sekarang:** di bagian Mulai, ikon perisai berada di atas teks "Gratis ngobrol", "Tanpa biaya tersembunyi", dan "Boleh berhenti di tengah jalan", bukan di sampingnya. Penyebabnya: kelas `.trustPill` dipakai di `OrderFlow.tsx` baris 116 sampai 127, tapi aturannya sudah tidak ada di `OrderFlow.module.css`; yang tersisa hanya `.trustPillsRow`, baris 304.

**Kerjakan:** tambahkan di `OrderFlow.module.css`:
```css
.trustPill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  color: #AFC0DF;
  white-space: nowrap;
}
```
Ketiga butir harus satu baris di laptop (1366) dan boleh turun baris di HP. Naikkan juga `font-size` di `.trustPillsRow` dari 13px ke 14px.

---

## 3. P2. Chip "Coba langsung" turun baris di laptop

**Sekarang:** di 1366x768, chip "Kelas online" turun ke baris kedua. Penyebabnya, titik penanda chip aktif (`.ribbonChip[data-aktif="1"]::before`, `IntroHero.module.css` baris 506) menambah lebar sekitar 10px.

**Kerjakan:**
1. Pada chip aktif, sembunyikan ikon panah supaya lebarnya tidak bertambah:
   ```css
   .ribbonChip[data-aktif="1"] svg { display: none; }
   ```
2. Pastikan di 1366x768 dan 1280x720 ketujuh chip berada di satu baris. Di 1093x614 dan lebih kecil, boleh turun baris.
3. Ganti `transition: all 0.18s ease` (baris 480) dengan `transition: color var(--dur-hover) var(--ease-out), background-color var(--dur-hover) var(--ease-out), border-color var(--dur-hover) var(--ease-out);`. Jangan memakai `transition: all`.

---

## 4. P3. Font Inter tidak perlu di-preload

**Sekarang:** `dist/index.html` mem-preload dua font, Jost dan Inter (sekitar 48 KB). Rencana putaran 14 meminta Inter tidak di-preload. Di HP dengan jaringan lambat, unduhan ini berebut jalur dengan gambar hero. LCP HP putaran 14 adalah 3086 ms, sedikit lebih buruk dari 2935 ms sebelumnya.

**Kerjakan:**
1. Di `scripts/prerender.mjs`, hapus preload font Inter. Jost tetap di-preload.
2. Biarkan Beasties seperti sekarang; CSS layar pertama sudah disisipkan ke `<head>`.
3. Ukur dengan `node tests/kecepatan.cjs` dan tulis angkanya di status.

**Kalau LCP HP masih di atas 2500 ms setelah ini, berhenti di situ.** Tulis angkanya di status dan jangan coba trik lain di putaran ini. Claude akan menilai apakah target ini masih masuk akal untuk landing page React di emulasi HP lambat Lighthouse. Desktop sudah 671 ms dengan skor 100.

---

## 5. P4. Laporan dan rekaman

1. `docs/STATUS_PUTARAN_15.md` ditulis dari kode dan hasil tes yang sebenarnya. Untuk setiap butir, sebut file yang diubah.
2. Simpan rekaman layar singkat (GIF atau MP4, paling lama 15 detik) di `docs/audit-putaran-15/`:
   - Gulir beranda dari atas ke bawah dengan gerak normal.
   - Hover chip "Coba langsung".
   - Hover daftar etalase, lalu gambar panjang yang bergeser.
   - Formulir pesan dari langkah 1 sampai 4 beserta gelembung WhatsApp.

   Caranya bebas: perekam layar Windows (Win+G), atau `page.screencast()` di Puppeteer.

---

## 6. Yang Claude ubah di putaran ini

- **`tests/gerak.cjs` (baru), 16 cek dengan gerak normal:**
  - Isi terlihat tanpa JavaScript.
  - Efek muncul benar-benar jalan, dan tidak ada isi yang tertinggal tak terlihat.
  - "Kurangi gerak" bekerja.
  - Hover hero dan hover etalase berfungsi.
  - Gelembung WhatsApp sama dengan tautan, di ID dan EN.
  - Penanda jam kerja tampil di ID dan EN.
  - Semua token CSS terdefinisi.

  Tes ini memakai trik kecil untuk Chrome headless, yang tidak mengenali mouse: kueri `(hover: hover)` dan `(pointer: fine)` dibuat bernilai benar khusus untuk tes hover.
- **`scripts/verify.cjs`:** `tests/gerak.cjs` dijalankan di semua tingkat (`cek`, `verify`, dan `verify:ketat`). Tambahan waktunya sekitar 20 detik.

Antigravity tidak mengubah keduanya.

---

## 7. Definisi selesai

1. P0 sampai P3 dikerjakan. `npm run cek` lulus, termasuk `tests/gerak.cjs` 16/16.
2. `npm run verify:ketat` dijalankan sekali di akhir. Hasilnya dicatat apa adanya, termasuk LCP HP.
3. Rekaman di `docs/audit-putaran-15/` ada.
4. Tetap lokal: tanpa push, tanpa deploy, tanpa menyentuh `main`.

---

## 8. Sesudah putaran ini

Kalau putaran 15 lulus, Fase A selesai. Pilihan berikutnya untuk Bos:
- Fase B (H7 garis waktu bagian Kejadian, H8 perpindahan gambar ke halaman cerita).
- Atau berhenti menambah fitur, lalu fokus menyiapkan rilis: domain demo, tautan sosial media di footer, dan Kedai Kopi.
