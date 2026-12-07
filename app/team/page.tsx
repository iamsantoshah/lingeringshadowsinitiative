import type { Metadata } from 'next';
import Image from 'next/image';
import { BookOpen, Palette, Download, Award, ArrowUpRight } from 'lucide-react';
import { BotanicalDivider } from '@/components/journal/WatercolorDecor';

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
    education: 'LL.M. in Human Rights Law (University of Nottingham) · Constitution Defender Fellow',
    bar: 'Supreme Court of India & High Courts',
    accentBox: 'border-rose/40',
    eduPill: 'bg-rose-tint/85 border-rose/35 text-rose-ink',
    creativeBox: 'bg-lavender-tint/70 border-lavender/35',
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
  },
  {
    id: 'mayurapriyan',
    name: 'Mayurapriyan Thangavel, Advocate',
    role: 'Co-Founder, Artist & Litigating Advocate',
    image: '/images/team/mayurapriyan-thangavel.jpg',
    education: 'B.A. LL.B. (Symbiosis International University, 2017) · Nominated UN CSW Delegate 2025',
    bar: 'Supreme Court of India & Delhi High Court',
    accentBox: 'border-ochre/45',
    eduPill: 'bg-ochre-tint/85 border-ochre/40 text-ochre-ink',
    creativeBox: 'bg-teal-tint/70 border-teal/35',
    bio: 'Mayurapriyan Thangavel is a New Delhi–based advocate specialising in feminist constitutional law and strategic human rights litigation. His practice focuses on representing Dalit, Bahujan, tribal, Muslim, and Rohingya refugee communities, with an emphasis on issues of statelessness, indefinite detention and deportation. He led the constitutional challenge to the Citizenship Amendment Act, 2019, and its 2024 Rules, on behalf of Member of Parliament P. Sandosh Kumar, arguing its incompatibility with India’s constitutional guarantees of equality and non-discrimination. Mayurapriyan also represents Rohingya women and children before the Delhi High Court and Supreme Court of India. He is a regular national columnist writing on equality, Dravidian politics, constitutionalism, and scientific temper.',
    creativeTitle: 'Visual Art & Bilingual Stagecraft Practice',
    creativeSubtitle: 'Fine Art Exhibitions & Tamil/English Theatre',
    creativeDesc:
      'Mayurapriyan is an artist and an actor. His paintings have been exhibited across international embassies and cultural galleries. As an actor and director, he performs in theatrical productions and short films in English and Tamil language, using performance to pierce societal apathy.',
    pdfLink: '/docs/artist-portfolio-mayura.pdf',
    pdfLabel: 'Download Artist Portfolio PDF',
    whatsappInquiry: 'https://wa.me/918860799513?text=Art%20Commission%20and%20Theatre%20Inquiry%20Mayura',
  },
];

const PANEL_LAWYERS = [
  {
    name: 'Mahvish Fatima, Advocate',
    role: 'Panel Lawyer',
    image: '/images/team/mahvish-fatima.jpg',
    qualifications: 'B.A. LL.B. (Hons.)',
    practice: 'Asylum Law & Habeas Corpus',
    tint: 'border-terracotta/35',
    roleColor: 'text-terracotta-ink',
    bio: 'Advocate practicing across trial courts, High Courts, and the Supreme Court of India, focusing on statelessness, refugees, asylum law, and habeas corpus petitions challenging arbitrary detention. Co-founder of Virtuosity Legal.',
  },
  {
    name: 'Izeen Fatima, Advocate',
    role: 'Panel Lawyer',
    image: '/images/team/izeen-fatima.jpg',
    qualifications: 'B.A. (Hons.) (Psychology), LL.B.',
    practice: 'Forensic Law & Gender Justice (SGBV)',
    tint: 'border-lavender/45',
    roleColor: 'text-lavender-ink',
    bio: 'Advocate bringing an interdisciplinary background in legal practice, forensic psychology, and child protection to LSI. Focuses on gender justice (SGBV), detention conditions, and psychosocial legal aid.',
  },
  {
    name: 'Tanzeel Islam Khan, Advocate',
    role: 'Panel Lawyer',
    image: '/images/team/tanzeel-islam-khan.jpg',
    qualifications: 'B.A. LL.B. (Hons.)',
    practice: 'Tech Governance & Administrative Accountability',
    tint: 'border-teal/40',
    roleColor: 'text-teal-ink',
    bio: 'Advocate working at the intersection of constitutional law, technology governance, and administrative accountability. Co-founder of Virtuosity Legal and frequent columnist for LiveLaw.',
  },
  {
    name: 'Ms. Bisman Kaur',
    role: 'Legal Intern & Researcher',
    image: '/images/team/bisman-kaur.jpg',
    qualifications: 'Fourth-Year B.A. LL.B. (Hons.)',
    practice: 'International Humanitarian Law (IHL)',
    tint: 'border-sage/45',
    roleColor: 'text-sage-ink',
    bio: 'Legal intern specialising in Refugee & Migration Law and International Humanitarian Law (IHL), conducting comparative research and case digests for Special Leave Petitions.',
  },
];

