import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { WatercolorArtwork, BotanicalDivider } from '@/components/journal/WatercolorDecor';

export const metadata: Metadata = {
  title: 'About Us | The Lingering Shadows Initiative',
  description:
    'Overview, Mission & Vision, and Core Strategic Objectives of The Lingering Shadows Initiative (LSI).',
};

const MANIFESTATIONS = [
  { num: '01', title: 'Pro-Bono Constitutional Litigation', desc: 'Challenging indefinite detentions, summary deportations, and defending fundamental rights before Supreme Court and High Courts.', tint: 'border-terracotta/35 bg-terracotta-tint/55', numColor: 'text-terracotta-ink' },
  { num: '02', title: 'Para-Legal Advisory Forums', desc: 'Direct on-ground legal clinics in marginalized settlements across Delhi NCR, Assam, and Tamil Nadu.', tint: 'border-sage/45 bg-sage-tint/55', numColor: 'text-sage-ink' },
  { num: '03', title: 'Specialised Legal Aid Workshops', desc: 'Practical training on citizenship documentation, criminal procedure, and fundamental rights literacy.', tint: 'border-teal/35 bg-teal-tint/55', numColor: 'text-teal-ink' },
  { num: '04', title: 'Ground Reports, Papers & Digital Blogs', desc: 'Empirical whitepapers, investigative dossiers (The Parchaayi Project), and national newspaper columns.', tint: 'border-dusty/35 bg-dusty-tint/55', numColor: 'text-dusty-ink' },
  { num: '05', title: 'Educational Competitions for Students', desc: 'Debates, constitutional moot courts, and essay prizes fostering democratic ethos in colleges and schools.', tint: 'border-ochre/45 bg-ochre-tint/55', numColor: 'text-ochre-ink' },
  { num: '06', title: 'Conferences, Talks & Panel Dialogues', desc: 'Public convenings bringing together retired judges, litigators, displaced families, and academics.', tint: 'border-lavender/45 bg-lavender-tint/55', numColor: 'text-lavender-ink' },
  { num: '07', title: 'Multilateral International Collaborations', desc: 'Submissions to United Nations bodies (including UN CSW) carrying frontline testimonies into global forums.', tint: 'border-rose/45 bg-rose-tint/55', numColor: 'text-rose-ink' },
  { num: '08', title: 'T-T-T Sessions (POSH, POCSO, Cyber)', desc: 'Training-of-Trainers programs building organizational capacity on workplace safety and child protection.', tint: 'border-teal/35 bg-teal-tint/55', numColor: 'text-teal-ink' },
  { num: '09', title: 'Certificate Legal Courses', desc: 'Structured academic curricula on refugee jurisprudence, statelessness, and feminist lawyering.', tint: 'border-sage/45 bg-sage-tint/55', numColor: 'text-sage-ink' },
  { num: '10', title: 'Podcasts & Oral History Recordings', desc: 'Preserving unwritten histories and recorded interviews with community organizers and elders.', tint: 'border-ochre/45 bg-ochre-tint/55', numColor: 'text-ochre-ink' },
  { num: '11', title: 'Live Theatre, Screenings & Storytelling', desc: 'Bilingual theatrical productions in English and Tamil, and community screenings of independent cinema.', tint: 'border-rose/45 bg-rose-tint/55', numColor: 'text-rose-ink' },
  { num: '12', title: 'Fine Art & Painting Exhibitions', desc: 'Visual arts displayed across international embassies and galleries, translating human struggles into form.', tint: 'border-terracotta/35 bg-terracotta-tint/55', numColor: 'text-terracotta-ink' },
];

const OBJECTIVES = [
  {
    num: 'Pillar I',
    title: 'Protection of Stateless Persons',
    pillar: 'Strategic Litigation',
    accent: 'border-terracotta/40 bg-terracotta-tint/60',
    label: 'text-terracotta-ink',
    desc: 'Protection of stateless persons who are vulnerable to unlawful detentions and even summary deportation through strategic constitutional litigation before Indian High Courts and the Supreme Court.',
  },
  {
    num: 'Pillar II',
    title: 'Fundamental Rights in Detention Centres',
    pillar: 'Article 21 Defense',
    accent: 'border-teal/40 bg-teal-tint/60',
    label: 'text-teal-ink',
    desc: 'Strategic litigation to strictly implement the non-derogable right to life, bodily dignity, personal liberty, and essential healthcare for detainees confined in holding facilities.',
  },
  {
    num: 'Pillar III',
    title: 'Building a Self-Sustaining Legal Cadre',
    pillar: 'Future Defenders',
    accent: 'border-ochre/45 bg-ochre-tint/65',
    label: 'text-ochre-ink',
    desc: 'To train, mentor, and cultivate a self-sustaining network of dedicated young lawyers and forensic researchers who champion citizenship and refugee rights beyond project timelines.',
  },
];

