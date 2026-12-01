import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { AnnouncementBar } from '@/components/AnnouncementBar';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { BRAND_PHILOSOPHY } from '@/config/site';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Made With Care | Small-Batch Popcorn Made at Home — BakmieBites',
  description:
    'Follow the BakmieBites small-batch popcorn process from Non-GMO whole-grain corn to pure sunflower oil popping, hand-tossed seasoning, and fresh packaging.',
  path: '/made-with-care',
  keywords: ['Small batch popcorn India', 'homemade gourmet popcorn', 'BakmieBites craft process'],
  image: '/images/lifestyle/corn-cobs-harvest.webp',
});

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'CAREFULLY SELECTED WHOLE-GRAIN CORN',
    subtitle: 'Harvest & Kernel Sorting',
    description:
      'Every batch begins with non-GMO butterfly corn kernels chosen for ideal moisture balance. We hand-inspect grain quality so kernels pop big, tender, and deeply crunchy without stubborn hulls.',
    image: '/images/lifestyle/corn-cobs-harvest.webp',
    alt: 'Freshly harvested golden whole-grain corn kernels',
    accent: 'bg-[var(--yellow)]',
  },
  {
    step: '02',
    title: 'HOT POPPING IN PURE SUNFLOWER OIL',
    subtitle: 'Clean Kettle Craft',
    description:
      'We heat small kettles with pure refined sunflower oil—never palm oil or heavy hydrogenated fats. Controlled small-batch heat pops every kernel evenly into light, airy clouds.',
    image: '/images/lifestyle/popcorn-bowl-crunch.webp',
    alt: 'Freshly popped crisp gourmet popcorn kernels in pure sunflower oil',
    accent: 'bg-[var(--teal)]',
  },
  {
    step: '03',
    title: 'HAND-TOSSED SIGNATURE SEASONINGS',
    subtitle: 'Real Pantry Spices',
    description:
      'While the batch is still warm, we tumble the popped corn with our signature dry rubs—crushed Peri Peri chillies, sun-dried Tangy Tomato chaat spices, or velvety aged Cheese Burst.',
    image: '/images/lifestyle/crispy-snack-moment.webp',
    alt: 'Seasoned popcorn tossed in bold spices and herbs',
    accent: 'bg-[var(--orange-red)] text-white',
  },
  {
    step: '04',
    title: 'HOME-KITCHEN PREPARATION & TASTE CHECK',
    subtitle: 'Small-Batch Consistency',
    description:
      'Because we prepare BakmieBites at home in small quantities, every single batch is tasted for spice balance, crunchiness, and clean finish before moving to the packing table.',
    image: '/images/lifestyle/fresh-wholegrain-snack.webp',
    alt: 'Golden seasoned popcorn inspected fresh from the kitchen',
    accent: 'bg-[var(--green)] text-white',
  },
  {
    step: '05',
    title: 'AIRTIGHT FRESHNESS SEALED PACKAGING',
    subtitle: 'Locked-In Crunch',
    description:
      'Once cooled to crisp perfection, pouches are promptly sealed to protect flavour aroma and snap—ensuring every bag tastes just as crunchy as the moment it left our kitchen.',
    image: '/images/lifestyle/artisanal-lifestyle.webp',
    alt: 'Final BakmieBites popcorn ready for sharing',
    accent: 'bg-[var(--sky)]',
  },
];

