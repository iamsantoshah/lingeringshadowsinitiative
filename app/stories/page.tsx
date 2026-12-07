'use client';

import { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Search, ArrowUpRight, FolderOpen, Shield, X, BookOpen } from 'lucide-react';
import CaseFileModal, { CaseDocket } from '@/components/creative/CaseFileModal';
import { ALL_STORIES, STORY_CATEGORIES } from '@/lib/stories-data';
import { WatercolorArtwork, BotanicalDivider } from '@/components/journal/WatercolorDecor';

const CARD_PIGMENTS: Record<
  string,
  { border: string; coverBg: string; pill: string; quoteBorder: string }
> = {
  terracotta: {
    border: 'border-terracotta/35 hover:border-terracotta/70',
    coverBg: 'bg-terracotta-tint/85',
    pill: 'bg-terracotta-wash text-terracotta-ink border-terracotta/35',
    quoteBorder: 'border-terracotta',
  },
  dusty: {
    border: 'border-dusty/35 hover:border-dusty/70',
    coverBg: 'bg-dusty-tint/85',
    pill: 'bg-dusty-wash text-dusty-ink border-dusty/35',
    quoteBorder: 'border-dusty',
  },
  sage: {
    border: 'border-sage/45 hover:border-sage-dark/70',
    coverBg: 'bg-sage-tint/85',
    pill: 'bg-sage-wash text-sage-ink border-sage/45',
    quoteBorder: 'border-sage-dark',
  },
  ochre: {
    border: 'border-ochre/45 hover:border-ochre-dark/70',
    coverBg: 'bg-ochre-tint/85',
    pill: 'bg-ochre-wash text-ochre-ink border-ochre/45',
    quoteBorder: 'border-ochre',
  },
  rose: {
    border: 'border-rose/45 hover:border-rose-dark/70',
    coverBg: 'bg-rose-tint/85',
    pill: 'bg-rose-wash text-rose-ink border-rose/45',
    quoteBorder: 'border-rose',
  },
  lavender: {
    border: 'border-lavender/45 hover:border-lavender-dark/70',
    coverBg: 'bg-lavender-tint/85',
    pill: 'bg-lavender-wash text-lavender-ink border-lavender/45',
    quoteBorder: 'border-lavender',
  },
  teal: {
    border: 'border-teal/40 hover:border-teal-dark/70',
    coverBg: 'bg-teal-tint/85',
    pill: 'bg-teal-wash text-teal-ink border-teal/40',
    quoteBorder: 'border-teal',
  },
};

function StoriesContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('filter') || 'All';
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDocket, setActiveDocket] = useState<CaseDocket | null>(null);

  const filteredStories = useMemo(() => {
    return ALL_STORIES.filter((story) => {
      const matchesCat =
        selectedCategory === 'All' ||
        story.category.toLowerCase() === selectedCategory.toLowerCase();
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        searchQuery === '' ||
        story.title.toLowerCase().includes(q) ||
        story.quote.toLowerCase().includes(q) ||
        story.legalSummary.toLowerCase().includes(q) ||
        story.forum.toLowerCase().includes(q) ||
        story.advocates.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="py-16 sm:py-24 surface-archive-tint">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Editorial Page Header */}
        <div className="max-w-3xl mx-auto text-center space-y-5">
          <span className="inline-block px-4 py-1 rounded-full bg-dusty-wash border border-dusty/35 font-hand text-base text-dusty-ink">
            National Story &amp; Legal Register · Confidential Archive
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-medium text-charcoal leading-tight">
            Told with consent,{' '}
            <span className="italic font-normal text-terracotta-dark">
              told with care.
            </span>
          </h1>
          <p className="text-charcoal-soft text-base sm:text-lg leading-relaxed font-sans max-w-2xl mx-auto">
            Each story is shared with the consent of those who lived it. Where identities must be protected against retaliation or deportation, we anonymise and illustrate rather than photograph.
          </p>
        </div>

        {/* Filter & Search Desk */}
        <div className="journal-sheet rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-umber" />
              <input
                type="text"
                placeholder="Search dockets, forums, advocates, keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search stories and dockets"
                className="w-full pl-11 pr-10 py-3 bg-paper-parchment/70 border border-paper-deep rounded-full text-sm font-sans text-charcoal placeholder:text-umber/70 focus:outline-none focus:border-teal transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-umber hover:text-charcoal"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="font-hand text-sm text-umber">
              Showing <strong className="text-terracotta-ink font-semibold">{filteredStories.length}</strong>{' '}
              {filteredStories.length === 1 ? 'journal entry' : 'journal entries'}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-paper-edge">
            {STORY_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory.toLowerCase() === cat.toLowerCase();
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-sans font-medium transition-colors ${
                    isSelected
                      ? 'bg-terracotta-dark text-paper-ivory shadow-sm'
                      : 'bg-paper-parchment/70 text-charcoal-soft hover:bg-paper-aged border border-paper-edge'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Stories Grid */}
        {filteredStories.length === 0 ? (
          <div className="journal-sheet rounded-2xl p-12 text-center space-y-4">
            <p className="font-serif text-2xl text-charcoal">
              No journal entries matched your search.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="px-5 py-2.5 rounded-full bg-terracotta-dark text-paper-ivory text-xs font-sans font-medium"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredStories.map((story) => {
              const pigment = CARD_PIGMENTS[story.accentPigment] || CARD_PIGMENTS.terracotta;
              return (
                <article
                  key={story.id}
                  className={`bg-paper-ivory rounded-2xl border p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-paper hover:shadow-paper-hover group ${pigment.border}`}
                >
                  <div className="space-y-4">
                    {/* Illustrated Cover Vignette */}
                    <Link
                      href={`/stories/${story.id}`}
                      className={`block relative aspect-[16/10] rounded-xl border border-paper-edge/60 overflow-hidden ${pigment.coverBg}`}
                    >
                      <WatercolorArtwork theme={story.coverVariant} alt={story.title} />
                    </Link>

                    <div className="flex items-center justify-between text-xs font-sans">
                      <span className={`px-2.5 py-0.5 rounded-full border font-hand text-sm ${pigment.pill}`}>
                        {story.category}
                      </span>
                      <span className="text-umber">{story.year}</span>
                    </div>

                    <div>
                      <span className="text-[11px] font-sans text-umber block">
                        {story.forum}
                      </span>
                      <Link href={`/stories/${story.id}`}>
                        <h2 className="font-serif text-2xl font-medium text-charcoal group-hover:text-terracotta-dark transition-colors mt-1 leading-snug">
                          {story.title}
                        </h2>
                      </Link>
                    </div>

                    <blockquote className={`font-serif italic text-sm text-charcoal leading-relaxed border-l-2 pl-3 py-0.5 ${pigment.quoteBorder}`}>
                      &ldquo;{story.quote}&rdquo;
                    </blockquote>

                    <p className="text-xs text-charcoal-soft leading-relaxed font-sans line-clamp-3">
                      {story.openingPassage}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {story.provisions.slice(0, 2).map((prov, pIdx) => (
                        <span
                          key={pIdx}
                          className="px-2.5 py-0.5 bg-paper-parchment border border-paper-edge rounded-full text-[11px] text-charcoal-soft font-sans"
                        >
                          {prov}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 mt-6 border-t border-paper-edge flex items-center justify-between gap-2 text-xs font-sans">
                    <Link
                      href={`/stories/${story.id}`}
                      className="inline-flex items-center gap-1.5 font-medium text-terracotta-ink hover:text-charcoal transition-colors ink-underline"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Read Story</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>

                    <button
                      onClick={() => setActiveDocket(story)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-paper-parchment hover:bg-paper-aged border border-paper-deep text-charcoal text-[11px] font-medium transition-colors"
                    >
                      <FolderOpen className="w-3 h-3 text-teal-dark" />
                      <span>Quick Docket</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <BotanicalDivider variant="olive" />

        {/* Protocol of Consent & Identity Safeguards */}
        <div className="rounded-2xl bg-sage-tint/85 border border-sage/40 p-7 sm:p-9 flex flex-col sm:flex-row items-center gap-6 shadow-paper">
          <div className="p-4 rounded-xl bg-paper-ivory border border-sage/40 shrink-0">
            <Shield className="w-7 h-7 text-sage-ink" />
          </div>
          <div className="space-y-1.5 text-center sm:text-left">
            <h3 className="font-serif text-xl sm:text-2xl font-medium text-charcoal">
              Protocol of Consent &amp; Identity Safeguards
            </h3>
            <p className="text-xs sm:text-sm text-charcoal-soft font-sans leading-relaxed">
              Every testimony, detention observation, and field case published by LSI is documented with the informed consent of the affected individuals and community leaders. Names are masked where risk of state retaliation exists.
            </p>
          </div>
        </div>
      </div>

      <CaseFileModal docket={activeDocket} onClose={() => setActiveDocket(null)} />
    </div>
  );
}

export default function StoriesPage() {
  return (
    <Suspense
      fallback={
        <div className="p-20 text-center font-hand text-lg text-umber">
          Opening the story archive...
        </div>
      }
    >
      <StoriesContent />
    </Suspense>
  );
}
