import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  BookOpen, Palette, Download, Award, ArrowUpRight,
} from 'lucide-react';
import { BotanicalDivider } from '@/components/journal/WatercolorDecor';
import {
  InnerPageHero,
  EditorialSectionHeader,
  ChapterContinuation,
} from '@/components/journal/JournalPrimitives';

export const metadata: Metadata = {
  title: 'Team & Founders | The Lingering Shadows Initiative',
  description:
    'Meet the founders, litigating advocates, and researchers of The Lingering Shadows Initiative.',
};

const FOUNDERS = [
  {
    id: 'ujjaini',
    name: 'Ujjaini Chatterji, Advocate',
    role: 'Co-Founder & Litigating Advocate',
    image: '/images/team/ujjaini-chatterji.jpg',
    education:
      'LL.M. in Human Rights Law (University of Nottingham) · Constitution Defender Fellow',
    bar: 'Supreme Court of India & High Courts',
    accentBox: 'border-blush/80',
    washAccent: 'wash-rose',
    eduPill: 'bg-blush-wash border-blush/70 text-blush-ink',
    creativeBox: 'bg-lavender-wash/65 border-lavender-periwinkle/50',
    bio: 'Ujjaini Chatterji is a New Delhi–based human rights lawyer specialising in strategic constitutional litigation, feminist human rights lawyering, and refugee rights. She represents Rohingya women and children before Indian courts. Ujjaini argued in landmark cases including Sabera Khatoon v. Union of India, affirming refugee rights to healthcare and protection from indefinite detention. She is also leading and arguing the public interest litigation in the Supreme Court of India against custodial deaths and indefinite detention of Rohingya refugees. Ujjaini is a “Constitution Defender Fellow” at the Centre for Law and Policy Research and a two-time delegate to the UN Commission on the Status of Women. She holds an LL.M. in Human Rights Law from the University of Nottingham and trained with the European Inter-University Centre.',
    award:
      'In 2026, Ujjaini was awarded the "Your Nottingham Alumni Award" by the University of Nottingham for her contribution as an advocate and international human rights lawyer supporting displaced and refugee communities.',
    creativeTitle: 'Unveil Tales Untold with Ujjaini',
    creativeSubtitle: 'Folklore, Sci-Fi & Constitutional Morality',
    creativeDesc:
      'Ujjaini collects, writes, and narrates fairy tales, folklore, thrillers, romance, adventure, and science fiction intertwined with constitutional morals of equality, fraternity, free speech, justice, and democracy. Her storytelling infuses joy into understanding the constitution, inspiring audiences across schools, colleges, and civic groups to dream, think, and argue.',
    pdfLink: '/docs/unveiling-tales-untold-ujjaini.pdf',
    pdfLabel: 'Download Storytelling Portfolio PDF',
    contactEmail: 'storiesandujjaini@gmail.com',
    relatedStories: [
      { label: 'Sabera Khatoon v. Union of India', href: '/stories/sabera-khatoon' },
      { label: 'Unveil Tales Untold', href: '/stories/unveil-tales-untold' },
    ],
  },
  {
    id: 'mayurapriyan',
    name: 'Mayurapriyan Thangavel, Advocate',
    role: 'Co-Founder, Artist & Litigating Advocate',
    image: '/images/team/mayurapriyan-thangavel.jpg',
    education:
      'B.A. LL.B. (Symbiosis International University, 2017) · Nominated UN CSW Delegate 2025',
    bar: 'Supreme Court of India & Delhi High Court',
    accentBox: 'border-butter/95',
    washAccent: 'wash-peach',
    eduPill: 'bg-peach-wash border-peach text-peach-ink',
    creativeBox: 'bg-sage-mint/65 border-sage/65',
    bio: 'Mayurapriyan Thangavel is a New Delhi–based advocate specialising in feminist constitutional law and strategic human rights litigation. His practice focuses on representing Dalit, Bahujan, tribal, Muslim, and Rohingya refugee communities, with an emphasis on issues of statelessness, indefinite detention and deportation. He led the constitutional challenge to the Citizenship Amendment Act, 2019, and its 2024 Rules, on behalf of Member of Parliament P. Sandosh Kumar, arguing its incompatibility with India’s constitutional guarantees of equality and non-discrimination. Mayurapriyan also represents Rohingya women and children before the Delhi High Court and Supreme Court of India. He is a regular national columnist writing on equality, Dravidian politics, constitutionalism, and scientific temper.',
    creativeTitle: 'Visual Art & Bilingual Stagecraft Practice',
    creativeSubtitle: 'Fine Art Exhibitions & Tamil/English Theatre',
    creativeDesc:
      'Mayurapriyan is an artist and an actor. His paintings have been exhibited across international embassies and cultural galleries. As an actor and director, he performs in theatrical productions and short films in English and Tamil language, using performance to pierce societal apathy.',
    pdfLink: '/docs/artist-portfolio-mayura.pdf',
    pdfLabel: 'Download Artist Portfolio PDF',
    whatsappInquiry:
      'https://wa.me/918860799513?text=Art%20Commission%20and%20Theatre%20Inquiry%20Mayura',
    relatedStories: [
      { label: 'CAA Constitutional Challenge', href: '/stories/caa-challenge' },
      { label: 'Bilingual Stagecraft', href: '/stories/bilingual-theatre' },
      { label: 'Paintings & Visual Art', href: '/stories/visual-art-exhibitions' },
    ],
  },
];

