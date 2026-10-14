# MASTER PLAN PUTARAN 14 (VERSI RINCI): WEB TERASA HIDUP, TANPA JADI RAMAI

Disusun oleh Claude, 11 Oktober 2026. Versi ini menggantikan versi singkat sebelumnya. Isinya sama, tapi setiap butir sekarang punya:
- **Sekarang**: keadaan kode saat ini, lengkap dengan file dan baris.
- **Kerjakan**: langkah kerja berurutan, dengan potongan kode bila perlu.
- **Jangan**: hal yang tidak boleh dilakukan.
- **Cek selesai**: cara memastikan butir itu benar-benar beres.

Semua nomor baris diambil dari kode laptop per 11 Oktober malam.

**Keputusan Bos (12 Oktober 2026, 00.01):**
1. **Kerjakan Fase A saja.** Fase B (H7 dan H8) ditunda, jangan dikerjakan di putaran ini.
2. **Penanda jam kerja (H9) dikerjakan** dan masuk Fase A. Jam kerja: Senin sampai Sabtu, 09.00 sampai 21.00 WIB. Nilainya disimpan di satu konstanta, jadi mudah diubah.
3. **Video demo tidak direkam ulang.** Bos akan memasukkan video pratinjau sendiri nanti. Jadi kemampuan memutar video di `BrowserFrame` **dipertahankan**; yang dimatikan hanya video lama (lihat V1).
4. **Versi bahasa Inggris tetap ada.** Setiap teks baru di putaran ini wajib punya versi ID dan EN di `src/locales/content.ts`, dengan isi yang setara.

---

## 0. Ringkasan untuk Antigravity

Urutan kerja:

| Urutan | Butir | Perkiraan | Isi singkat |
|---|---|---|---|
| 1 | G0 sampai G3 (fondasi) | 1 jam | Perbaiki token gerak yang hilang, pasang aturan "kurangi gerak", dan siapkan hook kecil untuk efek muncul |
| 2 | H0 | 1 jam | LCP HP |
| 3 | H6 | 1 jam | Respons kecil di tombol, kartu, tautan, dan FAQ |
| 4 | H1, H2 | 1,5 jam | Pratinjau saat hover di hero dan etalase |
| 5 | H5 | 1,5 jam | Pratinjau pesan WhatsApp, menggantikan kotak ringkasan |
| 6 | H3 | 45 menit | Muncul pelan saat digulir |
| 7 | H4, V1 | 1,5 jam | Tangkapan layar bisa digeser; video lama dimatikan |
| 8 | H9 | 45 menit | Penanda jam kerja di dekat tombol WhatsApp |
| - | Fase B: H7, H8 | - | **Ditunda** (keputusan Bos) |

Setelah setiap baris di atas selesai, jalankan `npm run cek`. Di akhir semua butir, jalankan `npm run verify:ketat` **sekali**.

**Temuan penting yang menjelaskan kenapa web terasa "mati":** token `--ease-out` dipakai di 11 tempat (tombol, chip, dialog), tapi **tidak pernah didefinisikan** di `src/ui/tokens.css`. Kalau satu bagian dari `transition` atau `animation` tidak valid, browser membuang seluruh deklarasinya. Akibatnya, sekarang tombol tidak punya transisi hover sama sekali, dan dialog muncul tanpa animasi. Ini dibereskan di G0.

---

## 1. Aturan umum (berlaku untuk semua butir)

1. **Gerak harus menunjukkan sesuatu yang nyata**: sistem asli, pilihan pengunjung, atau langkah berikutnya. Gerak yang hanya hiasan tidak dipakai.
2. **Tanpa pustaka gerak baru.** Pakai CSS, `IntersectionObserver`, dan React. Tambahan JavaScript untuk seluruh putaran paling banyak **5 KB gzip**. Patokan sekarang: `index-*.js` 53,4 KB gzip. Laporkan angka sesudahnya.
3. **Pengunjung yang memilih "kurangi gerak"** (`prefers-reduced-motion: reduce`) tidak melihat gerak apa pun, tapi semua isi dan fungsinya tetap ada (lihat G1).
4. **Isi tidak boleh disembunyikan sebelum JavaScript jalan.** HTML hasil prerender harus terbaca utuh. Efek muncul hanya aktif kalau `<html>` punya atribut `data-gerak="1"` (lihat G2).
5. **Kecepatan tidak boleh turun.** LCP tidak lebih buruk dari sekarang (HP 2935 ms, desktop 651 ms), TBT di bawah 100 ms, CLS di bawah 0,05.
6. **Hanya animasikan `transform` dan `opacity`.** Jangan animasikan `width`, `height`, `top`, `left`, `margin`, atau `box-shadow` secara langsung. Bayangan dibuat dengan pseudo-elemen yang di-fade (lihat H6).
7. **Hover hanya untuk perangkat mouse.** Bungkus efek hover dengan `@media (hover: hover) and (pointer: fine)`. Di HP, hover sering "nyangkut" setelah disentuh.
8. **Tidak dipakai**: partikel, 3D, kursor yang mengikuti mouse, parallax, gsap, Framer Motion, autoplay di luar hero, angka palsu ("23 orang sedang melihat"), chatbot, dan demo mini buatan sendiri.

