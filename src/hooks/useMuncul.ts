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