export default function TeamPage() {
  return (
    <div className="py-16 sm:py-24 surface-parchment">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Editorial Header */}
        <div className="max-w-3xl mx-auto text-center space-y-5">
          <span className="inline-block px-4 py-1 rounded-full bg-lavender-wash border border-lavender/45 font-hand text-base text-lavender-ink">
            Collective Register · Practice Leads
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-medium text-charcoal leading-tight">
            Our People &amp; Advocates.
          </h1>
          <p className="text-charcoal-soft text-base sm:text-lg leading-relaxed font-sans max-w-2xl mx-auto">
            Ujjaini Chatterji and Mayurapriyan Thangavel collaborate on constitutional litigation, international diplomacy, and policy advocacy rooted in social justice. It is through this collaborative effort that LSI is born and thriving.
          </p>
        </div>

        {/* Section 1: Founders & Practice Leads */}
        <section id="founders" className="space-y-10 scroll-mt-24">
          <div className="border-b border-paper-deep pb-4 flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <span className="font-hand text-sm text-terracotta-ink block">
                Co-Founders &amp; Principal Litigators
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-charcoal mt-1">
                Founders &amp; Practice Leads
              </h2>
            </div>
            <span className="text-xs font-sans text-umber">
              Supreme Court &amp; High Court Cadre
            </span>
          </div>

          <div className="space-y-12">
            {FOUNDERS.map((f) => (
              <div
                key={f.id}
                className={`bg-paper-ivory rounded-2xl border p-7 sm:p-11 lg:p-12 shadow-paper ${f.accentBox}`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                  {/* Portrait & Portfolio PDF */}
                  <div className="lg:col-span-4 flex flex-col items-center">
                    <div className="journal-photo-frame w-full max-w-[260px] aspect-[3/4] relative rounded-sm overflow-hidden">
                      <Image
                        src={f.image}
                        alt={f.name}
                        fill
                        className="object-cover"
                        priority
                      />
                    </div>

                    <div className="mt-5 text-center space-y-1">
                      <h3 className="font-serif text-2xl font-medium text-charcoal">
                        {f.name}
                      </h3>
                      <p className="font-hand text-sm text-terracotta-ink">
                        {f.role}
                      </p>
                      <p className="text-xs text-umber font-sans">{f.bar}</p>
                    </div>

                    <div className="mt-5 w-full max-w-[260px]">
                      <a
                        href={f.pdfLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-terracotta-dark hover:bg-terracotta-ink text-paper-ivory text-xs font-sans font-medium tracking-wide transition-colors shadow-sm"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{f.pdfLabel}</span>
                      </a>
                    </div>
                  </div>

                  {/* Biography & Creative Practice */}
                  <div className="lg:col-span-8 space-y-6 text-charcoal-soft text-base leading-relaxed font-sans">
                    <div className="space-y-3">
                      <div className={`px-4 py-2.5 rounded-xl border text-xs font-sans font-medium ${f.eduPill}`}>
                        {f.education}
                      </div>

                      <p className="journal-drop-cap pt-2 leading-[1.8]">
                        {f.bio}
                      </p>
                    </div>

                    {f.award && (
                      <div className="p-5 rounded-xl bg-ochre-wash/75 border border-ochre/45 flex items-start gap-3.5">
                        <Award className="w-5 h-5 text-ochre-ink shrink-0 mt-0.5" />
                        <p className="text-xs sm:text-sm text-charcoal leading-relaxed font-sans">
                          {f.award}
                        </p>
                      </div>
                    )}

                    {/* Creative Portfolio Box */}
                    <div className={`p-6 sm:p-7 rounded-xl border space-y-3 ${f.creativeBox}`}>
                      <div className="flex items-center gap-2 font-hand text-base text-charcoal">
                        {f.id === 'ujjaini' ? (
                          <BookOpen className="w-4 h-4 text-lavender-ink" />
                        ) : (
                          <Palette className="w-4 h-4 text-teal-ink" />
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
                        <div className="pt-3 border-t border-paper-deep/60 flex flex-wrap items-center justify-between gap-2 text-xs font-sans text-umber">
                          <span>Storytelling &amp; Parable Masterclasses:</span>
                          <a
                            href={`mailto:${f.contactEmail}`}
                            className="text-terracotta-ink underline font-medium hover:text-charcoal"
                          >
                            {f.contactEmail}
                          </a>
                        </div>
                      )}

                      {f.whatsappInquiry && (
                        <div className="pt-3 border-t border-paper-deep/60 flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-sans text-umber">
                            Galleries, Embassies &amp; Theatres:
                          </span>
                          <a
                            href={f.whatsappInquiry}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-sans font-medium text-teal-ink hover:underline"
                          >
                            <span>Commission / Stage Inquiry</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <BotanicalDivider variant="olive" />

        {/* Section 2: Panel Lawyers & Legal Interns */}
        <section className="space-y-10">
          <div className="border-b border-paper-deep pb-4 flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <span className="font-hand text-sm text-sage-ink block">
                Trial Cadre &amp; Forensic Research
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-charcoal mt-1">
                Panel Lawyers &amp; Researchers
              </h2>
            </div>
            <span className="text-xs font-sans text-umber">
              Trial Courts · High Courts · Research
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PANEL_LAWYERS.map((p, idx) => (
              <div
                key={idx}
                className={`bg-paper-ivory rounded-2xl border p-6 sm:p-8 flex flex-col justify-between space-y-5 hover:-translate-y-1 shadow-paper hover:shadow-paper-hover transition-all ${p.tint}`}
              >
                <div className="flex gap-5 items-start">
                  <div className="journal-photo-frame w-24 h-28 shrink-0 relative overflow-hidden rounded-sm">
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="space-y-1">
                    <span className={`font-hand text-xs block ${p.roleColor}`}>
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
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
