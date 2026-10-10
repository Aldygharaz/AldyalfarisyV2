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
  let ogImage = 'https://www.aldyalfarisy.my.id/og/beranda.png';
  const canonicalUrl = `https://www.aldyalfarisy.my.id${url.replace(/\/+$/, '') || '/'}`;

  if (locale === 'en') {
    pageTitle = 'Aldy Alfarisy | Apps and Websites for Business';
    pageDesc =
      'I build apps and websites tailored to how your business actually runs: offline POS, accounting, bookings, staff scheduling, and e-commerce. Bandung, Indonesia.';
  }

  let hrefId = 'https://www.aldyalfarisy.my.id/';
  let hrefEn = 'https://www.aldyalfarisy.my.id/en';
  let hrefDefault = 'https://www.aldyalfarisy.my.id/';

  let jsonLdGraph: Record<string, unknown>[] = [
    {
      '@type': 'Person',
      name: 'Aldy Alfarisy',
      jobTitle: locale === 'en' ? 'Builder of apps and websites for businesses' : 'Pembuat aplikasi dan website untuk usaha',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Bandung',
        addressRegion: 'Jawa Barat',
        addressCountry: 'ID',
      },
      sameAs: [
        'https://www.linkedin.com/in/aldyalfarisy/',
        'https://www.youtube.com/channel/UCiIKlj45e1euRR1Y-wxMz1w',
      ],
    },
    {
      '@type': 'WebSite',
      name: 'Aldy Alfarisy | Sokara',
      url: 'https://www.aldyalfarisy.my.id/',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: locale === 'en' ? 'How long does it take to build a system?' : 'Berapa lama pengerjaan satu sistem?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: locale === 'en' ? 'Usually 2 to 4 weeks depending on your operational workflow complexity.' : 'Rata-rata 2 sampai 4 minggu tergantung kompleksitas alur usaha Anda.',
          },
        },
        {
          '@type': 'Question',
          name: locale === 'en' ? 'Can the system run without internet?' : 'Apakah sistem bisa jalan tanpa internet?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: locale === 'en' ? 'Yes. For cashiers and daily records, data commits locally first and syncs whenever connectivity returns.' : 'Bisa. Untuk kasir dan pencatatan harian, data disimpan di perangkat dulu lalu disinkronkan saat ada internet.',
          },
        },
      ],
    },
  ];

  let casePosterPreload = '';
  if (route.name === 'case-study') {
    const caseData = getCaseStudy(route.slug);
    if (caseData) {
      casePosterPreload = `<link rel="preload" as="image" href="${caseData.poster800 || caseData.poster}" type="image/webp" fetchpriority="high" />`;
      pageTitle = `${caseData.caseTitle[locale]} | Aldy Alfarisy`;
      pageDesc = caseData.summary[locale];
      ogImage = `https://www.aldyalfarisy.my.id/og/${caseData.slug}.png`;
      hrefId = `https://www.aldyalfarisy.my.id/contoh/${caseData.slug}`;
      hrefEn = `https://www.aldyalfarisy.my.id/en/contoh/${caseData.slug}`;
      hrefDefault = hrefId;

      jsonLdGraph = [
        {
          '@type': 'SoftwareApplication',
          name: caseData.title[locale],
          description: caseData.summary[locale],
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          url: caseData.link,
          author: {
            '@type': 'Person',
            name: 'Aldy Alfarisy',
          },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: locale === 'en' ? 'Home' : 'Beranda',
              item: 'https://www.aldyalfarisy.my.id/',
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: caseData.title[locale],
              item: canonicalUrl,
            },
          ],
        },
      ];
    }
  }

  const jsonLdString = JSON.stringify({ '@context': 'https://schema.org', '@graph': jsonLdGraph });

  const head = `
    <title>${pageTitle}</title>
    <meta name="description" content="${pageDesc}" />
    <meta name="theme-color" content="#0F1B2D" />
    <meta name="color-scheme" content="light" />
    <link rel="canonical" href="${canonicalUrl}" />
    <link rel="alternate" hreflang="id" href="${hrefId}" />
    <link rel="alternate" hreflang="en" href="${hrefEn}" />
    <link rel="alternate" hreflang="x-default" href="${hrefDefault}" />
    <meta property="og:title" content="${pageTitle}" />
    <meta property="og:description" content="${pageDesc}" />
    <meta property="og:image" content="${ogImage}" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="twitter:title" content="${pageTitle}" />
    <meta property="twitter:description" content="${pageDesc}" />
    <meta property="twitter:image" content="${ogImage}" />
    ${casePosterPreload}
    <script type="application/ld+json">${jsonLdString}</script>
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
