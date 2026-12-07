import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Scale, Feather, ShieldCheck, MessageCircle } from 'lucide-react';
import { ALL_STORIES, getStoryById, getRelatedStories } from '@/lib/stories-data';
import { WatercolorArtwork, BotanicalDivider } from '@/components/journal/WatercolorDecor';

const PIGMENT_MAP: Record<
  string,
  { pill: string; coverBg: string; quoteBorder: string; quoteBg: string }
> = {
  terracotta: {
    pill: 'bg-terracotta-wash border-terracotta/40 text-terracotta-ink',
    coverBg: 'bg-terracotta-tint/80',
    quoteBorder: 'border-terracotta',
    quoteBg: 'bg-terracotta-tint/70',
  },
  dusty: {
    pill: 'bg-dusty-wash border-dusty/40 text-dusty-ink',
    coverBg: 'bg-dusty-tint/80',
    quoteBorder: 'border-dusty',
    quoteBg: 'bg-dusty-tint/70',
  },
  sage: {
    pill: 'bg-sage-wash border-sage/45 text-sage-ink',
    coverBg: 'bg-sage-tint/80',
    quoteBorder: 'border-sage-dark',
    quoteBg: 'bg-sage-tint/70',
  },
  ochre: {
    pill: 'bg-ochre-wash border-ochre/45 text-ochre-ink',
    coverBg: 'bg-ochre-tint/80',
    quoteBorder: 'border-ochre',
    quoteBg: 'bg-ochre-tint/70',
  },
  rose: {
    pill: 'bg-rose-wash border-rose/45 text-rose-ink',
    coverBg: 'bg-rose-tint/80',
    quoteBorder: 'border-rose',
    quoteBg: 'bg-rose-tint/70',
  },
  lavender: {
    pill: 'bg-lavender-wash border-lavender/45 text-lavender-ink',
    coverBg: 'bg-lavender-tint/80',
    quoteBorder: 'border-lavender',
    quoteBg: 'bg-lavender-tint/70',
  },
  teal: {
    pill: 'bg-teal-wash border-teal/40 text-teal-ink',
    coverBg: 'bg-teal-tint/80',
    quoteBorder: 'border-teal',
    quoteBg: 'bg-teal-tint/70',
  },
};

