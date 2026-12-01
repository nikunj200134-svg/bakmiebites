import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { AnnouncementBar } from '@/components/AnnouncementBar';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ProductHero } from '@/components/pdp/ProductHero';
import { InsideThePopcorn } from '@/components/pdp/InsideThePopcorn';
import { TastesFeelsDoes } from '@/components/pdp/TastesFeelsDoes';
import { RelatedCarousel } from '@/components/pdp/RelatedCarousel';
import { PRODUCTS, getProductBySlug } from '@/lib/tokens';
import { BRAND_NAME, SITE_URL } from '@/config/site';
import { buildPageMetadata } from '@/lib/seo';

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return {
      title: `Flavour Not Found | ${BRAND_NAME}`,
    };
  }

  return buildPageMetadata({
    title: `${product.flavour} Gourmet Popcorn | ${BRAND_NAME}`,
    description: `${product.description} Popped in edible sunflower oil with natural fibre and zero palm oil.`,
    path: `/products/${product.slug}`,
    keywords: [
      `${product.flavour} popcorn`,
      `BakmieBites ${product.flavour}`,
      'no palm oil popcorn India',
    ],
    image: product.image,
  });
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  // Brand showcase JSON-LD structured data (Product + BreadcrumbList)
  const jsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product',
        name: `${product.name} - ${product.flavour}`,
        image: `${SITE_URL}${product.image}`,
        description: product.description,
        url: `${SITE_URL}/products/${product.slug}`,
        brand: {
          '@type': 'Brand',
          name: BRAND_NAME,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Our Flavours',
            item: `${SITE_URL}/flavours`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: product.flavour,
            item: `${SITE_URL}/products/${product.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[var(--white)] flex flex-col justify-between selection:bg-[var(--yellow)] selection:text-[var(--ink)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. Announcement Bar */}
      <AnnouncementBar />

      {/* 2. Sticky Header */}
      <Header />

      <main className="flex-1 pb-16">
        {/* A. Top Container: Gallery + New Info Box */}
        <ProductHero product={product} />

        {/* B. Trust Row: Character Signboard + Badges */}
        <InsideThePopcorn />

        {/* C. Tastes / Feels / Does Split Section */}
        <TastesFeelsDoes product={product} />

        {/* D. You May Also Like Carousel */}
        <RelatedCarousel currentSlug={product.slug} accentTint={product.accentTint} />
      </main>

      {/* 11. Footer */}
      <Footer />
    </div>
  );
}
