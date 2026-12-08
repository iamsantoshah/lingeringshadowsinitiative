'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { WatercolorArtwork, ArtworkTheme } from '@/components/journal/WatercolorDecor';

interface Pillar {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  theme: ArtworkTheme;
  washClass: string;
  panelTint: string;
  accentLabel: string;
  ruleBorder: string;
  lead: string;
  description: string;
  highlights: string[];
  ctaText: string;
  ctaHref: string;
}

const PILLARS: Pillar[] = [
  {
    id: 'litigation',
    label: 'Channel One · In the Courtroom',
    title: 'Litigation',
    subtitle: 'Strategic Constitutional Litigation',
    theme: 'courthouse',
    washClass: 'wash-lavender',
    panelTint: 'bg-paper-white border-lavender-periwinkle/55',
    accentLabel: 'text-lavender-ink',
    ruleBorder: 'border-lavender-periwinkle',
    lead: 'When a community’s rights are denied, the law must be made to listen.',
    description:
      'We bring carefully prepared strategic cases on behalf of disenfranchised and marginalised groups—challenging unlawful detentions, summary deportations, and defending the fundamental right to life, personal liberty, and healthcare under Article 21 and equality under Article 14.',
    highlights: [
      'Sabera Khatoon v. Union of India — affirming refugee rights to healthcare and protection from indefinite detention.',
      'Constitutional challenge to CAA 2019 & 2024 Rules before the Supreme Court Bench.',
      'Pro-bono bail and habeas corpus representations across Assam, Delhi NCR, and Tamil Nadu.',
    ],
    ctaText: 'Explore Courtroom Dockets',
    ctaHref: '/stories?filter=Litigation',
  },
  {
    id: 'reporting',
    label: 'Channel Two · In the Press',
    title: 'Reporting',
    subtitle: 'Ground Reports & Investigative Journalism',
    theme: 'parchaayi',
    washClass: 'wash-sage',
    panelTint: 'bg-paper-white border-sage/75',
    accentLabel: 'text-sage-ink',
    ruleBorder: 'border-sage-forest',
    lead: 'Rigorous empirical documentation capturing lived realities straight from informal settlements.',
    description:
      'We publish investigative dossiers, academic whitepapers, national media columns, and digital field blogs so history cannot claim it never knew the human reality behind bureaucratic statistics.',
    highlights: [
      'The Parchaayi Project: ground report on migrant workers and refugees in Delhi NCR.',
      'Regular national columns on equality, secularism, Dravidian politics, and scientific temper.',
      'Submissions and collaborative research with international human rights bodies including UN CSW.',
    ],
    ctaText: 'Read Ground Reports',
    ctaHref: '/stories?filter=Reporting',
  },
  {
    id: 'theatre',
    label: 'Channel Three · On Stage & Screen',
    title: 'Theatre',
    subtitle: 'Bilingual Live Theatre & Film Screenings',
    theme: 'theatre',
    washClass: 'wash-rose',
    panelTint: 'bg-paper-white border-blush/85',
    accentLabel: 'text-blush-ink',
    ruleBorder: 'border-blush-rose',
    lead: 'Performance arts possess the unique ability to pierce bureaucratic apathy.',
    description:
      'We produce, direct, and perform live theatrical productions in English and Tamil, and curate independent documentary film screenings with audience debates, inviting viewers into empathetic communion.',
    highlights: [
      'Stage productions in English and Tamil spotlighting systemic injustice, migration, and equality.',
      'Community screenings of independent cinema followed by unscripted public dialogues.',
      'Interactive public speaking and theatrical workshops fostering empathy and confidence.',
    ],
    ctaText: 'Discover Productions',
    ctaHref: '/stories?filter=Theatre',
  },
  {
    id: 'art',
    label: 'Channel Four · On Page & Canvas',
    title: 'Art',
    subtitle: 'Visual Art, Folklore & Storytelling',
    theme: 'canvas',
    washClass: 'wash-peach',
    panelTint: 'bg-paper-white border-butter/95',
    accentLabel: 'text-peach-ink',
    ruleBorder: 'border-butter-dark',
    lead: 'Storytelling is humanity’s oldest bridge to justice and conscience.',
    description:
      'Through world folklore, international fairy tales, visual art exhibitions, and public murals, we translate cold legal doctrines into warm, memorable parables that ignite imagination, moral clarity, and constitutional values.',
    highlights: [
      'Ujjaini’s “Unveil Tales Untold” — performing world folklore and sci-fi infused with constitutional morals.',
      'Mayurapriyan’s visual art exhibitions hosted across international embassies and cultural galleries.',
      'Training sessions on interactive teaching methodologies, POSH, and POCSO awareness.',
    ],
    ctaText: 'Experience Creative Portfolios',
    ctaHref: '/team#founders',
  },
];

