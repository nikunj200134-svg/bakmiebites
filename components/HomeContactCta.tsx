import React from 'react';
import Link from 'next/link';
import { ArrowRight, Mail, ShieldCheck } from 'lucide-react';
import { InstagramIcon } from '@/components/Icons';
import { INSTAGRAM_URL, BRAND_PHILOSOPHY } from '@/config/site';

export function HomeContactCta() {
  return (
    <section
      id="brand-promise"
      className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-10 py-6 md:py-10"
    >
      <div className="rounded-[32px] border-3 border-[var(--ink)] bg-[var(--orange-red)] p-8 md:p-12 lg:p-16 text-center shadow-sm relative overflow-hidden">
        <div className="relative z-10 max-w-3xl mx-auto space-y-5">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--yellow)] border-2 border-[var(--ink)] font-display text-xs md:text-sm uppercase tracking-wider text-[var(--ink)]">
            <ShieldCheck className="w-4 h-4" strokeWidth={2.5} />
            <span>OUR BRAND PROMISE · {BRAND_PHILOSOPHY}</span>
          </div>

          <h2 className="section-headline text-white drop-shadow-[3px_3px_0px_var(--ink)] m-0">
            CRAVING CLEAN CRUNCH OR WANT TO STOCK BAKMIEBITES?
          </h2>

          <p className="font-body text-base md:text-xl text-white/95 max-w-2xl mx-auto leading-relaxed">
            Whether you are looking to feature BakmieBites in your café or store, collaborate on
            custom gifting, or share feedback on your favourite pouch, we would love to hear from
            you.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[var(--yellow)] border-3 border-[var(--ink)] text-[var(--ink)] font-display text-lg uppercase hover:bg-[var(--ink)] hover:text-white transition-all shadow-md hover:scale-105 active:scale-95"
            >
              <Mail className="w-5 h-5" strokeWidth={2.5} />
              <span>CONTACT US</span>
              <ArrowRight className="w-5 h-5" strokeWidth={3} />
            </Link>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[var(--white)] border-3 border-[var(--ink)] text-[var(--ink)] font-display text-lg uppercase hover:bg-[var(--ink)] hover:text-white transition-all shadow-md hover:scale-105 active:scale-95"
            >
              <InstagramIcon className="w-5 h-5" />
              <span>@BAKMIEBITES</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
