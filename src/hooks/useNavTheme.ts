import { useState, useEffect } from 'react';

export function useNavTheme(): 'light' | 'dark' {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const checkTheme = () => {
      // Periksa section dengan tema gelap di posisi navbar (y=48px)
      const navY = 48;
      const darkSections = document.querySelectorAll<HTMLElement>('[data-nav-theme="dark"]');
      let isDark = false;

      for (const section of darkSections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= navY && rect.bottom >= navY) {
          isDark = true;
          break;
        }
      }

      setTheme(isDark ? 'dark' : 'light');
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
