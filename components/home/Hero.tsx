'use client';

import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { WatercolorArtwork, CornerBotanical } from '@/components/journal/WatercolorDecor';

export default function Hero() {
  const whatsappUrl = 'https://wa.me/918860799513?text=Hello%20Lingering%20Shadows%20Initiative%2C%20I%20would%20like%20to%20join%20the%20community.';

  return (
    <section className="relative overflow-hidden surface-parchment border-b border-paper-edge">
      {/* Luminous Pastel Watercolor Washes on Textured White */}
      <div className="absolute -top-24 -left-20 w-[560px] h-[440px] wash-lavender pointer-events-none" aria-hidden="true" />
      <div className="absolute top-1/4 right-0 w-[560px] h-[480px] wash-rose pointer-events-none" aria-hidden="true" />
      <div className="absolute -bottom-24 left-1/3 w-[440px] h-[280px] wash-ochre pointer-events-none" aria-hidden="true" />
      <CornerBotanical position="top-left" className="hidden md:block absolute top-5 left-5" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Literary Title & Opening Passage */}
          <div className="lg:col-span-6 space-y-7 relative z-10">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1 rounded-full bg-lavender-wash border border-lavender/70">
                <span className="w-2 h-2 rounded-full bg-blush-rose" />
                <span className="font-hand text-sm sm:text-base text-lavender-ink tracking-wide">
                  Journal Folio I · Registered Trust, est. 2022
                </span>
              </div>

              <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.25rem] font-medium tracking-tight text-charcoal leading-[1.04]">
                Where the lingering
                {' '}
                <span className="italic text-lavender-ink font-normal relative inline-block">
                  shadows
                  <svg
                    viewBox="0 0 180 14"
                    fill="none"
                    className="w-full h-3.5 absolute -bottom-1 left-0 text-blush pointer-events-none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 9C45 4 115 3 177 8"
                      stroke="currentColor"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                {' '}
                meet the light.
              </h1>
            </div>

            <p className="text-charcoal-soft text-base sm:text-lg leading-relaxed max-w-xl font-sans">
              A frontline program to amplify the voices of disenfranchised and marginalised social
              groups through
              {' '}
              <strong className="font-medium text-charcoal">litigation within courtrooms</strong>
              , and through
              {' '}
              <strong className="font-medium text-charcoal">
                reporting, advocacy, art, storytelling, theatre and films
              </strong>
              {' '}
              outside the courtrooms.
            </p>

            {/* Focused Primary Actions */}
            <div className="pt-2 flex flex-wrap items-center gap-5">
              <Link
                href="#four-channels"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-charcoal hover:bg-lavender-ink text-paper-white text-sm font-sans font-medium tracking-wide transition-colors shadow-paper group"
              >
                <span>Open the Journal</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-sans font-medium text-sage-ink hover:text-lavender-ink transition-colors ink-underline py-1"
              >
                <MessageCircle className="w-4 h-4 text-sage-forest" />
                <span>Join our Community</span>
              </a>
            </div>

            {/* Quiet Margin Footnote */}
            <div className="pt-6 border-t border-paper-edge flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-sans text-umber">
              <span className="text-sage-ink font-medium">1,500 families defended across India</span>
              <span className="text-paper-deep">·</span>
              <span>New Delhi · Coimbatore · Assam</span>
              <span className="text-paper-deep">·</span>
              <Link href="/about" className="text-lavender-ink font-medium hover:underline">
                About LSI
              </Link>
            </div>
          </div>

          {/* Right: Integrated Vintage Watercolor Opening Artwork */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/3] w-full max-w-2xl mx-auto">
              <WatercolorArtwork
                theme="hero"
                alt="Watercolor illustration of sandstone courthouse arches beside a tranquil river, botanical branches, and an open literary journal"
              />
            </div>

            <p className="font-hand text-sm text-umber text-center lg:text-right mt-2 pr-2">
              “Stories from courtrooms, riverbanks &amp; quiet rooms — told with consent &amp;
              care.”
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
