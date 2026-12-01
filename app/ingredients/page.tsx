import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, Check, Flame, HeartPulse, Shield, Wheat } from 'lucide-react';
import { AnnouncementBar } from '@/components/AnnouncementBar';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { PRODUCTS } from '@/lib/tokens';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Popcorn Ingredients & Nutrition Benefits | Zero Palm Oil — BakmieBites',
  description:
    'See what goes into BakmieBites popcorn: Non-GMO whole-grain corn, edible sunflower oil, real pantry spices, zero palm oil, zero trans fat, and dietary fibre benefits.',
  path: '/ingredients',
  keywords: [
    'BakmieBites ingredients',
    'sunflower oil popcorn',
    'no palm oil popcorn India',
    'whole grain popcorn nutrition',
  ],
});

const CORE_INGREDIENTS = [
  {
    icon: Wheat,
    title: 'WHOLE-GRAIN CORN',
    subtitle: 'Non-GMO Butterfly Kernels',
    body: 'We start with select whole-grain corn kernels rich in natural dietary fibre and whole plant protein. Unlike refined potato or maida snacks, every kernel retains its natural grain goodness.',
    bg: 'bg-[var(--yellow)]',
  },
  {
    icon: Shield,
    title: 'PURE REFINED SUNFLOWER OIL',
    subtitle: 'Clean, Light Popping',
    body: 'Every batch is popped exclusively in pure refined sunflower oil. It delivers a light, neutral crispness that lets real spices shine without leaving heavy grease on your palate.',
    bg: 'bg-[var(--teal)]',
  },
  {
    icon: HeartPulse,
    title: 'ZERO PALM OIL COMMITMENT',
    subtitle: 'No Hydrogenated Fats or Trans Fat',
    body: 'We strictly say NO to palm oil, vanaspati, and industrial fillers. Our recipes keep zero trans fats and zero cholesterol so snack time stays light, mindful, and heart-friendly.',
    bg: 'bg-[var(--green)] text-white',
  },
  {
    icon: Flame,
    title: 'CAREFULLY SELECTED SEASONINGS',
    subtitle: 'Real Spices & Pantry Herbs',
    body: 'Onion, garlic, dry mango, ginger powder, oregano powder, salt, chilli, spices and condiments, acidity regulator (INS 330), flavour enhancer (INS 621), and permitted natural colour(s).',
    bg: 'bg-[var(--orange-red)] text-white',
  },
];

const PRODUCT_BENEFITS = [
  {
    title: 'NATURAL DIETARY FIBRE',
    detail:
      'Made from Non-GMO whole-grain corn kernels rich in natural dietary fibre that supports comfortable digestion and lasting satiety.',
  },
  {
    title: 'PLANT-POWERED PROTEIN',
    detail:
      'Wholesome whole-grain protein helps fuel busy workdays, study sessions, and workouts without heavy sugar crashes.',
  },
  {
    title: 'ZERO TRANS FAT',
    detail:
      'Edible sunflower oil popping eliminates hydrogenated fats, palm oil, and trans fats for a cleaner crunch.',
  },
  {
    title: 'GLUTEN-FREE KERNELS',
    detail:
      'Vegetarian, Non-GMO whole-grain corn snacks that are naturally gluten-free (check individual packs for milk allergen declarations).',
  },
];

const COMPARISON_PRODUCTS = PRODUCTS.filter((p) => p.slug !== 'variety-trio');

