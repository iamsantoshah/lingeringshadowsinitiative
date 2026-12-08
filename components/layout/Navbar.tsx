'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  ArrowUpRight, BookOpen, X, MessageCircle,
} from 'lucide-react';
import { BotanicalDivider } from '@/components/journal/WatercolorDecor';

const NAV_LINKS = [
  {
    name: 'About',
    href: '/about',
    roman: 'I',
    note: 'Origins, Chamber.MU & strategic mandate',
  },
  {
    name: 'Our Stories',
    href: '/stories',
    roman: 'II',
    note: 'Case dockets, ground reports & parables',
  },
  {
    name: 'Team & Founders',
    href: '/team',
    roman: 'III',
    note: 'Advocates, researchers & creative portfolios',
  },
  {
    name: 'Globetrotting',
    href: '/globetrotting',
    roman: 'IV',
    note: 'Field dispatches & the backpacker ethos',
  },
  {
    name: 'Other Spaces',
    href: '/spaces',
    roman: 'V',
    note: 'Young Lawyers Network, Diary, Rising Peacock & Virtuosity Legal',
  },
];

export default function Navbar() {
  const [indexOpen, setIndexOpen] = useState(false);
  const pathname = usePathname();
  const whatsappUrl = 'https://wa.me/918860799513?text=Hello%20Lingering%20Shadows%20Initiative%2C%20I%20would%20like%20to%20connect.';

  useEffect(() => {
    if (indexOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [indexOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIndexOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 bg-paper-white/92 backdrop-blur-md border-b border-paper-edge transition-colors print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo & Organizational Identity */}
            <Link href="/" className="flex items-center gap-3.5 group">
              <div className="relative w-11 h-11 rounded-full overflow-hidden border border-lavender-periwinkle/55 bg-paper-lilac p-1 shadow-sm transition-transform duration-500 group-hover:scale-105">
                <Image
                  src="/logos/lsi.svg"
                  alt="The Lingering Shadows Initiative Emblem"
                  width={42}
                  height={42}
                  className="w-full h-full object-contain mix-blend-multiply"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-charcoal leading-tight group-hover:text-lavender-ink transition-colors">
                  The Lingering Shadows
                </span>
                <span className="font-hand text-xs text-umber leading-none mt-0.5">
                  Initiative · a registered trust, est. 2022
                </span>
              </div>
            </Link>

            {/* Minimal Desktop Literary Navigation */}
            <nav className="hidden lg:flex items-center gap-6" aria-label="Primary navigation">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href
                  || (link.href !== '/' && pathname?.startsWith(`${link.href}/`));
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`relative py-1.5 text-sm font-sans transition-colors group ${
                      isActive
                        ? 'text-lavender-ink font-medium'
                        : 'text-charcoal-soft hover:text-charcoal'
                    }`}
                  >
                    <span className="font-hand text-xs text-lavender-violet mr-1.5">
                      {link.roman}
                      .
                    </span>
                    <span>{link.name}</span>
                    <span
                      className={`absolute left-0 bottom-0 h-[1.5px] bg-lavender-periwinkle transition-all duration-300 ${
                        isActive ? 'w-full opacity-95' : 'w-0 group-hover:w-full opacity-65'
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Right Actions + Expandable Journal Index */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              <Link
                href="/contact"
                className={`hidden sm:inline-flex items-center px-4 py-2 rounded-full text-xs font-sans font-medium border transition-colors ${
                  pathname === '/contact'
                    ? 'bg-charcoal text-paper-white border-charcoal'
                    : 'text-charcoal border-lavender-periwinkle/60 hover:border-lavender-violet hover:bg-paper-lilac'
                }`}
              >
                Write to Us
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-sans font-medium bg-charcoal hover:bg-lavender-ink text-paper-white transition-colors shadow-sm"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Community</span>
              </a>

              <button
                type="button"
                onClick={() => setIndexOpen(!indexOpen)}
                aria-expanded={indexOpen}
                aria-label="Toggle journal index"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-lavender-periwinkle/60 bg-paper-lilac/70 hover:bg-lavender-wash text-charcoal text-xs font-sans font-medium transition-colors"
              >
                {indexOpen ? (
                  <X className="w-4 h-4 text-lavender-ink" />
                ) : (
                  <BookOpen className="w-4 h-4 text-lavender-ink" />
                )}
                <span className="hidden sm:inline">Journal Index</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Expandable Vintage Journal Table of Contents Overlay */}
      {indexOpen && (
        <div
          className="fixed inset-0 z-50 bg-paper-ivory/98 backdrop-blur-lg text-charcoal flex flex-col justify-between p-6 sm:p-10 lg:p-14 overflow-y-auto animate-fade-in surface-parchment"
          role="dialog"
          aria-modal="true"
          aria-label="Journal Index"
        >
          {/* Top Bar */}
          <div className="max-w-6xl w-full mx-auto flex items-center justify-between border-b border-paper-edge pb-5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full overflow-hidden border border-lavender-periwinkle/55 bg-paper-lilac p-0.5">
                <Image
                  src="/logos/lsi.svg"
                  alt="LSI"
                  width={36}
                  height={36}
                  className="w-full h-full object-contain mix-blend-multiply"
                />
              </div>
              <div>
                <span className="font-serif font-semibold text-lg text-charcoal block leading-none">
                  The Lingering Shadows Initiative
                </span>
                <span className="font-hand text-xs text-umber">
                  Table of Contents · Journal Index
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIndexOpen(false)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-paper-white hover:bg-paper-lilac text-charcoal border border-lavender-periwinkle/55 text-xs font-sans transition-colors"
              aria-label="Close journal index"
            >
              <X className="w-4 h-4" />
              <span>Close Index</span>
            </button>
          </div>

          {/* Index Chapters + Margin Epigraph */}
          <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 my-auto py-8 items-start">
            <div className="lg:col-span-7 space-y-2">
              <span className="font-hand text-base text-lavender-ink block mb-3">
                Index of Pages &amp; Chapters
              </span>

              <Link
                href="/"
                onClick={() => setIndexOpen(false)}
                className="group flex items-baseline justify-between gap-4 py-3 border-b border-paper-edge hover:border-lavender-periwinkle transition-colors"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-hand text-sm text-lavender-violet w-7">0.</span>
                  <div>
                    <span className="font-serif text-2xl sm:text-3xl font-medium text-charcoal group-hover:text-lavender-ink transition-colors">
                      Opening Folio
                    </span>
                    <span className="block font-hand text-xs text-umber mt-0.5">
                      Where the lingering shadows meet the light
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-umber group-hover:text-lavender-ink transition-colors shrink-0" />
              </Link>

              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIndexOpen(false)}
                  className="group flex items-baseline justify-between gap-4 py-3 border-b border-paper-edge hover:border-lavender-periwinkle transition-colors"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-hand text-sm text-lavender-violet w-7">
                      {link.roman}
                      .
                    </span>
                    <div>
                      <span className="font-serif text-2xl sm:text-3xl font-medium text-charcoal group-hover:text-lavender-ink transition-colors">
                        {link.name}
                      </span>
                      <span className="block font-hand text-xs text-umber mt-0.5">
                        {link.note}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-umber group-hover:text-lavender-ink transition-colors shrink-0" />
                </Link>
              ))}

              <Link
                href="/contact"
                onClick={() => setIndexOpen(false)}
                className="group flex items-baseline justify-between gap-4 py-3 border-b border-paper-edge hover:border-lavender-periwinkle transition-colors"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-hand text-sm text-lavender-violet w-7">VI.</span>
                  <div>
                    <span className="font-serif text-2xl sm:text-3xl font-medium text-charcoal group-hover:text-lavender-ink transition-colors">
                      Write to Us
                    </span>
                    <span className="block font-hand text-xs text-umber mt-0.5">
                      Direct confidential correspondence &amp; WhatsApp desk
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-umber group-hover:text-lavender-ink transition-colors shrink-0" />
              </Link>
            </div>

            {/* Right Folio Note */}
            <div className="lg:col-span-5 p-7 sm:p-9 rounded-2xl bg-paper-white border border-lavender-periwinkle/45 shadow-paper space-y-6">
              <div className="space-y-3">
                <span className="font-hand text-sm text-sage-ink block">
                  A note from the margins —
                </span>
                <p className="font-serif italic text-xl sm:text-2xl text-charcoal leading-relaxed">
                  &ldquo;Through LSI, we record, build, narrate and live stories… stories that
                  are often overlooked… stories that defy social norms… stories that make us
                  uncomfortable.&rdquo;
                </p>
                <p className="text-xs font-sans text-umber">
                  Co-Founders: Adv. Ujjaini Chatterji &amp; Adv. Mayurapriyan Thangavel
                </p>
              </div>

              <BotanicalDivider variant="olive" />

              <div className="space-y-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-charcoal hover:bg-lavender-ink text-paper-white text-xs font-sans font-medium tracking-wide transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Join our Community on WhatsApp</span>
                </a>
                <Link
                  href="/contact"
                  onClick={() => setIndexOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-lavender-periwinkle/60 text-charcoal hover:bg-paper-lilac text-xs font-sans font-medium transition-colors"
                >
                  <span>Write to Us Directly</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Footer Note inside Index */}
          <div className="max-w-6xl w-full mx-auto flex flex-wrap items-center justify-between gap-4 text-xs font-sans text-umber border-t border-paper-edge pt-4">
            <span>The eccentric soul of Chamber.MU · Registered Trust (2022)</span>
            <span>New Delhi · Coimbatore · Assam</span>
          </div>
        </div>
      )}
    </>
  );
}