---

## 2. Fondasi (kerjakan pertama)

### G0. Token gerak yang hilang

**Sekarang:** `src/ui/tokens.css` hanya mendefinisikan `--ease-in`. Padahal `--ease-out` dipakai di `ui/Button.module.css`, `ui/Chip.module.css`, dan `ui/Dialog.module.css` (11 tempat). Semua `transition` dan `animation` di sana jadi tidak berlaku.

**Kerjakan:** di blok `/* Gerak */` dalam `tokens.css`, tambahkan:
```css
--ease-out: cubic-bezier(0.2, 0.7, 0.2, 1);
--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
--dur-tekan: 100ms;
--dur-muncul: 320ms;
--jarak-muncul: 12px;
```

**Cek selesai:**
- Di DevTools, tab Computed, sebuah tombol menampilkan `transition` yang tidak kosong.
- Dialog "Lihat semua pertanyaan" muncul dengan animasi geser.

### G1. Satu aturan global untuk "kurangi gerak"

**Kerjakan:** di `src/index.css`, tambahkan di bagian paling bawah:
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

**Jangan** mematikan fungsi apa pun. Pergantian gambar, buka-tutup FAQ, dan sejenisnya tetap terjadi; hanya geraknya yang instan.

**Cek selesai:** di DevTools, buka Rendering, set "prefers-reduced-motion: reduce", lalu gulir seluruh halaman. Tidak ada yang bergerak, dan semua isi terlihat.

### G2. Penanda bahwa gerak boleh dipakai

**Sekarang:** `src/main.tsx` baris 64 sampai 66 memasang `data-siap="1"` setelah hidrasi.

**Kerjakan:** di tempat yang sama, setelah `dataset.siap = '1'`, tambahkan:
```ts
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.dataset.gerak = '1';
}
```
Semua gaya "muncul" (H3) hanya berlaku di bawah selector `html[data-gerak="1"]`.

### G3. Hook `useMuncul` (dipakai di H3)

**Kerjakan:** buat file baru `src/hooks/useMuncul.ts`, sekitar 25 baris:
```ts
import { useEffect } from 'react';

// Menandai elemen [data-muncul] di dalam root saat mulai terlihat. Sekali saja, tanpa pustaka.
export function useMuncul(rootRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || document.documentElement.dataset.gerak !== '1') return;
    const items = [...root.querySelectorAll<HTMLElement>('[data-muncul]')];
    // elemen yang sudah terlihat di layar pertama langsung dianggap tampil (tidak dianimasikan, supaya LCP aman)
    const vh = window.innerHeight;
    items.forEach((el) => { if (el.getBoundingClientRect().top < vh) el.dataset.tampil = '1'; });
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { (e.target as HTMLElement).dataset.tampil = '1'; io.unobserve(e.target); }
    }, { rootMargin: '0px 0px -10% 0px' });
    items.filter((el) => el.dataset.tampil !== '1').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [rootRef]);
}
```

Dan di `src/index.css`:
```css
html[data-gerak="1"] [data-muncul]:not([data-tampil="1"]) {
  opacity: 0;
  transform: translateY(var(--jarak-muncul));
}
html[data-gerak="1"] [data-muncul] {
  transition: opacity var(--dur-muncul) var(--ease-out), transform var(--dur-muncul) var(--ease-out);
  transition-delay: calc(var(--urut, 0) * 60ms);
}
```

---

## 3. H0. LCP HP (target 2500 ms, sekarang 2935 ms)

**Sekarang:** Lighthouse menunjukkan dua sumber daya yang memblokir tampilan: `index-*.css` (sekitar 13 KB gzip) dan `vendor-*.css`. Hampir seluruh waktu LCP habis di "render delay": gambar hero sudah terunduh, tapi belum boleh digambar karena CSS belum selesai.

**Kerjakan:**
1. Pasang `beasties` sebagai devDependency (`npm i -D beasties`). Pustaka ini hanya berjalan saat build, bukan di browser, jadi tidak menambah JavaScript untuk pengunjung.
2. Di `scripts/prerender.mjs`, setelah setiap HTML rute ditulis, jalankan Beasties pada HTML itu dengan opsi `{ path: 'dist', preload: 'swap', pruneSource: false, reduceInlineStyles: false }`. Hasilnya: CSS untuk layar pertama disisipkan ke `<head>`, dan file CSS lengkap dimuat tanpa memblokir.
3. Font Inter: pastikan tidak ada `<link rel="preload">` untuk Inter, dan `@font-face` Inter memakai `font-display: swap`. Jost tetap satu-satunya font yang di-preload.
4. Ukur dengan `node tests/kecepatan.cjs`. Lakukan langkah 1 sampai 2 dulu, ukur, baru lanjut langkah 3 dan ukur lagi.

