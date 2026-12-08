'use client';

import Link from 'next/link';
import { MessageCircle, Mail } from 'lucide-react';
import { WatercolorArtwork, BotanicalDivider } from '@/components/journal/WatercolorDecor';

export default function CommunityCTA() {
  const whatsappUrl = 'https://wa.me/918860799513?text=Hello%20Lingering%20Shadows%20Initiative%2C%20I%20would%20like%20to%20join%20the%20community.';

  return (
    <section className="py-24 lg:py-32 surface-creed-tint relative overflow-hidden">
      {/* Delicate Blush-Pink & Lavender Watercolor Atmosphere */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[540px] wash-rose opacity-90 pointer-events-none" aria-hidden="true" />
      <div className="absolute top-12 left-1/4 w-[460px] h-[360px] wash-lavender opacity-85 pointer-events-none" aria-hidden="true" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
        <span className="inline-block px-4 py-1 rounded-full bg-blush-wash border border-blush/80 font-hand text-base text-blush-ink">
          Closing Page · The LSI Creed
        </span>

        {/* The LSI Creed */}
        <h2 className="font-serif text-3xl sm:text-5xl lg:text-[3.25rem] font-medium tracking-tight text-charcoal leading-[1.15]">
          &ldquo;Every person is a
          {' '}
          <span className="italic text-lavender-ink font-normal underline decoration-blush decoration-2 underline-offset-4">
            best-seller
          </span>
          &rdquo;
        </h2>

        {/* Delicate Watercolor Vignette */}
        <div className="max-w-md mx-auto aspect-[3/2] relative">
          <WatercolorArtwork
            theme="creed"
            alt="Watercolor vignette of an open unwritten journal beside a butter-yellow lantern and pressed wildflowers"
          />
        </div>

        <BotanicalDivider variant="lotus" />

        {/* Invitation to Write */}
        <div className="space-y-4 max-w-2xl mx-auto">
          <p className="font-serif leading-snug">
            <span className="block text-2xl sm:text-[1.75rem] font-semibold text-charcoal-deep">
              No one is without a story.
            </span>
            <span className="block mt-1 italic font-normal text-base sm:text-lg text-umber">
              Some are only denied a listener.
            </span>
          </p>
          <p className="text-charcoal-soft text-sm sm:text-base leading-relaxed font-sans max-w-xl mx-auto">
            Write to us. We will listen. Tell us, in your own words, what you or your community
            are facing. Every message is received with strict confidentiality, dignity, and care.
          </p>
        </div>

        {/* Actions */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-charcoal hover:bg-lavender-ink text-paper-white text-sm font-sans font-medium tracking-wide transition-colors shadow-paper"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Join WhatsApp Community</span>
          </a>

          <Link
            href="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-sage-forest hover:bg-sage-ink text-paper-white text-sm font-sans font-medium tracking-wide transition-colors shadow-sm"
          >
            <Mail className="w-4 h-4" />
            <span>Write To Us Directly</span>
          </Link>
        </div>

        <p className="font-hand text-sm text-umber pt-2">
          lingeringshadowsinitiative@gmail.com · +91 88607 99513 · Coimbatore, Tamil Nadu
        </p>
      </div>
    </section>
  );
}
