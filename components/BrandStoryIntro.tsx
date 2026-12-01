import React from 'react';
import Link from 'next/link';
import { ArrowRight, HeartHandshake, Sparkles, Flame } from 'lucide-react';
import { BRAND_NAME, BRAND_PHILOSOPHY } from '@/config/site';

const PHILOSOPHY_PILLARS = [
  {
    icon: Sparkles,
    title: 'HONEST WHOLE GRAINS',
    text: 'Non-GMO butterfly corn kernels selected for crispness, light airy bite, and natural dietary fibre.',
    bg: 'bg-[var(--yellow)]',
  },
  {
    icon: Flame,
    title: 'REAL KITCHEN SPICES',
    text: 'Sun-dried chillies, garden herbs, tangy amchur, and aged cheddar—never artificial colours.',
    bg: 'bg-[var(--teal)]',
  },
  {
    icon: HeartHandshake,
    title: 'ZERO SHORTCUTS',
    text: 'Popped exclusively in pure refined sunflower oil. Strictly no palm oil, trans fats, or preservatives.',
    bg: 'bg-[var(--green)] text-white',
  },
];

export function BrandStoryIntro() {
  return (
    <section
      id="brand-philosophy"
      className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-10 py-4 md:py-8"
    >
      <div className="rounded-[32px] border-3 border-[var(--ink)] bg-[var(--white)] p-6 md:p-12 lg:p-14 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Brand Introduction & Philosophy */}
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[var(--yellow)] border-2 border-[var(--ink)] font-display text-xs md:text-sm uppercase tracking-wider text-[var(--ink)]">
              MEET {BRAND_NAME}
            </span>

            <h2 className="section-headline text-[var(--ink)] m-0 leading-[0.98]">
              <span className="block">{BRAND_PHILOSOPHY.split(' IN ')[0]}</span>
              <span className="block text-[var(--orange-red)]">
                IN {BRAND_PHILOSOPHY.split(' IN ')[1]}
              </span>
            </h2>

            <p className="font-body text-base md:text-lg text-[var(--ink)]/85 leading-relaxed">
              Unlike mass-produced snacks, {BRAND_NAME} popcorn is carefully prepared in small
              batches at home to ensure exceptional freshness, flavour, and crunch. Made from
              premium whole-grain NON-GMO corn and edible sunflower oil, each batch delivers
              wholesome goodness with no compromises.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[var(--ink)] text-white font-display text-base md:text-lg uppercase hover:bg-[var(--orange-red)] transition-all shadow-sm hover:scale-105 active:scale-95"
              >
                <span>READ ABOUT US</span>
                <ArrowRight className="w-4 h-4" strokeWidth={3} />
              </Link>

              <Link
                href="/ingredients"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-3 border-[var(--ink)] bg-[var(--yellow)] text-[var(--ink)] font-display text-base md:text-lg uppercase hover:bg-[var(--ink)] hover:text-white transition-all shadow-sm hover:scale-105 active:scale-95"
              >
                <span>OUR INGREDIENTS</span>
              </Link>
            </div>
          </div>

          {/* 3 Compact Philosophy Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 gap-4">
            {PHILOSOPHY_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="rounded-[22px] border-3 border-[var(--ink)] bg-[var(--white)] p-5 flex items-start gap-4 shadow-[4px_4px_0px_var(--ink)] hover:-translate-y-0.5 transition-transform"
                >
                  <div
                    className={`w-12 h-12 rounded-2xl border-2 border-[var(--ink)] flex items-center justify-center flex-shrink-0 ${pillar.bg}`}
                  >
                    <Icon className="w-6 h-6" strokeWidth={2.4} />
                  </div>
                  <div>
                    <h3 className="font-display text-lg md:text-xl text-[var(--ink)] uppercase leading-tight m-0">
                      {pillar.title}
                    </h3>
                    <p className="font-body text-sm md:text-base text-[var(--ink)]/80 mt-1 leading-snug">
                      {pillar.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
