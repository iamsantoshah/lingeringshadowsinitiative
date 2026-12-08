import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, ChevronRight } from 'lucide-react';
import { BotanicalDivider, CornerBotanical } from './WatercolorDecor';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

/**
 * Top journal breadcrumb bar matching the approved story-page header treatment.
 */
export function JournalBreadcrumb({
  items,
  chapterLabel,
  chapterColorClass = 'text-lavender-ink',
}: {
  items: BreadcrumbItem[];
  chapterLabel?: string;
  chapterColorClass?: string;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-paper-edge/85">
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-1.5 text-xs font-sans text-umber"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-charcoal-soft hover:text-lavender-ink transition-colors font-medium mr-1"
        >
          <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
          <span>Opening Folio</span>
        </Link>

        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <React.Fragment key={item.label}>
              <ChevronRight className="w-3.5 h-3.5 text-paper-deep shrink-0" aria-hidden="true" />
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="hover:text-lavender-ink transition-colors"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  className="text-charcoal font-medium truncate max-w-[220px] sm:max-w-sm"
                  aria-current={isLast ? 'page' : undefined}
                >
                  {item.label}
                </span>
              )}
            </React.Fragment>
          );
        })}
      </nav>

      {chapterLabel && (
        <span className={`font-hand text-sm sm:text-base ${chapterColorClass}`}>
          {chapterLabel}
        </span>
      )}
    </div>
  );
}

/**
 * Reusable inner-page hero supporting bespoke compositions (with optional right-hand plate/ledger).
 */