**Jangan:**
- Menghapus `fetchpriority="high"` atau preload gambar hero.
- Menurunkan kualitas gambar hero di bawah 75.

**Cek selesai:** di `dist/index.html` ada blok `<style>` berisi CSS layar pertama, dan `<link rel="stylesheet">` utama memakai pola preload/onload dari Beasties. Angka LCP HP sesudah setiap langkah ditulis di status. Kalau masih di atas 2500 ms, tulis juga elemen LCP dan rincian fasenya.

---

## 4. Fase A

### H6. Respons kecil di setiap kontrol (kerjakan dulu, paling murah)

**Sekarang:**
- Tombol tidak punya transisi (lihat G0).
- FAQ (`src/sections/FAQ.tsx` baris 99 sampai 103) memasang dan membongkar jawaban dengan `{isOpen && ...}`, jadi jawaban muncul dan hilang mendadak.
- Chip di bagian Kejadian langsung berganti warna.

**Kerjakan:**
1. **Tombol** (`ui/Button.module.css`, juga tombol WA di `ui/TombolWA.tsx` yang memakai kelas sendiri):
   ```css
   .button:active:not(:disabled) { transform: scale(0.98); transition-duration: var(--dur-tekan); }
   @media (hover: hover) and (pointer: fine) {
     .utama:hover { transform: translateY(-1px); }
   }
   ```
2. **Kartu yang bisa diklik.** Ini berlaku untuk kartu Paket, kartu langkah Cara kerja (hanya kalau bisa diklik; kalau tidak, jangan), dan baris sistem di etalase. Bayangan dibuat dengan pseudo-elemen supaya yang dianimasikan hanya `opacity`:
   ```css
   .kartu { position: relative; transition: transform 200ms var(--ease-out); }
   .kartu::after { content: ''; position: absolute; inset: 0; border-radius: inherit; box-shadow: var(--bayang-2); opacity: 0; transition: opacity 200ms var(--ease-out); pointer-events: none; }
   @media (hover: hover) and (pointer: fine) {
     .kartu:hover { transform: translateY(-2px); }
     .kartu:hover::after { opacity: 1; }
   }
   ```
3. **Tautan teks** ("Lihat contohnya", "Lihat ceritanya", "Detail", "Tanya programnya"): garis bawah tumbuh dari kiri ke kanan.
   ```css
   .tautan { background: linear-gradient(currentColor, currentColor) left bottom / 0 1px no-repeat; transition: background-size 200ms var(--ease-out); text-decoration: none; }
   .tautan:hover, .tautan:focus-visible { background-size: 100% 1px; }
   ```
4. **FAQ:** jawaban selalu dirender, lalu dibuka dan ditutup dengan trik grid.
   ```tsx
   <div id={`faq-a-${idx}`} className={styles.faqAnswerWrap} data-buka={isOpen ? '1' : '0'} role="region" aria-hidden={!isOpen}>
     <div className={`${styles.faqAnswer} faq-a-inner`}><p style={{ margin: 0 }}>{item.a}</p></div>
   </div>
   ```
   ```css
   .faqAnswerWrap { display: grid; grid-template-rows: 0fr; transition: grid-template-rows var(--dur-toggle) var(--ease-out); }
   .faqAnswerWrap[data-buka="1"] { grid-template-rows: 1fr; }
   .faqAnswerWrap > .faqAnswer { overflow: hidden; min-height: 0; }
   ```
   Tambahkan `aria-controls={`faq-a-${idx}`}` di tombol pertanyaan. Ikon panah memakai satu ikon yang diputar (`transform: rotate(180deg)` saat terbuka), jangan berganti antara dua ikon. Jawaban yang tertutup diberi `inert` supaya tautan di dalamnya tidak bisa dijangkau dengan Tab.
5. **Chip jenis usaha di bagian Kejadian** (`sections/Masalah.tsx` sekitar baris 95; gaya di `ui/Chip.module.css`): transisi warna latar dan garis 200 ms, sudah otomatis jalan setelah G0. Tidak perlu penanda yang bergeser.
6. **Tombol jam 08.00, 13.00, dan 21.00:** sama, cukup transisi warna 200 ms.

**Jangan:** memberi efek naik saat hover di HP, atau menganimasikan `box-shadow` langsung.

**Cek selesai:**
- Di desktop: kursor di atas kartu Paket membuat kartu naik halus, tombol utama mengecil sedikit saat ditekan, dan FAQ membuka serta menutup dengan halus.
- `npm run cek` lulus. Tes smoke memeriksa bahwa jawaban FAQ yang terbuka tidak terpotong.

### H1. "Coba langsung" di hero jadi pratinjau

