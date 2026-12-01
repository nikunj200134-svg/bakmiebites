'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { PRODUCTS } from '@/data/products';
import { InstagramIcon } from '@/components/Icons';
import { INSTAGRAM_URL } from '@/config/site';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileDrawer({ isOpen, onClose }: MobileDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="lg:hidden absolute top-full left-0 right-0 h-[calc(100dvh-84px)] md:h-[calc(100dvh-96px)] z-50 bg-[var(--ink)]/35 backdrop-blur-xs overflow-y-auto"
      onClick={onClose}
    >
      <nav
        aria-label="Mobile navigation"
        onClick={(e) => e.stopPropagation()}
        className="bg-[var(--white)] border-t-2 border-b-3 border-[var(--ink)] px-6 py-6 flex flex-col gap-3 font-display text-[19px] uppercase text-[var(--ink)] shadow-xl"
      >
        <Link href="/" onClick={onClose} className="py-1.5 border-b border-[var(--ink)]/10">
          HOME
        </Link>
        <Link href="/about" onClick={onClose} className="py-1.5 border-b border-[var(--ink)]/10">
          ABOUT US
        </Link>
        <Link
          href="/flavours"
          onClick={onClose}
          className="py-1.5 text-[var(--orange-red)] border-b border-[var(--ink)]/10"
        >
          OUR FLAVOURS
        </Link>
        <Link
          href="/ingredients"
          onClick={onClose}
          className="py-1.5 border-b border-[var(--ink)]/10"
        >
          OUR INGREDIENTS
        </Link>
        <Link
          href="/made-with-care"
          onClick={onClose}
          className="py-1.5 border-b border-[var(--ink)]/10"
        >
          MADE WITH CARE
        </Link>

        <div className="text-xs font-bold text-[var(--ink)]/50 tracking-wider pt-2">
          SIGNATURE PACKS
        </div>
        {PRODUCTS.map((p) => (
          <Link
            key={p.slug}
            href={`/products/${p.slug}`}
            onClick={onClose}
            className="py-1 border-b border-[var(--ink)]/10 flex justify-between items-center text-[16px]"
          >
            <span>{p.flavour}</span>
            <span
              className="w-3.5 h-3.5 rounded-full border border-[var(--ink)]"
              style={{ backgroundColor: p.bgColor }}
            />
          </Link>
        ))}

        <div className="text-xs font-bold text-[var(--ink)]/50 tracking-wider pt-2">EXPLORE</div>
        <Link
          href="/find-a-store"
          onClick={onClose}
          className="py-1 border-b border-[var(--ink)]/10 text-[16px]"
        >
          FIND A STORE
        </Link>
        <Link
          href="/faqs"
          onClick={onClose}
          className="py-1 border-b border-[var(--ink)]/10 text-[16px]"
        >
          FAQS
        </Link>
        <Link
          href="/sustainability"
          onClick={onClose}
          className="py-1 border-b border-[var(--ink)]/10 text-[16px]"
        >
          SUSTAINABILITY
        </Link>

        <Link
          href="/contact"
          onClick={onClose}
          className="w-full py-3.5 mt-3 bg-[var(--ink)] text-[var(--white)] hover:bg-[var(--orange-red)] transition-colors rounded-full text-center font-display text-[18px]"
        >
          CONTACT US
        </Link>

        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClose}
          className="w-full py-3 border-2 border-[var(--ink)] text-[var(--ink)] hover:bg-[var(--yellow)] transition-colors rounded-full text-center font-display text-[16px] flex items-center justify-center gap-2"
        >
          <InstagramIcon className="w-5 h-5 text-[var(--ink)]" />
          <span>FOLLOW @BAKMIEBITES</span>
        </a>
      </nav>
    </div>
  );
}
