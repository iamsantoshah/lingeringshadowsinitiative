'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowUpRight, MessageCircle, Mail, MapPin, Phone, ArrowUp,
} from 'lucide-react';
import { LinkedinIcon, InstagramIcon, XIcon } from '@/components/icons/SocialIcons';
import { BotanicalDivider } from '@/components/journal/WatercolorDecor';

export default function Footer() {
  const whatsappUrl = 'https://wa.me/918860799513?text=Hello%20Lingering%20Shadows%20Initiative%2C%20I%20would%20like%20to%20connect.';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-paper-white text-charcoal border-t border-paper-edge relative overflow-hidden">
      <div className="absolute -bottom-24 -left-16 w-[420px] h-[280px] wash-lavender opacity-60 pointer-events-none" aria-hidden="true" />
      <div className="absolute -top-20 right-0 w-[380px] h-[260px] wash-sage opacity-55 pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 relative z-10">
        {/* Top Colophon Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-10 border-b border-paper-edge">
          <div className="space-y-1.5">
            <span className="font-hand text-sm text-lavender-ink block">
              Colophon &amp; Registry
            </span>
            <p className="font-serif italic text-xl sm:text-2xl text-charcoal">
              Where the lingering shadows meet the light.
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-lavender-periwinkle/60 bg-paper-lilac/65 hover:bg-lavender-wash text-charcoal text-xs font-sans font-medium transition-colors shadow-sm"
          >
            <span>Return to Opening Page</span>
            <ArrowUp className="w-3.5 h-3.5 text-lavender-ink group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* 3-Column Editorial Colophon */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 py-12">
          {/* Column 1: Identity & Socials */}
          <div className="lg:col-span-5 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3.5 group">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border border-lavender-periwinkle/55 bg-paper-lilac p-1 transition-transform group-hover:scale-105">
                <Image
                  src="/logos/lsi.svg"
                  alt="The Lingering Shadows Initiative"
                  width={44}
                  height={44}
                  className="w-full h-full object-contain mix-blend-multiply"
                />
              </div>
              <div>
                <span className="font-serif text-2xl font-semibold tracking-tight text-charcoal block leading-tight group-hover:text-lavender-ink transition-colors">
                  The Lingering Shadows
                </span>
                <span className="font-hand text-xs text-umber">
                  Initiative · A Registered Trust, est. 2022
                </span>
              </div>
            </Link>

            <p className="text-charcoal-soft text-sm leading-relaxed max-w-md font-sans">
              Frontline constitutional human rights collective defending refugees, stateless
              communities, and the marginalized through courtroom litigation, live bilingual
              theatre, investigative journalism, and folklore art.
            </p>

            {/* Social Channels */}
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://www.linkedin.com/company/the-lingering-shadows-initiative/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-dusty-wash hover:bg-dusty-dark hover:text-paper-white flex items-center justify-center text-dusty-ink transition-colors border border-dusty/50"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/thelsiproject?gwpx=dDdjejY4dnEyNm04"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-blush-wash hover:bg-blush-dark hover:text-paper-white flex items-center justify-center text-blush-ink transition-colors border border-blush/60"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="https://x.com/thelsiproject?s=11"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-lavender-wash hover:bg-lavender-ink hover:text-paper-white flex items-center justify-center text-lavender-ink transition-colors border border-lavender-periwinkle/55"
                aria-label="X (Twitter)"
              >
                <XIcon className="w-3.5 h-3.5" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-sage-mint hover:bg-sage-forest hover:text-paper-white flex items-center justify-center text-sage-ink transition-colors border border-sage/60"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Journal Index */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-hand text-base text-lavender-ink">
              Journal Sections
            </h4>
            <ul className="space-y-2.5 text-sm font-sans">
              <li>
                <Link href="/about" className="text-charcoal-soft hover:text-lavender-ink transition-colors inline-flex items-baseline gap-2">
                  <span className="font-hand text-xs text-lavender-violet">I.</span>
                  <span>About Us &amp; Mandate</span>
                </Link>
              </li>
              <li>
                <Link href="/stories" className="text-charcoal-soft hover:text-lavender-ink transition-colors inline-flex items-baseline gap-2">
                  <span className="font-hand text-xs text-lavender-violet">II.</span>
                  <span>Stories &amp; Case Docket</span>
                </Link>
              </li>
              <li>
                <Link href="/team" className="text-charcoal-soft hover:text-lavender-ink transition-colors inline-flex items-baseline gap-2">
                  <span className="font-hand text-xs text-lavender-violet">III.</span>
                  <span>Team, Founders &amp; Art</span>
                </Link>
              </li>
              <li>
                <Link href="/globetrotting" className="text-charcoal-soft hover:text-lavender-ink transition-colors inline-flex items-baseline gap-2">
                  <span className="font-hand text-xs text-lavender-violet">IV.</span>
                  <span>Globetrotting Travelogue</span>
                </Link>
              </li>
              <li>
                <Link href="/spaces" className="text-charcoal-soft hover:text-lavender-ink transition-colors inline-flex items-baseline gap-2">
                  <span className="font-hand text-xs text-lavender-violet">V.</span>
                  <span>Our Other Spaces</span>
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-charcoal-soft hover:text-lavender-ink transition-colors inline-flex items-baseline gap-2">
                  <span className="font-hand text-xs text-lavender-violet">VI.</span>
                  <span>Write to Us Directly</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Official Registry */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-hand text-base text-sage-ink">
              Registered Trust &amp; Desk
            </h4>

            <div className="space-y-3 text-xs font-sans text-charcoal-soft">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-sage-forest shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Registered Trust Office: Door No. 24, ST-6 (Chitra Nagar),
                  Narasimhanaickenpalayam, Coimbatore, Tamil Nadu - 641017
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-sage-forest shrink-0" />
                <a href="tel:+918860799513" className="hover:text-charcoal transition-colors">
                  +91 88607 99513
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-sage-forest shrink-0" />
                <a
                  href="mailto:lingeringshadowsinitiative@gmail.com"
                  className="hover:text-charcoal transition-colors break-all"
                >
                  lingeringshadowsinitiative@gmail.com
                </a>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-charcoal hover:bg-lavender-ink text-paper-white text-xs font-sans font-medium tracking-wide transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Join Official WhatsApp Channel</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        <BotanicalDivider variant="quill" className="my-2" />

        {/* Bottom Coordinates & Copyright */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-sans text-umber">
          <div>
            ©
            {' '}
            {new Date().getFullYear()}
            {' '}
            The Lingering Shadows Initiative — A Registered Trust.
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[11px]">
            <span>Delhi 28°36′N 77°12′E</span>
            <span>·</span>
            <span>Coimbatore 11°00′N 76°57′E</span>
            <span>·</span>
            <span>Assam 26°12′N 92°56′E</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
