'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin, ArrowUpRight, ChevronLeft, ChevronRight, Compass,
} from 'lucide-react';
import { WatercolorArtwork } from '@/components/journal/WatercolorDecor';

const POSTCARDS = [
  {
    id: 1,
    roman: 'Stop I',
    location: 'Delhi NCR Settlements',
    badge: 'Urban Periphery · Field Report',
    title: 'The Parchaayi Project',
    theme: 'Migration, Statelessness & Resilience',
    coordinates: '28°36′N 77°12′E',
    excerpt:
      'Visiting temporary settlements along the city fringe. Documenting the lives of migrant laborers and refugees surviving in the shadow of skyscraper prosperity.',
    tags: ['Ground Report', 'Refugee Rights', 'Paralegal Aid'],
    stampStyle: 'bg-peach-wash text-peach-ink border-peach',
    accentBorder: 'border-terracotta',
  },
  {
    id: 2,
    roman: 'Stop II',
    location: 'Assam & Barak Valley',
    badge: 'Riverine Frontlines · Field Notes',
    title: 'The 1.9 Million Question',
    theme: 'Tribunals, Documents & Belonging',
    coordinates: '26°12′N 92°56′E',
    excerpt:
      'Navigating riverine terrains and dusty district courts. Offering direct consultations before Foreigners’ Tribunals where an arbitrary spelling error risks decades in detention.',
    tags: ['Citizenship Law', 'Foreigners Tribunals', 'Field Research'],
    stampStyle: 'bg-sage-mint text-sage-ink border-sage',
    accentBorder: 'border-sage-forest',
  },
  {
    id: 3,
    roman: 'Stop III',
    location: 'Geneva & United Nations',
    badge: 'Multilateral Stage · Testimony',
    title: 'UN Commission on the Status of Women',
    theme: 'Feminist Advocacy on the World Stage',
    coordinates: '46°12′N 06°08′E',
    excerpt:
      'Carrying the testimonies of stateless women and detained mothers straight into international multilateral assemblies, challenging global borders with lived truth.',
    tags: ['Multilateral', 'UN CSW', 'Feminist Justice'],
    stampStyle: 'bg-butter-wash text-butter-ink border-butter',
    accentBorder: 'border-butter-dark',
  },
  {
    id: 4,
    roman: 'Stop IV',
    location: 'University of Nottingham, England',
    badge: 'European Academe · Exchange',
    title: 'Human Rights Jurisprudence Exchange',
    theme: 'Developing Solutions & Alumni Honor',
    coordinates: '52°56′N 01°11′W',
    excerpt:
      'Bridging cutting-edge European and international human rights jurisprudence with trial court practice in India. Honoured with the 2026 "Your Nottingham Alumni Award".',
    tags: ['LL.M Research', 'Strategic Litigation', 'Alumni Honor'],
    stampStyle: 'bg-lavender-wash text-lavender-ink border-lavender-periwinkle',
    accentBorder: 'border-lavender-periwinkle',
  },
  {
    id: 5,
    roman: 'Stop V',
    location: 'Coimbatore & Western Ghats, Tamil Nadu',
    badge: 'Cultural Heart · Heritage Walks',
    title: 'Dravidian Heritage Walks & Mountain Treks',
    theme: 'The Vagabond & Backpacker Ethos',
    coordinates: '11°00′N 76°57′E',
    excerpt:
      'Living the philosophy of backpackers. Exploring indigenous knowledge, local Dravidian history, mountain treks, and regional cuisines as exercises to explore cultures.',
    tags: ['Cuisines', 'Treks', 'Bohemian Retreat'],
    stampStyle: 'bg-dusty-wash text-dusty-ink border-dusty',
    accentBorder: 'border-dusty',
  },
];