**Sekarang:**
- `sections/IntroHero.tsx` baris 33 sampai 47: frame berganti sendiri setiap 5 detik. Rotasi berhenti hanya kalau kursor ada di kolom gambar.
- Baris 25 sampai 30: gambar slide 2 sampai 7 baru dipasang setelah 4 detik (`isHydrated`).
- Baris 206 sampai 215: chip "Coba langsung" adalah `Link` biasa ke `/contoh/<slug>`. Urutan chip sama dengan urutan `caseStudies`, jadi indeks chip sama dengan indeks slide.

**Kerjakan:**
1. Buat satu fungsi untuk menjeda dan memilih slide:
   ```ts
   const hoverTimer = useRef<number | null>(null);
   const pratinjau = (idx: number) => {
     if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
     if (hoverTimer.current) clearTimeout(hoverTimer.current);
     hoverTimer.current = window.setTimeout(() => { setIsHydrated(true); setIsPaused(true); setActiveSlide(idx); }, 120);
   };
   const lepas = () => { if (hoverTimer.current) clearTimeout(hoverTimer.current); setIsPaused(false); };
   ```
2. Di setiap chip, tambahkan `onMouseEnter={() => pratinjau(idx)}`, `onFocus={() => pratinjau(idx)}`, `onMouseLeave={lepas}`, dan `onBlur={lepas}`. `setIsHydrated(true)` memastikan gambar slide lain langsung dipasang kalau pengunjung hover sebelum 4 detik.
3. Tandai chip yang sedang tampil di frame dengan `data-aktif="1"`: titik biru kecil di kiri teks, dan transisi warna 200 ms.
4. Crossfade antargambar tetap 600 ms seperti sekarang (baris 156). Alamat di bilah browser (baris 133) ikut berganti karena memakai `currentCase`.
5. Tambahkan garis tipis di bawah frame yang terisi selama 5 detik, sebagai penanda kapan frame berganti sendiri. Dibuat dengan CSS `@keyframes` pada `transform` dari `scaleX(0)` ke `scaleX(1)`, dengan `animation-play-state: paused` saat `isPaused`. Garis ini disembunyikan saat "kurangi gerak", karena di mode itu rotasi juga tidak jalan (baris 36).

**Jangan:**
- Mengubah klik chip. Klik tetap membuka halaman cerita.
- Memasang hover di HP.

**Cek selesai:** di 1366x768, arahkan kursor ke chip "Pembukuan". Dalam kurang dari 400 ms frame menampilkan dasbor pembukuan dan alamatnya `accounting...`. Saat kursor pergi, rotasi lanjut.

### H2. Etalase desktop: pratinjau saat hover

**Sekarang:** `sections/Etalase/Etalase.tsx` baris 231 sampai 248: baris sistem adalah `role="tab"` yang hanya merespons klik (`selectProject`, baris 144).

**Kerjakan:**
1. Tambahkan `onMouseEnter` dengan jeda 120 ms (pola yang sama dengan H1) yang memanggil `setActiveIndex(idx)`, tanpa `track` dan tanpa `scrollIntoView`. `selectProject` tetap dipakai untuk klik dan keyboard.
2. **Crossfade gambar panel.** `ui/BrowserFrame.tsx` baris 260 sampai 278 sekarang hanya memasang satu `<img key={id}>`, sehingga gambar berganti mendadak. Ubah supaya gambar lama tetap ada selama 200 ms. Caranya: simpan `posterSebelumnya` di state, render dua `<img>` bertumpuk (`position: absolute; inset: 0`), lalu yang baru masuk dari `opacity: 0` ke `1` dalam 200 ms. Setelah transisi selesai (`onTransitionEnd`), gambar lama dibuang.
3. Saat gambar berganti, info di bawah panel (judul, tiga butir, dan tombol) juga di-fade 150 ms. Pakai `key={activeProject.id}` di pembungkus info dan animasi CSS `@keyframes masuk { from { opacity: 0; transform: translateY(4px) } }`.
4. **Lanjutan dari bagian Kejadian:** saat pengunjung klik "Lihat contohnya" di bagian Kejadian dan halaman bergulir ke etalase, baris sistem yang dituju berkedip lembut satu kali (latar biru transparan, 600 ms). Pemicunya ada di efek `targetProjectId`, baris 102 sampai 113.

**Cek selesai:** gerakkan kursor turun di daftar sistem. Panel ikut berganti dengan halus tanpa kedip hitam. `npm run cek` lulus, dan tes klik masih menganggap baris sistem berfungsi.

### H5. Pratinjau pesan WhatsApp (menggantikan kotak ringkasan)

