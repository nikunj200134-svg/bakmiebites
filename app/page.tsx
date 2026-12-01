import React from 'react';
import type { Metadata } from 'next';
import { AnnouncementBar } from '@/components/AnnouncementBar';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { TrustBadges } from '@/components/TrustBadges';
import { BrandStoryIntro } from '@/components/BrandStoryIntro';
import { ProductCarousel } from '@/components/ProductCarousel';
import { BetterForYou } from '@/components/BetterForYou';
import { FeatureSplit } from '@/components/FeatureSplit';
import { Testimonials } from '@/components/Testimonials';
import { CommunityGallery } from '@/components/CommunityGallery';
import { HomeContactCta } from '@/components/HomeContactCta';
import { Footer } from '@/components/Footer';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'BakmieBites | Small-Batch Gourmet Popcorn — Made With Care in India',
  description:
    'BakmieBites makes small-batch gourmet popcorn at home using whole-grain Non-GMO corn and pure sunflower oil with zero palm oil. Try Peri Peri, Tangy Tomato, and Cheese Burst popcorn.',
  path: '/',
  keywords: [
    'BakmieBites',
    'BakmieBites popcorn',
    'gourmet popcorn India',
    'buy healthy popcorn India',
    'no palm oil popcorn',
  ],
  image: '/images/hero/pexels-electra-studio-32883186-30925503.webp',
});

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--white)] flex flex-col justify-between selection:bg-[var(--yellow)] selection:text-[var(--ink)]">
      <AnnouncementBar />
      <Header />

      <main className="flex-1 space-y-12 md:space-y-16 lg:space-y-20">
        {/* 1. Premium Hero */}
        <Hero />

        {/* 2. Ingredient & Clean Label Highlights */}
        <TrustBadges />

        {/* 3. Brand Introduction & Philosophy ("A Little More Care in Every Kernel") */}
        <BrandStoryIntro />

        {/* 4. Featured Flavours Carousel */}
        <ProductCarousel />

        {/* 5. Ingredient Highlights & Benefits ("Better For You") */}
        <BetterForYou />

        {/* 6. Small Batch, Made at Home Storytelling */}
        <FeatureSplit />

        {/* 7. Customer Reviews */}
        <Testimonials />

        {/* 8. Community Gallery */}
        <CommunityGallery />

        {/* 9. Brand Promise & Contact CTA */}
        <HomeContactCta />
      </main>

      <Footer />
    </div>
  );
}