export default function GlobetrottingSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const current = POSTCARDS[currentIndex];

  const prev = () => {
    setCurrentIndex((p) => (p === 0 ? POSTCARDS.length - 1 : p - 1));
  };

  const next = () => {
    setCurrentIndex((p) => (p === POSTCARDS.length - 1 ? 0 : p + 1));
  };

  return (
    <section className="py-20 lg:py-28 surface-dusty-tint border-b border-paper-edge relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-[540px] h-[380px] wash-dusty pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[300px] wash-sage pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-dusty/45">
          <div className="space-y-2.5 max-w-2xl">
            <span className="font-hand text-base text-sage-ink inline-flex items-center gap-2">
              <Compass className="w-4 h-4 text-sage-forest" />
              <span>Chapter IV · Globetrotting &amp; Human Rights</span>
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-charcoal leading-tight">
              Rights have no borders,
              {' '}
              <span className="italic font-normal text-dusty-ink">
                and neither do our stories.
              </span>
            </h2>
          </div>
          <p className="text-charcoal-soft text-sm sm:text-base font-sans max-w-md leading-relaxed">
            We travel to listen: to carry the stories of marginalised communities across borders,
            and to bring what we learn back into law, art and public conversation.
          </p>
        </div>

        {/* Illustrated Travel Map Spread + Backpacker Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/9] w-full rounded-2xl bg-paper-white border border-dusty/50 p-3 shadow-paper">
              <WatercolorArtwork
                theme="travel-map"
                alt="Hand-painted vintage travel journal map illustrating routes across Delhi, Assam, Tamil Nadu, Geneva, and Nottingham"
              />
            </div>
            <p className="font-hand text-xs text-dusty-ink text-center mt-2.5">
              Route notes · Delhi NCR · Assam · Coimbatore · Geneva · Nottingham
            </p>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <span className="font-hand text-sm text-lavender-ink block">
              The Philosophy of Backpackers &amp; Vagabonds
            </span>
            <blockquote className="font-serif italic text-lg sm:text-xl text-charcoal leading-relaxed border-l-2 border-sage-forest pl-5 py-1">
              &ldquo;LSI is the story of stories it has nurtured, the voice of the voiceless, and
              the face of faceless non-entities that are trapped in the binaries of statehood.
              Carrying forward its vision of creating a global network of passionate young lawyers,
              practitioners, activists, storytellers, artists, and human rights advocates, the
              founders of LSI live the philosophy of backpackers and vagabonds.&rdquo;
            </blockquote>
            <p className="text-xs sm:text-sm font-sans text-charcoal-soft leading-relaxed">
              Exploration through cuisines · treks · swims · art · music · heritage walks —
              bohemian workshops and retreats.
            </p>
          </div>
        </div>

        {/* Interactive Travel Journal Postcard & Route Waypoints */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-8">
            <div className="journal-sheet rounded-2xl p-7 sm:p-10 flex flex-col justify-between h-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28 }}
                  className="space-y-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-paper-edge pb-4">
                    <div className="flex items-center gap-2 text-xs font-sans text-charcoal">
                      <MapPin className="w-4 h-4 text-sage-forest" />
                      <span className="font-medium">{current.location}</span>
                      <span className="text-umber">
                        (
                        {current.coordinates}
                        )
                      </span>
                    </div>
                    <span className={`px-3 py-0.5 rounded-full border font-hand text-sm ${current.stampStyle}`}>
                      {current.roman}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <span className="font-hand text-sm text-dusty-ink block">
                      {current.badge}
                    </span>
                    <h3 className="font-serif text-3xl sm:text-4xl font-medium text-charcoal">
                      {current.title}
                    </h3>
                    <p className="text-xs font-sans uppercase tracking-editorial text-umber">
                      {current.theme}
                    </p>
                    <p className={`font-serif italic text-lg sm:text-xl text-charcoal leading-relaxed border-l-2 pl-4 py-1 mt-2 ${current.accentBorder}`}>
                      &ldquo;
                      {current.excerpt}
                      &rdquo;
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {current.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-paper-lilac border border-paper-edge text-xs font-sans text-charcoal"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="pt-6 mt-6 border-t border-paper-edge flex items-center justify-between">
                <span className="font-hand text-sm text-umber">
                  Dispatch
                  {' '}
                  {currentIndex + 1}
                  {' '}
                  of
                  {' '}
                  {POSTCARDS.length}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    className="p-2.5 rounded-full bg-paper-cool border border-paper-deep hover:border-lavender-periwinkle text-charcoal transition-colors"
                    aria-label="Previous dispatch"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    className="p-2.5 rounded-full bg-paper-cool border border-paper-deep hover:border-lavender-periwinkle text-charcoal transition-colors"
                    aria-label="Next dispatch"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Waypoints Index */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <span className="font-hand text-sm text-dusty-ink block mb-2">
                Select route waypoint
              </span>
              {POSTCARDS.map((item, idx) => {
                const isSelected = currentIndex === idx;
                return (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-full text-left px-4 py-3.5 rounded-xl border transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-paper-white border-lavender-periwinkle shadow-paper'
                        : 'bg-paper-white/75 border-paper-edge hover:bg-paper-white hover:border-dusty'
                    }`}
                  >
                    <div>
                      <span
                        className={`font-hand text-xs block ${
                          isSelected ? 'text-lavender-ink' : 'text-umber'
                        }`}
                      >
                        {item.roman}
                      </span>
                      <span className="font-serif text-base font-medium text-charcoal">
                        {item.location}
                      </span>
                    </div>
                    <ArrowUpRight
                      className={`w-4 h-4 ${
                        isSelected ? 'text-lavender-ink' : 'text-umber/60'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <Link
              href="/globetrotting"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-sage-forest hover:bg-sage-ink text-paper-white text-xs font-sans font-medium tracking-wide transition-colors shadow-sm"
            >
              <span>Read Full Travelogue Page</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