**Sekarang:**
- `lib/whatsapp.ts` baris 147 sampai 175: `buildOrderWaUrl` menyusun baris pesan lalu langsung membungkusnya jadi URL.
- `sections/OrderFlow.tsx` baris 266 sampai 279: langkah 4 menampilkan "Ringkasan untuk Aldy" berupa tabel tiga baris. Isinya hampir sama dengan pesan yang akan dikirim, tapi tidak persis.
- Baris 283 sampai 295: label catatan 12px dan textarea 13px. Ini di bawah aturan ukuran huruf minimal.

**Kerjakan:**
1. Di `lib/whatsapp.ts`, pecah fungsinya jadi dua tanpa mengubah isi pesan:
   ```ts
   export function buildOrderWaText(input: OrderMessageInput): string { /* isi lama sampai lines.join('\n') */ }
   export function buildOrderWaUrl(input: OrderMessageInput): string {
     return `https://api.whatsapp.com/send?phone=${WA_PHONE}&text=${encodeURIComponent(buildOrderWaText(input))}`;
   }
   ```
2. Buat komponen kecil `src/ui/GelembungWA.tsx`. Isinya: kepala bergaya chat (foto kecil Aldy, nama "Aldy Alfarisy", teks "WhatsApp"), lalu satu gelembung hijau muda (`#DCF8C6`, teks `--tinta`, radius 12px dengan sudut kanan bawah 4px) berisi teks pesan.
   - Baris terakhir yang berisi penanda `(web-...)` ditampilkan dengan warna abu-abu dan ukuran 13px. Penanda tetap terlihat, karena memang ikut terkirim.
   - Setiap baris pesan dirender sebagai `<span>` dengan `key` berupa isi barisnya. Kalau sebuah baris baru muncul atau berubah, baris itu mendapat animasi sorotan:
     ```css
     @keyframes sorot { from { background: rgba(250, 204, 21, 0.35); } to { background: transparent; } }
     ```
     selama 600 ms.
3. **Tempat pemasangan:**
   - Desktop: di kolom kanan, di bawah kartu formulir (`styles.rightCol`, baris 122). Tampil sejak langkah 1 dengan pesan pembuka umum, lalu bertambah setiap kali pengunjung memilih.
   - HP: di bawah formulir, dalam keadaan tertutup dengan tombol "Lihat pesan yang akan terkirim" (`aria-expanded`). Saat langkah 4, gelembung otomatis terbuka.
4. **Hapus** kotak "Ringkasan untuk Aldy" (baris 266 sampai 279), karena gelembung sudah menggantikannya. Judul langkah 4 menjadi "Pesan Anda siap dikirim".
5. Naikkan label catatan ke 14px dan textarea ke 15px. Pindahkan gaya inline di baris 284 sampai 295 ke `OrderFlow.module.css`.
6. Isi gelembung diambil dari `buildOrderWaText` dengan argumen yang **sama persis** dengan `waUrl` (baris 50 sampai 59). Pakai satu `useMemo` untuk teksnya, lalu URL dibentuk dari teks itu.

**Jangan:**
- Menulis ulang isi pesan.
- Menghapus penanda `(web-...)`.
- Menambahkan stempel waktu palsu atau centang biru "terkirim".

**Cek selesai:**
- Pilih "Kafe dan resto". Gelembung langsung berisi "Halo Aldy, saya punya usaha kafe/resto..." dan baris itu tersorot sebentar.
- Teks di gelembung sama persis dengan isi parameter `text=` di tautan tombol kirim, setelah di-decode. Claude akan menambahkan tes untuk ini.

### H3. Muncul pelan saat digulir

**Kerjakan:**
1. Panggil `useMuncul(ref)` di `App.tsx` dengan ref pada `<main>`, cukup satu kali.
2. Tambahkan atribut `data-muncul` pada:
   - Judul dan lead tiap bagian (komponen `ui/SectionHeader.tsx`), kecuali hero.
   - Empat kartu langkah di `Process.tsx`.
   - Tiga kartu di `Packages.tsx`.
   - Lima butir FAQ.
   - Foto dan teks di `About.tsx`.
   - Kartu formulir di `OrderFlow.tsx`.
3. Untuk elemen dalam satu deret, beri `style={{ '--urut': idx } as React.CSSProperties}` supaya muncul bergantian dengan jeda 60 ms.
4. **Jangan** memasang `data-muncul` di hero, pita "Coba langsung", atau elemen apa pun yang terlihat di layar pertama. Hook di G3 sudah menangani ini, tapi jangan andalkan itu saja.

**Cek selesai:**
- Gulir pelan dari atas ke bawah di 1366x768: setiap kelompok muncul sekali dengan gerak naik 12px.
- Matikan JavaScript (DevTools, Ctrl+Shift+P, "Disable JavaScript"), lalu muat ulang: semua isi terlihat.
- CLS tetap di bawah 0,05, karena `transform` tidak menggeser tata letak.

### H4. Tangkapan layar yang bisa "digulir" + V1 video lama dilepas

