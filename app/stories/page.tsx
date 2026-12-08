'use client';

import {
  useState, useMemo, useEffect, Suspense,
} from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Search,
  ArrowUpRight,
  FolderOpen,
  Shield,
  X,
  BookOpen,
  Scale,
  Compass,
  Theater,
  Palette,
  Feather,
} from 'lucide-react';
import CaseFileModal, { CaseDocket } from '@/components/creative/CaseFileModal';
import { ALL_STORIES, STORY_CATEGORIES, StoryEntry } from '@/lib/stories-data';
import {
  WatercolorArtwork,
  BotanicalDivider,
  ArtworkTheme,
} from '@/components/journal/WatercolorDecor';
import {
  InnerPageHero,
  EditorialSectionHeader,
  ChapterContinuation,
} from '@/components/journal/JournalPrimitives';

const CARD_PIGMENTS: Record<
string,
{ border: string; coverBg: string; pill: string; quoteBorder: string; accentText: string }
> = {
  terracotta: {
    border: 'border-lavender-periwinkle/55 hover:border-lavender-violet',
    coverBg: 'bg-lavender-wash/75',
    pill: 'bg-lavender-wash text-lavender-ink border-lavender-periwinkle/55',
    quoteBorder: 'border-lavender-periwinkle',
    accentText: 'text-lavender-ink',
  },
  dusty: {
    border: 'border-dusty/65 hover:border-dusty-dark',
    coverBg: 'bg-dusty-wash/80',
    pill: 'bg-dusty-wash text-dusty-ink border-dusty/60',
    quoteBorder: 'border-dusty-dark',
    accentText: 'text-dusty-ink',
  },
  sage: {
    border: 'border-sage/75 hover:border-sage-forest',
    coverBg: 'bg-sage-wash/80',
    pill: 'bg-sage-mint text-sage-ink border-sage/70',
    quoteBorder: 'border-sage-forest',
    accentText: 'text-sage-ink',
  },
  ochre: {
    border: 'border-butter/95 hover:border-butter-dark',
    coverBg: 'bg-butter-wash/85',
    pill: 'bg-butter-wash text-butter-ink border-butter/90',
    quoteBorder: 'border-butter-dark',
    accentText: 'text-butter-ink',
  },
  rose: {
    border: 'border-blush/85 hover:border-blush-rose',
    coverBg: 'bg-blush-wash/80',
    pill: 'bg-blush-wash text-blush-ink border-blush/80',
    quoteBorder: 'border-blush-rose',
    accentText: 'text-blush-ink',
  },
  lavender: {
    border: 'border-lavender-periwinkle/55 hover:border-lavender-violet',
    coverBg: 'bg-lavender-wash/75',
    pill: 'bg-lavender-wash text-lavender-ink border-lavender-periwinkle/55',
    quoteBorder: 'border-lavender-periwinkle',
    accentText: 'text-lavender-ink',
  },
  teal: {
    border: 'border-sage/75 hover:border-sage-forest',
    coverBg: 'bg-sage-wash/80',
    pill: 'bg-sage-mint text-sage-ink border-sage/70',
    quoteBorder: 'border-sage-forest',
    accentText: 'text-sage-ink',
  },
};

interface ChapterThemeConfig {
  chapterLabel: string;
  pillText: string;
  pillClassName: string;
  surfaceClass: string;
  washPrimaryClass: string;
  washSecondaryClass: string;
  chapterColorClass: string;
  artworkTheme: ArtworkTheme;
  artworkCaption: string;
  titlePrefix: string;
  titleItalic: string;
  description: string;
  layoutMode: 'archive' | 'litigation' | 'reporting' | 'expressive';
}

