'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, ArrowUpRight } from 'lucide-react';
import { InstagramIcon } from '@/components/Icons';
import {
  BRAND_NAME,
  BRAND_PHILOSOPHY,
  BUSINESS_LOCATION,
  CONTACT_EMAIL,
  FSSAI_REG_NO,
  INSTAGRAM_URL,
  INSTAGRAM_HANDLE,
} from '@/config/site';

export function Footer() {
  return (
    <footer
      id="footer"
      className="w-full bg-[var(--teal)] text-[var(--ink)] mt-16 md:mt-24 border-t-3 border-[var(--ink)]"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Left Column (4 cols): Logo + Tagline + Social Icons */}
          <div className="lg:col-span-4 flex flex-col items-start gap-4">
            <Link href="/" className="group flex items-center gap-2">
              <span className="font-display text-[34px] md:text-[38px] text-[var(--ink)] tracking-tight uppercase group-hover:text-[var(--orange-red)] transition-colors">
                {BRAND_NAME}
              </span>
              <span className="w-3.5 h-3.5 rounded-full bg-[var(--yellow)] border-2 border-[var(--ink)] inline-block -mt-3 group-hover:bg-[var(--orange-red)] transition-colors" />
            </Link>

            <p className="font-display text-sm uppercase tracking-wider text-[var(--ink)]">
              {BRAND_PHILOSOPHY}
            </p>

            <p className="font-body text-[15px] text-[var(--ink)]/85 max-w-sm leading-relaxed">
              Small-batch artisanal popcorn made at home with 100% whole-grain corn, pure refined
              sunflower oil, and bold spices. Zero palm oil.
            </p>

            {/* Official Contact & Instagram */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--white)] border-3 border-[var(--ink)] text-[var(--ink)] hover:bg-[var(--yellow)] transition-all hover:scale-105 shadow-xs font-display text-xs uppercase"
              >
                <InstagramIcon className="w-4 h-4" />
                <span>{INSTAGRAM_HANDLE}</span>
              </a>

              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--white)] border-3 border-[var(--ink)] text-[var(--ink)] hover:bg-[var(--yellow)] transition-all hover:scale-105 shadow-xs font-body text-xs font-bold"
              >
                <Mail className="w-4 h-4" />
                <span>{CONTACT_EMAIL}</span>
              </a>
            </div>
          </div>

          {/* Middle Columns (5 cols): Three Navigation Columns */}
          <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-6">
            {/* FLAVOURS column */}
            <div>
              <h3 className="font-display text-[18px] md:text-[20px] text-[var(--ink)] uppercase mb-4 tracking-wide">
                OUR FLAVOURS
              </h3>
              <ul className="space-y-2.5 font-body text-[15px] md:text-[16px] text-[var(--ink)]/85">
                <li>
                  <Link
                    href="/products/peri-peri"
                    className="hover:underline hover:text-[var(--orange-red)] transition-colors"
                  >
                    Peri Peri
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products/tangy-tomato"
                    className="hover:underline hover:text-[var(--orange-red)] transition-colors"
                  >
                    Tangy Tomato
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products/cheddar-cheese"
                    className="hover:underline hover:text-[var(--orange-red)] transition-colors"
                  >
                    Cheese Burst
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products/variety-trio"
                    className="hover:underline hover:text-[var(--orange-red)] transition-colors"
                  >
                    Variety 3-Pack
                  </Link>
                </li>
                <li>
                  <Link
                    href="/flavours"
                    className="hover:underline hover:text-[var(--orange-red)] font-bold transition-colors"
                  >
                    All Flavours →
                  </Link>
                </li>
              </ul>
            </div>

            {/* STORY & CRAFT column */}
            <div>
              <h3 className="font-display text-[18px] md:text-[20px] text-[var(--ink)] uppercase mb-4 tracking-wide">
                DISCOVER
              </h3>
              <ul className="space-y-2.5 font-body text-[15px] md:text-[16px] text-[var(--ink)]/85">
                <li>
                  <Link
                    href="/about"
                    className="hover:underline hover:text-[var(--orange-red)] transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/ingredients"
                    className="hover:underline hover:text-[var(--orange-red)] transition-colors"
                  >
                    Our Ingredients
                  </Link>
                </li>
                <li>
                  <Link
                    href="/made-with-care"
                    className="hover:underline hover:text-[var(--orange-red)] transition-colors"
                  >
                    Made With Care
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sustainability"
                    className="hover:underline hover:text-[var(--orange-red)] transition-colors"
                  >
                    Sustainability
                  </Link>
                </li>
              </ul>
            </div>

            {/* SUPPORT column */}
            <div>
              <h3 className="font-display text-[18px] md:text-[20px] text-[var(--ink)] uppercase mb-4 tracking-wide">
                SUPPORT
              </h3>
              <ul className="space-y-2.5 font-body text-[15px] md:text-[16px] text-[var(--ink)]/85">
                <li>
                  <Link
                    href="/contact"
                    className="hover:underline hover:text-[var(--orange-red)] font-bold transition-colors"
                  >
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/find-a-store"
                    className="hover:underline hover:text-[var(--orange-red)] transition-colors"
                  >
                    Find a Store
                  </Link>
                </li>
                <li>
                  <Link
                    href="/faqs"
                    className="hover:underline hover:text-[var(--orange-red)] transition-colors"
                  >
                    FAQs
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="hover:underline hover:text-[var(--orange-red)] transition-colors"
                  >
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy"
                    className="hover:underline hover:text-[var(--orange-red)] transition-colors"
                  >
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column (3 cols): Direct Contact CTA */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h3 className="font-display text-[26px] sm:text-[32px] md:text-[34px] text-[var(--ink)] uppercase leading-[1.02] m-0">
              <span className="block">SMALL BATCH.</span>
              <span className="block text-white drop-shadow-sm">MADE AT HOME.</span>
            </h3>

            <p className="font-body text-[15px] text-[var(--ink)]/85 leading-relaxed">
              Have a wholesale, stockist, or brand question? Reach out to our craft kitchen team.
            </p>

            <Link
              href="/contact"
              className="mt-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[var(--yellow)] border-3 border-[var(--ink)] font-display text-sm uppercase text-[var(--ink)] hover:bg-[var(--ink)] hover:text-white transition-all shadow-xs w-fit"
            >
              <span>GET IN TOUCH</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={3} />
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t-2 border-[var(--ink)]/20 flex flex-col sm:flex-row items-center justify-between gap-4 font-body text-sm text-[var(--ink)]/80">
          <p>
            © {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.
          </p>
          <p>
            {BUSINESS_LOCATION} | FSSAI Reg. No.: {FSSAI_REG_NO} | Non-GMO &amp; Whole Grain
          </p>
        </div>
      </div>
    </footer>
  );
}