export default function WhatWeDoSection() {
  return (
    <section
      id="four-channels"
      className="py-20 lg:py-28 surface-ivory border-b border-paper-edge relative overflow-hidden scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 mb-14 border-b border-paper-edge">
          <div className="space-y-2.5 max-w-2xl">
            <span className="font-hand text-base text-lavender-ink block">
              Chapter II · Four Channels of Resistance
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-charcoal">
              Four ways to carry a story.
            </h2>
          </div>
          <p className="text-charcoal-soft text-sm sm:text-base font-sans max-w-md leading-relaxed">
            Justice is won in courtroom judgments, and made lasting by how society listens.
          </p>
        </div>

        {/* Four Distinctly Coloured Illustrated Compositions on Crisp Textured White */}
        <div id="what-we-do" className="space-y-12 lg:space-y-16">
          {PILLARS.map((pillar, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <article
                key={pillar.id}
                className={`group relative rounded-2xl border p-6 sm:p-9 lg:p-11 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center shadow-paper hover:shadow-paper-hover transition-shadow overflow-hidden ${pillar.panelTint}`}
              >
                {/* Soft Background Wash Accent */}
                <div
                  className={`absolute -inset-y-10 ${
                    isReversed ? '-right-12' : '-left-12'
                  } w-[460px] ${pillar.washClass} opacity-75 pointer-events-none`}
                  aria-hidden="true"
                />

                {/* Illustrated Watercolor Plate */}
                <div
                  className={`lg:col-span-5 relative z-10 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full max-w-md mx-auto transition-transform duration-500 group-hover:-translate-y-1">
                    <WatercolorArtwork
                      theme={pillar.theme}
                      alt={`${pillar.title} — ${pillar.subtitle}`}
                    />
                  </div>
                </div>

                {/* Editorial Prose & Highlights */}
                <div
                  className={`lg:col-span-7 space-y-4 relative z-10 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="flex flex-wrap items-baseline gap-3">
                    <span className={`font-hand text-base ${pillar.accentLabel}`}>
                      {pillar.label}
                    </span>
                    <span className="text-paper-deep">·</span>
                    <span className="text-xs font-sans text-umber">
                      {pillar.subtitle}
                    </span>
                  </div>

                  <h3 className="font-serif text-3xl sm:text-4xl font-medium text-charcoal">
                    {pillar.title}
                  </h3>

                  <p className={`font-serif italic text-lg sm:text-xl leading-relaxed ${pillar.accentLabel}`}>
                    &ldquo;
                    {pillar.lead}
                    &rdquo;
                  </p>

                  <p className="text-sm sm:text-base text-charcoal-soft leading-relaxed font-sans">
                    {pillar.description}
                  </p>

                  <ul className={`space-y-1.5 pt-2 text-xs sm:text-sm font-sans text-charcoal-soft border-l-2 pl-4 ${pillar.ruleBorder}`}>
                    {pillar.highlights.map((item) => (
                      <li key={item.slice(0, 32)} className="leading-relaxed">
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="pt-3">
                    <Link
                      href={pillar.ctaHref}
                      className={`inline-flex items-center gap-2 text-sm font-sans font-medium hover:text-charcoal transition-colors ink-underline ${pillar.accentLabel}`}
                    >
                      <span>{pillar.ctaText}</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