**Sekarang:**
- `ui/BrowserFrame.tsx` baris 267 sampai 269: klik gambar di etalase memutar video di `public/videos/`. Video itu rekaman lama: dasbornya masih memakai dolar dan bahasa Inggris, dan tidak sama dengan tangkapan layar baru.
- Gambar panel dipotong `object-fit: cover; object-position: top center` dengan rasio 16:9 (baris 112), jadi hanya bagian atas dasbor yang terlihat.

**Kerjakan:**
1. **V1. Lepas video lama, tapi pertahankan kemampuan memutar video.** Bos akan memasukkan video pratinjau baru sendiri, jadi caranya harus mudah:
   - Di `lib/demos.ts`, kosongkan `video.webm` dan `video.mp4` untuk ketujuh demo (string kosong `''`). Biarkan berkas lama di `public/videos/`.
   - `BrowserFrame` sudah hanya memutar video kalau `videoWebm` atau `videoMp4` terisi (baris 267 sampai 269), jadi otomatis tidak ada lagi klik-untuk-memutar. Kodenya jangan dihapus.
   - Tambahkan komentar di atas daftar `DEMOS` di `lib/demos.ts`, kira-kira: "Video pratinjau: taruh berkas di public/videos/, lalu isi video.webm dan video.mp4 dengan path-nya. Kalau kosong, frame menampilkan gambar dan efek geser."
   - Kalau sebuah demo punya video **dan** `panjang.webp`: hover tetap menjalankan efek geser, dan klik memutar video. Saat video diputar, efek geser dimatikan.
2. Jalankan `node scripts/ambil-tangkapan-demo.cjs`. Skrip sudah diperbarui Claude dan akan membuat `public/images/kasus/<slug>/panjang.webp` (lebar 1600, tinggi sampai 3000) untuk demo yang halamannya lebih tinggi dari layar. Catat di status demo mana yang dapat `panjang.webp` dan mana yang dilewati.
3. Di `lib/demos.ts`, tambahkan `gambar.panjang?: string` untuk demo yang punya berkas itu.
4. Di `BrowserFrame`, tambahkan prop `gambarPanjang?: string`. Kalau ada, dan perangkatnya mouse:
   - Saat kursor pertama kali masuk ke layar frame, pasang `<img src={gambarPanjang}>` di atas gambar biasa dengan `opacity: 0`. Begitu termuat (`onLoad`), ganti ke `opacity: 1`.
   - Gambar panjang memakai `width: 100%; height: auto; position: absolute; top: 0`. Saat kursor ada di dalam frame, beri `transform: translateY(calc(-100% + TINGGI_FRAME))` dengan `transition: transform 6s linear`. Hitung `TINGGI_FRAME` dengan `ResizeObserver` dan simpan di variabel CSS `--tinggi-frame`.
   - Saat kursor keluar: `transition: transform 600ms var(--ease-out)` kembali ke `translateY(0)`.
   - Tampilkan petunjuk kecil di pojok kiri bawah frame: "Arahkan kursor untuk melihat lebih banyak". Petunjuk ini hilang setelah pertama kali dipakai (simpan di `sessionStorage`).
5. Untuk demo yang tidak punya `panjang.webp`, tidak ada efek dan tidak ada petunjuk.

**Jangan:**
- Memuat `panjang.webp` sebelum kursor masuk.
- Memasang efek ini di HP.
- Memasangnya di hero. Hero sudah punya H1.

**Cek selesai:** di 1366x768, arahkan kursor ke panel etalase sistem kasir. Gambar bergeser pelan sampai bagian bawah dasbor dalam sekitar 6 detik, lalu kembali saat kursor keluar. Klik gambar tidak lagi memutar video lama. Kalau `video.mp4` sebuah demo diisi path berkas yang ada, klik gambar memutar video itu (coba dengan berkas lama untuk memastikan jalurnya masih bekerja, lalu kosongkan lagi).


### H9. Penanda jam kerja di dekat tombol WhatsApp

**Tujuan:** pengunjung tahu kapan kira-kira dibalas. Ini jujur, karena statusnya dihitung dari jam, bukan angka karangan.

