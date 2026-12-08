import type { Metadata } from 'next';
import Image from 'next/image';
import {
  Download,
  ArrowUpRight,
  GraduationCap,
  BookOpen,
  Compass,
  Feather,
  ExternalLink,
} from 'lucide-react';
import { WatercolorArtwork, BotanicalDivider } from '@/components/journal/WatercolorDecor';
import {
  InnerPageHero,
  EditorialSectionHeader,
  JournalPullQuote,
  ChapterContinuation,
} from '@/components/journal/JournalPrimitives';

export const metadata: Metadata = {
  title: 'Our Other Spaces | The Lingering Shadows Initiative',
  description:
    'Ecosystem initiatives affiliated with LSI: The Young Lawyers Network, The Young Lawyers Diary, Rising Peacock, and Virtuosity Legal.',
};

export default function SpacesPage() {
  return (
    <div className="bg-paper-ivory">
      {/* 1. Hero with Four Sunlit Archways Illustration */}
      <InnerPageHero
        breadcrumbs={[{ label: 'Our Other Spaces' }]}
        chapterLabel="Chapter V · Connected Ecosystem"
        chapterColorClass="text-butter-ink"
        pillText="Ecosystem & Sister Spaces · Chamber.MU Affiliate"
        pillClassName="bg-butter-wash border-butter/90 text-butter-ink"
        surfaceClass="surface-parchment"
        washPrimaryClass="wash-ochre"
        washSecondaryClass="wash-lavender"
        title={(
          <>
            Our other
            {' '}
            <span className="italic font-normal text-lavender-ink">spaces.</span>
          </>
        )}
        description="Rooms where stories are made and shared. Step into any room in the connected ecosystem of LSI and Chamber.MU—from young human rights lawyers and reflective field diaries to education and legal scholarship."
        actions={(
          <>
            <a
              href="#young-lawyers-network"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-charcoal hover:bg-lavender-ink text-paper-white text-xs font-sans font-medium transition-colors"
            >
              <span>Young Lawyers Network</span>
            </a>
            <a
              href="#young-lawyers-diary"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-paper-white hover:bg-sage-mint/55 border border-sage/70 text-charcoal text-xs font-sans font-medium transition-colors"
            >
              <span>Young Lawyers Diary</span>
            </a>
            <a
              href="#sister-wings"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-paper-white hover:bg-butter-wash border border-butter/90 text-charcoal text-xs font-sans font-medium transition-colors"
            >
              <span>Rising Peacock &amp; Virtuosity Legal</span>
            </a>
          </>
        )}
        aside={(
          <div className="relative max-w-md mx-auto">
            <div className="rounded-2xl bg-paper-white/85 border border-paper-edge p-3 sm:p-4 shadow-paper">
              <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-paper-ivory">
                <WatercolorArtwork
                  theme="spaces"
                  alt="Watercolor illustration of four sunlit archways linked by botanical vines"
                />
              </div>
            </div>
            <p className="font-hand text-xs sm:text-sm text-umber text-center mt-2.5">
              Four rooms of Chamber.MU &amp; LSI · Legal practice, reflections,
              education &amp; scholarship
            </p>
          </div>
        )}
      />

      <div className="py-16 sm:py-24 surface-aged border-b border-paper-edge">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* 2. The Young Lawyers Network */}
          <section id="young-lawyers-network" className="scroll-mt-24">
            <div className="bg-paper-white rounded-2xl border border-lavender-periwinkle/55 p-7 sm:p-12 space-y-7 shadow-paper">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-paper-edge pb-5">
                <div className="space-y-1">
                  <span className="font-hand text-sm text-lavender-ink flex items-center gap-2">
                    <Compass className="w-4 h-4 text-lavender-violet" />
                    <span>Appendix I · Professional Legal Network</span>
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl font-medium text-charcoal">
                    The Young Lawyers Network
                  </h2>
                </div>
                <a
                  href="/docs/young-lawyers-network-proposal.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-charcoal hover:bg-lavender-ink text-paper-white text-xs font-sans font-medium tracking-wide transition-colors shadow-sm self-start md:self-auto"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Proposal PDF</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <p className="text-base sm:text-lg text-charcoal-soft leading-relaxed font-sans max-w-4xl">
                A network of
                {' '}
                <strong className="text-charcoal font-medium">
                  dynamic, inventive, skilled, articulate, accountable and professional
                  human rights lawyers
                </strong>
                {' '}
                with exposure in the legal field and immense ambition to develop and expand
                human rights lawyering as a practice.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2 font-sans text-xs sm:text-sm text-charcoal-soft">
                <div className="p-5 rounded-xl bg-lavender-wash/75 border border-lavender-periwinkle/40 space-y-1.5">
                  <span className="font-hand text-base text-lavender-ink block">
                    01. Litigation Clinics
                  </span>
                  <p className="leading-relaxed">
                    Hands-on drafting and courtroom advocacy before High Courts and tribunals.
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-sage-mint/70 border border-sage/60 space-y-1.5">
                  <span className="font-hand text-base text-sage-ink block">
                    02. Ethical Cadre
                  </span>
                  <p className="leading-relaxed">
                    Accountability to client confidentiality and feminist legal principles.
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-dusty-wash/75 border border-dusty/50 space-y-1.5">
                  <span className="font-hand text-base text-dusty-ink block">
                    03. Global Exposure
                  </span>
                  <p className="leading-relaxed">
                    Collaborative research and international human rights exchanges.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 3. The Young Lawyers Diary */}
          <section id="young-lawyers-diary" className="scroll-mt-24">
            <div className="bg-paper-white rounded-2xl border border-sage/75 p-7 sm:p-12 space-y-7 shadow-paper">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-paper-edge pb-5">
                <div className="space-y-1">
                  <span className="font-hand text-sm text-sage-ink flex items-center gap-2">
                    <Feather className="w-4 h-4 text-sage-forest" />
                    <span>Appendix II · Blog &amp; Reflections</span>
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl font-medium text-charcoal">
                    The Young Lawyers Diary
                  </h2>
                </div>
                <span className="px-3.5 py-1 rounded-full bg-sage-mint border border-sage/70 font-hand text-sm text-sage-ink self-start md:self-auto">
                  Lived Experiences · Field Journal
                </span>
              </div>

              <p className="text-base sm:text-lg text-charcoal-soft leading-relaxed font-sans max-w-4xl">
                A dedicated platform and blog for young lawyers to share their lived experiences
                from courtrooms, detention centres, rural legal aid clinics, and community
                visits. Bringing honest perspectives on the psychological and moral reality of
                human rights lawyering.
              </p>

              <JournalPullQuote
                quote="Justice is not a sterile legal theorem; it is forged in the sweat of dusty district court corridors, the tears of mothers outside holding cells, and the courage of junior advocates who refuse to look away."
                borderClass="border-sage-forest"
                washClass="bg-sage-wash/70"
                quoteMarkClass="text-sage-ink"
              />
            </div>
          </section>

          <BotanicalDivider variant="olive" />

          {/* 4. Rising Peacock & Virtuosity Legal */}
          <section id="sister-wings" className="space-y-8 scroll-mt-24">
            <EditorialSectionHeader
              eyebrow="Appendices III & IV · Partner Initiatives"
              title="Education & Legal Knowledge Partners"
              eyebrowColor="text-butter-ink"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Rising Peacock */}
              <div className="bg-paper-white rounded-2xl border border-butter/95 p-7 sm:p-10 space-y-6 flex flex-col justify-between hover:-translate-y-1 shadow-paper hover:shadow-paper-hover transition-all">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-paper-edge pb-4">
                    <span className="px-3 py-0.5 rounded-full bg-butter-wash border border-butter/90 font-hand text-sm text-butter-ink">
                      Educational Wing
                    </span>
                    <div className="flex items-center gap-2">
                      <Image
                        src="/logos/rising-peacock.svg"
                        alt="Rising Peacock"
                        width={28}
                        height={28}
                        className="w-7 h-7 object-contain"
                      />
                      <GraduationCap className="w-5 h-5 text-butter-ink" />
                    </div>
                  </div>

                  <h3 className="font-serif text-3xl font-medium text-charcoal">
                    Rising Peacock
                  </h3>

                  <p className="text-sm sm:text-base text-charcoal-soft leading-relaxed font-sans">
                    The educational wing of Chamber.MU and LSI that actively works towards
                    transforming education through globally aligned learning, educator excellence,
                    and future-ready student development. Equipping students with critical
                    thinking, ethical leadership, and global civic awareness.
                  </p>
                </div>

                <div className="pt-4 border-t border-paper-edge">
                  <a
                    href="https://risingpeacock.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-sans font-medium text-butter-ink hover:text-charcoal transition-colors ink-underline"
                  >
                    <span>Visit Rising Peacock</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Virtuosity Legal */}
              <div className="bg-paper-white rounded-2xl border border-blush/80 p-7 sm:p-10 space-y-6 flex flex-col justify-between hover:-translate-y-1 shadow-paper hover:shadow-paper-hover transition-all">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-paper-edge pb-4">
                    <span className="px-3 py-0.5 rounded-full bg-blush-wash border border-blush/80 font-hand text-sm text-blush-ink">
                      Knowledge Partner
                    </span>
                    <div className="flex items-center gap-2">
                      <Image
                        src="/logos/virtuosity-legal.png"
                        alt="Virtuosity Legal"
                        width={28}
                        height={28}
                        className="w-7 h-7 object-contain"
                      />
                      <BookOpen className="w-5 h-5 text-blush-ink" />
                    </div>
                  </div>

                  <h3 className="font-serif text-3xl font-medium text-charcoal">
                    Virtuosity Legal
                  </h3>

                  <p className="text-sm sm:text-base text-charcoal-soft leading-relaxed font-sans">
                    The Knowledge Partner to Chamber.MU and LSI, Virtuosity Legal is an
                    independent, student-driven initiative with a clear vision: to bring clarity,
                    authenticity, and depth to the study and practice of law. Regularly publishing
                    academic commentaries on technology regulation, constitutional theory, and
                    contemporary legal thought.
                  </p>
                </div>

                <div className="pt-4 border-t border-paper-edge">
                  <a
                    href="https://virtuositylegal.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-sans font-medium text-blush-ink hover:text-charcoal transition-colors ink-underline"
                  >
                    <span>Visit Virtuosity Legal</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      <ChapterContinuation
        links={[
          {
            chapter: 'Chapter I · Identity',
            title: 'About LSI & Strategic Pillars',
            description: 'Read about LSI’s origins, 12 disciplines, and three core strategic objectives.',
            href: '/about',
            pillClass: 'bg-sage-mint border-sage/70 text-sage-ink',
            borderClass: 'border-sage/75 hover:border-sage-forest',
          },
          {
            chapter: 'Chapter III · People',
            title: 'Meet the Team & Founders',
            description: 'Discover the advocates, panel lawyers, and researchers sustaining LSI.',
            href: '/team',
            pillClass: 'bg-blush-wash border-blush/80 text-blush-ink',
            borderClass: 'border-blush/80 hover:border-blush-rose',
          },
          {
            chapter: 'Chapter VI · Correspondence',
            title: 'Write to Us Directly',
            description: 'Connect regarding the Young Lawyers Network, legal clinics, or collaborations.',
            href: '/contact',
            pillClass: 'bg-lavender-wash border-lavender-periwinkle/55 text-lavender-ink',
            borderClass: 'border-lavender-periwinkle/55 hover:border-lavender-violet',
          },
        ]}
      />
    </div>
  );
}
