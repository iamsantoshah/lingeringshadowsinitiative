import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, MapPin } from 'lucide-react';
import {
  WatercolorArtwork,
  BotanicalDivider,
  ArtworkTheme,
} from '@/components/journal/WatercolorDecor';
import {
  InnerPageHero,
  EditorialSectionHeader,
  JournalPullQuote,
  ChapterContinuation,
} from '@/components/journal/JournalPrimitives';

export const metadata: Metadata = {
  title: 'About Us | The Lingering Shadows Initiative',
  description:
    'Overview, Mission & Vision, Four Channels of Resistance, LSI Creed, and Core Strategic Objectives of The Lingering Shadows Initiative (LSI).',
};

const FOUR_CHANNELS: {
  num: string;
  title: string;
  subtitle: string;
  theme: ArtworkTheme;
  href: string;
  cta: string;
  borderClass: string;
  pillClass: string;
  summary: string;
}[] = [
  {
    num: 'Channel I',
    title: 'Litigation',
    subtitle: 'In the Courtroom',
    theme: 'courthouse',
    href: '/stories?filter=Litigation',
    cta: 'Explore Courtroom Dockets',
    borderClass: 'border-lavender-periwinkle/55 hover:border-lavender-violet',
    pillClass: 'bg-lavender-wash text-lavender-ink border-lavender-periwinkle/55',
    summary:
      'Strategic constitutional litigation defending refugees, stateless persons, and marginalised communities under Articles 14 and 21 before High Courts and the Supreme Court.',
  },
  {
    num: 'Channel II',
    title: 'Reporting',
    subtitle: 'In the Press & Field',
    theme: 'parchaayi',
    href: '/stories?filter=Reporting',
    cta: 'Read Ground Reports',
    borderClass: 'border-sage/75 hover:border-sage-forest',
    pillClass: 'bg-sage-mint text-sage-ink border-sage/70',
    summary:
      'Empirical field documentation, whitepapers, and ground reports such as The Parchaayi Project—recording lived realities with informed consent.',
  },
  {
    num: 'Channel III',
    title: 'Theatre',
    subtitle: 'On Stage & Screen',
    theme: 'theatre',
    href: '/stories?filter=Theatre',
    cta: 'Discover Productions',
    borderClass: 'border-blush/85 hover:border-blush-rose',
    pillClass: 'bg-blush-wash text-blush-ink border-blush/80',
    summary:
      'Live bilingual theatre in English and Tamil alongside community film screenings and unscripted public dialogues that pierce societal apathy.',
  },
  {
    num: 'Channel IV',
    title: 'Art & Storytelling',
    subtitle: 'On Page & Canvas',
    theme: 'canvas',
    href: '/stories?filter=Art',
    cta: 'View Art & Parables',
    borderClass: 'border-butter/95 hover:border-butter-dark',
    pillClass: 'bg-butter-wash text-butter-ink border-butter/90',
    summary:
      'Visual art exhibitions hosted across embassies and galleries alongside Ujjaini’s Unveil Tales Untold—translating constitutional morality into living folklore.',
  },
];

