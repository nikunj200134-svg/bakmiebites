'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X, Mail } from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import { BRAND_NAME } from '@/config/site';
import { MobileDrawer } from '@/components/MobileDrawer';

export function Header() {
  const pathname = usePathname();
  const [flavoursOpen, setFlavoursOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setFlavoursOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-[var(--white)] transition-shadow duration-200 ${
        scrolled ? 'shadow-md border-b border-[var(--ink)]/10' : ''
      }`}
    >
      <div className="max-w-[1440px] mx-auto h-[84px] md:h-[96px] px-4 md:px-8 lg:px-10 flex items-center justify-between gap-4">
        {/* Left Navigation: HOME, ABOUT US, FLAVOURS */}
        <nav
          aria-label="Primary left navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7 text-[var(--ink)] font-display text-[15px] xl:text-[18px] tracking-tight uppercase"
        >
          <Link
            href="/"
            className={`hover:text-[var(--orange-red)] transition-colors rounded-md px-1 py-1 whitespace-nowrap ${
              isActive('/') ? 'text-[var(--orange-red)] underline underline-offset-4' : ''
            }`}
          >
            HOME
          </Link>

          <Link
            href="/about"
            className={`hover:text-[var(--orange-red)] transition-colors rounded-md px-1 py-1 whitespace-nowrap ${
              isActive('/about') ? 'text-[var(--orange-red)] underline underline-offset-4' : ''
            }`}
          >
            ABOUT US
          </Link>

          {/* FLAVOURS Dropdown + Link */}
          <div
            className="relative"
            onMouseEnter={() => setFlavoursOpen(true)}
            onMouseLeave={() => setFlavoursOpen(false)}
          >
            <div className="flex items-center gap-0.5">
              <Link
                href="/flavours"
                className={`hover:text-[var(--orange-red)] transition-colors rounded-md px-1 py-1 whitespace-nowrap ${
                  isActive('/flavours') || isActive('/products')
                    ? 'text-[var(--orange-red)] underline underline-offset-4'
                    : ''
                }`}
              >
                OUR FLAVOURS
              </Link>
              <button
                type="button"
                onClick={() => setFlavoursOpen(!flavoursOpen)}
                className="p-1 hover:text-[var(--orange-red)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] rounded-md cursor-pointer"
                aria-label="Toggle flavours menu"
                aria-expanded={flavoursOpen}
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${flavoursOpen ? 'rotate-180' : ''}`}
                  strokeWidth={3}
                />
              </button>
            </div>

            {flavoursOpen && (
              <div className="absolute top-full left-0 pt-2 w-72 z-50">
                <div className="bg-[var(--white)] border-3 border-[var(--ink)] rounded-[20px] p-3 shadow-lg flex flex-col gap-1">
                  {PRODUCTS.map((prod) => (
                    <Link
                      key={prod.slug}
                      href={`/products/${prod.slug}`}
                      onClick={() => setFlavoursOpen(false)}
                      className="flex items-center justify-between px-4 py-2.5 rounded-[12px] hover:bg-[var(--yellow)] transition-colors font-display text-[17px] text-[var(--ink)]"
                    >
                      <span>{prod.flavour}</span>
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-[var(--ink)]"
                        style={{ backgroundColor: prod.bgColor }}
                      />
                    </Link>
                  ))}
                  <div className="h-px bg-[var(--ink)]/10 my-1" />
                  <Link
                    href="/flavours"
                    onClick={() => setFlavoursOpen(false)}
                    className="px-4 py-2 rounded-[12px] font-display text-[15px] text-[var(--orange-red)] hover:bg-[var(--yellow)] transition-colors"
                  >
                    ALL FLAVOURS →
                  </Link>
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Center: Brand Logo Wordmark */}
        <div className="flex-1 lg:flex-none flex justify-start lg:justify-center items-center">
          <Link
            href="/"
            className="flex items-center gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] rounded-xl px-1 sm:px-2"
          >
            <span className="font-display text-[28px] md:text-[32px] xl:text-[38px] text-[var(--ink)] tracking-tight uppercase group-hover:text-[var(--orange-red)] transition-colors">
              {BRAND_NAME}
            </span>
            <span className="w-3 h-3 rounded-full bg-[var(--yellow)] border-2 border-[var(--ink)] inline-block -mt-3 group-hover:bg-[var(--orange-red)] transition-colors" />
          </Link>
        </div>

        {/* Right Navigation: INGREDIENTS, MADE WITH CARE, CONTACT US */}
        <nav
          aria-label="Primary right navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7 text-[var(--ink)] font-display text-[15px] xl:text-[18px] tracking-tight uppercase"
        >
          <Link
            href="/ingredients"
            className={`hover:text-[var(--orange-red)] transition-colors rounded-md px-1 py-1 whitespace-nowrap ${
              isActive('/ingredients')
                ? 'text-[var(--orange-red)] underline underline-offset-4'
                : ''
            }`}
          >
            OUR INGREDIENTS
          </Link>

          <Link
            href="/made-with-care"
            className={`hover:text-[var(--orange-red)] transition-colors rounded-md px-1 py-1 whitespace-nowrap ${
              isActive('/made-with-care')
                ? 'text-[var(--orange-red)] underline underline-offset-4'
                : ''
            }`}
          >
            MADE WITH CARE
          </Link>

          <Link
            href="/contact"
            className={`flex items-center gap-1.5 px-5 py-2 rounded-full border-3 border-[var(--ink)] transition-all hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] whitespace-nowrap ${
              isActive('/contact')
                ? 'bg-[var(--orange-red)] text-white'
                : 'bg-[var(--yellow)] text-[var(--ink)] hover:bg-[var(--orange-red)] hover:text-white'
            }`}
          >
            <Mail className="w-4 h-4" strokeWidth={2.5} />
            <span>CONTACT US</span>
          </Link>
        </nav>

        {/* Mobile Nav Trigger */}
        <div className="flex lg:hidden items-center gap-2">
          <Link
            href="/contact"
            aria-label="Contact BakmieBites"
            className="p-2 text-[var(--ink)] hover:text-[var(--orange-red)] transition-colors"
          >
            <Mail className="w-6 h-6" strokeWidth={2.5} />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="p-2 text-[var(--ink)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] rounded-lg cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-7 h-7" strokeWidth={2.5} />
            ) : (
              <Menu className="w-7 h-7" strokeWidth={2.5} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <MobileDrawer isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </header>
  );
}
