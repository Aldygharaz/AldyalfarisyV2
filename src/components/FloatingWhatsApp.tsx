import { useEffect, useState } from 'react';
import { useLocale } from '../context/LocaleContext';
import { useSegment } from '../context/SegmentContext';
import { content } from '../locales/content';
import { buildWaUrl } from '../lib/whatsapp';
import { track } from '../lib/analytics';

/**
 * Tombol WhatsApp melayang khusus HP (< 1024px).
 * Berbentuk lingkaran 56px ikon saja (aria-label).
 * Muncul setelah hero, hilang saat section Mulai terlihat,
 * serta tidak muncul saat lembar menu atau drawer cerita terbuka.
 */
export default function FloatingWhatsApp() {
  const { locale } = useLocale();
  const { segment } = useSegment();
  const [pastHero, setPastHero] = useState(false);
  const [inMulaiSection, setInMulaiSection] = useState(false);
  const [overlayOpen, setOverlayOpen] = useState(false);
  const [nearInteractive, setNearInteractive] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setPastHero(window.scrollY > 480);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Periksa apakah tombol interaktif lain berada di zona kanan bawah layar (mencegah tumpang tindih)
  useEffect(() => {
    const checkProximity = () => {
      const bottomZone = window.innerHeight - 85;
      const rightZone = window.innerWidth - 85;
      const targets = document.querySelectorAll<HTMLElement>(
        'a, button, input, select, [role="button"], h2, h3, p, li'
      );
      let overlap = false;
      for (const el of targets) {
        if (el.classList.contains('floating-wa') || el.closest('.floating-wa') || el.closest('header')) continue;
        const rect = el.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) continue;
        if (
          rect.top <= window.innerHeight &&
          rect.bottom >= bottomZone &&
          rect.right >= rightZone &&
          rect.left <= window.innerWidth
        ) {
          overlap = true;
          break;
        }
      }
      setNearInteractive(overlap);
    };

    window.addEventListener('scroll', checkProximity, { passive: true });
    window.addEventListener('resize', checkProximity, { passive: true });
    checkProximity();

    return () => {
      window.removeEventListener('scroll', checkProximity);
      window.removeEventListener('resize', checkProximity);
    };
  }, []);

  // Sembunyikan saat section tertentu terlihat (Lampiran B6: #work, #pesan, footer)
  useEffect(() => {
    const HIDE_WHEN_VISIBLE = ['#work', '#pesan', 'footer'];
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

  const visible = pastHero && !inMulaiSection && !overlayOpen && !nearInteractive;
  const label = content[locale].floatingWa.label;

  return (
    <a
      href={buildWaUrl(locale, segment)}
      target="_blank"
      rel="noopener noreferrer"
      className={`floating-wa ${visible ? 'is-visible' : ''}`}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      aria-label={label}
      onClick={() => track('wa_click', { location: 'floating', segment: segment ?? 'none' })}
    >
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
      </svg>
    </a>
  );
}