const PANEL_LAWYERS = [
  {
    name: 'Mahvish Fatima, Advocate',
    role: 'Panel Lawyer',
    image: '/images/team/mahvish-fatima.jpg',
    qualifications: 'B.A. LL.B. (Hons.)',
    practice: 'Asylum Law & Habeas Corpus',
    tint: 'border-lavender-periwinkle/60',
    pillBg: 'bg-lavender-wash text-lavender-ink border-lavender-periwinkle/50',
    roleColor: 'text-lavender-ink',
    bio: 'Advocate practicing across trial courts, High Courts, and the Supreme Court of India, focusing on statelessness, refugees, asylum law, and habeas corpus petitions challenging arbitrary detention. Co-founder of Virtuosity Legal.',
  },
  {
    name: 'Izeen Fatima, Advocate',
    role: 'Panel Lawyer',
    image: '/images/team/izeen-fatima.jpg',
    qualifications: 'B.A. (Hons.) (Psychology), LL.B.',
    practice: 'Forensic Law & Gender Justice (SGBV)',
    tint: 'border-blush/75',
    pillBg: 'bg-blush-wash text-blush-ink border-blush/70',
    roleColor: 'text-blush-ink',
    bio: 'Advocate bringing an interdisciplinary background in legal practice, forensic psychology, and child protection to LSI. Focuses on gender justice (SGBV), detention conditions, and psychosocial legal aid.',
  },
  {
    name: 'Tanzeel Islam Khan, Advocate',
    role: 'Panel Lawyer',
    image: '/images/team/tanzeel-islam-khan.jpg',
    qualifications: 'B.A. LL.B. (Hons.)',
    practice: 'Tech Governance & Administrative Accountability',
    tint: 'border-dusty/75',
    pillBg: 'bg-dusty-wash text-dusty-ink border-dusty/65',
    roleColor: 'text-dusty-ink',
    bio: 'Advocate working at the intersection of constitutional law, technology governance, and administrative accountability. Co-founder of Virtuosity Legal and frequent columnist for LiveLaw.',
  },
  {
    name: 'Ms. Bisman Kaur',
    role: 'Legal Intern & Researcher',
    image: '/images/team/bisman-kaur.jpg',
    qualifications: 'Fourth-Year B.A. LL.B. (Hons.)',
    practice: 'International Humanitarian Law (IHL)',
    tint: 'border-sage/75',
    pillBg: 'bg-sage-mint text-sage-ink border-sage/70',
    roleColor: 'text-sage-ink',
    bio: 'Legal intern specialising in Refugee & Migration Law and International Humanitarian Law (IHL), conducting comparative research and case digests for Special Leave Petitions.',
  },
];

