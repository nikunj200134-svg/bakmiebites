import type { Metadata, Viewport } from 'next';
import { Lilita_One, Cabin } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/Providers';
import {
  BRAND_NAME,
  BRAND_PHILOSOPHY,
  CONTACT_EMAIL,
  DISPLAY_PHONE,
  INSTAGRAM_URL,
  SITE_URL,
} from '@/config/site';
import { DEFAULT_KEYWORDS } from '@/lib/seo';

const lilita = Lilita_One({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-display-font',
  display: 'swap',
});

const cabin = Cabin({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-body-font',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: BRAND_NAME,
  title: {
    default: `${BRAND_NAME} | Small-Batch Gourmet Popcorn — Peri Peri, Tangy Tomato & Cheese Burst`,
    template: `%s`,
  },
  description:
    'BakmieBites crafts small-batch gourmet popcorn at home in India using whole-grain Non-GMO corn, edible sunflower oil, and zero palm oil. Explore Peri Peri, Tangy Tomato & Cheese Burst.',
  keywords: DEFAULT_KEYWORDS,
  authors: [{ name: BRAND_NAME, url: SITE_URL }],
  creator: BRAND_NAME,
  publisher: BRAND_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'CjlydoJrPO-IzzqzYRkWbcP7hvgnl_VcNg0LSj0oS1o',
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: BRAND_NAME,
        alternateName: ['Bakmie Bites', 'BakmieBite', 'BakmieBites Gourmet Popcorn'],
        description: `${BRAND_NAME} gourmet popcorn — ${BRAND_PHILOSOPHY}`,
        inLanguage: 'en-IN',
      },
      {
        '@type': ['Organization', 'LocalBusiness'],
        '@id': `${SITE_URL}/#organization`,
        name: BRAND_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/favicon.svg`,
        image: `${SITE_URL}/images/products/peri-peri-pack-front.webp`,
        email: CONTACT_EMAIL,
        telephone: DISPLAY_PHONE,
        sameAs: [INSTAGRAM_URL],
        address: {
          '@type': 'PostalAddress',
          streetAddress: '4th Floor, House No. 525/22A, Shivji Park, Street No. 10',
          addressLocality: 'Gurugram',
          addressRegion: 'Haryana',
          postalCode: '122001',
          addressCountry: 'IN',
        },
        description:
          'Small-batch Indian gourmet popcorn brand crafting Peri Peri, Tangy Tomato, and Cheese Burst flavours with whole-grain Non-GMO corn and edible sunflower oil. Zero palm oil.',
      },
    ],
  };

  return (
    <html lang="en-IN" className={`${lilita.variable} ${cabin.variable}`}>
      <body className="antialiased selection:bg-[var(--yellow)] selection:text-[var(--ink)]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
