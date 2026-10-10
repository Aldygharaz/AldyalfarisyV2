import { useEffect, useState } from 'react';

// Konstanta di LUAR komponen supaya efek tidak dibuat ulang setiap render.
export const NAV_IDS = ['work', 'process', 'about', 'paket', 'faq'];

// Bagian tanpa menu: dipetakan ke menu lain, atau '' (tidak ada yang menyala).
export const NAV_ALIAS: Record<string, string> = {
  prinsip: 'work',
  masalah: '',
  teknis: 'about',
  pesan: '',
  introHero: '',
};

export function useActiveSection(ids = NAV_IDS, alias = NAV_ALIAS) {
  const [active, setActive] = useState('');

  useEffect(() => {
    const all = [...ids, ...Object.keys(alias)];
    const els = all.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];

    const io = new IntersectionObserver(
      (entries) => {
        // garis tipis di 35 persen tinggi layar: hanya satu bagian yang bisa melintasinya
        const hit = entries.find((e) => e.isIntersecting);
        if (!hit) return;
        const id = hit.target.id in alias ? alias[hit.target.id] : hit.target.id;
        setActive(ids.includes(id) ? id : '');
      },
      { rootMargin: '-35% 0px -64% 0px', threshold: 0 }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ids, alias]);

  return active;
}
