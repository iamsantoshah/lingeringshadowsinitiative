'use client';

import Link from 'next/link';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { WatercolorArtwork, BotanicalDivider } from '@/components/journal/WatercolorDecor';

export default function EssenceSection() {
  return (
    <section className="py-20 lg:py-28 surface-sage-tint border-b border-paper-edge relative overflow-hidden">
      {/* Subtle Lavender & Sage Watercolor Washes on Textured White */}
      <div className="absolute top-12 right-0 w-[460px] h-[460px] wash-sage pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 w-[420px] h-[340px] wash-lavender pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Chapter Intro */}
        <div className="max-w-3xl space-y-3 mb-14">
          <span className="font-hand text-base text-sage-ink block">
            Chapter I · Introduction &amp; Philosophy
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-charcoal leading-tight">
            The eccentric soul of Chamber.MU.
          </h2>
          <p className="font-hand text-sm text-umber">
            Fever dream of a litigating lawyer · Founded 2022 by Adv. Ujjaini Chatterji
            &amp; Adv. Mayurapriyan Thangavel
          </p>
        </div>

        {/* Asymmetrical Editorial Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Expressive Botanical Watercolor + Field Register */}
          <div className="lg:col-span-5 space-y-8">
            <div className="relative aspect-[4/5] max-w-sm mx-auto">
              <WatercolorArtwork
                theme="philosophy"
                alt="Fine-art botanical watercolor of brass balance scales entwined with lotus blooms, lavender, and sage leaves"
              />
            </div>

            {/* Clean White Field Register Card with Sage & Lavender Accents */}
            <div className="p-6 sm:p-7 rounded-2xl bg-paper-white border border-sage/60 shadow-paper space-y-4">
              <div className="flex items-baseline justify-between border-b border-sage-mint pb-3">
                <div>
                  <div className="font-serif text-3xl font-semibold text-sage-ink">
                    1,500 Families
                  </div>
                  <div className="font-hand text-sm text-lavender-ink">
                    defended &amp; supported across India
                  </div>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-sage-mint text-sage-ink font-hand text-xs">
                  est. 2022
                </span>
              </div>

              <div className="space-y-2.5 text-xs font-sans text-charcoal-soft">
                <div className="flex items-center gap-1.5 font-medium text-sage-ink">
                  <MapPin className="w-3.5 h-3.5 text-lavender-violet" />
                  <span>Core Operational Frontlines</span>
                </div>
                <ul className="space-y-2 leading-relaxed">
                  <li>
                    <strong className="font-medium text-charcoal">Delhi NCR Migrant Settlements:</strong>
                    {' '}
                    Refugee shelters, informal worker bastis &amp; municipal defense.
                  </li>
                  <li>
                    <strong className="font-medium text-charcoal">Assam Border Districts:</strong>
                    {' '}
                    Riverine terrain legal clinics &amp; Foreigners Tribunal representation.
                  </li>
                  <li>
                    <strong className="font-medium text-charcoal">Tamil Nadu Clinics:</strong>
                    {' '}
                    Grassroots paralegal advocacy, worker consultations &amp; Dravidian walks.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Clean White Literary Prose Sheet */}
          <div className="lg:col-span-7 journal-sheet rounded-2xl p-7 sm:p-10 space-y-6 text-charcoal-soft text-base sm:text-lg leading-relaxed font-sans">
            <p className="journal-drop-cap">
              The Lingering Shadows Initiative (LSI) is the eccentric soul of Chamber.MU —
              a law firm dedicated to feminist strategic human rights lawyering. It is the fever
              dream of a litigating lawyer who nurtures various other interests and pursuits.
            </p>

            <p>
              In fact LSI believes that the law and its practice is truly possible only when a
              lawyer nourishes themselves with the various stories that lie scattered across the
              world. This passion for lawyering strengthens our pursuit of travel and to collect
              stories on our journeys.
            </p>

            <blockquote className="my-8 py-6 px-7 rounded-xl bg-lavender-wash/75 border-l-2 border-lavender-periwinkle font-serif italic text-xl sm:text-2xl text-charcoal leading-relaxed">
              &ldquo;Through LSI, we record, build, narrate and live stories… stories that are
              often overlooked… stories that defy social norms… stories that make us
              uncomfortable.&rdquo;
            </blockquote>

            <p>
              What started off as an academic endeavour has blossomed into a pro-bono litigation
              program that extends legal and paralegal support to the nameless, stateless persons
              living on the fringes of bustling cities; battling for mere survival from the
              margins of civil societies, and lingering in the shadows of tall rights of freedom
              and liberty asking to be counted, recognised and treated as humans.
            </p>

            <p>
              In 2022, Ujjaini Chatterji, along with Mayurapriyan Thangavel, Advocate, founded the
              Lingering Shadows Initiative through which their Team of Advocates and paralegals
              regularly visit the communities of migrant workers and refugees, record their
              stories and narrative for publication in various mediums. Extensive legal
              consultations, representations, and training are provided to workers, women, and
              refugees living in Delhi NCR, Assam and Tamil Nadu.
            </p>

            <BotanicalDivider variant="olive" className="!justify-start py-2" />

            <div className="pt-1">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-sans font-medium text-sage-ink hover:text-lavender-ink transition-colors ink-underline group"
              >
                <span>Read Full About Us, 12 Disciplines &amp; Objectives</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
