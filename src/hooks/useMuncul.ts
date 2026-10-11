import { useEffect } from 'react';

// Menandai elemen [data-muncul] di dalam root saat mulai terlihat. Sekali saja, tanpa pustaka.
export function useMuncul(rootRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || document.documentElement.dataset.gerak !== '1') return;
    const items = [...root.querySelectorAll<HTMLElement>('[data-muncul]')];
    // Elemen yang sudah terlihat di layar pertama langsung dianggap tampil (tidak dianimasikan, supaya LCP aman)
    const vh = window.innerHeight;
    items.forEach((el) => {
      if (el.getBoundingClientRect().top < vh) el.dataset.tampil = '1';
    });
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
    items.filter((el) => el.dataset.tampil !== '1').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [rootRef]);
}