function getChapterTheme(category: string): ChapterThemeConfig {
  const key = category.toLowerCase();

  if (key === 'litigation') {
    return {
      chapterLabel: 'Chapter II · Constitutional Litigation',
      pillText: 'Litigation Docket · Supreme Court & High Courts',
      pillClassName: 'bg-lavender-wash border-lavender-periwinkle/60 text-lavender-ink',
      surfaceClass: 'surface-aged',
      washPrimaryClass: 'wash-lavender',
      washSecondaryClass: 'wash-dusty',
      chapterColorClass: 'text-lavender-ink',
      artworkTheme: 'courthouse',
      artworkCaption: 'Constitutional dignity, habeas corpus & Article 14 / 21 advocacy',
      titlePrefix: 'In the courtroom: ',
      titleItalic: 'the law made to listen.',
      description:
        'Strategic constitutional litigation on behalf of refugees, stateless communities, and marginalised groups—challenging indefinite detention, summary deportation, and discriminatory citizenship laws.',
      layoutMode: 'litigation',
    };
  }

  if (key === 'reporting') {
    return {
      chapterLabel: 'Chapter II · Field Reporting',
      pillText: 'Field Notebooks · Literary Journalism & Dossiers',
      pillClassName: 'bg-sage-mint border-sage/70 text-sage-ink',
      surfaceClass: 'surface-sage-tint',
      washPrimaryClass: 'wash-sage',
      washSecondaryClass: 'wash-dusty',
      chapterColorClass: 'text-sage-ink',
      artworkTheme: 'parchaayi',
      artworkCaption: 'Empirical field notebooks compiled with informed consent',
      titlePrefix: 'Field notebooks: ',
      titleItalic: 'truths behind blank maps.',
      description:
        'Independent literary journalism, empirical ground reports, and investigative dossiers documenting the lived realities of migrant workers, refugees, and urban margins.',
      layoutMode: 'reporting',
    };
  }

  if (key === 'theatre' || key === 'film') {
    return {
      chapterLabel: 'Chapter II · Theatre & Screen',
      pillText: 'Stage & Screen · Bilingual Theatre & Documentary Dialogues',
      pillClassName: 'bg-blush-wash border-blush/80 text-blush-ink',
      surfaceClass: 'surface-creed-tint',
      washPrimaryClass: 'wash-rose',
      washSecondaryClass: 'wash-ochre',
      chapterColorClass: 'text-blush-ink',
      artworkTheme: 'theatre',
      artworkCaption: 'Original bilingual stagecraft in English & Tamil alongside documentary screenings',
      titlePrefix: 'On stage & screen: ',
      titleItalic: 'piercing apathy with presence.',
      description:
        'Bilingual live theatre in English and Tamil and independent documentary film screenings followed by unscripted public dialogues.',
      layoutMode: 'expressive',
    };
  }

  if (key === 'art') {
    return {
      chapterLabel: 'Chapter II · Visual Arts',
      pillText: 'Canvas & Exhibition · Fine Art as Human Rights Witness',
      pillClassName: 'bg-peach-wash border-peach text-peach-ink',
      surfaceClass: 'surface-creed-tint',
      washPrimaryClass: 'wash-peach',
      washSecondaryClass: 'wash-rose',
      chapterColorClass: 'text-peach-ink',
      artworkTheme: 'canvas',
      artworkCaption: 'Fine art exhibited across international embassies & cultural galleries',
      titlePrefix: 'On page & canvas: ',
      titleItalic: 'pigment bearing witness.',
      description:
        'Visual art exhibitions exploring displacement, statehood binaries, and resilience across international embassies and cultural galleries.',
      layoutMode: 'expressive',
    };
  }

  if (key === 'storytelling') {
    return {
      chapterLabel: 'Chapter II · Oral Storytelling',
      pillText: 'Folklore & Parables · Unveil Tales Untold',
      pillClassName: 'bg-butter-wash border-butter/90 text-butter-ink',
      surfaceClass: 'surface-creed-tint',
      washPrimaryClass: 'wash-ochre',
      washSecondaryClass: 'wash-peach',
      chapterColorClass: 'text-butter-ink',
      artworkTheme: 'folklore',
      artworkCaption: 'World folklore, fairy tales, and sci-fi woven with constitutional values',
      titlePrefix: 'Oral storytelling: ',
      titleItalic: 'parables of conscience.',
      description:
        'World folklore, fairy tales, and science fiction woven with constitutional morals of equality, fraternity, free speech, and scientific temper across schools and universities.',
      layoutMode: 'expressive',
    };
  }

  return {
    chapterLabel: 'Chapter II · National Archive',
    pillText: 'National Story & Legal Register · Confidential Archive',
    pillClassName: 'bg-lavender-wash border-lavender-periwinkle/55 text-lavender-ink',
    surfaceClass: 'surface-archive-tint',
    washPrimaryClass: 'wash-lavender',
    washSecondaryClass: 'wash-rose',
    chapterColorClass: 'text-lavender-ink',
    artworkTheme: 'hero',
    artworkCaption: 'Courtroom dockets, field notebooks, theatre, and visual art — told with consent',
    titlePrefix: 'Told with consent, ',
    titleItalic: 'told with care.',
    description:
      'Each story is shared with the consent of those who lived it. Where identities must be protected against retaliation or deportation, we anonymise and illustrate rather than photograph.',
    layoutMode: 'archive',
  };
}