const MANIFESTATIONS = [
  {
    num: '01',
    title: 'Pro-Bono Constitutional Litigation',
    desc: 'Challenging indefinite detentions, summary deportations, and defending fundamental rights before Supreme Court and High Courts.',
    tint: 'border-lavender-periwinkle/55 bg-lavender-wash/45',
    numColor: 'text-lavender-ink',
  },
  {
    num: '02',
    title: 'Para-Legal Advisory Forums',
    desc: 'Direct on-ground legal clinics in marginalized settlements across Delhi NCR, Assam, and Tamil Nadu.',
    tint: 'border-sage/70 bg-sage-mint/45',
    numColor: 'text-sage-ink',
  },
  {
    num: '03',
    title: 'Specialised Legal Aid Workshops',
    desc: 'Practical training on citizenship documentation, criminal procedure, and fundamental rights literacy.',
    tint: 'border-dusty/65 bg-dusty-wash/50',
    numColor: 'text-dusty-ink',
  },
  {
    num: '04',
    title: 'Ground Reports, Papers & Digital Blogs',
    desc: 'Empirical whitepapers, investigative dossiers (The Parchaayi Project), and national newspaper columns.',
    tint: 'border-sage/70 bg-sage-wash/50',
    numColor: 'text-sage-ink',
  },
  {
    num: '05',
    title: 'Educational Competitions for Students',
    desc: 'Debates, constitutional moot courts, and essay prizes fostering democratic ethos in colleges and schools.',
    tint: 'border-butter/95 bg-butter-wash/55',
    numColor: 'text-butter-ink',
  },
  {
    num: '06',
    title: 'Conferences, Talks & Panel Dialogues',
    desc: 'Public convenings bringing together retired judges, litigators, displaced families, and academics.',
    tint: 'border-lavender-periwinkle/55 bg-lavender-tint',
    numColor: 'text-lavender-ink',
  },
  {
    num: '07',
    title: 'Multilateral International Collaborations',
    desc: 'Submissions to United Nations bodies (including UN CSW) carrying frontline testimonies into global forums.',
    tint: 'border-blush/80 bg-blush-wash/50',
    numColor: 'text-blush-ink',
  },
  {
    num: '08',
    title: 'T-T-T Sessions (POSH, POCSO, Cyber)',
    desc: 'Training-of-Trainers programs building organizational capacity on workplace safety and child protection.',
    tint: 'border-dusty/65 bg-dusty-tint',
    numColor: 'text-dusty-ink',
  },
  {
    num: '09',
    title: 'Certificate Legal Courses',
    desc: 'Structured academic curricula on refugee jurisprudence, statelessness, and feminist lawyering.',
    tint: 'border-sage/70 bg-sage-tint',
    numColor: 'text-sage-ink',
  },
  {
    num: '10',
    title: 'Podcasts & Oral History Recordings',
    desc: 'Preserving unwritten histories and recorded interviews with community organizers and elders.',
    tint: 'border-peach bg-peach-wash/65',
    numColor: 'text-peach-ink',
  },
  {
    num: '11',
    title: 'Live Theatre, Screenings & Storytelling',
    desc: 'Bilingual theatrical productions in English and Tamil, and community screenings of independent cinema.',
    tint: 'border-blush/80 bg-blush-tint',
    numColor: 'text-blush-ink',
  },
  {
    num: '12',
    title: 'Fine Art & Painting Exhibitions',
    desc: 'Visual arts displayed across international embassies and galleries, translating human struggles into form.',
    tint: 'border-butter/95 bg-butter-tint',
    numColor: 'text-butter-ink',
  },
];

const OBJECTIVES = [
  {
    num: 'Pillar I',
    title: 'Protection of Stateless Persons',
    pillar: 'Strategic Litigation',
    accent: 'border-lavender-periwinkle/60 bg-paper-white',
    label: 'text-lavender-ink',
    desc: 'Protection of stateless persons who are vulnerable to unlawful detentions and even summary deportation through strategic constitutional litigation before Indian High Courts and the Supreme Court.',
  },
  {
    num: 'Pillar II',
    title: 'Fundamental Rights in Detention Centres',
    pillar: 'Article 21 Defense',
    accent: 'border-sage/75 bg-paper-white',
    label: 'text-sage-ink',
    desc: 'Strategic litigation to strictly implement the non-derogable right to life, bodily dignity, personal liberty, and essential healthcare for detainees confined in holding facilities.',
  },
  {
    num: 'Pillar III',
    title: 'Building a Self-Sustaining Legal Cadre',
    pillar: 'Future Defenders',
    accent: 'border-blush/80 bg-paper-white',
    label: 'text-blush-ink',
    desc: 'To train, mentor, and cultivate a self-sustaining network of dedicated young lawyers and forensic researchers who champion citizenship and refugee rights beyond project timelines.',
  },
];

