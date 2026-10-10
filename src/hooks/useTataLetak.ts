import { useState, useEffect } from 'react';

export type TataLetak = 'hp' | 'tablet' | 'desktop';

export function useTataLetak(): TataLetak {
  // Selalu mulai dari 'desktop' agar initial render client sama persis dengan SSR
  // sehingga bebas dari React hydration mismatch error #418
  const [tataLetak, setTataLetak] = useState<TataLetak>('desktop');

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const queryDesktop = window.matchMedia('(min-width: 900px) and (orientation: landscape), (min-width: 1024px)');
    const queryTablet = window.matchMedia('(min-width: 768px) and (max-width: 899px) and (orientation: portrait)');

    const update = () => {
      if (queryDesktop.matches) {
        setTataLetak('desktop');
      } else if (queryTablet.matches) {
        setTataLetak('tablet');
      } else {
        setTataLetak('hp');
      }
    };

    update();

    queryDesktop.addEventListener('change', update);
    queryTablet.addEventListener('change', update);

    return () => {
      queryDesktop.removeEventListener('change', update);
      queryTablet.removeEventListener('change', update);
    };
  }, []);

  return tataLetak;
}
