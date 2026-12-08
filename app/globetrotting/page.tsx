import type { Metadata } from 'next';
import Link from 'next/link';
import {
  MapPin,
  Compass,
  ArrowUpRight,
  ArrowDownRight,
  Feather,
} from 'lucide-react';
import {
  BotanicalDivider,
  CornerBotanical,
} from '@/components/journal/WatercolorDecor';
import {
  InnerPageHero,
  EditorialSectionHeader,
  JournalPullQuote,
  ChapterContinuation,
} from '@/components/journal/JournalPrimitives';
import {
  DISPATCHES,
  CULTURAL_INQUIRY_MODES,
} from '@/components/globetrotting/globetrotting-data';
import {
  HeroTravelogueArtwork,
  BackpackerJournalArtwork,
  CulturalInquiryArtwork,
  DispatchArtwork,
} from '@/components/globetrotting/TravelogueArtwork';
import FieldRouteLedger from '@/components/globetrotting/FieldRouteLedger';

export const metadata: Metadata = {
  title: 'Globetrotting and Human Rights | The Lingering Shadows Initiative',
  description:
    'LSI travels across the world covering ground reports and telling stories through cuisines, treks, swims, art, music, and heritage walks.',
  openGraph: {
    title: 'Globetrotting and Human Rights | The Lingering Shadows Initiative',
    description:
      'Rights have no borders, and neither do our stories. Follow our routes and read authentic dispatches from our field expeditions across India and beyond.',
    url: 'https://lingeringshadowsinitiative.com/globetrotting',
    type: 'website',
  },
};

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Globetrotting and Human Rights',
  description:
    'LSI travels across the world covering ground reports and telling stories through cuisines, treks, swims, art, music, and heritage walks.',
  url: 'https://lingeringshadowsinitiative.com/globetrotting',
  isPartOf: {
    '@type': 'WebSite',
    name: 'The Lingering Shadows Initiative',
    url: 'https://lingeringshadowsinitiative.com',
  },
  breadcrumb: {
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Opening Folio',
        item: 'https://lingeringshadowsinitiative.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Globetrotting',
        item: 'https://lingeringshadowsinitiative.com/globetrotting',
      },
    ],
  },
};

const EXPLORATION_NOTES = [
  'Cuisines',
  'Adventure Sports',
  'Treks',
  'Swims',
  'Art',
  'Music',
  'Heritage Walks',
];

