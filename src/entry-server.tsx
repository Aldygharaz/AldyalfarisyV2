import { renderToString } from 'react-dom/server';
import { ThemeProvider } from './context/ThemeContext';
import { LocaleProvider } from './context/LocaleContext';
import { ViewModeProvider } from './context/ViewModeContext';
import { SegmentProvider } from './context/SegmentContext';
import { OrderProvider } from './context/OrderContext';
import { RouterProvider, parsePath } from './lib/router';
import { getCaseStudy } from './lib/caseStudies';
import App from './App';
import CaseStudyPage from './pages/CaseStudyPage';
import NotFoundPage from './pages/NotFoundPage';

export interface RenderResult {
  html: string;
  head: string;
  title: string;
  lang: string;
}

export function render(url: string, forcedLocale?: 'id' | 'en'): RenderResult {
  const route = parsePath(url);
  const locale = forcedLocale || route.locale;

  let pageTitle = 'Aldy Alfarisy | Aplikasi dan Website untuk Usaha';
  let pageDesc =
    'Saya bikin aplikasi dan website yang mengikuti cara kerja usaha Anda: kasir, pembukuan, booking, jadwal karyawan, sampai toko online. Ngobrol dulu, harga jelas sebelum bayar.';
  let ogImage = 'https://www.aldyalfarisy.my.id/og-image.jpg';
  const canonicalUrl = `https://www.aldyalfarisy.my.id${url.replace(/\/+$/, '') || '/'}`;

  if (locale === 'en') {
    pageTitle = 'Aldy Alfarisy | Apps and Websites for Business';
    pageDesc =
      'I build apps and websites tailored to how your business actually runs: offline POS, accounting, bookings, staff scheduling, and e-commerce. Bandung, Indonesia.';
  }

  if (route.name === 'case-study') {
    const caseData = getCaseStudy(route.slug);
    if (caseData) {
      pageTitle = `${caseData.caseTitle[locale]} | Aldy Alfarisy`;
      pageDesc = caseData.summary[locale];
      ogImage = `https://www.aldyalfarisy.my.id/og/${caseData.slug}.png`;
    }
  }

  const head = `
    <title>${pageTitle}</title>
    <meta name="description" content="${pageDesc}" />
    <link rel="canonical" href="${canonicalUrl}" />
    <meta property="og:title" content="${pageTitle}" />
    <meta property="og:description" content="${pageDesc}" />
    <meta property="og:image" content="${ogImage}" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="twitter:title" content="${pageTitle}" />
    <meta property="twitter:description" content="${pageDesc}" />
    <meta property="twitter:image" content="${ogImage}" />
  `.trim();

  let body = '';
  try {
    body = renderToString(
      <ThemeProvider attribute="class" forcedTheme="light" enableSystem={false}>
        <RouterProvider initialPath={url}>
          <LocaleProvider initialLocale={locale} routeLocale={locale}>
            <ViewModeProvider>
              <SegmentProvider>
                <OrderProvider>
                  {route.name === 'case-study' ? (
                    <CaseStudyPage slug={route.slug} locale={locale} />
                  ) : route.name === 'not-found' ? (
                    <NotFoundPage locale={locale} />
                  ) : (
                    <App />
                  )}
                </OrderProvider>
              </SegmentProvider>
            </ViewModeProvider>
          </LocaleProvider>
        </RouterProvider>
      </ThemeProvider>
    );
  } catch (err) {
    console.error('SSR renderToString error for url:', url, err);
    body = '';
  }

  return {
    html: body,
    head,
    title: pageTitle,
    lang: locale,
  };
}
