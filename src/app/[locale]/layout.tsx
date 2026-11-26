/**
 * Root layout for the [locale] route segment.
 * Sets up:
 *  - HTML lang attribute (for correct font rendering and accessibility)
 *  - Google Fonts: Inter (Latin) + Noto Sans Ethiopic (Amharic)
 *  - next-intl message provider
 *  - Theme (light/dark) via data-theme attribute
 *  - JSON-LD structured data for LocalBusiness (SEO)
 *  - Open Graph and hreflang meta tags
 */
import type { Metadata } from 'next';
import { Inter, Noto_Sans_Ethiopic } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { ThemeProvider } from '@/components/ThemeProvider';
import '../globals.css';

// Latin font — Inter for clean modern look
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

// Ethiopic font — Noto Sans Ethiopic for correct Amharic rendering
const notoSansEthiopic = Noto_Sans_Ethiopic({
  subsets: ['ethiopic'],
  variable: '--font-ethiopic',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

// LocalBusiness JSON-LD structured data for Google search
const localBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Kora Digital',
  description: 'Web design, app development, and Google Business optimization for businesses in Ethiopia.',
  url: 'https://koradigital.et',
  logo: 'https://koradigital.et/logo.svg',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '[PLACEHOLDER — add street address]',
    addressLocality: 'Addis Ababa',
    addressRegion: 'Addis Ababa City Administration',
    addressCountry: 'ET',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 9.0222, // Addis Ababa approximate center
    longitude: 38.7468,
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+251900000000', // [PLACEHOLDER — replace with real number]
    contactType: 'customer service',
  },
  openingHours: 'Mo-Sa 09:00-18:00',
  sameAs: [
    'https://t.me/koradigital', // [PLACEHOLDER]
    'https://instagram.com/koradigital', // [PLACEHOLDER]
    'https://linkedin.com/company/koradigital', // [PLACEHOLDER]
  ],
};

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'hero' });

  return {
    title: {
      default: 'Kora Digital — Web Design, Apps & Google Presence | Addis Ababa',
      template: '%s | Kora Digital',
    },
    description: t('subtitle'),
    keywords: ['web design Ethiopia', 'app development Addis Ababa', 'Google Business Profile Ethiopia', 'digital agency Ethiopia', 'ኮራ ዲጂታል'],
    authors: [{ name: 'Kora Digital' }],
    openGraph: {
      type: 'website',
      locale: locale === 'am' ? 'am_ET' : 'en_US',
      url: 'https://koradigital.et',
      siteName: 'Kora Digital',
      title: 'Kora Digital — Digital Agency for Ethiopian Businesses',
      description: t('subtitle'),
      images: [
        {
          url: 'https://koradigital.et/og-image.jpg', // [PLACEHOLDER — create OG image]
          width: 1200,
          height: 630,
          alt: 'Kora Digital',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Kora Digital',
      description: t('subtitle'),
    },
    alternates: {
      canonical: `https://koradigital.et/${locale === 'en' ? '' : locale}`,
      languages: {
        en: 'https://koradigital.et/',
        am: 'https://koradigital.et/am',
      },
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  // Validate locale — 404 for unknown locales
  if (!routing.locales.includes(locale as 'en' | 'am')) {
    notFound();
  }

  // Load messages for the current locale
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      data-theme="light"
      suppressHydrationWarning
      className={`${inter.variable} ${notoSansEthiopic.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          <NextIntlClientProvider messages={messages}>
            {children}
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
