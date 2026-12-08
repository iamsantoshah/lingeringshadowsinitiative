import type { Metadata } from 'next';
import Link from 'next/link';
import {
  MapPin,
  Utensils,
  Mountain,
  Music,
  Shield,
  Compass,
  ArrowUpRight,
} from 'lucide-react';
import { WatercolorArtwork, BotanicalDivider } from '@/components/journal/WatercolorDecor';
import {
  InnerPageHero,
  EditorialSectionHeader,
  JournalPullQuote,
  ChapterContinuation,
} from '@/components/journal/JournalPrimitives';

export const metadata: Metadata = {
  title: 'Globetrotting and Human Rights | The Lingering Shadows Initiative',
  description:
    'LSI travels across the world covering ground reports and telling stories through cuisines, treks, swims, art, music, and heritage walks.',
};

const DISPATCHES = [
  {
    id: 'delhi-parchaayi',
    stop: 'Stop I',
    location: 'Delhi NCR Settlements',
    badge: 'Dispatch I · Field Report',
    title: 'The Parchaayi Project',
    tagline: 'Living on the Urban Periphery',
    date: 'Delhi NCR',
    coordinates: '28°36′N 77°12′E',
    accent: 'border-peach hover:border-terracotta',
    pill: 'bg-peach-wash text-peach-ink border-peach',
    description:
      'Visiting temporary settlements of migrant workers and refugees on the outskirts of Delhi NCR. Documenting oral histories, running legal clinics, and tracking the human cost of arbitrary demolitions and eviction notices.',
    relatedHref: '/stories/parchaayi-project',
    relatedLabel: 'Read The Parchaayi Project Report',
  },
  {
    id: 'assam-tribunals',
    stop: 'Stop II',
    location: 'Barak Valley & Guwahati, Assam',
    badge: 'Dispatch II · Statelessness Frontlines',
    title: 'The 1.9 Million Stateless Question',
    tagline: 'Before the Foreigners’ Tribunals',
    date: 'Assam',
    coordinates: '26°12′N 92°56′E',
    accent: 'border-sage/75 hover:border-sage-forest',
    pill: 'bg-sage-mint text-sage-ink border-sage/75',
    description:
      'Traveling across the riverine plains and hill tracts of Assam. Observing proceedings before Foreigners’ Tribunals where impoverished families must produce fifty years of fragile paper trails to prove their right to exist in their own home.',
    relatedHref: '/stories/caa-challenge',
    relatedLabel: 'Read the Citizenship Constitutional Challenge',
  },
  {
    id: 'geneva-csw',
    stop: 'Stop III',
    location: 'Geneva & New York · United Nations',
    badge: 'Dispatch III · Global Solidarity',
    title: 'UN Commission on the Status of Women',
    tagline: 'Multilateral Feminist Advocacy',
    date: 'Geneva · UN CSW',
    coordinates: '46°12′N 06°08′E',
    accent: 'border-butter/95 hover:border-butter-dark',
    pill: 'bg-butter-wash text-butter-ink border-butter/90',
    description:
      'Taking grassroots testimonies from Indian detention centers directly into global multilateral chambers. Demanding that international conventions on statelessness reflect the lived realities of women displaced across South Asia.',
    relatedHref: '/stories/sabera-khatoon',
    relatedLabel: 'Read Sabera Khatoon v. Union of India',
  },
  {
    id: 'nottingham-uk',
    stop: 'Stop IV',
    location: 'University of Nottingham, England',
    badge: 'Dispatch IV · European Jurisprudence',
    title: 'Human Rights Jurisprudence Exchange',
    tagline: 'Alumni Honor & Solutions',
    date: 'Nottingham',
    coordinates: '52°56′N 01°11′W',
    accent: 'border-lavender-periwinkle/65 hover:border-lavender-violet',
    pill: 'bg-lavender-wash text-lavender-ink border-lavender-periwinkle/60',
    description:
      'Bridging cutting-edge European and international human rights jurisprudence with trial court practice in India. Honoured with the 2026 "Your Nottingham Alumni Award" for defense of displaced and refugee communities.',
    relatedHref: '/team#founders',
    relatedLabel: 'View Founders’ Profiles & Recognition',
  },
  {
    id: 'coimbatore-ghats',
    stop: 'Stop V',
    location: 'Coimbatore & Western Ghats, Tamil Nadu',
    badge: 'Dispatch V · Cultural Hearth',
    title: 'Dravidian Heritage Walks & Mountain Treks',
    tagline: 'The Vagabond & Backpacker Ethos',
    date: 'Tamil Nadu',
    coordinates: '11°00′N 76°57′E',
    accent: 'border-dusty/75 hover:border-dusty-dark',
    pill: 'bg-dusty-wash text-dusty-ink border-dusty/70',
    description:
      'Exploring indigenous histories, community kitchen cuisines, mountain paths, and heritage walks as exercises to explore cultures. Recharging our legal practice with the stories shared around village fires and mountain streams.',
    relatedHref: '/stories/bilingual-theatre',
    relatedLabel: 'Explore Tamil & English Stagecraft',
  },
];

