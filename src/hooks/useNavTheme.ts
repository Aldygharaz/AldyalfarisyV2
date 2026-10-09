import { useState, useEffect } from 'react';

export function useNavTheme(): 'light' | 'dark' {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const checkTheme = () => {
      // Periksa elemen di posisi 40px dari atas (tengah navbar)
      const el = document.elementFromPoint(window.innerWidth / 2, 40);
      if (!el) return;

      const darkSection = el.closest('[data-nav-theme="dark"]');
      setTheme(darkSection ? 'dark' : 'light');
    };

    window.addEventListener('scroll', checkTheme, { passive: true });
    window.addEventListener('resize', checkTheme, { passive: true });
    checkTheme();

    return () => {
      window.removeEventListener('scroll', checkTheme);
      window.removeEventListener('resize', checkTheme);
    };
  }, []);

  return theme;
}