export default function AboutPage() {
  return (
    <div className="py-16 sm:py-24 surface-sage-tint">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Editorial Page Header */}
        <div className="max-w-3xl mx-auto text-center space-y-5">
          <span className="inline-block px-4 py-1 rounded-full bg-sage-wash border border-sage/45 font-hand text-base text-sage-ink">
            Mission, Origins &amp; Strategic Mandate
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-medium text-charcoal leading-tight">
            Where the lingering shadows{' '}
            <span className="italic font-normal text-terracotta-dark">
              meet the light.
            </span>
          </h1>
          <p className="text-charcoal-soft text-base sm:text-lg leading-relaxed font-sans max-w-2xl mx-auto">
            A program to amplify the voices of the disenfranchised and marginalised social groups through litigation within courtrooms and through reporting, advocacy, art, storytelling, theatre and films outside the courtrooms.
          </p>
        </div>

        {/* Overview Broadsheet */}
        <div className="journal-sheet rounded-2xl p-7 sm:p-12 lg:p-14 surface-ivory">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 text-charcoal-soft leading-relaxed text-base sm:text-lg font-sans">
              <span className="font-hand text-sm text-terracotta-ink block">
                Founded 2022 · Ujjaini Chatterji &amp; Mayurapriyan Thangavel
              </span>

              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-charcoal leading-tight">
                Extending legal and paralegal support to the nameless and stateless.
              </h2>

              <p className="journal-drop-cap">
                In 2022, Ujjaini Chatterji, along with Mayurapriyan Thangavel, Advocate, founded the Lingering Shadows Initiative through which their Team of Advocates and paralegals regularly visit the communities of migrant workers and refugees, record their stories and narrative for publication in various mediums.
              </p>

              <p>
                The team of advocates also provides extensive legal consultations, representations and training, to the workers, women and refugees living in Delhi NCR, Assam and Tamil Nadu, which impacts 1,500 families across India.
              </p>

              <blockquote className="my-4 p-6 rounded-xl bg-terracotta-tint/70 border-l-2 border-terracotta font-serif italic text-lg sm:text-xl text-charcoal leading-relaxed">
                &ldquo;What started off as an academic endeavour has blossomed into a pro-bono litigation program that extends legal and paralegal support to the nameless, stateless persons living on the fringes of bustling cities; battling for mere survival from the margins of civil societies, and lingering in the shadows of tall rights of freedom and liberty asking to be counted, recognised and treated as humans.&rdquo;
              </blockquote>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center space-y-6">
              <div className="w-full max-w-sm rounded-2xl bg-ochre-tint/75 border border-ochre/40 p-8 text-center space-y-5 shadow-paper">
                <div className="relative w-40 h-40 mx-auto">
                  <Image
                    src="/logos/lsi.svg"
                    alt="LSI Emblem"
                    fill
                    className="object-contain mix-blend-multiply"
                  />
                </div>
                <div className="border-t border-ochre/35 pt-5 space-y-1.5">
                  <h3 className="font-serif font-medium text-2xl text-charcoal">
                    The Lingering Shadows
                  </h3>
                  <p className="font-hand text-sm text-terracotta-ink">
                    Initiative · A Registered Trust
                  </p>
                  <p className="text-xs text-umber font-sans mt-2 leading-relaxed">
                    Door No. 24, ST-6 (Chitra Nagar), Narasimhanaickenpalayam, Coimbatore, Tamil Nadu - 641017
                  </p>
                </div>
              </div>
              <div className="w-full max-w-xs aspect-[4/3]">
                <WatercolorArtwork theme="philosophy" alt="Botanical scales motif" />
              </div>
            </div>
          </div>
        </div>

        {/* 12 Channels of Living the Vision */}
        <section className="rounded-2xl bg-paper-ivory border border-paper-deep p-7 sm:p-12 lg:p-14 space-y-10 shadow-paper">
          <div className="max-w-3xl space-y-2.5">
            <span className="font-hand text-base text-teal-ink block">
              Mission &amp; Living Praxis
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-charcoal leading-tight">
              The LSI lives its vision by supporting:
            </h2>
            <p className="text-charcoal-soft text-sm sm:text-base font-sans">
              Twelve concrete disciplines through which we defend human rights and tell unwritten stories.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {MANIFESTATIONS.map((item) => (
              <div
                key={item.num}
                className={`p-6 rounded-xl border transition-all duration-300 space-y-2 shadow-sm hover:shadow-paper ${item.tint}`}
              >
                <span className={`font-hand text-base block ${item.numColor}`}>
                  {item.num}.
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
        </section>

        {/* 3 Core Strategic Pillars */}
        <section className="space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="font-hand text-base text-sage-ink block">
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
                  <div className="flex items-center justify-between border-b border-paper-deep/50 pb-3">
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
                <div className="pt-4 border-t border-paper-deep/50 font-hand text-xs text-umber">
                  Constitutional Trust Mandate
                </div>
              </div>
            ))}
          </div>
        </section>

        <BotanicalDivider variant="olive" />

        {/* Direct Link to Team Page */}
        <div className="journal-sheet rounded-2xl p-8 sm:p-12 text-center space-y-5">
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-charcoal">
            Meet the Founders &amp; Legal Team
          </h2>
          <p className="text-sm sm:text-base text-charcoal-soft font-sans max-w-xl mx-auto">
            Discover the advocates, panel lawyers, and researchers of LSI, along with the creative portfolios of founders Ujjaini Chatterji and Mayurapriyan Thangavel.
          </p>
          <div>
            <Link
              href="/team"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-terracotta-dark hover:bg-terracotta-ink text-paper-ivory text-xs font-sans font-medium tracking-wide transition-colors shadow-paper"
            >
              <span>View Team &amp; Founders Page</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