const EXPERIENCES = [
  {
    icon: Utensils,
    label: 'Cuisines',
    desc: 'Exploring cultural identity and community resilience through food, community hearths, and shared meals.',
    tint: 'bg-paper-white border-peach',
    iconBg: 'bg-peach-wash',
    iconColor: 'text-peach-ink',
  },
  {
    icon: Mountain,
    label: 'Treks & Swims',
    desc: 'Walking the trails, riverways, and hills that communities have traversed for generations.',
    tint: 'bg-paper-white border-sage/75',
    iconBg: 'bg-sage-mint',
    iconColor: 'text-sage-ink',
  },
  {
    icon: Music,
    label: 'Art & Music',
    desc: 'Listening to unrecorded songs, oral folk traditions, and local visual art outside gallery walls.',
    tint: 'bg-paper-white border-lavender-periwinkle/60',
    iconBg: 'bg-lavender-wash',
    iconColor: 'text-lavender-ink',
  },
  {
    icon: Shield,
    label: 'Heritage Walks',
    desc: 'Walking through Dravidian history and regional archives to understand the roots of belonging and civil liberties.',
    tint: 'bg-paper-white border-butter/95',
    iconBg: 'bg-butter-wash',
    iconColor: 'text-butter-ink',
  },
];

export default function GlobetrottingPage() {
  return (
    <div className="bg-paper-ivory">
      {/* 1. Cartographic Travelogue Hero */}
      <InnerPageHero
        breadcrumbs={[{ label: 'Globetrotting' }]}
        chapterLabel="Chapter IV · Travelogue"
        chapterColorClass="text-dusty-ink"
        pillText="Travelogue · The Backpacker Ethos"
        pillClassName="bg-sage-mint border-sage/70 text-sage-ink"
        surfaceClass="surface-dusty-tint"
        washPrimaryClass="wash-dusty"
        washSecondaryClass="wash-sage"
        title={(
          <>
            Globetrotting and
            {' '}
            <span className="italic font-normal text-dusty-ink">Human Rights.</span>
          </>
        )}
        description="Rights have no borders, and neither do our stories. Follow our routes and read authentic dispatches from our field expeditions across India and beyond."
        aside={(
          <div className="space-y-3">
            <div className="journal-sheet rounded-2xl p-3 sm:p-4 border-dusty/50">
              <div className="relative aspect-[16/9] w-full">
                <WatercolorArtwork
                  theme="travel-map"
                  alt="Hand-painted vintage travel journal map across Delhi NCR, Assam, Coimbatore, Geneva, and Nottingham"
                />
              </div>
            </div>
            <p className="font-hand text-xs sm:text-sm text-dusty-ink text-center">
              Field routes · Delhi NCR · Assam · Tamil Nadu · Geneva · Nottingham
            </p>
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

      {/* 2. Narrative Philosophy + Route Waypoints Index */}
      <section className="py-16 sm:py-24 surface-ivory border-b border-paper-edge">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-8 journal-sheet rounded-2xl p-7 sm:p-11 space-y-6 bg-paper-white">
              <div className="space-y-2 border-b border-paper-edge pb-4">
                <span className="font-hand text-base text-lavender-ink block">
                  The Philosophy of Backpackers &amp; Vagabonds
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-charcoal">
                  Carrying stories across borders.
                </h2>
              </div>

              <div className="space-y-4 text-base sm:text-[17px] text-charcoal-soft leading-[1.82] font-sans">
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

              <JournalPullQuote
                quote="The team LSI looks forward to organising workshops and retreats in different parts of the world to offer a select few a slice of this life—living, travelling and working in true bohemian style."
                attribution="Way Ahead · Field Workshops & Retreats"
                borderClass="border-sage-forest"
                washClass="bg-sage-mint/55"
                quoteMarkClass="text-sage-ink"
              />
            </div>

            {/* Right Rail: Hand-drawn Route Waypoints Ledger */}
            <aside className="lg:col-span-4 rounded-2xl bg-paper-white border border-dusty/55 p-6 sm:p-7 shadow-paper space-y-4">
              <div className="border-b border-paper-edge pb-3">
                <span className="font-hand text-sm text-dusty-ink block">
                  Field Route Ledger
                </span>
                <h3 className="font-serif text-2xl font-medium text-charcoal">
                  Five Waypoints
                </h3>
              </div>

              <ol className="space-y-3 relative before:content-[''] before:absolute before:left-[9px] before:top-2 before:bottom-2 before:w-px before:border-l before:border-dashed before:border-dusty/70">
                {DISPATCHES.map((d) => (
                  <li key={d.id} className="relative pl-7">
                    <span
                      className="absolute left-1 top-1.5 w-2.5 h-2.5 rounded-full bg-paper-white border-2 border-sage-forest"
                      aria-hidden="true"
                    />
                    <a
                      href={`#${d.id}`}
                      className="group block py-1 hover:text-lavender-ink transition-colors"
                    >
                      <span className="font-hand text-xs text-umber block">
                        {d.stop}
                        {' '}
                        ·
                        {d.coordinates}
                      </span>
                      <span className="font-serif text-base font-medium text-charcoal group-hover:text-lavender-ink">
                        {d.location}
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </aside>
          </div>
        </div>
      </section>

      {/* 3. Four Modes of Cultural Inquiry */}
      <section className="py-16 sm:py-20 surface-dusty-tint border-b border-paper-edge">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <EditorialSectionHeader
            eyebrow="Experiential Immersion"
            title="Four Modes of Cultural Inquiry"
            description="How LSI explores local history, memory, and community resilience beyond formal archives."
            eyebrowColor="text-lavender-ink"
            borderClass="border-dusty/45"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {EXPERIENCES.map((exp) => {
              const Icon = exp.icon;
              return (
                <div
                  key={exp.label}
                  className={`rounded-2xl border p-6 space-y-3 hover:-translate-y-1 shadow-paper transition-transform ${exp.tint}`}
                >
                  <div className={`p-2.5 rounded-xl w-fit border border-paper-edge ${exp.iconBg}`}>
                    <Icon className={`w-5 h-5 ${exp.iconColor}`} />
                  </div>
                  <h3 className="font-serif font-medium text-xl text-charcoal">
                    {exp.label}
                  </h3>
                  <p className="text-xs sm:text-sm text-charcoal-soft leading-relaxed font-sans">
                    {exp.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Dispatches from the Field */}
      <section className="py-16 sm:py-24 surface-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <EditorialSectionHeader
            eyebrow="Field Route & Waypoints"
            title="Postcards from the Field"
            eyebrowColor="text-sage-ink"
            borderClass="border-dusty/45"
            rightSlot={(
              <span className="font-hand text-sm text-umber">
                {DISPATCHES.length}
                {' '}
                Field Dispatch Stations
              </span>
            )}
          />

          <div className="space-y-8">
            {DISPATCHES.map((d, idx) => (
              <article
                id={d.id}
                key={d.id}
                className={`scroll-mt-24 bg-paper-white rounded-2xl border p-7 sm:p-10 shadow-paper hover:shadow-paper-hover transition-all ${d.accent}`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                  <div className="lg:col-span-4 space-y-3 lg:border-r lg:border-paper-edge lg:pr-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-hand text-sm text-lavender-ink">
                        {d.badge}
                      </span>
                      <span className={`px-3 py-0.5 rounded-full border text-xs font-sans ${d.pill}`}>
                        {d.date}
                      </span>
                    </div>

                    <div className="space-y-1 pt-1">
                      <div className="flex items-start gap-2 text-xs font-sans text-charcoal font-medium">
                        <MapPin className="w-4 h-4 text-sage-forest shrink-0 mt-0.5" />
                        <span>{d.location}</span>
                      </div>
                      <div className="font-hand text-xs text-umber pl-6">
                        Coordinates:
                        {' '}
                        {d.coordinates}
                        {' '}
                        · Entry 0
                        {idx + 1}
                      </div>
                    </div>

                    <div className="pt-2 font-hand text-sm text-sage-ink">
                      {d.tagline}
                    </div>
                  </div>

                  <div className="lg:col-span-8 space-y-4">
                    <h3 className="font-serif text-2xl sm:text-3xl font-medium text-charcoal">
                      {d.title}
                    </h3>
                    <p className="text-sm sm:text-base text-charcoal-soft leading-[1.8] font-sans">
                      {d.description}
                    </p>
                    <div className="pt-2">
                      <Link
                        href={d.relatedHref}
                        className="inline-flex items-center gap-1.5 text-xs font-sans font-medium text-lavender-ink hover:text-charcoal transition-colors ink-underline"
                      >
                        <span>{d.relatedLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <BotanicalDivider variant="quill" />
        </div>
      </section>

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