export default function IngredientsPage() {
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
            <span className="text-[var(--ink)]">Our Ingredients</span>
          </nav>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-display text-xs uppercase tracking-wider text-[var(--ink)] hover:text-[var(--orange-red)] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Hero Banner */}
        <section className="bg-[var(--yellow)] rounded-[32px] border-3 border-[var(--ink)] p-8 md:p-14 text-center shadow-sm">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[var(--white)] border-2 border-[var(--ink)] font-display text-xs md:text-sm uppercase tracking-wide mb-4 text-[var(--ink)]">
            PURE &amp; REAL INGREDIENTS
          </span>
          <h1 className="font-display text-[36px] sm:text-[48px] md:text-[60px] text-[var(--ink)] uppercase leading-[1.02] max-w-3xl mx-auto">
            POPPED WITH INTEGRITY, SEASONED WITH PASSION
          </h1>
          <p className="font-body text-base md:text-lg text-[var(--ink)]/85 max-w-2xl mx-auto mt-4 leading-relaxed">
            Every small batch of BakmieBites starts with whole-grain corn kernels popped in pure
            refined sunflower oil. Zero palm oil, zero artificial colours, zero trans fats.
          </p>
        </section>

        {/* Core 4 Ingredient Pillars */}
        <section aria-label="Core ingredient pillars" className="space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="section-headline text-[var(--ink)] m-0">WHAT GOES INSIDE EVERY POUCH</h2>
            <p className="font-body text-base md:text-lg text-[var(--ink)]/80 mt-2">
              Simple, transparent ingredients you recognize right from a home pantry.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CORE_INGREDIENTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="rounded-[28px] border-3 border-[var(--ink)] bg-[var(--white)] p-6 md:p-8 shadow-[4px_4px_0px_var(--ink)] flex flex-col gap-3"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-14 h-14 rounded-2xl border-2 border-[var(--ink)] flex items-center justify-center flex-shrink-0 ${item.bg}`}
                    >
                      <Icon className="w-7 h-7" strokeWidth={2.4} />
                    </div>
                    <div>
                      <span className="font-display text-xs uppercase tracking-widest text-[var(--ink)]/65 block">
                        {item.subtitle}
                      </span>
                      <h3 className="font-display text-xl md:text-2xl text-[var(--ink)] uppercase m-0 leading-tight">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                  <p className="font-body text-sm md:text-base text-[var(--ink)]/85 leading-relaxed">
                    {item.body}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Supported Product Benefits & Qualitative Nutrition Overview */}
        <section className="rounded-[32px] border-3 border-[var(--ink)] bg-[var(--teal)]/20 p-6 md:p-12 space-y-8 shadow-sm">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white border-2 border-[var(--ink)] font-display text-xs uppercase tracking-wider mb-3">
              NUTRITIONAL PROFILE
            </span>
            <h2 className="section-headline text-[var(--ink)] m-0">
              NUTRITIONAL PROFILE &amp; SUPPORTED BENEFITS
            </h2>
            <p className="font-body text-sm md:text-base text-[var(--ink)]/80 mt-2">
              Clean, wholesome nutrition rooted in whole-grain corn, pure sunflower oil, and honest
              pantry seasonings.
            </p>
          </div>

          {/* 4 Supported Benefits Cards (Qualitative Only — No Numbers) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PRODUCT_BENEFITS.map((b, idx) => (
              <div
                key={idx}
                className="rounded-2xl border-2 border-[var(--ink)] bg-white p-5 shadow-xs space-y-1.5"
              >
                <h3 className="font-display text-base text-[var(--ink)] uppercase m-0">
                  {b.title}
                </h3>
                <p className="font-body text-xs md:text-sm text-[var(--ink)]/80 leading-relaxed">
                  {b.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Qualitative Nutrition & Craft Profile Comparison Table */}
          <div className="rounded-[24px] border-3 border-[var(--ink)] bg-white overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[540px]">
                <thead>
                  <tr className="bg-[var(--yellow)] border-b-3 border-[var(--ink)] font-display text-sm uppercase text-[var(--ink)]">
                    <th className="py-3.5 px-5">Clean Nutrition Attribute</th>
                    {COMPARISON_PRODUCTS.map((p) => (
                      <th key={p.slug} className="py-3.5 px-5">
                        {p.flavour}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--ink)]/15 font-body text-sm">
                  {COMPARISON_PRODUCTS[0].nutritionProfile.map((metric, mIdx) => (
                    <tr key={mIdx} className="hover:bg-[var(--yellow)]/10">
                      <td className="py-3 px-5 font-bold text-[var(--ink)]">{metric.label}</td>
                      {COMPARISON_PRODUCTS.map((p) => (
                        <td key={p.slug} className="py-3 px-5 text-[var(--ink)]/85">
                          {p.nutritionProfile[mIdx]?.value ?? '—'}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Flavour-by-Flavour Ingredients Breakdown */}
        <section className="space-y-8">
          <h2 className="font-display text-[26px] md:text-[36px] text-[var(--ink)] uppercase text-center">
            FLAVOUR INGREDIENT BREAKDOWNS
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PRODUCTS.map((prod) => (
              <div
                key={prod.slug}
                className="rounded-[28px] border-3 border-[var(--ink)] bg-[var(--white)] overflow-hidden flex flex-col justify-between shadow-sm"
              >
                <div
                  className="p-6 border-b-3 border-[var(--ink)] flex items-center justify-between"
                  style={{ backgroundColor: prod.bgColor }}
                >
                  <div>
                    <span className="font-display text-xs uppercase px-3 py-1 rounded-md bg-[var(--ink)] text-white inline-block mb-1">
                      {prod.tag}
                    </span>
                    <h3 className="font-display text-2xl text-[var(--ink)] uppercase leading-none m-0">
                      {prod.flavour}
                    </h3>
                  </div>

                  <div className="w-16 h-16 relative rounded-xl border-2 border-[var(--ink)] overflow-hidden shadow-xs bg-white">
                    <Image src={prod.image} alt={prod.flavour} fill className="object-cover" />
                  </div>
                </div>

                <div className="p-6 md:p-8 space-y-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-display text-xs text-[var(--ink)] uppercase tracking-wider mb-2">
                      FULL INGREDIENTS LIST:
                    </h4>
                    <p className="font-body text-sm text-[var(--ink)]/85 leading-relaxed bg-[var(--ink)]/5 p-4 rounded-2xl border border-[var(--ink)]/15">
                      {prod.ingredients}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-display text-xs text-[var(--ink)] uppercase tracking-wider mb-2">
                      KEY HIGHLIGHTS:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {prod.highlights.map((h, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[var(--ink)] bg-[var(--yellow)]/20 text-[var(--ink)] font-display text-xs uppercase"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>{h}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[var(--ink)]/10 flex items-center justify-between">
                    <Link
                      href={`/products/${prod.slug}`}
                      className="font-display text-xs text-[var(--ink)] uppercase hover:text-[var(--orange-red)] underline underline-offset-4 inline-flex items-center gap-1"
                    >
                      <span>View {prod.flavour} Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
