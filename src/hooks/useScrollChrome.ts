import { useEffect, type RefObject } from 'react';

export const useScrollChrome = (
  navRef: RefObject<HTMLElement | null>,
  backToTopRef?: RefObject<HTMLButtonElement | null>,
  scrollProgressRef?: RefObject<HTMLDivElement | null>
) => {
  useEffect(() => {
    let rafScroll: number | null = null;
    
    const updateChrome = () => {
      if (rafScroll) cancelAnimationFrame(rafScroll);
      rafScroll = requestAnimationFrame(() => {
        const scrollY = window.scrollY;

        // Nav
        navRef.current?.classList.toggle('scrolled', scrollY > 30);

        // Progress bar
        if (scrollProgressRef?.current) {
          const docHeight = document.documentElement.scrollHeight - window.innerHeight;
          const pct = docHeight > 0 ? scrollY / docHeight : 0;
          scrollProgressRef.current.style.transform = `scaleX(${pct})`;
        }

        // Back to top (muncul setelah 2 layar)
        backToTopRef?.current?.classList.toggle('visible', scrollY > window.innerHeight * 1.8);
      });
    };

    window.addEventListener('scroll', updateChrome, { passive: true });
    updateChrome(); // Initial check

    return () => {
      window.removeEventListener('scroll', updateChrome);
      if (rafScroll) cancelAnimationFrame(rafScroll);
    };
  }, [navRef, backToTopRef, scrollProgressRef]);
};