export default function TeamPage() {
  return (
    <div className="bg-paper-ivory">
      {/* 1. Editorial Hero with Portrait Collage Preview */}
      <InnerPageHero
        breadcrumbs={[{ label: 'Team & Founders' }]}
        chapterLabel="Chapter III · People & Practice Leads"
        chapterColorClass="text-lavender-ink"
        pillText="Collective Register · Advocates, Storytellers & Researchers"
        pillClassName="bg-lavender-wash border-lavender-periwinkle/55 text-lavender-ink"
        surfaceClass="surface-parchment"
        washPrimaryClass="wash-lavender"
        washSecondaryClass="wash-rose"
        showCornerBotanical
        title={(
          <>
            Our People &amp;
            {' '}
            <span className="italic font-normal text-lavender-ink">Advocates.</span>
          </>
        )}
        description="Ujjaini Chatterji and Mayurapriyan Thangavel collaborate on constitutional litigation, international diplomacy, and policy advocacy rooted in social justice. It is through this collaborative effort—alongside LSI’s panel lawyers and researchers—that LSI is born and thriving."
        actions={(
          <>
            <a
              href="#founders"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-charcoal hover:bg-lavender-ink text-paper-white text-xs font-sans font-medium tracking-wide transition-colors shadow-sm"
            >
              <span>Founders &amp; Creative Portfolios</span>
            </a>
            <a
              href="#panel"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-paper-white hover:bg-lavender-wash border border-lavender-periwinkle/55 text-charcoal text-xs font-sans font-medium transition-colors"
            >
              <span>Panel Lawyers &amp; Researchers</span>
            </a>
          </>
        )}
        aside={(
          <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
            <div className="space-y-2 pt-4">
              <div className="journal-photo-frame aspect-[3/4] relative rounded-sm overflow-hidden">
                <Image
                  src="/images/team/ujjaini-chatterji.jpg"
                  alt="Ujjaini Chatterji, Advocate"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <p className="font-hand text-xs text-blush-ink text-center">
                Adv. Ujjaini Chatterji
              </p>
            </div>
            <div className="space-y-2">
              <div className="journal-photo-frame aspect-[3/4] relative rounded-sm overflow-hidden">
                <Image
                  src="/images/team/mayurapriyan-thangavel.jpg"
                  alt="Mayurapriyan Thangavel, Advocate"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <p className="font-hand text-xs text-peach-ink text-center">
                Adv. Mayurapriyan Thangavel
              </p>
            </div>
          </div>
        )}
        footnote={(
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <span>2 Co-Founders</span>
            <span className="text-paper-deep" aria-hidden="true">·</span>
            <span>3 Panel Lawyers</span>
            <span className="text-paper-deep" aria-hidden="true">·</span>
            <span>Legal Research Cadre</span>
            <span className="text-paper-deep" aria-hidden="true">·</span>
            <span>Supreme Court, High Courts &amp; Trial Courts</span>
          </div>
        )}
      />

      {/* 2. Founders & Practice Leads */}
      <section
        id="founders"
        className="py-16 sm:py-24 surface-ivory border-b border-paper-edge scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <EditorialSectionHeader
            eyebrow="Co-Founders & Principal Litigators"
            title="Founders & Practice Leads"
            eyebrowColor="text-blush-ink"
            rightSlot={(
              <span className="font-hand text-sm text-umber">
                Supreme Court &amp; High Court Cadre
              </span>
            )}
          />

          <div className="space-y-12">
            {FOUNDERS.map((f, idx) => {
              const portraitRight = idx % 2 === 1;
              return (
                <article
                  key={f.id}
                  className={`relative bg-paper-white rounded-2xl border p-7 sm:p-11 lg:p-12 shadow-paper overflow-hidden ${f.accentBox}`}
                >
                  <div
                    className={`absolute -top-20 ${
                      portraitRight ? '-right-20' : '-left-20'
                    } w-[380px] h-[340px] ${f.washAccent} opacity-55 pointer-events-none`}
                    aria-hidden="true"
                  />

                  <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                    {/* Portrait & Portfolio PDF */}
                    <div
                      className={`lg:col-span-4 flex flex-col items-center ${
                        portraitRight ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <div className="journal-photo-frame w-full max-w-[260px] aspect-[3/4] relative rounded-sm overflow-hidden">
                        <Image
                          src={f.image}
                          alt={f.name}
                          fill
                          className="object-cover"
                        />
                      </div>

                      <div className="mt-5 text-center space-y-1">
                        <h3 className="font-serif text-2xl font-medium text-charcoal">
                          {f.name}
                        </h3>
                        <p className="font-hand text-sm text-lavender-ink">{f.role}</p>
                        <p className="text-xs text-umber font-sans">{f.bar}</p>
                      </div>

                      <div className="mt-5 w-full max-w-[260px] space-y-3">
                        <a
                          href={f.pdfLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-charcoal hover:bg-lavender-ink text-paper-white text-xs font-sans font-medium tracking-wide transition-colors shadow-sm"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>{f.pdfLabel}</span>
                        </a>

                        {/* Related Work Links */}
                        <div className="pt-2 flex flex-wrap justify-center gap-1.5">
                          {f.relatedStories.map((st) => (
                            <Link
                              key={st.href}
                              href={st.href}
                              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-paper-cool hover:bg-lavender-wash border border-paper-edge text-[11px] font-sans text-charcoal-soft hover:text-lavender-ink transition-colors"
                            >
                              <span>{st.label}</span>
                              <ArrowUpRight className="w-3 h-3" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Biography & Creative Practice */}
                    <div
                      className={`lg:col-span-8 space-y-6 text-charcoal-soft text-base leading-relaxed font-sans ${
                        portraitRight ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div className="space-y-3">
                        <div
                          className={`px-4 py-2.5 rounded-xl border text-xs font-sans font-medium ${f.eduPill}`}
                        >
                          {f.education}
                        </div>

                        <p className="journal-drop-cap pt-2 leading-[1.82]">{f.bio}</p>
                      </div>

                      {f.award && (
                        <div className="p-5 rounded-xl bg-butter-wash/80 border border-butter/90 flex items-start gap-3.5">
                          <Award className="w-5 h-5 text-butter-ink shrink-0 mt-0.5" />
                          <p className="text-xs sm:text-sm text-charcoal leading-relaxed font-sans">
                            {f.award}
                          </p>
                        </div>
                      )}

                      {/* Creative Portfolio Box */}
                      <div
                        className={`p-6 sm:p-7 rounded-xl border space-y-3 ${f.creativeBox}`}
                      >
                        <div className="flex items-center gap-2 font-hand text-base text-charcoal">
                          {f.id === 'ujjaini' ? (
                            <BookOpen className="w-4 h-4 text-lavender-ink" />
                          ) : (
                            <Palette className="w-4 h-4 text-sage-ink" />
                          )}
                          <span>{f.creativeTitle}</span>
                        </div>

                        <div className="text-xs font-sans text-umber uppercase tracking-editorial">
                          {f.creativeSubtitle}
                        </div>

                        <p className="text-sm text-charcoal-soft leading-relaxed font-sans">
                          {f.creativeDesc}
                        </p>

                        {f.contactEmail && (
                          <div className="pt-3 border-t border-paper-edge flex flex-wrap items-center justify-between gap-2 text-xs font-sans text-umber">
                            <span>Storytelling &amp; Parable Masterclasses:</span>
                            <a
                              href={`mailto:${f.contactEmail}`}
                              className="text-lavender-ink underline font-medium hover:text-charcoal"
                            >
                              {f.contactEmail}
                            </a>
                          </div>
                        )}

                        {f.whatsappInquiry && (
                          <div className="pt-3 border-t border-paper-edge flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-sans text-umber">
                              Galleries, Embassies &amp; Theatres:
                            </span>
                            <a
                              href={f.whatsappInquiry}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-sans font-medium text-sage-ink hover:underline"
                            >
                              <span>Commission / Stage Inquiry</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Panel Lawyers & Researchers */}
      <section
        id="panel"
        className="py-16 sm:py-24 surface-parchment scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <BotanicalDivider variant="olive" />

          <EditorialSectionHeader
            eyebrow="Trial Cadre & Forensic Research"
            title="Panel Lawyers & Researchers"
            eyebrowColor="text-sage-ink"
            rightSlot={(
              <span className="font-hand text-sm text-umber">
                Trial Courts · High Courts · Research
              </span>
            )}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PANEL_LAWYERS.map((p) => (
              <article
                key={p.name}
                className={`bg-paper-white rounded-2xl border p-6 sm:p-8 flex flex-col justify-between space-y-5 hover:-translate-y-1 shadow-paper hover:shadow-paper-hover transition-all ${p.tint}`}
              >
                <div className="flex flex-col sm:flex-row gap-5 items-start">
                  <div className="journal-photo-frame w-24 h-30 aspect-[4/5] shrink-0 relative overflow-hidden rounded-sm">
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full border font-hand text-xs ${p.pillBg}`}
                    >
                      {p.role}
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-medium text-charcoal">
                      {p.name}
                    </h3>
                    <p className="text-xs font-sans text-charcoal-soft font-medium">
                      {p.qualifications}
                    </p>
                    <p className={`text-xs font-sans font-medium ${p.roleColor}`}>
                      {p.practice}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-charcoal-soft leading-relaxed font-sans border-t border-paper-edge pt-4">
                  {p.bio}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ChapterContinuation
        links={[
          {
            chapter: 'Chapter II · Litigation & Art',
            title: 'Stories, Dockets & Exhibitions',
            description: 'Read the constitutional cases, theatre productions, and art portfolios led by our team.',
            href: '/stories',
            pillClass: 'bg-lavender-wash border-lavender-periwinkle/55 text-lavender-ink',
            borderClass: 'border-lavender-periwinkle/55 hover:border-lavender-violet',
          },
          {
            chapter: 'Chapter V · Connected Ecosystem',
            title: 'Our Other Spaces',
            description: 'Explore The Young Lawyers Network, Diary, Rising Peacock, and Virtuosity Legal.',
            href: '/spaces',
            pillClass: 'bg-butter-wash border-butter/90 text-butter-ink',
            borderClass: 'border-butter/95 hover:border-butter-dark',
          },
          {
            chapter: 'Chapter VI · Correspondence',
            title: 'Contact & Collaborate',
            description: 'Write to LSI for legal assistance, research collaboration, or workshops.',
            href: '/contact',
            pillClass: 'bg-sage-mint border-sage/70 text-sage-ink',
            borderClass: 'border-sage/75 hover:border-sage-forest',
          },
        ]}
      />
    </div>
  );
}
