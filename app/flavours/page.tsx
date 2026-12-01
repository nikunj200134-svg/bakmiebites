import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowUpRight, Check, Sparkles } from 'lucide-react';
import { AnnouncementBar } from '@/components/AnnouncementBar';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { PRODUCTS } from '@/data/products';
import { ProductCard } from '@/components/ui/ProductCard';
import { SITE_URL } from '@/config/site';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Our Popcorn Flavours | Peri Peri, Tangy Tomato & Cheese Burst — BakmieBites',
  description:
    'Explore BakmieBites gourmet popcorn flavours: Peri Peri Crunch, Tangy Tomato, Cheese Burst, and Variety 3-Pack. Whole-grain Non-GMO popcorn popped in sunflower oil.',
  path: '/flavours',
  keywords: [
    'BakmieBites flavours',
    'Peri Peri popcorn India',
    'Tangy Tomato popcorn',
    'Cheese Burst popcorn',
  ],
  image: '/images/products/peri-peri-pack-front.webp',
});

const CORE_FLAVOURS = PRODUCTS.filter((p) => p.slug !== 'variety-trio');
const VARIETY_PACK = PRODUCTS.find((p) => p.slug === 'variety-trio');

export default function AllFlavoursPage() {
  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'BakmieBites Gourmet Popcorn Flavours',
    itemListElement: PRODUCTS.map((p, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: `${p.name} — ${p.flavour}`,
      url: `${SITE_URL}/products/${p.slug}`,
      image: `${SITE_URL}${p.image}`,
    })),
  };

  return (
    <div className="min-h-screen bg-[var(--white)] flex flex-col justify-between selection:bg-[var(--yellow)] selection:text-[var(--ink)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <AnnouncementBar />
      <Header />

      <main className="flex-1 max-w-[1440px] mx-auto px-4 md:px-8 lg:px-10 py-10 md:py-16 w-full space-y-12 md:space-y-16">
        {/* Breadcrumb & Back Link */}
        <div className="flex items-center justify-between">
          <nav
            aria-label="Breadcrumb"
            className="text-xs md:text-sm font-display uppercase tracking-wider text-[var(--ink)]/60"
          >
            <Link href="/" className="hover:text-[var(--orange-red)]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[var(--ink)]">Our Flavours</span>
          </nav>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-display text-xs uppercase tracking-wider text-[var(--ink)] hover:text-[var(--orange-red)] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Page Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[var(--yellow)] border-2 border-[var(--ink)] font-display text-xs uppercase tracking-wider text-[var(--ink)] mb-3">
            Handcrafted Small-Batch Lineup
          </span>
          <h1 className="section-headline text-[var(--ink)] m-0">OUR SIGNATURE FLAVOURS</h1>
          <p className="font-body text-base md:text-lg text-[var(--ink)]/80 mt-4">
            Every pouch is popped hot in pure refined sunflower oil and seasoned warm with real
            spices—100% whole grain, natural protein, and strictly zero palm oil.
          </p>
        </div>

        {/* Dedicated Premium Showcase for Peri Peri, Tangy Tomato, Cheese Burst */}
        <div className="space-y-10">
          {CORE_FLAVOURS.map((prod, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <article
                key={prod.id}
                className="rounded-[32px] border-3 border-[var(--ink)] overflow-hidden shadow-sm"
                style={{ backgroundColor: prod.accentTint }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
                  {/* Product Visual Column */}
                  <div
                    className={`lg:col-span-5 relative p-8 md:p-10 flex items-center justify-center min-h-[340px] md:min-h-[420px] border-b-3 lg:border-b-0 ${
                      isEven
                        ? 'lg:order-2 lg:border-l-3 border-[var(--ink)]'
                        : 'lg:border-r-3 border-[var(--ink)]'
                    }`}
                    style={{ backgroundColor: prod.bgColor }}
                  >
                    <svg
                      className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
                      viewBox="0 0 300 300"
                      fill="none"
                    >
                      <circle cx="150" cy="150" r="55" stroke="white" strokeWidth="8" />
                      <circle cx="150" cy="150" r="105" stroke="white" strokeWidth="8" />
                      <circle cx="150" cy="150" r="155" stroke="white" strokeWidth="8" />
                    </svg>

                    <div className="absolute top-5 left-5 z-20">
                      <span className="px-3.5 py-1.5 rounded-full bg-[var(--ink)] text-white font-display text-xs uppercase tracking-wider shadow-xs">
                        {prod.tag}
                      </span>
                    </div>

                    <div
                      className={`relative z-10 w-full max-w-[300px] aspect-[4/5] rounded-[24px] border-3 border-[var(--ink)] overflow-hidden shadow-lg ${
                        prod.image.includes('pack-') ? 'bg-[#F5DFB5]' : 'bg-white'
                      }`}
                    >
                      <Image
                        src={prod.image}
                        alt={`${prod.name} — ${prod.flavour}`}
                        fill
                        priority={idx === 0}
                        className={
                          prod.image.includes('pack-') ? 'object-contain p-2' : 'object-cover'
                        }
                        sizes="(max-width: 1024px) 90vw, 35vw"
                      />
                    </div>
                  </div>

                  {/* Details Column */}
                  <div
                    className={`lg:col-span-7 p-6 sm:p-8 md:p-12 space-y-5 ${
                      isEven ? 'lg:order-1' : ''
                    }`}
                  >
                    <div>
                      <span className="font-display text-xs uppercase tracking-widest text-[var(--ink)]/65">
                        {prod.name}
                      </span>
                      <h2 className="font-display text-[32px] sm:text-[42px] md:text-[48px] text-[var(--ink)] uppercase leading-[0.98] m-0 mt-1">
                        {prod.flavour}
                      </h2>
                      <p className="font-display text-base md:text-lg text-[var(--orange-red)] uppercase mt-2">
                        {prod.tagline}
                      </p>
                    </div>

                    <p className="font-body text-base md:text-lg text-[var(--ink)]/85 leading-relaxed">
                      {prod.description}
                    </p>

                    {/* Highlights */}
                    <div className="flex flex-wrap gap-2.5">
                      {prod.highlights.map((chip, cIdx) => (
                        <span
                          key={cIdx}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border-2 border-[var(--ink)] bg-white text-[var(--ink)] font-display text-xs uppercase shadow-xs"
                        >
                          <Check className="w-3.5 h-3.5 text-[var(--green)]" strokeWidth={3} />
                          <span>{chip}</span>
                        </span>
                      ))}
                    </div>

                    {/* Clean Quality Snapshot (Qualitative Only) */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                      {prod.nutritionProfile.slice(0, 3).map((n, nIdx) => (
                        <div
                          key={nIdx}
                          className="rounded-2xl border-2 border-[var(--ink)] bg-white p-3 text-center"
                        >
                          <span className="block font-display text-xs md:text-sm text-[var(--ink)] uppercase">
                            {n.value}
                          </span>
                          <span className="block font-body text-[11px] md:text-xs text-[var(--ink)]/70 mt-0.5">
                            {n.label}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* CTAs */}
                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      <Link
                        href={`/products/${prod.slug}`}
                        className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[var(--ink)] text-white font-display text-sm md:text-base uppercase hover:bg-[var(--orange-red)] transition-all shadow-sm hover:scale-105 active:scale-95"
                      >
                        <span>VIEW FLAVOUR DETAILS &amp; GALLERY</span>
                        <ArrowUpRight className="w-4 h-4" strokeWidth={3} />
                      </Link>

                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border-3 border-[var(--ink)] bg-[var(--yellow)] text-[var(--ink)] font-display text-sm md:text-base uppercase hover:bg-white transition-all shadow-xs"
                      >
                        <span>ENQUIRE ABOUT THIS FLAVOUR</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Variety 3-Pack Trio Highlight */}
        {VARIETY_PACK && (
          <section className="rounded-[32px] border-3 border-[var(--ink)] bg-[var(--yellow)] p-6 md:p-12 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border-2 border-[var(--ink)] font-display text-xs uppercase text-[var(--ink)]">
                  <Sparkles className="w-3.5 h-3.5 text-[var(--orange-red)]" />
                  <span>CAN&apos;T PICK JUST ONE?</span>
                </div>
                <h2 className="section-headline text-[var(--ink)] m-0">THE VARIETY 3-PACK</h2>
                <p className="font-body text-base md:text-lg text-[var(--ink)]/85 leading-relaxed">
                  {VARIETY_PACK.description} Ideal for movie nights, road trips, and discovering
                  your personal house favourite across Peri Peri, Tangy Tomato, and Cheese Burst.
                </p>
                <div className="pt-2">
                  <Link
                    href={`/products/${VARIETY_PACK.slug}`}
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[var(--ink)] text-white font-display text-base uppercase hover:bg-[var(--orange-red)] transition-all shadow-sm"
                  >
                    <span>EXPLORE VARIETY TRIO</span>
                    <ArrowUpRight className="w-4 h-4" strokeWidth={3} />
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-5 max-w-[360px] mx-auto w-full">
                <ProductCard product={VARIETY_PACK} className="h-[440px]" />
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
