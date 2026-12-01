import type { Metadata } from 'next';
import { BRAND_NAME, SITE_URL } from '@/config/site';

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
}

export const DEFAULT_KEYWORDS: string[] = [
  'BakmieBites',
  'Bakmie Bites',
  'gourmet popcorn',
  'popcorn India',
  'small batch popcorn',
  'no palm oil popcorn',
  'peri peri popcorn',
  'tangy tomato popcorn',
  'cheese burst popcorn',
  'whole grain popcorn',
  'sunflower oil popcorn',
  'non-GMO popcorn',
  'healthy popcorn snack',
  'artisanal popcorn Gurugram',
];

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  image = '/images/products/peri-peri-pack-front.webp',
}: PageMetadataOptions): Metadata {
  const canonicalUrl = path === '/' ? SITE_URL : `${SITE_URL}${path}`;
  const mergedKeywords = Array.from(new Set([...keywords, ...DEFAULT_KEYWORDS]));

  return {
    title,
    description,
    keywords: mergedKeywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      url: canonicalUrl,
      siteName: BRAND_NAME,
      title,
      description,
      images: [
        {
          url: image,
          width: 512,
          height: 1024,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}