export default function GlobetrottingPage() {
  return (
    <div className="bg-paper-ivory">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
      />

      {/* 1. Hero — The Spirit of Wandering */}
      <InnerPageHero
        breadcrumbs={[{ label: 'Globetrotting' }]}
        chapterLabel="Globetrotting Chapter IV · Travelogue"
        chapterColorClass="text-dusty-ink"
        pillText="Travelogue · The Backpacker Ethos"
        pillClassName="bg-sage-mint border-sage/70 text-sage-ink"
        surfaceClass="surface-dusty-tint"
        washPrimaryClass="wash-lavender"
        washSecondaryClass="wash-peach"
        showCornerBotanical
        title={(
          <>
            Globetrotting and
            {' '}
            <span className="italic font-normal text-dusty-ink">Human Rights.</span>
          </>
        )}
        description="Rights have no borders, and neither do our stories. Follow our routes and read authentic dispatches from our field expeditions across India and beyond."
        actions={(
          <>
            <a
              href="#five-waypoints"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-charcoal hover:bg-lavender-ink text-paper-white text-xs font-sans font-medium tracking-wide transition-colors shadow-sm"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Follow the Five Waypoints</span>
            </a>
            <a
              href="#field-dispatches"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-paper-white hover:bg-sage-mint/55 border border-sage/75 text-charcoal text-xs font-sans font-medium transition-colors"
            >
              <span>Read 5 Field Dispatches</span>
              <ArrowDownRight className="w-3.5 h-3.5 text-sage-ink" />
            </a>
          </>
        )}
        aside={(
          <div className="relative space-y-3">
            <div className="relative journal-sheet rounded-2xl p-3 sm:p-4 border-dusty/55 bg-paper-white overflow-hidden">
              <div
                className="absolute -inset-6 wash-ochre opacity-35 pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative aspect-[640/460] w-full rounded-xl overflow-hidden bg-paper-ivory">
                <HeroTravelogueArtwork />
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <p className="font-hand text-xs sm:text-sm text-dusty-ink">
                Field routes · Delhi NCR · Assam · Tamil Nadu · Geneva · Nottingham
              </p>
              <span className="font-hand text-xs text-umber">
                Journal Folio IV
              </span>
            </div>
          </div>
        )}
        footnote={(
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <span className="inline-flex items-center gap-1.5 text-sage-ink font-medium">
              <Compass className="w-3.5 h-3.5" />
              <span>5 Field Stations</span>
            </span>
            <span className="text-paper-deep" aria-hidden="true">·</span>
            <span>28°36′N Delhi</span>
            <span className="text-paper-deep" aria-hidden="true">·</span>
            <span>26°12′N Assam</span>
            <span className="text-paper-deep" aria-hidden="true">·</span>
            <span>46°12′N Geneva</span>
            <span className="text-paper-deep" aria-hidden="true">·</span>
            <span>52°56′N Nottingham</span>
            <span className="text-paper-deep" aria-hidden="true">·</span>
            <span>11°00′N Coimbatore</span>
          </div>
        )}
      />

      {/* 2. The Philosophy of Backpackers & Vagabonds */}
      <section className="relative py-16 sm:py-24 surface-ivory border-b border-paper-edge overflow-hidden">
        <div
          className="absolute -top-20 right-12 w-[420px] h-[300px] wash-sage opacity-45 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-24 left-8 w-[380px] h-[280px] wash-lavender opacity-40 pointer-events-none"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Editorial Chapter Narrative */}
            <div className="lg:col-span-7 journal-sheet rounded-2xl p-7 sm:p-11 space-y-6 bg-paper-white relative overflow-hidden">
              <CornerBotanical
                position="top-right"
                className="hidden sm:block absolute top-3 right-3 opacity-60"
              />

              <div className="space-y-2 border-b border-paper-edge pb-4 relative z-10">
                <span className="font-hand text-base text-lavender-ink block">
                  The Philosophy of Backpackers &amp; Vagabonds
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-charcoal leading-tight">
                  Carrying stories across borders.
                </h2>
              </div>

              <div className="space-y-4 text-base sm:text-[17px] text-charcoal-soft leading-[1.82] font-sans relative z-10">
                <p className="journal-drop-cap">
                  LSI is the story of stories it has nurtured, the voice of the voiceless, and
                  the face of faceless non-entities that are trapped in the binaries of statehood.
                  Carrying forward its vision of creating a global network of passionate young
                  lawyers, practitioners, activists, storytellers, artists, and human rights
                  advocates, the founders of LSI live the philosophy of backpackers and vagabonds.
                </p>
                <p>
                  The LSI team travels across the world where they cover ground reports and tell
                  stories about different places, through cuisines, adventure sports, treks, swims,
                  art, music, and heritage walks as exercises to explore cultures.
                </p>
              </div>

              {/* Handwritten Cultural Exploration Margin Index */}
              <div className="flex flex-wrap items-center gap-2 pt-1 relative z-10">
                {EXPLORATION_NOTES.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 rounded-full bg-paper-ivory border border-paper-edge font-hand text-xs sm:text-sm text-charcoal-soft"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <JournalPullQuote
                quote="The team LSI looks forward to organising workshops and retreats in different parts of the world to offer a select few a slice of this life—living, travelling and working in true bohemian style."
                attribution="Way Ahead · Field Workshops & Retreats"
                borderClass="border-sage-forest"
                washClass="bg-sage-mint/55"
                quoteMarkClass="text-sage-ink"
              />
            </div>

            {/* Right Composition: Open Field Notebook Motif */}
            <aside className="lg:col-span-5 space-y-5">
              <div className="relative journal-sheet rounded-2xl p-5 sm:p-7 border-sage/60 bg-paper-white">
                <div className="flex items-center justify-between border-b border-paper-edge pb-3 mb-4">
                  <span className="font-hand text-sm text-sage-ink flex items-center gap-1.5">
                    <Feather className="w-3.5 h-3.5 text-sage-forest" />
                    <span>Field Notebook · Margin Notes</span>
                  </span>
                  <span className="font-hand text-xs text-umber">Folio IV</span>
                </div>

                <div className="relative aspect-[460/320] w-full rounded-xl overflow-hidden bg-paper-ivory border border-paper-edge/80">
                  <BackpackerJournalArtwork />
                </div>

                <div className="mt-4 pt-3 border-t border-paper-edge space-y-1.5">
                  <p className="font-hand text-sm text-charcoal leading-relaxed">
                    &ldquo;Travel not merely to arrive, but to listen—by hearths, riverbanks,
                    and trails beyond the courtroom.&rdquo;
                  </p>
                  <p className="font-hand text-xs text-umber">
                    Interpretive journal plate · Backpacker &amp; vagabond ethos
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 3. The Five Waypoints — Field Route Ledger */}
      <section
        id="five-waypoints"
        className="scroll-mt-24 relative py-16 sm:py-24 surface-sage-tint border-b border-paper-edge overflow-hidden"
      >
        <div
          className="absolute top-10 -left-16 w-[440px] h-[320px] wash-dusty opacity-50 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-8 right-0 w-[420px] h-[300px] wash-lavender opacity-45 pointer-events-none"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 relative z-10">
          <EditorialSectionHeader
            eyebrow="Field Route Ledger"
            title="Five Waypoints"
            description="An illustrated route index linking LSI’s field stations across India and international legal and academic forums."
            eyebrowColor="text-dusty-ink"
            borderClass="border-sage/45"
          />

          <FieldRouteLedger />
        </div>
      </section>

      {/* 4. Four Modes of Cultural Inquiry */}
      <section
        id="cultural-inquiry"
        className="relative py-16 sm:py-24 surface-dusty-tint border-b border-paper-edge overflow-hidden"
      >
        <div
          className="absolute -top-16 right-1/4 w-[480px] h-[340px] wash-peach opacity-45 pointer-events-none"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
          <EditorialSectionHeader
            eyebrow="Experiential Immersion"
            title="Four Modes of Cultural Inquiry"
            description="How LSI explores local history, memory, and community resilience beyond formal archives."
            eyebrowColor="text-lavender-ink"
            borderClass="border-dusty/45"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CULTURAL_INQUIRY_MODES.map((mode) => (
              <article
                key={mode.id}
                className={`group relative bg-paper-white rounded-2xl border p-5 sm:p-7 shadow-paper hover:shadow-paper-hover transition-all overflow-hidden ${mode.borderClass}`}
              >
                <div
                  className={`absolute -bottom-16 -right-16 w-64 h-48 ${mode.washClass} opacity-45 pointer-events-none`}
                  aria-hidden="true"
                />

                <div className="relative z-10 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={`px-3 py-0.5 rounded-full border font-hand text-xs sm:text-sm ${mode.pillClass}`}>
                      {mode.modeIndex}
                    </span>
                    <span className="font-hand text-xs text-umber">
                      {mode.sensoryNote}
                    </span>
                  </div>

                  <div className="relative aspect-[440/270] w-full rounded-xl overflow-hidden bg-paper-ivory border border-paper-edge/85 p-2">
                    <CulturalInquiryArtwork
                      mode={mode.id}
                      alt={`Watercolor editorial vignette for ${mode.label}: ${mode.sensoryNote}`}
                    />
                  </div>

                  <div className="space-y-2 pt-1">
                    <h3 className="font-serif font-medium text-2xl sm:text-[1.7rem] text-charcoal leading-snug">
                      {mode.label}
                    </h3>
                    <p className="text-sm sm:text-base text-charcoal-soft leading-[1.75] font-sans">
                      {mode.desc}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Five Field Dispatches — Postcards from the Field */}
      <section
        id="field-dispatches"
        className="scroll-mt-24 relative py-16 sm:py-24 surface-parchment overflow-hidden"
      >
        <div
          className="absolute top-24 -left-24 w-[480px] h-[360px] wash-rose opacity-40 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-40 -right-24 w-[520px] h-[380px] wash-sage opacity-40 pointer-events-none"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
          <EditorialSectionHeader
            eyebrow="Field Route & Waypoints"
            title="Postcards from the Field"
            eyebrowColor="text-sage-ink"
            borderClass="border-dusty/45"
            rightSlot={(
              <span className="font-hand text-sm sm:text-base text-umber">
                {DISPATCHES.length}
                {' '}
                Field Dispatch Stations
              </span>
            )}
          />

          <div className="space-y-10">
            {DISPATCHES.map((d, idx) => {
              const isLandscapeSpread = d.id === 'coimbatore-ghats';
              const reverseOnDesktop = !isLandscapeSpread && idx % 2 === 1;

              return (
                <article
                  id={d.id}
                  key={d.id}
                  className={`scroll-mt-24 relative bg-paper-white rounded-2xl border p-6 sm:p-9 lg:p-11 shadow-paper hover:shadow-paper-hover transition-all overflow-hidden ${d.accent}`}
                >
                  <div
                    className={`absolute -top-16 -right-16 w-72 h-56 ${d.washClass} opacity-45 pointer-events-none`}
                    aria-hidden="true"
                  />

                  <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                    {/* Interpretive Watercolor Plate */}
                    <figure
                      className={`space-y-2.5 ${
                        isLandscapeSpread
                          ? 'lg:col-span-6'
                          : `lg:col-span-5 ${reverseOnDesktop ? 'lg:order-2' : ''}`
                      }`}
                    >
                      <div className="rounded-xl bg-paper-ivory border border-paper-edge p-2.5 sm:p-3">
                        <div className="relative aspect-[460/300] w-full rounded-lg overflow-hidden">
                          <DispatchArtwork
                            dispatchId={d.id}
                            alt={`${d.plateCaption} for ${d.title}`}
                          />
                        </div>
                      </div>
                      <figcaption className="font-hand text-xs text-umber text-center">
                        {d.plateCaption}
                        {' · Entry '}
                        {d.number}
                      </figcaption>
                    </figure>

                    {/* Editorial Dispatch Entry */}
                    <div
                      className={`space-y-5 ${
                        isLandscapeSpread
                          ? 'lg:col-span-6'
                          : `lg:col-span-7 ${reverseOnDesktop ? 'lg:order-1' : ''}`
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-paper-edge pb-3.5">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-hand text-sm sm:text-base text-lavender-ink">
                            {d.badge}
                          </span>
                          <span className="text-paper-deep" aria-hidden="true">·</span>
                          <span className="font-hand text-xs sm:text-sm text-umber">
                            {d.stop}
                            {' · Entry '}
                            {d.number}
                          </span>
                        </div>

                        <span className={`px-3 py-0.5 rounded-full border text-xs font-sans ${d.pill}`}>
                          {d.date}
                        </span>
                      </div>

                      {/* Location & Handwritten Coordinates */}
                      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 text-xs font-sans">
                        <div className="flex items-start gap-2 text-charcoal font-medium">
                          <MapPin className="w-4 h-4 text-sage-forest shrink-0 mt-0.5" />
                          <span>{d.location}</span>
                        </div>
                        <span className="font-hand text-xs sm:text-sm text-umber">
                          Coordinates:
                          {' '}
                          {d.coordinates}
                        </span>
                      </div>

                      {/* Thematic Heading & Project Title */}
                      <div className="space-y-1.5">
                        <p className="font-hand text-sm sm:text-base text-sage-ink">
                          {d.tagline}
                        </p>
                        <h3 className="font-serif text-2xl sm:text-3xl lg:text-[2rem] font-medium text-charcoal leading-tight">
                          {d.title}
                        </h3>
                      </div>

                      <p className="text-sm sm:text-base text-charcoal-soft leading-[1.82] font-sans">
                        {d.description}
                      </p>

                      {/* Destination Link */}
                      <div className="pt-3 border-t border-paper-edge/80 flex flex-wrap items-center justify-between gap-3">
                        <div className="space-y-0.5">
                          {d.relatedContext && (
                            <span className="block font-hand text-xs text-umber">
                              {d.relatedContext}
                            </span>
                          )}
                          <Link
                            href={d.relatedHref}
                            className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-sans font-medium text-lavender-ink hover:text-charcoal transition-colors"
                          >
                            <span className="ink-underline">{d.relatedLabel}</span>
                            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                          </Link>
                        </div>

                        <a
                          href="#five-waypoints"
                          className="font-hand text-xs text-umber hover:text-lavender-ink transition-colors"
                        >
                          Back to Five Waypoints ↑
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Editorial Closing Journal Note */}
          <div className="pt-6 space-y-6 text-center max-w-2xl mx-auto">
            <BotanicalDivider variant="quill" />
            <p className="font-serif italic text-lg sm:text-xl text-charcoal-soft leading-relaxed">
              Every route returns to the same commitment: listening closely, documenting with
              care, and carrying human stories across borders.
            </p>
            <p className="font-hand text-xs sm:text-sm text-umber">
              End of Chapter IV · Globetrotting Travelogue — turn to another chapter below
            </p>
          </div>
        </div>
      </section>

      {/* 6. Related Chapters & Archives */}
      <ChapterContinuation
        links={[
          {
            chapter: 'Chapter II · Reporting',
            title: 'Ground Reports & Field Notebooks',
            description: 'Read The Parchaayi Project and documented testimonies from informal settlements.',
            href: '/stories?filter=Reporting',
            pillClass: 'bg-sage-mint border-sage/70 text-sage-ink',
            borderClass: 'border-sage/75 hover:border-sage-forest',
          },
          {
            chapter: 'Chapter III · People',
            title: 'Founders & Practice Leads',
            description: 'Meet Adv. Ujjaini Chatterji, Adv. Mayurapriyan Thangavel, and the LSI panel.',
            href: '/team',
            pillClass: 'bg-blush-wash border-blush/80 text-blush-ink',
            borderClass: 'border-blush/80 hover:border-blush-rose',
          },
          {
            chapter: 'Chapter VI · Correspondence',
            title: 'Collaborate or Share a Dispatch',
            description: 'Connect with LSI for field partnerships, workshops, or legal inquiries.',
            href: '/contact',
            pillClass: 'bg-lavender-wash border-lavender-periwinkle/55 text-lavender-ink',
            borderClass: 'border-lavender-periwinkle/55 hover:border-lavender-violet',
          },
        ]}
      />
    </div>
  );
}