export default function AboutPage() {
  return (
    <div className="bg-paper-ivory">
      {/* 1. Asymmetric Literary Hero with Botanical Scales & Trust Seal */}
      <InnerPageHero
        breadcrumbs={[{ label: 'About LSI' }]}
        chapterLabel="Chapter I · Identity & Mandate"
        chapterColorClass="text-sage-ink"
        pillText="Mission, Origins & Strategic Mandate · Registered Trust (2022)"
        pillClassName="bg-sage-mint border-sage/70 text-sage-ink"
        surfaceClass="surface-sage-tint"
        washPrimaryClass="wash-sage"
        washSecondaryClass="wash-lavender"
        showCornerBotanical
        title={(
          <>
            Where the lingering shadows
            {' '}
            <span className="italic font-normal text-lavender-ink">meet the light.</span>
          </>
        )}
        description="A program to amplify the voices of the disenfranchised and marginalised social groups through litigation within courtrooms and through reporting, advocacy, art, storytelling, theatre and films outside the courtrooms."
        actions={(
          <>
            <Link
              href="#origins"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-charcoal hover:bg-lavender-ink text-paper-white text-xs font-sans font-medium tracking-wide transition-colors shadow-sm"
            >
              <span>Read Origins &amp; Philosophy</span>
            </Link>
            <Link
              href="#four-channels"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-paper-white hover:bg-sage-mint/60 border border-sage/70 text-charcoal text-xs font-sans font-medium transition-colors"
            >
              <span>Four Channels</span>
            </Link>
            <Link
              href="#creed"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-paper-white hover:bg-lavender-wash border border-lavender-periwinkle/55 text-charcoal text-xs font-sans font-medium transition-colors"
            >
              <span>The LSI Creed</span>
            </Link>
          </>
        )}
        footnote={(
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <span className="text-sage-ink font-medium">1,500 families supported across India</span>
            <span className="text-paper-deep" aria-hidden="true">·</span>
            <span>Delhi NCR · Assam · Tamil Nadu</span>
            <span className="text-paper-deep" aria-hidden="true">·</span>
            <span>The eccentric soul of Chamber.MU</span>
          </div>
        )}
        aside={(
          <div className="relative max-w-sm mx-auto">
            <div className="relative aspect-[4/5] w-full">
              <WatercolorArtwork
                theme="philosophy"
                alt="Fine-art botanical watercolor of brass balance scales entwined with lotus blooms, lavender, and sage leaves"
              />
            </div>
            <p className="font-hand text-sm text-umber text-center mt-2">
              Feminist strategic human rights lawyering &amp; lived storytelling
            </p>
          </div>
        )}
      />

      {/* 2. Origins, Philosophy & Chamber.MU Broadsheet */}
      <section id="origins" className="py-16 sm:py-24 surface-ivory border-b border-paper-edge scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Margin Rail: Trust Registry & Operational Frontlines */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-2xl bg-paper-lilac/65 border border-lavender-periwinkle/50 p-7 text-center space-y-5 shadow-paper">
                <div className="relative w-32 h-32 mx-auto">
                  <Image
                    src="/logos/lsi.svg"
                    alt="The Lingering Shadows Initiative Emblem"
                    fill
                    className="object-contain mix-blend-multiply"
                  />
                </div>
                <div className="border-t border-paper-edge pt-4 space-y-1.5">
                  <h2 className="font-serif font-medium text-2xl text-charcoal">
                    The Lingering Shadows
                  </h2>
                  <p className="font-hand text-sm text-lavender-ink">
                    Initiative · A Registered Trust, est. 2022
                  </p>
                  <p className="text-xs text-umber font-sans pt-1 leading-relaxed">
                    Door No. 24, ST-6 (Chitra Nagar), Narasimhanaickenpalayam, Coimbatore,
                    Tamil Nadu - 641017
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-paper-white border border-sage/65 p-6 shadow-paper space-y-4">
                <div className="flex items-baseline justify-between border-b border-sage-mint pb-3">
                  <div>
                    <div className="font-serif text-2xl font-semibold text-sage-ink">
                      1,500 Families
                    </div>
                    <div className="font-hand text-sm text-lavender-ink">
                      defended &amp; supported across India
                    </div>
                  </div>
                  <MapPin className="w-4 h-4 text-sage-forest shrink-0" />
                </div>

                <ul className="space-y-2.5 text-xs font-sans text-charcoal-soft leading-relaxed">
                  <li>
                    <strong className="font-medium text-charcoal">Delhi NCR Settlements:</strong>
                    {' '}
                    Refugee shelters, informal worker bastis, and municipal defense.
                  </li>
                  <li>
                    <strong className="font-medium text-charcoal">Assam Districts:</strong>
                    {' '}
                    Riverine terrain legal clinics &amp; Foreigners’ Tribunal advocacy.
                  </li>
                  <li>
                    <strong className="font-medium text-charcoal">Tamil Nadu Clinics:</strong>
                    {' '}
                    Grassroots paralegal advocacy, worker consultations &amp; cultural walks.
                  </li>
                </ul>
              </div>
            </aside>

            {/* Right Literary Reading Column */}
            <div className="lg:col-span-8 journal-sheet rounded-2xl p-7 sm:p-11 lg:p-12 space-y-6 text-charcoal-soft leading-[1.82] text-base sm:text-[17px] font-sans">
              <div className="space-y-2 border-b border-paper-edge pb-5">
                <span className="font-hand text-sm text-lavender-ink block">
                  Origins &amp; Philosophy · Founded 2022 by Adv. Ujjaini Chatterji
                  &amp; Adv. Mayurapriyan Thangavel
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-charcoal leading-tight">
                  The eccentric soul of Chamber.MU — extending legal and paralegal support
                  to the nameless and stateless.
                </h2>
              </div>

              <p className="journal-drop-cap">
                The Lingering Shadows Initiative (LSI) is the eccentric soul of Chamber.MU —
                a law firm dedicated to feminist strategic human rights lawyering. It is the
                fever dream of a litigating lawyer who nurtures various other interests and
                pursuits. In fact, LSI believes that the law and its practice is truly possible
                only when a lawyer nourishes themselves with the various stories that lie
                scattered across the world.
              </p>

              <JournalPullQuote
                quote="Through LSI, we record, build, narrate and live stories… stories that are often overlooked… stories that defy social norms… stories that make us uncomfortable."
                attribution="Adv. Ujjaini Chatterji & Adv. Mayurapriyan Thangavel"
                borderClass="border-lavender-periwinkle"
                washClass="bg-lavender-wash/55"
                quoteMarkClass="text-lavender-ink"
              />

              <p>
                In 2022, Ujjaini Chatterji, along with Mayurapriyan Thangavel, Advocate, founded
                the Lingering Shadows Initiative through which their Team of Advocates and
                paralegals regularly visit the communities of migrant workers and refugees,
                record their stories and narrative for publication in various mediums.
              </p>

              <p>
                The team of advocates also provides extensive legal consultations, representations
                and training, to the workers, women and refugees living in Delhi NCR, Assam and
                Tamil Nadu, which impacts 1,500 families across India.
              </p>

              <JournalPullQuote
                quote="What started off as an academic endeavour has blossomed into a pro-bono litigation program that extends legal and paralegal support to the nameless, stateless persons living on the fringes of bustling cities; battling for mere survival from the margins of civil societies, and lingering in the shadows of tall rights of freedom and liberty asking to be counted, recognised and treated as humans."
                borderClass="border-sage-forest"
                washClass="bg-sage-wash/60"
                quoteMarkClass="text-sage-ink"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. The Four Channels of Resistance */}
      <section id="four-channels" className="py-16 sm:py-24 surface-parchment border-b border-paper-edge scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <EditorialSectionHeader
            eyebrow="Praxis Architecture · Four Channels of Resistance"
            title="Four ways a story meets justice."
            description="Courtroom filings alone cannot dismantle apathy; each channel carries human truth into a different public room."
            eyebrowColor="text-lavender-ink"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8">
            {FOUR_CHANNELS.map((ch) => (
              <Link
                key={ch.num}
                href={ch.href}
                className={`group bg-paper-white rounded-2xl border p-6 sm:p-8 flex flex-col justify-between gap-6 transition-all duration-300 hover:-translate-y-1 shadow-paper hover:shadow-paper-hover ${ch.borderClass}`}
              >
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                  <div className="sm:col-span-5 aspect-[4/3] rounded-xl bg-paper-ivory border border-paper-edge/80 overflow-hidden">
                    <WatercolorArtwork theme={ch.theme} alt={`${ch.title} — ${ch.subtitle}`} />
                  </div>
                  <div className="sm:col-span-7 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`px-3 py-0.5 rounded-full border font-hand text-xs ${ch.pillClass}`}>
                        {ch.num}
                      </span>
                      <span className="text-xs font-sans text-umber">{ch.subtitle}</span>
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-medium text-charcoal group-hover:text-lavender-ink transition-colors">
                      {ch.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-charcoal-soft font-sans leading-relaxed">
                      {ch.summary}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-paper-edge flex items-center justify-between text-xs font-sans font-medium text-lavender-ink">
                  <span className="ink-underline">{ch.cta}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Twelve Disciplines of Living the Vision */}
      <section id="disciplines" className="py-16 sm:py-24 surface-sage-tint border-b border-paper-edge scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="rounded-2xl bg-paper-white border border-paper-edge p-7 sm:p-12 lg:p-14 space-y-10 shadow-paper">
            <EditorialSectionHeader
              eyebrow="Mission & Living Praxis"
              title="The LSI lives its vision by supporting:"
              description="Twelve concrete disciplines through which we defend human rights and tell unwritten stories."
              eyebrowColor="text-sage-ink"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {MANIFESTATIONS.map((item) => (
                <div
                  key={item.num}
                  className={`p-6 rounded-xl border transition-all duration-300 space-y-2 shadow-sm hover:shadow-paper ${item.tint}`}
                >
                  <span className={`font-hand text-base block ${item.numColor}`}>
                    {item.num}
                    .
                  </span>
                  <h3 className="font-serif text-xl font-medium text-charcoal">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-charcoal-soft font-sans leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Three Core Strategic Pillars */}
      <section id="pillars" className="py-16 sm:py-24 surface-ivory border-b border-paper-edge scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="font-hand text-base text-lavender-ink block">
              Objectives of LSI
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-charcoal">
              Core Strategic Pillars
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {OBJECTIVES.map((obj) => (
              <div
                key={obj.num}
                className={`rounded-2xl border p-7 sm:p-8 flex flex-col justify-between space-y-5 shadow-paper ${obj.accent}`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-paper-edge pb-3">
                    <span className={`font-hand text-base ${obj.label}`}>
                      {obj.num}
                    </span>
                    <span className="text-xs font-sans text-umber">
                      {obj.pillar}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-charcoal">
                    {obj.title}
                  </h3>
                  <p className="text-sm text-charcoal-soft leading-relaxed font-sans">
                    {obj.desc}
                  </p>
                </div>
                <div className="pt-4 border-t border-paper-edge font-hand text-xs text-umber">
                  Constitutional Trust Mandate
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. The LSI Creed & Meet the Founders */}
      <section id="creed" className="py-20 sm:py-28 surface-creed-tint relative overflow-hidden scroll-mt-20">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[480px] wash-rose opacity-75 pointer-events-none"
          aria-hidden="true"
        />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
          <span className="inline-block px-4 py-1 rounded-full bg-blush-wash border border-blush/80 font-hand text-base text-blush-ink">
            The LSI Creed
          </span>

          <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-charcoal leading-[1.16]">
            &ldquo;Every person is a best-seller with an unwritten story waiting to be
            {' '}
            <span className="italic text-lavender-ink font-normal underline decoration-blush decoration-2 underline-offset-4">
              honoured &amp; defended
            </span>
            .&rdquo;
          </h2>

          <div className="max-w-md mx-auto aspect-[3/2] relative">
            <WatercolorArtwork
              theme="creed"
              alt="Watercolor vignette of an open unwritten journal beside a butter-yellow lantern and pressed wildflowers"
            />
          </div>

          <BotanicalDivider variant="lotus" />

          <div className="space-y-4 max-w-xl mx-auto">
            <h3 className="font-serif text-2xl sm:text-3xl font-medium text-charcoal">
              Meet the Founders &amp; Legal Team
            </h3>
            <p className="text-sm sm:text-base text-charcoal-soft font-sans leading-relaxed">
              Discover the advocates, panel lawyers, and researchers of LSI, along with the
              creative portfolios of founders Ujjaini Chatterji and Mayurapriyan Thangavel.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
            <Link
              href="/team"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-charcoal hover:bg-lavender-ink text-paper-white text-xs sm:text-sm font-sans font-medium tracking-wide transition-colors shadow-paper"
            >
              <span>View Team &amp; Founders Page</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/stories"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-paper-white hover:bg-lavender-wash border border-lavender-periwinkle/60 text-charcoal text-xs sm:text-sm font-sans font-medium transition-colors"
            >
              <span>Explore Stories &amp; Dockets</span>
            </Link>
          </div>
        </div>
      </section>

      <ChapterContinuation
        links={[
          {
            chapter: 'Chapter II · Litigation & Archive',
            title: 'Stories & Case Dockets',
            description: 'Browse constitutional cases, field notebooks, theatre, and visual art in the archive.',
            href: '/stories',
            pillClass: 'bg-lavender-wash border-lavender-periwinkle/55 text-lavender-ink',
            borderClass: 'border-lavender-periwinkle/55 hover:border-lavender-violet',
          },
          {
            chapter: 'Chapter III · People',
            title: 'Team, Founders & Portfolios',
            description: 'Meet the advocates, panel lawyers, researchers, and creative voices behind LSI.',
            href: '/team',
            pillClass: 'bg-blush-wash border-blush/80 text-blush-ink',
            borderClass: 'border-blush/80 hover:border-blush-rose',
          },
          {
            chapter: 'Chapter VI · Correspondence',
            title: 'Write to Us Directly',
            description: 'Reach LSI’s legal desk, WhatsApp community, or Coimbatore registered trust office.',
            href: '/contact',
            pillClass: 'bg-sage-mint border-sage/70 text-sage-ink',
            borderClass: 'border-sage/75 hover:border-sage-forest',
          },
        ]}
      />
    </div>
  );
}