export function InnerPageHero({
  breadcrumbs,
  chapterLabel,
  chapterColorClass = 'text-lavender-ink',
  pillText,
  pillClassName = 'bg-lavender-wash border-lavender-periwinkle/55 text-lavender-ink',
  title,
  description,
  surfaceClass = 'surface-parchment',
  washPrimaryClass = 'wash-lavender',
  washSecondaryClass = 'wash-rose',
  showCornerBotanical = false,
  actions,
  aside,
  footnote,
}: {
  breadcrumbs: BreadcrumbItem[];
  chapterLabel?: string;
  chapterColorClass?: string;
  pillText: string;
  pillClassName?: string;
  title: React.ReactNode;
  description: React.ReactNode;
  surfaceClass?: string;
  washPrimaryClass?: string;
  washSecondaryClass?: string;
  showCornerBotanical?: boolean;
  actions?: React.ReactNode;
  aside?: React.ReactNode;
  footnote?: React.ReactNode;
}) {
  return (
    <header className={`relative overflow-hidden border-b border-paper-edge ${surfaceClass}`}>
      <div
        className={`absolute -top-24 -left-20 w-[520px] h-[400px] ${washPrimaryClass} opacity-75 pointer-events-none`}
        aria-hidden="true"
      />
      <div
        className={`absolute top-12 -right-24 w-[480px] h-[380px] ${washSecondaryClass} opacity-60 pointer-events-none`}
        aria-hidden="true"
      />
      {showCornerBotanical && (
        <CornerBotanical position="top-right" className="hidden lg:block absolute top-6 right-6 opacity-75" />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-14 sm:pb-20 relative z-10 space-y-10">
        <JournalBreadcrumb
          items={breadcrumbs}
          chapterLabel={chapterLabel}
          chapterColorClass={chapterColorClass}
        />

        {aside ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span
                className={`inline-block px-4 py-1 rounded-full border font-hand text-sm sm:text-base ${pillClassName}`}
              >
                {pillText}
              </span>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.65rem] font-medium tracking-tight text-charcoal leading-[1.07]">
                {title}
              </h1>

              <div className="text-charcoal-soft text-base sm:text-lg leading-relaxed font-sans max-w-2xl">
                {description}
              </div>

              {actions && <div className="pt-1 flex flex-wrap items-center gap-3.5">{actions}</div>}

              {footnote && (
                <div className="pt-5 border-t border-paper-edge/80 text-xs font-sans text-umber">
                  {footnote}
                </div>
              )}
            </div>

            <div className="lg:col-span-5">{aside}</div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <span
              className={`inline-block px-4 py-1 rounded-full border font-hand text-sm sm:text-base ${pillClassName}`}
            >
              {pillText}
            </span>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-medium tracking-tight text-charcoal leading-[1.08]">
              {title}
            </h1>

            <div className="text-charcoal-soft text-base sm:text-lg leading-relaxed font-sans max-w-2xl mx-auto">
              {description}
            </div>

            {actions && (
              <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">{actions}</div>
            )}

            {footnote && (
              <div className="pt-5 border-t border-paper-edge/80 text-xs font-sans text-umber">
                {footnote}
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}

/**
 * Editorial chapter section heading with handwritten Kalam eyebrow and right-side context.
 */
export function EditorialSectionHeader({
  eyebrow,
  title,
  description,
  eyebrowColor = 'text-lavender-ink',
  borderClass = 'border-paper-edge',
  rightSlot,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  eyebrowColor?: string;
  borderClass?: string;
  rightSlot?: React.ReactNode;
}) {
  return (
    <div className={`flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b ${borderClass}`}>
      <div className="space-y-1.5 max-w-2xl">
        <span className={`font-hand text-sm sm:text-base block ${eyebrowColor}`}>
          {eyebrow}
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-charcoal leading-tight">
          {title}
        </h2>
      </div>

      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
      {!rightSlot && description && (
        <p className="text-charcoal-soft text-sm sm:text-base font-sans max-w-md leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}

/**
 * Literary pull quote consistent with StoryProse.
 */
export function JournalPullQuote({
  quote,
  attribution,
  borderClass = 'border-lavender-periwinkle',
  washClass = 'bg-lavender-wash/55',
  quoteMarkClass = 'text-lavender-ink',
}: {
  quote: string;
  attribution?: string;
  borderClass?: string;
  washClass?: string;
  quoteMarkClass?: string;
}) {
  return (
    <blockquote
      className={`relative py-6 px-7 sm:px-9 rounded-r-2xl border-l-[3px] ${washClass} ${borderClass}`}
    >
      <span
        className={`block font-serif text-4xl leading-none ${quoteMarkClass} opacity-45 mb-1 select-none`}
        aria-hidden="true"
      >
        &ldquo;
      </span>
      <p className="font-serif italic text-xl sm:text-[1.4rem] text-charcoal leading-[1.58]">
        {quote}
      </p>
      {attribution && (
        <footer className="mt-3 font-hand text-sm text-umber">
          —
          {' '}
          {attribution}
        </footer>
      )}
    </blockquote>
  );
}

export interface ContinuationLink {
  chapter: string;
  title: string;
  description: string;
  href: string;
  pillClass?: string;
  borderClass?: string;
}

/**
 * Closing journal navigation strip linking inner pages into a unified publication.
 */
export function ChapterContinuation({
  eyebrow = 'Continue Through the Journal',
  heading = 'Related Chapters & Archives',
  links,
}: {
  eyebrow?: string;
  heading?: string;
  links: ContinuationLink[];
}) {
  return (
    <section
      aria-label={heading}
      className="py-14 sm:py-16 border-t border-paper-edge surface-ivory"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <BotanicalDivider variant="quill" />

        <div className="space-y-1 text-center sm:text-left">
          <span className="font-hand text-sm text-lavender-ink block">{eyebrow}</span>
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-charcoal">
            {heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`group bg-paper-white rounded-2xl border p-6 flex flex-col justify-between gap-4 hover:-translate-y-1 shadow-paper hover:shadow-paper-hover transition-all ${
                item.borderClass || 'border-lavender-periwinkle/55 hover:border-lavender-violet'
              }`}
            >
              <div className="space-y-2.5">
                <span
                  className={`inline-block px-3 py-0.5 rounded-full border font-hand text-xs ${
                    item.pillClass || 'bg-lavender-wash border-lavender-periwinkle/55 text-lavender-ink'
                  }`}
                >
                  {item.chapter}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-medium text-charcoal group-hover:text-lavender-ink transition-colors leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-charcoal-soft font-sans leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-paper-edge flex items-center justify-between text-xs font-sans font-medium text-lavender-ink">
                <span className="ink-underline">Open Chapter</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
