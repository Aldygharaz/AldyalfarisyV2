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
    if (locale === 'en') {
      document.title = 'Aldy Alfarisy | Apps and Websites for Businesses';
      const desc = document.querySelector('meta[name="description"]');
      if (desc) desc.setAttribute('content', 'I build apps and websites around how your business works: point of sale, bookkeeping, bookings, staff scheduling, and online stores. Talk first, with a clear price before you pay.');
      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute('content', 'Aldy Alfarisy | Apps and Websites for Businesses');
      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute('content', 'I build apps and websites around how your business works: point of sale, bookkeeping, bookings, staff scheduling, and online stores. Talk first, with a clear price before you pay.');
      const twTitle = document.querySelector('meta[property="twitter:title"]');
      if (twTitle) twTitle.setAttribute('content', 'Aldy Alfarisy | Apps and Websites for Businesses');
      const twDesc = document.querySelector('meta[property="twitter:description"]');
      if (twDesc) twDesc.setAttribute('content', 'I build apps and websites around how your business works: point of sale, bookkeeping, bookings, staff scheduling, and online stores. Talk first, with a clear price before you pay.');
    } else {
      document.title = 'Aldy Alfarisy | Aplikasi dan Website untuk Usaha';
      const desc = document.querySelector('meta[name="description"]');
      if (desc) desc.setAttribute('content', 'Saya bikin aplikasi dan website yang mengikuti cara kerja usaha Anda: kasir, pembukuan, booking, jadwal karyawan, sampai toko online. Ngobrol dulu, harga jelas sebelum bayar.');
      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute('content', 'Aldy Alfarisy | Aplikasi dan Website untuk Usaha');
      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute('content', 'Saya bikin aplikasi dan website yang mengikuti cara kerja usaha Anda: kasir, pembukuan, booking, jadwal karyawan, sampai toko online. Ngobrol dulu, harga jelas sebelum bayar.');
      const twTitle = document.querySelector('meta[property="twitter:title"]');
      if (twTitle) twTitle.setAttribute('content', 'Aldy Alfarisy | Aplikasi dan Website untuk Usaha');
      const twDesc = document.querySelector('meta[property="twitter:description"]');
      if (twDesc) twDesc.setAttribute('content', 'Saya bikin aplikasi dan website yang mengikuti cara kerja usaha Anda: kasir, pembukuan, booking, jadwal karyawan, sampai toko online. Ngobrol dulu, harga jelas sebelum bayar.');
    }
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