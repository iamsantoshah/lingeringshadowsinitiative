'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ALL_STORIES } from '@/lib/stories-data';
import { WatercolorArtwork } from '@/components/journal/WatercolorDecor';

const PIGMENT_STYLES: Record<
string,
{ border: string; coverBg: string; badge: string; quoteBorder: string }
> = {
  terracotta: {
    border: 'border-lavender-periwinkle/55 hover:border-lavender-violet',
    coverBg: 'bg-lavender-wash/75',
    badge: 'bg-lavender-wash text-lavender-ink border-lavender-periwinkle/55',
    quoteBorder: 'border-lavender-periwinkle',
  },
  dusty: {
    border: 'border-dusty/65 hover:border-dusty-dark',
    coverBg: 'bg-dusty-wash/80',
    badge: 'bg-dusty-wash text-dusty-ink border-dusty/60',
    quoteBorder: 'border-dusty',
  },
  sage: {
    border: 'border-sage/75 hover:border-sage-forest',
    coverBg: 'bg-sage-wash/80',
    badge: 'bg-sage-mint text-sage-ink border-sage/70',
    quoteBorder: 'border-sage-forest',
  },
  ochre: {
    border: 'border-butter/95 hover:border-butter-dark',
    coverBg: 'bg-butter-wash/85',
    badge: 'bg-butter-wash text-butter-ink border-butter/90',
    quoteBorder: 'border-butter-dark',
  },
  rose: {
    border: 'border-blush/85 hover:border-blush-rose',
    coverBg: 'bg-blush-wash/80',
    badge: 'bg-blush-wash text-blush-ink border-blush/80',
    quoteBorder: 'border-blush-rose',
  },
  lavender: {
    border: 'border-lavender-periwinkle/55 hover:border-lavender-violet',
    coverBg: 'bg-lavender-wash/75',
    badge: 'bg-lavender-wash text-lavender-ink border-lavender-periwinkle/55',
    quoteBorder: 'border-lavender-periwinkle',
  },
  teal: {
    border: 'border-sage/75 hover:border-sage-forest',
    coverBg: 'bg-sage-wash/80',
    badge: 'bg-sage-mint text-sage-ink border-sage/70',
    quoteBorder: 'border-sage-forest',
  },
};

export default function StoriesArchiveSection() {
  const featured = ALL_STORIES.slice(0, 4);

  return (
    <section className="py-20 lg:py-28 surface-archive-tint border-b border-paper-edge relative overflow-hidden">
      <div className="absolute -bottom-16 left-1/4 w-[520px] h-[360px] wash-rose pointer-events-none" aria-hidden="true" />
      <div className="absolute top-12 right-12 w-[420px] h-[320px] wash-lavender pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 mb-14 border-b border-paper-edge">
          <div className="space-y-2.5 max-w-2xl">
            <span className="font-hand text-base text-blush-ink block">
              Chapter III · Stories &amp; Central Dossier
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-charcoal">
              Told with consent, told with care.
            </h2>
          </div>
          <div className="space-y-2 max-w-md">
            <p className="text-charcoal-soft text-sm sm:text-base font-sans leading-relaxed">
              Where identities must be protected against retaliation or deportation, we anonymise
              and illustrate rather than photograph.
            </p>
            <Link
              href="/stories"
              className="inline-flex items-center gap-1.5 text-sm font-sans font-medium text-lavender-ink hover:text-charcoal transition-colors ink-underline"
            >
              <span>
                View Complete Stories &amp; Case Archive (
                {ALL_STORIES.length}
                )
              </span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Textured White Cards with Individual Pastel Watercolor Accents */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {featured.map((story) => {
            const style = PIGMENT_STYLES[story.accentPigment] || PIGMENT_STYLES.terracotta;
            return (
              <Link
                key={story.id}
                href={`/stories/${story.id}`}
                className={`group bg-paper-white rounded-2xl border p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-paper hover:shadow-paper-hover ${style.border}`}
              >
                <div className="space-y-5">
                  <div className={`relative aspect-[16/9] w-full rounded-xl overflow-hidden border border-paper-edge/80 ${style.coverBg}`}>
                    <WatercolorArtwork theme={story.coverVariant} alt={story.title} />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-sans">
                    <span className={`px-3 py-0.5 rounded-full border font-hand text-sm ${style.badge}`}>
                      {story.chapterLabel}
                    </span>
                    <span className="text-umber">
                      {story.forum}
                      {' '}
                      ·
                      {story.year}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl sm:text-3xl font-medium text-charcoal group-hover:text-lavender-ink transition-colors leading-snug">
                      {story.title}
                    </h3>
                    <p className="text-sm text-charcoal-soft leading-relaxed font-sans">
                      {story.openingPassage}
                    </p>
                  </div>

                  <blockquote className={`font-serif italic text-base text-charcoal border-l-2 pl-3.5 py-0.5 ${style.quoteBorder}`}>
                    &ldquo;
                    {story.quote}
                    &rdquo;
                  </blockquote>
                </div>

                <div className="pt-5 mt-6 border-t border-paper-edge flex items-center justify-between text-xs font-sans">
                  <span className="text-umber">{story.advocates}</span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-lavender-ink group-hover:text-charcoal transition-colors">
                    <span>Read Journal Entry</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