export function generateStaticParams() {
  return ALL_STORIES.map((story) => ({ id: story.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const story = getStoryById(id);
  if (!story) {
    return {
      title: 'Story Not Found | The Lingering Shadows Initiative',
    };
  }
  return {
    title: `${story.title} | The Lingering Shadows Initiative`,
    description: story.openingPassage,
  };
}

export default async function StoryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const story = getStoryById(id);

  if (!story) {
    notFound();
  }

  const related = getRelatedStories(story.id, 3);
  const pigment = PIGMENT_MAP[story.accentPigment] || PIGMENT_MAP.terracotta;

  return (
    <article className="py-12 sm:py-20 surface-archive-tint">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Back to Archive Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/stories"
            className="inline-flex items-center gap-2 text-xs font-sans font-medium text-umber hover:text-terracotta-ink transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Stories &amp; Case Archive</span>
          </Link>

          <span className="font-hand text-sm text-terracotta-ink">
            {story.chapterLabel}
          </span>
        </div>

        {/* 1. Journal Title, Metadata & Illustrated Cover */}
        <header className="space-y-8">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-xs font-sans text-umber">
              <span className={`px-3 py-1 rounded-full border font-medium ${pigment.pill}`}>
                {story.category}
              </span>
              <span>·</span>
              <span>{story.forum}</span>
              <span>·</span>
              <span>{story.year}</span>
              <span>·</span>
              <span>{story.readTime}</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-charcoal leading-[1.08]">
              {story.title}
            </h1>

            <p className="font-serif italic text-xl sm:text-2xl text-charcoal-soft leading-relaxed">
              {story.subtitle}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-sans text-umber">
              <span>
                Documented &amp; led by{' '}
                <strong className="text-charcoal font-medium">{story.advocates}</strong>
              </span>
              <span>·</span>
              <span className="font-hand text-sm text-sage-ink">
                Shared with informed consent
              </span>
            </div>
          </div>

          {/* Illustrated Story Cover */}
          <figure className="space-y-2.5">
            <div className="journal-sheet rounded-2xl p-4 sm:p-6">
              <div className={`relative aspect-[16/9] w-full rounded-xl overflow-hidden ${pigment.coverBg}`}>
                <WatercolorArtwork
                  theme={story.coverVariant}
                  alt={`Watercolor illustration for ${story.title}`}
                />
              </div>
            </div>
            <figcaption className="font-hand text-sm text-umber text-center">
              {story.marginNote}
            </figcaption>
          </figure>
        </header>

        {/* 2. Opening Passage & Long-Form Body */}
        <div className="journal-sheet rounded-2xl p-7 sm:p-11 lg:p-14 space-y-10 surface-ivory">
          <p className="journal-drop-cap text-lg sm:text-xl text-charcoal leading-[1.8] font-sans">
            {story.openingPassage}
          </p>

          <BotanicalDivider variant="quill" />

          {/* 3. Main Long-Form Story Sections */}
          <div className="space-y-10">
            {story.narrativeSections.map((sec, idx) => (
              <section key={idx} className="space-y-5">
                <div className="space-y-1">
                  {sec.annotation && (
                    <span className="font-hand text-sm text-terracotta-ink block">
                      Margin note · {sec.annotation}
                    </span>
                  )}
                  <h2 className="font-serif text-2xl sm:text-3xl font-medium text-charcoal">
                    {sec.heading}
                  </h2>
                </div>

                <div className="space-y-5 text-base sm:text-[17px] text-charcoal-soft leading-[1.85] font-sans">
                  {sec.body.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>

                {sec.pullQuote && (
                  <blockquote className={`my-7 py-6 px-7 rounded-xl border-l-2 font-serif italic text-xl sm:text-2xl text-charcoal leading-relaxed ${pigment.quoteBg} ${pigment.quoteBorder}`}>
                    &ldquo;{sec.pullQuote}&rdquo;
                  </blockquote>
                )}
              </section>
            ))}
          </div>

          <BotanicalDivider variant="olive" />

          {/* 4. Case Record & Humanitarian Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-sans">
            <div className="p-6 rounded-xl bg-terracotta-tint/70 border border-terracotta/30 space-y-2.5">
              <h3 className="font-hand text-base text-terracotta-ink flex items-center gap-2">
                <Scale className="w-4 h-4 text-terracotta-dark" />
                <span>Constitutional &amp; Legal Substance</span>
              </h3>
              <p className="text-sm leading-relaxed text-charcoal-soft">
                {story.legalSummary}
              </p>
            </div>

            <div className="p-6 rounded-xl bg-teal-tint/75 border border-teal/30 space-y-2.5">
              <h3 className="font-hand text-base text-teal-ink flex items-center gap-2">
                <Feather className="w-4 h-4 text-teal-dark" />
                <span>Humanitarian &amp; Ground Reality</span>
              </h3>
              <p className="text-sm leading-relaxed text-charcoal-soft">
                {story.fieldReality}
              </p>
            </div>
          </div>

          {/* 5. Invoked Provisions & Precedent */}
          <div className="space-y-4">
            <div className="space-y-2">
              <span className="font-hand text-sm text-umber block">
                Invoked constitutional provisions &amp; principles
              </span>
              <div className="flex flex-wrap gap-2">
                {story.provisions.map((prov, i) => (
                  <span
                    key={i}
                    className="px-3.5 py-1 rounded-full bg-paper-parchment border border-paper-edge text-xs font-sans text-charcoal"
                  >
                    {prov}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-xl bg-ochre-tint/85 border border-ochre/40 space-y-2">
              <div className="font-hand text-base text-ochre-ink flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" />
                <span>Precedent &amp; Lasting Impact</span>
              </div>
              <p className="text-sm sm:text-base text-charcoal leading-relaxed font-sans">
                {story.impactVerdict}
              </p>
            </div>
          </div>

          {/* Correspondence Footer inside Entry */}
          <div className="pt-6 border-t border-paper-edge flex flex-wrap items-center justify-between gap-4">
            <span className="font-hand text-sm text-umber">
              Have a testimony or legal inquiry related to this work?
            </span>
            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/918860799513?text=Inquiry%20regarding%20LSI%20Story"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-terracotta-dark hover:bg-terracotta-ink text-paper-ivory text-xs font-sans font-medium transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Write via WhatsApp</span>
              </a>
              <Link
                href="/contact"
                className="px-5 py-2.5 rounded-full bg-teal-dark hover:bg-teal-ink text-paper-ivory text-xs font-sans font-medium transition-colors"
              >
                Write to Us
              </Link>
            </div>
          </div>
        </div>

        {/* 6. Related Journal Entries */}
        <section className="space-y-6 pt-4">
          <div className="flex items-baseline justify-between border-b border-paper-deep pb-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-charcoal">
              Further Entries in the Archive
            </h2>
            <Link
              href="/stories"
              className="text-xs font-sans font-medium text-terracotta-ink hover:underline"
            >
              All Stories
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((rel) => {
              const relPigment = PIGMENT_MAP[rel.accentPigment] || PIGMENT_MAP.terracotta;
              return (
                <Link
                  key={rel.id}
                  href={`/stories/${rel.id}`}
                  className="bg-paper-ivory rounded-xl border border-paper-edge p-5 flex flex-col justify-between gap-4 hover:-translate-y-1 shadow-paper hover:shadow-paper-hover transition-all group"
                >
                  <div className="space-y-2.5">
                    <span className={`inline-block px-2.5 py-0.5 rounded-full border font-hand text-xs ${relPigment.pill}`}>
                      {rel.category} · {rel.year}
                    </span>
                    <h3 className="font-serif text-xl font-medium text-charcoal group-hover:text-terracotta-dark transition-colors leading-snug">
                      {rel.title}
                    </h3>
                    <p className="text-xs text-charcoal-soft font-sans line-clamp-2 leading-relaxed">
                      {rel.openingPassage}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-sans font-medium text-terracotta-ink">
                    <span>Read Entry</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </article>
  );
}
