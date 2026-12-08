import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import type { StoryEntry } from '@/lib/stories-data';
import { getStoryPigment } from './story-theme';

export default function RelatedStoriesSection({
  related,
}: {
  related: StoryEntry[];
}) {
  return (
    <section
      aria-label="Related Stories"
      className="py-14 sm:py-20 surface-archive-tint border-t border-paper-edge relative overflow-hidden print:hidden"
    >
      <div
        className="absolute -bottom-16 right-1/4 w-[460px] h-[300px] wash-lavender opacity-65 pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-paper-edge pb-4">
          <div className="space-y-1">
            <span className="font-hand text-sm text-blush-ink block">
              Continue Reading
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-charcoal">
              Further Entries in the Archive
            </h2>
          </div>

          <Link
            href="/stories"
            className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-0 text-xs font-sans font-medium text-lavender-ink hover:text-charcoal transition-colors self-start sm:self-auto group"
          >
            <ArrowLeft className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:-translate-x-0.5" />
            <span className="ink-underline">Back to Complete Stories Archive</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {related.map((rel) => {
            const relPigment = getStoryPigment(rel.accentPigment);
            return (
              <Link
                key={rel.id}
                href={`/stories/${rel.id}`}
                className={`bg-paper-white rounded-2xl border p-6 flex flex-col justify-between gap-4 hover:-translate-y-1 shadow-paper hover:shadow-paper-hover transition-all group ${relPigment.cardBorder}`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full border font-hand text-xs ${relPigment.pill}`}
                    >
                      {rel.category}
                    </span>
                    <span className="text-[11px] font-sans text-umber">
                      {rel.year}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-medium text-charcoal group-hover:text-lavender-ink transition-colors leading-snug">
                    {rel.title}
                  </h3>

                  <p className="text-xs text-charcoal-soft font-sans leading-relaxed">
                    {rel.subtitle}
                  </p>
                </div>

                <div className="pt-3 border-t border-paper-edge flex items-center justify-between text-xs font-sans">
                  <span className="text-umber truncate pr-2">{rel.readTime}</span>
                  <span className="inline-flex items-center gap-1 font-medium text-lavender-ink shrink-0">
                    <span>Read Entry</span>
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
