import { renderToString } from 'react-dom/server';
import { metaHalaman } from './lib/metaHalaman';
import { content } from './locales/content';
import { ThemeProvider } from './context/ThemeContext';
import { LocaleProvider } from './context/LocaleContext';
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

// sama dengan daftar di src/sections/FAQ.tsx
const FAQ_TERATAS = ['biaya', 'harga-tidak-ditulis', 'lama', 'bermasalah', 'data'];
function faqTeratas(locale: 'id' | 'en') {
  const semua = content[locale].faq.groups.flatMap((g) => g.items as ReadonlyArray<{ id?: string; q: string; a: string }>);
  return FAQ_TERATAS.map((id) => semua.find((it) => it.id === id)).filter((it): it is { id?: string; q: string; a: string } => !!it);
}

const escHtml = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function render(url: string, forcedLocale?: 'id' | 'en'): RenderResult {
  const route = parsePath(url);
  const locale = forcedLocale || route.locale;

  // putaran 18: judul, deskripsi, dan gambar pratinjau dari satu sumber (src/lib/metaHalaman.ts)
  const meta = metaHalaman({ ...route, locale });
  const pageTitle = escHtml(meta.title);
  const pageDesc = escHtml(meta.desc);
  const ogImage = meta.ogImage;
  const canonicalUrl = `https://www.aldyalfarisy.my.id${url.replace(/\/+$/, '') || '/'}`;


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
    // putaran 18: diambil dari pertanyaan yang benar-benar tampil di bagian FAQ (5 teratas),
    // supaya isi untuk Google sama dengan isi halaman. Dulu jawabannya berbeda (2 sampai 4 minggu).
    {
      '@type': 'FAQPage',
      mainEntity: faqTeratas(locale).map((it) => ({
        '@type': 'Question',
        name: it.q,
        acceptedAnswer: { '@type': 'Answer', text: it.a },
      })),
    },
  ];

  if (route.name === 'case-study') {
    const caseData = getCaseStudy(route.slug);
    if (caseData) {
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
    <script type="application/ld+json">${jsonLdString}</script>
  `.trim();

  let body = '';
  try {
    body = renderToString(
      <ThemeProvider attribute="class" forcedTheme="light" enableSystem={false}>
        <RouterProvider initialPath={url}>
          <LocaleProvider initialLocale={locale} routeLocale={locale}>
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
