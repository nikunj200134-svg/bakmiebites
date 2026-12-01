import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Mail, MapPin, Clock, Phone } from 'lucide-react';
import { AnnouncementBar } from '@/components/AnnouncementBar';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { InstagramIcon } from '@/components/Icons';
import { ContactForms } from '@/components/ContactForms';
import {
  BRAND_NAME,
  BUSINESS_ADDRESS,
  BUSINESS_HOURS,
  CONTACT_EMAIL,
  DISPLAY_PHONE,
  FSSAI_REG_NO,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_NUMBER,
} from '@/config/site';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact BakmieBites | Business Enquiries & Customer Feedback',
  description:
    'Contact BakmieBites at Hello@bakmiebites.in or +91 72900 42934 for Gurugram & India retail partnerships, wholesale popcorn enquiries, and customer feedback.',
  path: '/contact',
  keywords: ['Contact BakmieBites', 'BakmieBites phone number', 'BakmieBites Gurugram'],
});

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[var(--white)] flex flex-col justify-between selection:bg-[var(--yellow)] selection:text-[var(--ink)]">
      <AnnouncementBar />
      <Header />

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-4 md:px-8 py-10 md:py-16 space-y-12">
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
            <span className="text-[var(--ink)]">Contact Us</span>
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
        <section className="rounded-[32px] border-3 border-[var(--ink)] bg-[var(--yellow)] p-8 md:p-12 text-center shadow-sm">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[var(--white)] border-2 border-[var(--ink)] font-display text-xs md:text-sm uppercase tracking-wider text-[var(--ink)] mb-4">
            GET IN TOUCH WITH {BRAND_NAME}
          </span>
          <h1 className="section-headline text-[var(--ink)] m-0">
            BUSINESS ENQUIRIES &amp; CUSTOMER FEEDBACK
          </h1>
          <p className="font-body text-base md:text-lg text-[var(--ink)]/85 max-w-2xl mx-auto mt-3 leading-relaxed">
            Want to stock BakmieBites in your café or store, organize corporate snack hampers, or
            let us know which flavour won movie night? Reach us directly below.
          </p>
        </section>

        {/* Official Contact Information Row */}
        <section
          aria-label="Official contact channels"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="rounded-[24px] border-3 border-[var(--ink)] bg-[var(--white)] p-6 shadow-xs hover:-translate-y-1 transition-transform flex flex-col gap-2"
          >
            <div className="w-11 h-11 rounded-full bg-[var(--yellow)] border-2 border-[var(--ink)] flex items-center justify-center">
              <Mail className="w-5 h-5 text-[var(--ink)]" />
            </div>
            <span className="font-display text-xs uppercase tracking-wider text-[var(--ink)]/60">
              Official Business Email
            </span>
            <span className="font-body font-bold text-base text-[var(--ink)] break-all">
              {CONTACT_EMAIL}
            </span>
          </a>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-[24px] border-3 border-[var(--ink)] bg-[var(--white)] p-6 shadow-xs hover:-translate-y-1 transition-transform flex flex-col gap-2"
          >
            <div className="w-11 h-11 rounded-full bg-[var(--orange-red)] border-2 border-[var(--ink)] flex items-center justify-center text-white">
              <InstagramIcon className="w-5 h-5" />
            </div>
            <span className="font-display text-xs uppercase tracking-wider text-[var(--ink)]/60">
              Instagram
            </span>
            <span className="font-body font-bold text-base text-[var(--ink)]">
              {INSTAGRAM_HANDLE}
            </span>
          </a>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-[24px] border-3 border-[var(--ink)] bg-[var(--white)] p-6 shadow-xs hover:-translate-y-1 transition-transform flex flex-col gap-2"
          >
            <div className="w-11 h-11 rounded-full bg-[#00C853] border-2 border-[var(--ink)] flex items-center justify-center text-white">
              <Phone className="w-5 h-5" />
            </div>
            <span className="font-display text-xs uppercase tracking-wider text-[var(--ink)]/60">
              Phone &amp; WhatsApp
            </span>
            <span className="font-body font-bold text-base text-[var(--ink)]">{DISPLAY_PHONE}</span>
          </a>

          <div className="rounded-[24px] border-3 border-[var(--ink)] bg-[var(--white)] p-6 shadow-xs flex flex-col gap-2">
            <div className="w-11 h-11 rounded-full bg-[var(--teal)] border-2 border-[var(--ink)] flex items-center justify-center">
              <MapPin className="w-5 h-5 text-[var(--ink)]" />
            </div>
            <span className="font-display text-xs uppercase tracking-wider text-[var(--ink)]/60">
              Manufactured By &amp; Address
            </span>
            <span className="font-body font-bold text-xs md:text-sm text-[var(--ink)] leading-snug">
              {BUSINESS_ADDRESS}
            </span>
            <span className="font-display text-[11px] uppercase text-[var(--orange-red)]">
              FSSAI Reg. No.: {FSSAI_REG_NO}
            </span>
            <span className="inline-flex items-center gap-1 font-body text-xs text-[var(--ink)]/70">
              <Clock className="w-3.5 h-3.5" />
              <span>{BUSINESS_HOURS}</span>
            </span>
          </div>
        </section>

        {/* Interactive Business Enquiry & Customer Feedback Forms */}
        <ContactForms />
      </main>

      <Footer />
    </div>
  );
}
