import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { useLocale } from '../context/LocaleContext';
import { useSegment } from '../context/SegmentContext';
import { track } from '../lib/analytics';
import { TombolWA } from '../ui/TombolWA';
import { useTataLetak } from '../hooks/useTataLetak';

/**
 * Bilah bawah WhatsApp melayang khusus HP dan tablet (Putaran 9 A1).
 * Setinggi 56px berisi "Tanya di WhatsApp" dengan padding aman pada body.
 * Muncul setelah hero, sembunyi saat bagian Mulai atau footer terlihat.
 */
export default function FloatingWhatsApp() {
  const { locale } = useLocale();
  const { segment } = useSegment();
  const tataLetak = useTataLetak();
  const [pastHero, setPastHero] = useState(false);
  const [inMulaiSection, setInMulaiSection] = useState(false);
  const [overlayOpen, setOverlayOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setPastHero(window.scrollY > 480);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Sembunyikan saat section Mulai atau footer terlihat (V39: hapus #work dari daftar sembunyi)
  useEffect(() => {
    const HIDE_WHEN_VISIBLE = ['#pesan', 'footer'];
    const seen = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.intersectionRatio > 0.15) {
            seen.add(entry.target);
          } else {
            seen.delete(entry.target);
          }
        });
        setInMulaiSection(seen.size > 0);
      },
      { threshold: [0, 0.15, 0.3] }
    );

    let timer: number | undefined;
    const attach = () => {
      const els = HIDE_WHEN_VISIBLE.map((s) => document.querySelector(s)).filter(Boolean) as Element[];
      if (els.length > 0) {
        els.forEach((el) => observer.observe(el));
      } else {
        timer = window.setTimeout(attach, 400);
      }
    };
    attach();

    return () => {
      if (timer) window.clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  // Deteksi sheet menu HP atau drawer cerita terbuka
  useEffect(() => {
    const checkOverlay = () => {
      const hasOverlay =
        document.body.style.overflow === 'hidden' ||
        document.body.hasAttribute('data-overlay-open') ||
        document.body.classList.contains('menu-open') ||
        document.body.classList.contains('drawer-open');
      setOverlayOpen(hasOverlay);
    };

    checkOverlay();
    const observer = new MutationObserver(checkOverlay);
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ['style', 'class', 'data-overlay-open'],
    });

    return () => observer.disconnect();
  }, []);

  const visible = tataLetak !== 'desktop' && pastHero && !inMulaiSection && !overlayOpen;

  // Sinkronkan padding-bottom body dengan visibilitas bilah melayang (V39)
  useEffect(() => {
    if (visible) {
      document.body.classList.add('has-floating-wa');
    } else {
      document.body.classList.remove('has-floating-wa');
    }
    return () => {
      document.body.classList.remove('has-floating-wa');
    };
  }, [visible]);

  if (tataLetak === 'desktop' || !visible) return null;

  const label = locale === 'en' ? 'Ask on WhatsApp' : 'Tanya di WhatsApp';

  return (
    <div data-bilah-wa className={`floating-wa ${visible ? 'is-visible' : ''}`}>
      <TombolWA
        asLink
        sumber="floating"
        ariaLabel={label}
        onClick={() => track('wa_click', { location: 'floating', segment: segment ?? 'none' })}
      >
        <MessageCircle size={20} aria-hidden="true" />
        <span>{label}</span>
      </TombolWA>
    </div>
  );
}