export default function MadeWithCarePage() {
  return (
    <div className="min-h-screen bg-[var(--white)] flex flex-col justify-between selection:bg-[var(--yellow)] selection:text-[var(--ink)]">
      <AnnouncementBar />
      <Header />

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 md:px-8 py-10 md:py-16 space-y-12 md:space-y-16">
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
            <span className="text-[var(--ink)]">Made With Care</span>
          </nav>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-display text-xs uppercase tracking-wider text-[var(--ink)] hover:text-[var(--orange-red)] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Hero Headline Banner */}
        <section className="rounded-[32px] border-3 border-[var(--ink)] bg-[var(--yellow)] p-8 md:p-14 text-center shadow-sm">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[var(--white)] border-2 border-[var(--ink)] font-display text-xs md:text-sm uppercase tracking-wider text-[var(--ink)] mb-4">
            MADE WITH CARE · OUR CRAFT PROCESS
          </span>
          <h1 className="font-display text-[38px] sm:text-[52px] md:text-[68px] text-[var(--ink)] uppercase leading-[0.95] m-0 max-w-4xl mx-auto">
            SMALL BATCH. <span className="text-[var(--orange-red)]">MADE AT HOME.</span>
          </h1>
          <p className="font-body text-base md:text-xl text-[var(--ink)]/85 max-w-2xl mx-auto mt-5 leading-relaxed">
            Real flavour cannot be rushed in factory silos. Follow our 5-step kitchen journey from
            carefully selected whole-grain corn to crisp, bold pouches crafted with{' '}
            {BRAND_PHILOSOPHY}.
          </p>
        </section>

        {/* Visual Storytelling Journey */}
        <section aria-label="Small-batch preparation journey" className="space-y-8">
          {PROCESS_STEPS.map((item, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <div
                key={item.step}
                className="rounded-[28px] border-3 border-[var(--ink)] bg-[var(--white)] p-6 md:p-10 shadow-sm"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : ''}`}>
                    <div className="relative aspect-[16/11] rounded-[22px] border-3 border-[var(--ink)] overflow-hidden bg-[var(--yellow)]/20 shadow-xs">
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        priority={idx === 0}
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    </div>
                  </div>

                  <div className={`lg:col-span-6 space-y-4 ${isReversed ? 'lg:order-1' : ''}`}>
                    <div className="flex items-center gap-3">
                      <span
                        className={`px-4 py-1.5 rounded-full border-2 border-[var(--ink)] font-display text-sm uppercase ${item.accent}`}
                      >
                        STEP {item.step}
                      </span>
                      <span className="font-display text-xs uppercase tracking-widest text-[var(--ink)]/65">
                        {item.subtitle}
                      </span>
                    </div>

                    <h2 className="font-display text-[26px] md:text-[34px] text-[var(--ink)] uppercase leading-tight m-0">
                      {item.title}
                    </h2>

                    <p className="font-body text-base md:text-lg text-[var(--ink)]/85 leading-relaxed">
                      {item.description}
                    </p>

                    <div className="inline-flex items-center gap-2 text-xs font-display uppercase tracking-wider text-[var(--ink)]/75 pt-1">
                      <CheckCircle2 className="w-4 h-4 text-[var(--green)]" strokeWidth={2.5} />
                      <span>No Palm Oil • Zero Artificial Preservatives</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        {/* Bottom CTA */}
        <section className="rounded-[32px] border-3 border-[var(--ink)] bg-[var(--teal)] p-8 md:p-12 text-center shadow-sm">
          <h2 className="font-display text-[28px] md:text-[40px] text-[var(--ink)] uppercase leading-tight m-0">
            TASTE THE SMALL-BATCH DIFFERENCE
          </h2>
          <p className="font-body text-base md:text-lg text-[var(--ink)]/85 max-w-xl mx-auto mt-3">
            Ready to discover Peri Peri Crunch, Tangy Tomato, and Cheese Burst crafted from start to
            finish with genuine care?
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 mt-7">
            <Link
              href="/flavours"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[var(--ink)] text-white font-display text-base md:text-lg uppercase hover:bg-[var(--orange-red)] transition-all shadow-sm hover:scale-105 active:scale-95"
            >
              <span>EXPLORE OUR FLAVOURS</span>
              <ArrowRight className="w-5 h-5" strokeWidth={3} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full border-3 border-[var(--ink)] bg-[var(--yellow)] text-[var(--ink)] font-display text-base md:text-lg uppercase hover:bg-white transition-all shadow-sm hover:scale-105 active:scale-95"
            >
              <span>CONTACT US</span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