function LitigationDossierCard({
  story,
  onOpenDocket,
}: {
  story: StoryEntry;
  onOpenDocket: () => void;
}) {
  const pigment = CARD_PIGMENTS[story.accentPigment] || CARD_PIGMENTS.dusty;
  return (
    <article
      className={`bg-paper-white rounded-2xl border p-6 sm:p-9 lg:p-10 shadow-paper hover:shadow-paper-hover transition-all ${pigment.border}`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 space-y-4">
          <Link
            href={`/stories/${story.id}`}
            className={`block relative aspect-[4/3] rounded-xl border border-paper-edge overflow-hidden ${pigment.coverBg}`}
          >
            <WatercolorArtwork theme={story.coverVariant} alt={story.title} />
          </Link>
          <div className="p-4 rounded-xl bg-paper-cool border border-paper-edge space-y-2 text-xs font-sans">
            <div className="flex items-center justify-between gap-2">
              <span className="font-hand text-sm text-lavender-ink">{story.chapterLabel}</span>
              <span className="text-umber">{story.year}</span>
            </div>
            <div className="text-charcoal font-medium">{story.forum}</div>
            <div className="text-umber">
              Advocate:
              {' '}
              {story.advocates}
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-5">
          <div className="space-y-2">
            <Link href={`/stories/${story.id}`}>
              <h3 className="font-serif text-3xl sm:text-4xl font-medium text-charcoal hover:text-lavender-ink transition-colors leading-tight">
                {story.title}
              </h3>
            </Link>
            <p className="font-serif italic text-lg text-charcoal-soft leading-relaxed">
              {story.subtitle}
            </p>
          </div>

          <blockquote
            className={`font-serif italic text-base sm:text-lg text-charcoal border-l-2 pl-4 py-0.5 ${pigment.quoteBorder}`}
          >
            &ldquo;
            {story.quote}
            &rdquo;
          </blockquote>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm font-sans">
            <div className="p-4 rounded-xl bg-lavender-wash/50 border border-lavender-periwinkle/40 space-y-1.5">
              <span className="font-hand text-sm text-lavender-ink block">
                Constitutional Substance
              </span>
              <p className="text-charcoal-soft leading-relaxed">{story.legalSummary}</p>
            </div>
            <div className="p-4 rounded-xl bg-dusty-wash/55 border border-dusty/50 space-y-1.5">
              <span className="font-hand text-sm text-dusty-ink block">
                Humanitarian Reality
              </span>
              <p className="text-charcoal-soft leading-relaxed">{story.fieldReality}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {story.provisions.map((prov) => (
              <span
                key={prov}
                className="px-3 py-1 rounded-full bg-paper-cool border border-paper-edge text-xs font-sans text-charcoal"
              >
                {prov}
              </span>
            ))}
          </div>

          <div className="pt-4 border-t border-paper-edge flex flex-wrap items-center justify-between gap-3 text-xs font-sans">
            <Link
              href={`/stories/${story.id}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-charcoal hover:bg-lavender-ink text-paper-white font-medium transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Read Full Case Chapter</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={onOpenDocket}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-paper-lilac hover:bg-lavender-wash border border-lavender-periwinkle/55 text-charcoal font-medium transition-colors"
            >
              <FolderOpen className="w-3.5 h-3.5 text-lavender-ink" />
              <span>Open Quick Docket</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

function ReportingNotebookCard({
  story,
  onOpenDocket,
}: {
  story: StoryEntry;
  onOpenDocket: () => void;
}) {
  return (
    <article className="bg-paper-white rounded-2xl border border-sage/70 hover:border-sage-forest p-6 sm:p-9 lg:p-11 shadow-paper hover:shadow-paper-hover transition-all">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 space-y-3">
          <Link
            href={`/stories/${story.id}`}
            className="block relative aspect-[4/3] rounded-xl bg-sage-wash/75 border border-paper-edge overflow-hidden"
          >
            <WatercolorArtwork theme={story.coverVariant} alt={story.title} />
          </Link>
          <p className="font-hand text-xs text-sage-ink text-center">
            {story.marginNote}
          </p>
        </div>

        <div className="lg:col-span-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-sans">
            <span className="px-3 py-0.5 rounded-full bg-sage-mint border border-sage/70 font-hand text-sm text-sage-ink">
              {story.chapterLabel}
            </span>
            <span className="text-umber">
              {story.forum}
              {' '}
              ·
              {' '}
              {story.year}
            </span>
          </div>

          <div className="space-y-2">
            <Link href={`/stories/${story.id}`}>
              <h3 className="font-serif text-3xl sm:text-4xl font-medium text-charcoal hover:text-sage-ink transition-colors leading-tight">
                {story.title}
              </h3>
            </Link>
            <p className="font-serif italic text-lg text-charcoal-soft">{story.subtitle}</p>
          </div>

          <p className="text-sm sm:text-base text-charcoal-soft leading-relaxed font-sans">
            {story.openingPassage}
          </p>

          <blockquote className="font-serif italic text-base sm:text-lg text-charcoal border-l-2 border-sage-forest pl-4 py-0.5">
            &ldquo;
            {story.quote}
            &rdquo;
          </blockquote>

          <div className="p-4 rounded-xl bg-dusty-wash/55 border border-dusty/50 text-xs sm:text-sm font-sans text-charcoal-soft leading-relaxed">
            <span className="font-hand text-sm text-dusty-ink block mb-1">
              Evidentiary Impact
            </span>
            {story.impactVerdict}
          </div>

          <div className="pt-3 border-t border-paper-edge flex flex-wrap items-center justify-between gap-3 text-xs font-sans">
            <Link
              href={`/stories/${story.id}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-sage-forest hover:bg-sage-ink text-paper-white font-medium transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Read Field Report</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={onOpenDocket}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-sage-mint/70 hover:bg-sage-mint border border-sage/65 text-sage-ink font-medium transition-colors"
            >
              <FolderOpen className="w-3.5 h-3.5" />
              <span>Quick Dossier</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

function ExpressiveArchiveCard({
  story,
  onOpenDocket,
}: {
  story: StoryEntry;
  onOpenDocket: () => void;
}) {
  const pigment = CARD_PIGMENTS[story.accentPigment] || CARD_PIGMENTS.rose;
  return (
    <article
      className={`bg-paper-white rounded-2xl border p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-paper hover:shadow-paper-hover transition-all ${pigment.border}`}
    >
      <div className="space-y-5">
        <Link
          href={`/stories/${story.id}`}
          className={`block relative aspect-[16/10] rounded-xl border border-paper-edge/80 overflow-hidden ${pigment.coverBg}`}
        >
          <WatercolorArtwork theme={story.coverVariant} alt={story.title} />
        </Link>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-sans">
          <span className={`px-3 py-0.5 rounded-full border font-hand text-sm ${pigment.pill}`}>
            {story.chapterLabel}
          </span>
          <span className="text-umber">
            {story.forum}
            {' '}
            ·
            {' '}
            {story.year}
          </span>
        </div>

        <div className="space-y-2">
          <Link href={`/stories/${story.id}`}>
            <h3 className="font-serif text-2xl sm:text-3xl font-medium text-charcoal hover:text-blush-ink transition-colors leading-snug">
              {story.title}
            </h3>
          </Link>
          <p className="text-xs sm:text-sm text-charcoal-soft font-sans leading-relaxed">
            {story.openingPassage}
          </p>
        </div>

        <blockquote
          className={`font-serif italic text-base sm:text-lg text-charcoal border-l-2 pl-4 py-0.5 ${pigment.quoteBorder}`}
        >
          &ldquo;
          {story.quote}
          &rdquo;
        </blockquote>

        <div className="flex flex-wrap gap-1.5">
          {story.provisions.map((prov) => (
            <span
              key={prov}
              className="px-2.5 py-0.5 rounded-full bg-paper-cool border border-paper-edge text-[11px] font-sans text-charcoal-soft"
            >
              {prov}
            </span>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-paper-edge flex items-center justify-between gap-3 text-xs font-sans">
        <Link
          href={`/stories/${story.id}`}
          className={`inline-flex items-center gap-1.5 font-medium hover:text-charcoal transition-colors ink-underline ${pigment.accentText}`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>Read Full Story</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
        <button
          type="button"
          onClick={onOpenDocket}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-paper-lilac/70 hover:bg-lavender-wash border border-paper-edge text-charcoal font-medium transition-colors"
        >
          <FolderOpen className="w-3 h-3 text-blush-ink" />
          <span>Quick Notes</span>
        </button>
      </div>
    </article>
  );
}

function StoriesContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const urlFilter = searchParams.get('filter') || 'All';
  const [selectedCategory, setSelectedCategory] = useState(urlFilter);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDocket, setActiveDocket] = useState<CaseDocket | null>(null);

  useEffect(() => {
    setSelectedCategory(urlFilter);
  }, [urlFilter]);

  const handleSelectCategory = (cat: string) => {
    setSelectedCategory(cat);
    if (cat === 'All') {
      router.replace('/stories', { scroll: false });
    } else {
      router.replace(`/stories?filter=${encodeURIComponent(cat)}`, { scroll: false });
    }
  };

  const chapterTheme = getChapterTheme(selectedCategory);

  const filteredStories = useMemo(() => ALL_STORIES.filter((story) => {
    const matchesCat = selectedCategory === 'All'
        || story.category.toLowerCase() === selectedCategory.toLowerCase();
    const q = searchQuery.toLowerCase();
    const matchesSearch = searchQuery === ''
        || story.title.toLowerCase().includes(q)
        || story.subtitle.toLowerCase().includes(q)
        || story.quote.toLowerCase().includes(q)
        || story.legalSummary.toLowerCase().includes(q)
        || story.forum.toLowerCase().includes(q)
        || story.advocates.toLowerCase().includes(q)
        || story.provisions.some((p) => p.toLowerCase().includes(q));
    return matchesCat && matchesSearch;
  }), [selectedCategory, searchQuery]);

  const breadcrumbs = selectedCategory === 'All'
    ? [{ label: 'Stories & Archive' }]
    : [{ label: 'Stories & Archive', href: '/stories' }, { label: selectedCategory }];

  return (
    <div className="bg-paper-ivory">
      {/* 1. Dynamic Editorial Hero Tailored to Selected Chapter */}
      <InnerPageHero
        breadcrumbs={breadcrumbs}
        chapterLabel={chapterTheme.chapterLabel}
        chapterColorClass={chapterTheme.chapterColorClass}
        pillText={chapterTheme.pillText}
        pillClassName={chapterTheme.pillClassName}
        surfaceClass={chapterTheme.surfaceClass}
        washPrimaryClass={chapterTheme.washPrimaryClass}
        washSecondaryClass={chapterTheme.washSecondaryClass}
        title={(
          <>
            {chapterTheme.titlePrefix}
            <span className="italic font-normal text-lavender-ink">
              {chapterTheme.titleItalic}
            </span>
          </>
        )}
        description={chapterTheme.description}
        aside={(
          <div className="relative max-w-md mx-auto">
            <div className="rounded-2xl bg-paper-white/85 border border-paper-edge p-3 sm:p-4 shadow-paper">
              <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-paper-ivory">
                <WatercolorArtwork
                  theme={chapterTheme.artworkTheme}
                  alt={chapterTheme.artworkCaption}
                />
              </div>
            </div>
            <p className="font-hand text-xs sm:text-sm text-umber text-center mt-2.5">
              {chapterTheme.artworkCaption}
            </p>
          </div>
        )}
        footnote={(
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <span>
              {ALL_STORIES.length}
              {' '}
              published archive entries
            </span>
            <span className="text-paper-deep" aria-hidden="true">·</span>
            <span>Litigation · Reporting · Theatre · Art · Storytelling</span>
            <span className="text-paper-deep" aria-hidden="true">·</span>
            <span className="text-sage-ink font-medium">Shared with informed consent</span>
          </div>
        )}
      />

      <div className={`py-14 sm:py-20 ${chapterTheme.surfaceClass}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* 2. Search & Chapter Filter Desk */}
          <div className="journal-sheet rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
              <div className="relative w-full md:w-[420px]">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-umber" />
                <input
                  type="text"
                  placeholder="Search dockets, forums, advocates, provisions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Search stories and dockets"
                  className="w-full pl-11 pr-10 py-3 bg-paper-cool border border-paper-edge rounded-full text-sm font-sans text-charcoal placeholder:text-umber/75 focus:outline-none focus:border-lavender-periwinkle transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-umber hover:text-charcoal"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="flex items-center justify-between md:justify-end gap-4 font-hand text-sm text-umber">
                <span>
                  Showing
                  {' '}
                  <strong className="text-lavender-ink font-semibold">
                    {filteredStories.length}
                  </strong>
                  {' '}
                  {filteredStories.length === 1 ? 'journal entry' : 'journal entries'}
                </span>
                {(selectedCategory !== 'All' || searchQuery !== '') && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      handleSelectCategory('All');
                    }}
                    className="text-xs font-sans font-medium text-lavender-ink hover:text-charcoal underline"
                  >
                    View All
                  </button>
                )}
              </div>
            </div>

            <div
              className="flex flex-wrap items-center gap-2 pt-3 border-t border-paper-edge"
              role="tablist"
              aria-label="Filter archive by discipline"
            >
              {STORY_CATEGORIES.map((cat) => {
                const isSelected = selectedCategory.toLowerCase() === cat.toLowerCase();
                return (
                  <button
                    type="button"
                    key={cat}
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectCategory(cat)}
                    className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-sans font-medium transition-colors ${
                      isSelected
                        ? 'bg-charcoal text-paper-white shadow-sm'
                        : 'bg-paper-lilac/65 text-charcoal-soft hover:bg-lavender-wash border border-paper-edge'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Bespoke Rendering Based on Discipline View */}
          {(() => {
            if (filteredStories.length === 0) {
              const isFilmFilter = selectedCategory.toLowerCase() === 'film' && searchQuery === '';
              return (
                <div className="journal-sheet rounded-2xl p-10 sm:p-14 text-center space-y-5">
                  <p className="font-serif text-2xl sm:text-3xl text-charcoal">
                    {isFilmFilter
                      ? 'Documentary screenings are archived alongside our Theatre chapter.'
                      : 'No journal entries matched your current filter.'}
                  </p>
                  <p className="text-sm text-charcoal-soft font-sans max-w-lg mx-auto leading-relaxed">
                    {isFilmFilter
                      ? 'LSI curates community screenings of independent documentary cinema as part of our Bilingual Stagecraft & Screen work.'
                      : 'Try clearing your search query or exploring another discipline in the archive.'}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                    {selectedCategory.toLowerCase() === 'film' && (
                      <Link
                        href="/stories/bilingual-theatre"
                        className="px-5 py-2.5 rounded-full bg-blush-wash border border-blush/80 text-blush-ink text-xs font-sans font-medium hover:bg-blush/30 transition-colors"
                      >
                        Read Bilingual Stagecraft &amp; Screenings
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        handleSelectCategory('All');
                        setSearchQuery('');
                      }}
                      className="px-5 py-2.5 rounded-full bg-charcoal text-paper-white text-xs font-sans font-medium"
                    >
                      Reset Filters
                    </button>
                  </div>
                </div>
              );
            }

            if (chapterTheme.layoutMode === 'litigation') {
              return (
                <div className="space-y-10">
                  <EditorialSectionHeader
                    eyebrow="Litigation Registry · Active & Precedent Filings"
                    title="Structured Constitutional Case Entries"
                    description="Cases are presented with forum, advocates of record, invoked provisions, and verified humanitarian context."
                    eyebrowColor="text-lavender-ink"
                  />

                  <div className="space-y-8">
                    {filteredStories.map((story) => (
                      <LitigationDossierCard
                        key={story.id}
                        story={story}
                        onOpenDocket={() => setActiveDocket(story)}
                      />
                    ))}
                  </div>
                </div>
              );
            }

            if (chapterTheme.layoutMode === 'reporting') {
              return (
                <div className="space-y-10">
                  <EditorialSectionHeader
                    eyebrow="Field Dispatches · Literary Journalism"
                    title="Empirical Reports & Notebooks"
                    description="First-hand documentation from informal settlements and border districts—preserved with strict consent."
                    eyebrowColor="text-sage-ink"
                    borderClass="border-sage/45"
                  />

                  <div className="space-y-8">
                    {filteredStories.map((story) => (
                      <ReportingNotebookCard
                        key={story.id}
                        story={story}
                        onOpenDocket={() => setActiveDocket(story)}
                      />
                    ))}
                  </div>
                </div>
              );
            }

            if (chapterTheme.layoutMode === 'expressive') {
              return (
                <div className="space-y-10">
                  <EditorialSectionHeader
                    eyebrow="Creative & Cultural Resistance"
                    title="Stagecraft, Fine Art & Living Folklore"
                    description="Where legal conscience crosses onto stage, canvas, and campus dialogue."
                    eyebrowColor="text-blush-ink"
                    borderClass="border-blush/50"
                  />

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {filteredStories.map((story) => (
                      <ExpressiveArchiveCard
                        key={story.id}
                        story={story}
                        onOpenDocket={() => setActiveDocket(story)}
                      />
                    ))}
                  </div>

                  {/* Authentic Creative Portfolios Strip (links to existing PDFs & Team page) */}
                  <div className="rounded-2xl bg-paper-white border border-blush/70 p-7 sm:p-9 shadow-paper grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                    <div className="space-y-2">
                      <span className="font-hand text-sm text-blush-ink block">
                        Founders’ Creative Portfolios &amp; Commissions
                      </span>
                      <h3 className="font-serif text-2xl sm:text-3xl font-medium text-charcoal">
                        Explore Artist &amp; Storytelling Portfolios
                      </h3>
                      <p className="text-xs sm:text-sm text-charcoal-soft font-sans leading-relaxed">
                        Download Adv. Ujjaini Chatterji’s
                        {' '}
                        <em>Unveil Tales Untold</em>
                        {' '}
                        portfolio or Adv. Mayurapriyan Thangavel’s fine-art exhibition portfolio
                        on the Founders &amp; Team page.
                      </p>
                    </div>
                    <div className="flex flex-wrap md:justify-end gap-3">
                      <Link
                        href="/team#founders"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-charcoal hover:bg-lavender-ink text-paper-white text-xs font-sans font-medium transition-colors"
                      >
                        <Palette className="w-3.5 h-3.5" />
                        <span>View Portfolios on Team Page</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-blush-wash hover:bg-blush/35 border border-blush/80 text-blush-ink text-xs font-sans font-medium transition-colors"
                      >
                        <Theater className="w-3.5 h-3.5" />
                        <span>Stage / Exhibition Inquiry</span>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <div className="space-y-12">
                {/* Quick Chapter Doorways */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    {
                      label: 'Litigation',
                      sub: 'Courtroom Dockets',
                      icon: Scale,
                      tint: 'bg-lavender-wash/70 border-lavender-periwinkle/55 text-lavender-ink',
                      filter: 'Litigation',
                    },
                    {
                      label: 'Reporting',
                      sub: 'Field Notebooks',
                      icon: Compass,
                      tint: 'bg-sage-mint/70 border-sage/70 text-sage-ink',
                      filter: 'Reporting',
                    },
                    {
                      label: 'Theatre',
                      sub: 'Stage & Screen',
                      icon: Theater,
                      tint: 'bg-blush-wash/70 border-blush/80 text-blush-ink',
                      filter: 'Theatre',
                    },
                    {
                      label: 'Art & Parables',
                      sub: 'Canvas & Folklore',
                      icon: Feather,
                      tint: 'bg-butter-wash/80 border-butter/90 text-butter-ink',
                      filter: 'Art',
                    },
                  ].map((ch) => {
                    const Icon = ch.icon;
                    return (
                      <button
                        type="button"
                        key={ch.label}
                        onClick={() => handleSelectCategory(ch.filter)}
                        className={`text-left p-4 sm:p-5 rounded-xl border transition-all hover:-translate-y-0.5 shadow-sm hover:shadow-paper ${ch.tint}`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <Icon className="w-4 h-4" />
                          <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                        </div>
                        <div className="font-serif text-lg sm:text-xl font-medium text-charcoal">
                          {ch.label}
                        </div>
                        <div className="font-hand text-xs opacity-90">{ch.sub}</div>
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredStories.map((story) => {
                    const pigment = CARD_PIGMENTS[story.accentPigment] || CARD_PIGMENTS.terracotta;
                    return (
                      <article
                        key={story.id}
                        className={`bg-paper-white rounded-2xl border p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-paper hover:shadow-paper-hover group ${pigment.border}`}
                      >
                        <div className="space-y-4">
                          <Link
                            href={`/stories/${story.id}`}
                            className={`block relative aspect-[16/10] rounded-xl border border-paper-edge/80 overflow-hidden ${pigment.coverBg}`}
                          >
                            <WatercolorArtwork theme={story.coverVariant} alt={story.title} />
                          </Link>

                          <div className="flex items-center justify-between text-xs font-sans">
                            <span
                              className={`px-2.5 py-0.5 rounded-full border font-hand text-sm ${pigment.pill}`}
                            >
                              {story.category}
                            </span>
                            <span className="text-umber">{story.year}</span>
                          </div>

                          <div>
                            <span className="text-[11px] font-sans text-umber block">
                              {story.forum}
                            </span>
                            <Link href={`/stories/${story.id}`}>
                              <h2 className="font-serif text-2xl font-medium text-charcoal group-hover:text-lavender-ink transition-colors mt-1 leading-snug">
                                {story.title}
                              </h2>
                            </Link>
                          </div>

                          <blockquote
                            className={`font-serif italic text-sm text-charcoal leading-relaxed border-l-2 pl-3 py-0.5 ${pigment.quoteBorder}`}
                          >
                            &ldquo;
                            {story.quote}
                            &rdquo;
                          </blockquote>

                          <p className="text-xs text-charcoal-soft leading-relaxed font-sans line-clamp-3">
                            {story.openingPassage}
                          </p>

                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {story.provisions.slice(0, 2).map((prov) => (
                              <span
                                key={prov}
                                className="px-2.5 py-0.5 bg-paper-cool border border-paper-edge rounded-full text-[11px] text-charcoal-soft font-sans"
                              >
                                {prov}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="pt-5 mt-6 border-t border-paper-edge flex items-center justify-between gap-2 text-xs font-sans">
                          <Link
                            href={`/stories/${story.id}`}
                            className="inline-flex items-center gap-1.5 font-medium text-lavender-ink hover:text-charcoal transition-colors ink-underline"
                          >
                            <BookOpen className="w-3.5 h-3.5" />
                            <span>Read Story</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>

                          <button
                            type="button"
                            onClick={() => setActiveDocket(story)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-paper-lilac/70 hover:bg-lavender-wash border border-paper-edge text-charcoal text-[11px] font-medium transition-colors"
                          >
                            <FolderOpen className="w-3 h-3 text-sage-forest" />
                            <span>Quick Docket</span>
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })()}

          <BotanicalDivider variant="olive" />

          {/* 4. Protocol of Consent & Identity Safeguards */}
          <div className="rounded-2xl bg-paper-white border border-sage/60 p-7 sm:p-9 flex flex-col sm:flex-row items-center gap-6 shadow-paper">
            <div className="p-4 rounded-xl bg-sage-mint border border-sage/60 shrink-0">
              <Shield className="w-7 h-7 text-sage-ink" />
            </div>
            <div className="space-y-1.5 text-center sm:text-left">
              <h3 className="font-serif text-xl sm:text-2xl font-medium text-charcoal">
                Protocol of Consent &amp; Identity Safeguards
              </h3>
              <p className="text-xs sm:text-sm text-charcoal-soft font-sans leading-relaxed">
                Every testimony, detention observation, and field case published by LSI is
                documented with the informed consent of the affected individuals and community
                leaders. Names are masked where risk of state retaliation exists.
              </p>
            </div>
          </div>
        </div>
      </div>

      <ChapterContinuation
        links={[
          {
            chapter: 'Chapter I · Identity',
            title: 'About LSI & Strategic Pillars',
            description: 'Origins in 2022, Chamber.MU philosophy, and the twelve disciplines of living praxis.',
            href: '/about',
            pillClass: 'bg-sage-mint border-sage/70 text-sage-ink',
            borderClass: 'border-sage/75 hover:border-sage-forest',
          },
          {
            chapter: 'Chapter IV · Travelogue',
            title: 'Globetrotting & Human Rights',
            description: 'Field dispatches across Delhi NCR, Assam, Tamil Nadu, Geneva, and Nottingham.',
            href: '/globetrotting',
            pillClass: 'bg-dusty-wash border-dusty/65 text-dusty-ink',
            borderClass: 'border-dusty/65 hover:border-dusty-dark',
          },
          {
            chapter: 'Chapter III · People',
            title: 'Team, Founders & Portfolios',
            description: 'Read full biographies of our advocates and download creative storytelling & art portfolios.',
            href: '/team',
            pillClass: 'bg-blush-wash border-blush/80 text-blush-ink',
            borderClass: 'border-blush/80 hover:border-blush-rose',
          },
        ]}
      />

      <CaseFileModal docket={activeDocket} onClose={() => setActiveDocket(null)} />
    </div>
  );
}

export default function StoriesPage() {
  return (
    <Suspense
      fallback={(
        <div className="p-20 text-center font-hand text-lg text-umber">
          Opening the story archive...
        </div>
      )}
    >
      <StoriesContent />
    </Suspense>
  );
}
