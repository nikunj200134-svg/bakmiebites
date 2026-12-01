import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, Heart, Sparkles, Flame, ShieldCheck } from 'lucide-react';
import { AnnouncementBar } from '@/components/AnnouncementBar';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { BRAND_NAME, BRAND_PHILOSOPHY } from '@/config/site';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'About BakmieBites | Our Popcorn Story & Philosophy',
  description:
    'Learn why BakmieBites started crafting small-batch gourmet popcorn at home in Gurugram with Non-GMO whole-grain corn, edible sunflower oil, and zero palm oil.',
  path: '/about',
  keywords: ['About BakmieBites', 'BakmieBites Gurugram', 'A Little More Care in Every Kernel'],
  image: '/images/lifestyle/fresh-popcorn-enjoyment.webp',
});

const APPROACH_PILLARS = [
  {
    icon: Sparkles,
    title: 'UNCOMPROMISED CORN KERNELS',
    description:
      'We source non-GMO, 100% whole-grain butterfly kernels that pop open wide and crisp, giving every seasoning nook a generous hold.',
    bg: 'bg-[var(--yellow)]',
  },
  {
    icon: ShieldCheck,
    title: 'PURE REFINED SUNFLOWER OIL',
    description:
      'While industrial brands cut costs with cheap palm oil, we pop exclusively in pure refined sunflower oil for a clean, weightless crunch.',
    bg: 'bg-[var(--teal)]',
  },
  {
    icon: Flame,
    title: 'KITCHEN-CRAFTED FLAVOURS',
    description:
      'Every seasoning blend—from crushed bird’s eye chilli to sun-ripened tomato and cheddar—is mixed in small runs with zero synthetic dyes.',
    bg: 'bg-[var(--green)] text-white',
  },
];

export default function AboutPage() {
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
            <span className="text-[var(--ink)]">About Us</span>
          </nav>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-display text-xs uppercase tracking-wider text-[var(--ink)] hover:text-[var(--orange-red)] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Hero Story Card */}
        <section className="rounded-[32px] border-3 border-[var(--ink)] bg-[var(--yellow)] p-8 md:p-14 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[var(--white)] border-2 border-[var(--ink)] font-display text-xs md:text-sm uppercase tracking-wider text-[var(--ink)]">
                OUR BRAND STORY
              </span>
              <h1 className="font-display text-[36px] sm:text-[48px] md:text-[60px] text-[var(--ink)] uppercase leading-[0.98] m-0">
                WHY WE STARTED {BRAND_NAME}
              </h1>
              <p className="font-body text-base md:text-lg text-[var(--ink)]/85 leading-relaxed">
                Unlike mass-produced snacks, {BRAND_NAME} popcorn is carefully prepared in small
                batches at home to ensure exceptional freshness, flavour, and crunch. Made from
                premium whole-grain NON-GMO corn, each batch delivers wholesome goodness with no
                compromises.
              </p>
              <p className="font-body text-base md:text-lg text-[var(--ink)]/85 leading-relaxed">
                Popped exclusively in edible sunflower oil with zero palm oil and zero trans fats,
                every pouch reflects our commitment to a little more care in every kernel.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] rounded-[24px] border-3 border-[var(--ink)] overflow-hidden bg-white shadow-md">
                <Image
                  src="/images/lifestyle/fresh-popcorn-enjoyment.webp"
                  alt="Small batch handcrafted BakmieBites popcorn enjoyment"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Philosophy Banner */}
        <section className="rounded-[32px] border-3 border-[var(--ink)] bg-[var(--orange-red)] p-8 md:p-14 text-center shadow-sm">
          <div className="w-16 h-16 rounded-full bg-[var(--yellow)] border-3 border-[var(--ink)] flex items-center justify-center mx-auto mb-5 shadow-xs">
            <Heart className="w-8 h-8 text-[var(--ink)]" strokeWidth={2.5} />
          </div>
          <span className="inline-block px-4 py-1 rounded-full bg-white border-2 border-[var(--ink)] font-display text-xs uppercase tracking-wider text-[var(--ink)] mb-4">
            OUR PHILOSOPHY
          </span>
          <h2 className="section-headline text-white drop-shadow-[3px_3px_0px_var(--ink)] m-0 max-w-4xl mx-auto">
            “{BRAND_PHILOSOPHY}.”
          </h2>
          <p className="font-body text-base md:text-xl text-white/95 max-w-2xl mx-auto mt-5 leading-relaxed">
            That single belief guides every decision we make—from choosing cleaner sunflower oil and
            real pantry spices to inspecting batches by hand before any pouch is sealed.
          </p>
        </section>

        {/* Our Approach to Gourmet Popcorn */}
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="section-headline text-[var(--ink)] m-0">
              OUR APPROACH TO GOURMET POPCORN
            </h2>
            <p className="font-body text-base md:text-lg text-[var(--ink)]/80 mt-3">
              Great popcorn doesn&apos;t need chemical shortcuts—it needs honest grain, clean oil,
              and thoughtful spice ratios.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {APPROACH_PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="rounded-[28px] border-3 border-[var(--ink)] bg-[var(--white)] p-7 shadow-[4px_4px_0px_var(--ink)] flex flex-col gap-4"
                >
                  <div
                    className={`w-14 h-14 rounded-2xl border-2 border-[var(--ink)] flex items-center justify-center ${item.bg}`}
                  >
                    <Icon className="w-7 h-7" strokeWidth={2.4} />
                  </div>
                  <h3 className="font-display text-xl md:text-2xl text-[var(--ink)] uppercase m-0">
                    {item.title}
                  </h3>
                  <p className="font-body text-sm md:text-base text-[var(--ink)]/80 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Small-Batch Home-Based Preparation Story */}
        <section className="rounded-[32px] border-3 border-[var(--ink)] bg-[var(--white)] p-8 md:p-12 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="relative aspect-[4/3] rounded-[24px] border-3 border-[var(--ink)] overflow-hidden bg-[var(--yellow)] shadow-sm">
                <Image
                  src="/images/lifestyle/artisanal-lifestyle.webp"
                  alt="Artisanal small-batch home kitchen popcorn preparation"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2 space-y-4">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[var(--teal)] border-2 border-[var(--ink)] font-display text-xs uppercase tracking-wider text-[var(--ink)]">
                HOME-CRAFTED PRECISION
              </span>
              <h2 className="section-headline text-[var(--ink)] m-0">SMALL BATCH. MADE AT HOME.</h2>
              <p className="font-body text-base md:text-lg text-[var(--ink)]/85 leading-relaxed">
                Unlike mega-factories that pop tonnes of corn days before seasoning, we craft{' '}
                {BRAND_NAME} in measured small batches right at home in Gurugram, Haryana (FSSAI
                Reg. No. 20826002002250). That lets us control kettle heat second-by-second, discard
                unpopped hulls, and tumble seasonings while the corn is freshly popped and crisp.
              </p>
              <div className="flex flex-wrap gap-4 pt-3">
                <Link
                  href="/made-with-care"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[var(--ink)] text-white font-display text-base uppercase hover:bg-[var(--orange-red)] transition-all shadow-sm"
                >
                  <span>SEE HOW WE MAKE IT</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={3} />
                </Link>
                <Link
                  href="/flavours"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-3 border-[var(--ink)] bg-[var(--yellow)] text-[var(--ink)] font-display text-base uppercase hover:bg-[var(--ink)] hover:text-white transition-all shadow-sm"
                >
                  <span>EXPLORE FLAVOURS</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