**Kerjakan:**
1. Di `src/lib/kontak.ts`, tambahkan:
   ```ts
   // Jam kerja Aldy (keputusan Bos 12 Oktober 2026). Ubah di sini kalau berubah.
   export const JAM_KERJA = { hari: [1, 2, 3, 4, 5, 6], mulai: 9, selesai: 21, zona: 'Asia/Jakarta' } as const; // 0 = Minggu, 1 = Senin

   export type StatusKerja = 'buka' | 'nanti-pagi' | 'besok' | 'senin';

   export function statusJamKerja(sekarang = new Date()): StatusKerja {
     const f = new Intl.DateTimeFormat('en-US', { timeZone: JAM_KERJA.zona, weekday: 'short', hour: 'numeric', hourCycle: 'h23' });
     const p = Object.fromEntries(f.formatToParts(sekarang).map((x) => [x.type, x.value]));
     const hari = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday);
     const jam = Number(p.hour);
     const hariKerja = (JAM_KERJA.hari as readonly number[]).includes(hari);
     if (hariKerja && jam >= JAM_KERJA.mulai && jam < JAM_KERJA.selesai) return 'buka';
     if (hariKerja && jam < JAM_KERJA.mulai) return 'nanti-pagi';
     // sudah lewat jam kerja, atau hari libur: cari hari kerja berikutnya
     const besok = (hari + 1) % 7;
     return (JAM_KERJA.hari as readonly number[]).includes(besok) ? 'besok' : 'senin';
   }
   ```
   Contoh hasil: Senin 10.00 WIB menjadi `buka`, Senin 07.00 WIB menjadi `nanti-pagi`, Selasa 22.00 WIB menjadi `besok`, Sabtu 22.00 WIB menjadi `senin`, dan Minggu menjadi `besok` (karena besoknya Senin). Fungsi ini sudah Claude uji dengan enam waktu contoh.
2. **Teks** (tambahkan di `content.ts`, versi ID dan EN):

   | Keadaan | ID | EN |
   |---|---|---|
   | buka | Sedang jam kerja. Biasanya dibalas hari ini. | Working hours now. Usually replied today. |
   | nanti pagi | Di luar jam kerja. Dibalas mulai pukul 09.00 WIB. | Outside working hours. Replies start at 9:00 AM WIB. |
   | besok | Di luar jam kerja. Dibalas besok mulai pukul 09.00 WIB. | Outside working hours. Replies tomorrow from 9:00 AM WIB. |
   | Senin | Di luar jam kerja. Dibalas Senin mulai pukul 09.00 WIB. | Outside working hours. Replies Monday from 9:00 AM WIB. |
   | jadwal (tampil sebelum JavaScript jalan) | Jam kerja: Senin sampai Sabtu, 09.00 sampai 21.00 WIB. | Working hours: Monday to Saturday, 9:00 AM to 9:00 PM WIB. |

3. **Komponen** `src/ui/StatusJamKerja.tsx`:
   - Titik 8px (hijau `--hijau` saat buka, abu-abu `--abu` saat tutup) dan teks 14px.
   - Saat buka, titik diberi denyut halus: `box-shadow` pada pseudo-elemen yang di-fade, 2 detik, berulang. Denyut ini mati saat "kurangi gerak" (sudah ditangani G1).
   - **Penting soal prerender:** jam di server tidak sama dengan jam pengunjung. Jadi HTML prerender dan render pertama di browser selalu menampilkan teks "jadwal". Status baru dihitung di `useEffect` setelah halaman terpasang, lalu teksnya diganti. Dengan cara ini tidak ada hydration mismatch. Beri `min-height` satu baris supaya pergantian teks tidak menggeser tata letak.
   - Status dihitung ulang setiap 5 menit selama halaman terbuka.
4. **Tempat pemasangan** (dua tempat saja):
   - Bagian Mulai: ganti kalimat "Biasanya dalam satu hari kerja." di baris kontak Aldy (`OrderFlow.tsx` sekitar baris 85 sampai 89). Kalimatnya menjadi "Yang membalas saya sendiri, Aldy." lalu di bawahnya komponen status.
   - Hero: tepat di bawah tombol "Ngobrol di WhatsApp", menggantikan kalimat "Ngobrol dulu gratis. Kalau saya nggak bisa bantu, saya bilang terus terang." Kalimat itu dipindah ke bagian Mulai, di bawah tiga butir jaminan.
   - Cek `tests/layar.cjs` (`npm run cek` tidak menjalankan tes ini; jalankan `node tests/layar.cjs`) untuk memastikan hero tetap muat di layar pertama.

**Jangan:**
- Menulis "online" atau "sedang aktif". Yang diketahui hanya jam kerja, bukan apakah Aldy sedang memegang HP.
- Menambah hitung mundur.

**Cek selesai:**
- Ubah jam komputer, atau panggil `statusJamKerja(new Date('2026-10-12T03:00:00Z'))` (Senin 10.00 WIB) di konsol. Hasilnya buka.
- Sabtu 22.00 WIB menghasilkan "Senin". Senin 07.00 WIB menghasilkan "nanti pagi".
- Dengan JavaScript dimatikan, yang tampil adalah teks jadwal.
- Versi EN menampilkan teks EN.

---

## 5. Fase B (DITUNDA, jangan dikerjakan di putaran ini)

### H7. Bagian Kejadian: garis waktu yang bergerak

**Sekarang:** `sections/Masalah.tsx`: tombol jam (sekitar baris 120 sampai 135) dan kartu momen (sekitar baris 140) berganti isi tanpa transisi.

