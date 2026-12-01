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

export const metadata: Metadata = {
  title: 'BakmieBites | Small-Batch Gourmet Popcorn Crafted With Care',
  description:
    'Discover BakmieBites gourmet popcorn—Peri Peri, Tangy Tomato, and Cheese Burst. Made at home in small batches with 100% whole-grain corn, pure sunflower oil, and zero palm oil.',
};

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
