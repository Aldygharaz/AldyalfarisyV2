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
        const vh = window.innerHeight;
        for (const e of entries) {
          if (e.isIntersecting || e.boundingClientRect.top < vh) {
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
      io.observe(el);
    };
    const pindai = () => root.querySelectorAll<HTMLElement>('[data-muncul]:not([data-dipantau])').forEach(daftarkan);
    pindai();
    // Putaran 20: kalau guliran cepat melewati elemen sebelum IntersectionObserver sempat menembak,
    // sapu ringan saat scroll menjaga elemen yang sudah terlihat/terlewati tetap bertanda tampil.
    let rafId = 0;
    const sapu = () => {
      rafId = 0;
      const sisa = root.querySelectorAll<HTMLElement>('[data-muncul]:not([data-tampil="1"])');
      if (!sisa.length) return;
      const vh = window.innerHeight;
      const diBawah = window.scrollY + vh >= document.documentElement.scrollHeight - 4;
      const batas = diBawah ? vh : vh * 0.9;
      for (const el of sisa) {
        if (el.getBoundingClientRect().top < batas) {
          el.dataset.tampil = '1';
          io.unobserve(el);
        }
      }
    };
    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(sapu);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    // bagian yang dimuat belakangan (lazy) ikut dipantau
    const mo = new MutationObserver(pindai);
    mo.observe(root, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [rootRef]);
}