**Kerjakan:**
1. Di bawah tiga tombol jam, pasang garis 2px setinggi penuh lebar deret. Bagian yang terisi memakai `transform: scaleX(...)` dengan `transform-origin: left`: 1/3, 2/3, atau 3/3 sesuai jam yang aktif, transisi 300 ms.
2. Kartu momen diberi `key={`${currentSegment}-${activeMoment}`}` dan animasi masuk 250 ms: dari `translateX(16px)` saat maju, dari `translateX(-16px)` saat mundur. Arahnya disimpan di state.
3. HP: geser kartu momen ke kiri untuk jam berikutnya dan ke kanan untuk jam sebelumnya. Pakai `pointerdown`/`pointerup` dengan ambang 40px, tanpa pustaka.
4. Tanpa autoplay.

### H8. Perpindahan gambar yang menyambung ke halaman cerita

**Sekarang:** `lib/router.tsx` baris 150 sampai 165 sudah membungkus pergantian halaman dengan `document.startViewTransition`. Belum ada elemen yang diberi nama, jadi yang terjadi hanya crossfade seluruh halaman.

**Kerjakan:**
1. Di panel etalase desktop, beri gambar aktif `style={{ viewTransitionName: 'gambar-sistem' }}`.
2. Di `CaseStudyPage.tsx`, beri pembungkus `BrowserFrame` (sekitar baris 176) `style={{ viewTransitionName: 'gambar-sistem' }}`.
3. Di `index.css`:
   ```css
   ::view-transition-group(gambar-sistem) { animation-duration: 350ms; animation-timing-function: var(--ease-out); }
   ```
4. Nama yang sama tidak boleh dipakai dua elemen dalam satu halaman. Di HP, nama ini cukup dipasang di gambar kartu yang aktif.

**Cek selesai:** di Chrome, klik "Lihat ceritanya". Gambar sistem terlihat membesar dan berpindah ke posisinya di halaman cerita. Tombol Back membalik geraknya. Di Firefox, perpindahan tetap normal tanpa error.

---

## 6. Untuk putaran berikutnya (jangan dikerjakan sekarang)

- **Fase B** (H7 dan H8): dikerjakan setelah Bos melihat hasil Fase A.
- **Video pratinjau**: Bos memasukkan sendiri. Caranya sudah dijelaskan di V1.

---

## 7. Tes (bagian Claude)

Setelah Fase A selesai, Claude akan menambahkan cek ke `tests/`:
1. JavaScript dimatikan: semua `h2`, `p`, dan kartu di beranda punya `opacity` 1.
2. `prefers-reduced-motion: reduce`: setelah digulir sampai bawah, tidak ada elemen dengan `transition-duration` atau `animation-duration` lebih dari 0,02 detik.
3. H1: hover chip "Pembukuan" membuat gambar slide pembukuan ber-`opacity` 1 dalam 400 ms.
4. H2: hover baris sistem ke-3 mengganti alamat di bilah browser panel.
5. H5: teks gelembung sama persis dengan parameter `text=` di tautan kirim.
6. Token: tidak ada `var(--...)` di CSS yang tidak didefinisikan. Cek ini akan menangkap kasus seperti `--ease-out` sejak awal.

Antigravity tidak menulis atau mengubah tes. Kalau sebuah tes menurut Anda keliru, tulis alasannya di status.

---

## 8. Definisi selesai

1. G0 sampai G3, H0, H1 sampai H6, dan H9 dikerjakan. H7 dan H8 tidak dikerjakan.
2. Setiap teks baru punya versi ID dan EN. Cek dengan membuka `/en` setelah selesai.
3. Rekaman layar singkat (GIF atau MP4, paling lama 15 detik per butir) untuk H1, H2, H4, H5, dan H6 (FAQ) disimpan di `docs/audit-putaran-14/`, supaya Bos bisa melihat geraknya tanpa membuka web.
4. `docs/STATUS_PUTARAN_14.md` berisi:
   - Butir yang dikerjakan dan yang tidak, beserta alasannya.
   - LCP, TBT, dan CLS untuk HP dan desktop, sebelum dan sesudah.
   - Ukuran `index-*.js` gzip, sebelum dan sesudah.
   - Demo yang mendapat `panjang.webp`.
   - Ringkasan `npm run verify:ketat`.
   - Tanpa kata "100%".
5. Tetap lokal: tanpa push, tanpa deploy, tanpa menyentuh `main`.

---

## 9. Keputusan Bos

| No | Pertanyaan | Keputusan |
|---|---|---|
| B1 | Fase A saja, atau A dan B? | Fase A dulu |
| B2 | Penanda jam kerja (H9) | Dikerjakan. Senin sampai Sabtu, 09.00 sampai 21.00 WIB |
| B3 | Rekam ulang video demo? | Tidak. Bos memasukkan video pratinjau sendiri nanti |
| B4 | Versi bahasa Inggris | Tetap ada; semua teks baru wajib punya versi EN |
| B5 | Tautan sosial media di footer, domain demo, dan Kedai Kopi | Belum diputuskan, jangan diubah |
