import React, { createContext, useContext, useState, useEffect } from 'react';

export type Locale = 'id' | 'en';

interface LocaleContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
}

const LocaleContext = createContext<LocaleContextType | null>(null);

const getInitialLocale = (): Locale => {
  if (typeof window === 'undefined') return 'id';
  try {
    const saved = localStorage.getItem('sokara_lang') as Locale | null;
    if (saved === 'id' || saved === 'en') return saved;
    const lang = (navigator.language || (navigator.languages && navigator.languages[0]) || '').toLowerCase();
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    const isIndo = lang.startsWith('id') || tz.includes('Jakarta') || tz.includes('Makassar') || tz.includes('Jayapura') || tz.includes('Pontianak');
    return isIndo ? 'id' : 'en';
  } catch {
    return 'id';
  }
};

export function LocaleProvider({
  children,
  initialLocale,
  routeLocale,
  onToggleLocale,
}: {
  children: React.ReactNode;
  initialLocale?: Locale;
  routeLocale?: Locale;
  onToggleLocale?: (targetLocale?: Locale) => void;
}) {
  const [internalLocale, setLocaleState] = useState<Locale>(() => {
    if (routeLocale) return routeLocale;
    if (initialLocale) return initialLocale;
    return getInitialLocale();
  });

  // R4: Rute adalah sumber kebenaran bahasa
  const locale = routeLocale || internalLocale;

  const setLocale = (newLocale: Locale) => {
    if (newLocale === locale) return;
    setLocaleState(newLocale);
    try {
      localStorage.setItem('sokara_lang', newLocale);
    } catch {
      // ignore
    }
    if (onToggleLocale) {
      onToggleLocale(newLocale);
    }
  };

  const toggleLocale = () => {
    const next = locale === 'id' ? 'en' : 'id';
    setLocale(next);
  };

  useEffect(() => {
    document.documentElement.lang = locale;
    // judul tab dan deskripsi diatur di src/lib/metaHalaman.ts (putaran 18)
  }, [locale]);

  return (
    <LocaleContext.Provider value={{ locale, setLocale, toggleLocale }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error('useLocale must be used within LocaleProvider');
  }
  return context;
}