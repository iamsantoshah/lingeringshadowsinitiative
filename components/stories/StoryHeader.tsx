import Link from 'next/link';
import {
  ChevronRight, ArrowLeft, ShieldCheck, Feather,
} from 'lucide-react';
import type { StoryEntry } from '@/lib/stories-data';
import { getStoryPigment, getStoryEditorialLabels } from './story-theme';
import { StoryShareActions } from './StoryShareActions';

export default function StoryHeader({ story }: { story: StoryEntry }) {
  const pigment = getStoryPigment(story.accentPigment);
  const labels = getStoryEditorialLabels(story.category);
  const normalizedAuthor = story.author.replace(/^Adv\.\s+/i, '').toLowerCase();
  const showAuthorSeparately = Boolean(story.author)
    && Boolean(story.advocates)
    && !story.advocates.toLowerCase().includes(normalizedAuthor);

  return (
    <header className="relative pt-8 sm:pt-12 pb-8 sm:pb-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        {/* Top Journal Breadcrumb & Chapter Label */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-paper-edge/85">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-sans text-umber"
          >
            <Link
              href="/stories"
              className="inline-flex items-center gap-1.5 text-charcoal-soft hover:text-lavender-ink transition-colors font-medium mr-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Story Archive</span>
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-paper-deep" aria-hidden="true" />
            <Link
              href={`/stories?filter=${encodeURIComponent(story.category)}`}
              className="hover:text-lavender-ink transition-colors"
            >
              {story.category}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-paper-deep" aria-hidden="true" />
            <span className="text-charcoal truncate max-w-[200px] sm:max-w-xs" aria-current="page">
              {story.title}
            </span>
          </nav>

          <span className={`font-hand text-sm sm:text-base ${pigment.accentText}`}>
            {story.chapterLabel}
          </span>
        </div>

        {/* Title Block — Focused Editorial Measure */}
        <div className="max-w-3xl space-y-4">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-sans text-umber">
            <span
              className={`px-3 py-1 rounded-full border font-medium tracking-wide ${pigment.pill}`}
            >
              {story.category}
            </span>
            <span className="text-umber/60" aria-hidden="true">·</span>
            <span className="text-charcoal-soft font-medium">{story.forum}</span>
            <span className="text-umber/60" aria-hidden="true">·</span>
            <span>{story.year}</span>
            <span className="text-umber/60" aria-hidden="true">·</span>
            <span>{story.readTime}</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-medium tracking-tight text-charcoal leading-[1.08]">
            {story.title}
          </h1>

          <p className="font-serif italic text-xl sm:text-[1.45rem] text-charcoal-soft leading-[1.55]">
            {story.subtitle}
          </p>
        </div>

        {/* Author / Advocate Metadata + Quiet Actions */}
        <div className="pt-4 border-t border-paper-edge/75 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-xs font-sans text-umber">
            <span>
              {labels.bylinePrefix}
              {' '}
              <strong className="text-charcoal font-medium">{story.advocates}</strong>
            </span>
            {showAuthorSeparately && (
              <>
                <span className="text-umber/60" aria-hidden="true">·</span>
                <span>
                  Written by
                  {' '}
                  <strong className="text-charcoal font-medium">{story.author}</strong>
                </span>
              </>
            )}
            <span className="text-umber/60" aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5 font-hand text-sm text-sage-ink">
              {labels.showConsentShield ? (
                <ShieldCheck className="w-3.5 h-3.5 text-sage-forest" />
              ) : (
                <Feather className="w-3.5 h-3.5 text-sage-forest" />
              )}
              <span>{labels.contextBadge}</span>
            </span>
          </div>

          <div className="shrink-0">
            <StoryShareActions title={story.title} subtitle={story.subtitle} />
          </div>
        </div>
      </div>
    </header>
  );
}
