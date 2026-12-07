import type { Metadata } from 'next';
import Image from 'next/image';
import { Download, ArrowUpRight, GraduationCap, BookOpen, Compass, Feather, ExternalLink } from 'lucide-react';
import { BotanicalDivider } from '@/components/journal/WatercolorDecor';

export const metadata: Metadata = {
  title: 'Our Other Spaces | The Lingering Shadows Initiative',
  description:
    'Ecosystem initiatives affiliated with LSI: The Young Lawyers Network, The Young Lawyers Diary, Rising Peacock, and Virtuosity Legal.',
};

export default function SpacesPage() {
  return (
    <div className="py-16 sm:py-24 surface-parchment">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Page Header */}
        <div className="max-w-3xl mx-auto text-center space-y-5">
          <span className="inline-block px-4 py-1 rounded-full bg-ochre-wash border border-ochre/45 font-hand text-base text-ochre-ink">
            Ecosystem &amp; Sister Spaces · Chamber.MU Affiliate
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-medium text-charcoal leading-tight">
            Our other spaces.
          </h1>
          <p className="text-charcoal-soft text-base sm:text-lg leading-relaxed font-sans max-w-2xl mx-auto">
            Rooms where stories are made and shared. Step into any room in the connected ecosystem of LSI and Chamber.MU.
          </p>
        </div>

        {/* 1. The Young Lawyers Network */}
        <section id="young-lawyers-network" className="scroll-mt-24">
          <div className="bg-paper-ivory rounded-2xl border border-terracotta/35 p-7 sm:p-12 space-y-6 shadow-paper">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-paper-edge pb-5">
              <div className="space-y-1">
                <span className="font-hand text-sm text-terracotta-ink flex items-center gap-2">
                  <Compass className="w-4 h-4 text-terracotta-dark" />
                  <span>Professional Legal Network</span>
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-charcoal">
                  The Young Lawyers Network
                </h2>
              </div>
              <a
                href="/docs/young-lawyers-network-proposal.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-terracotta-dark hover:bg-terracotta-ink text-paper-ivory text-xs font-sans font-medium tracking-wide transition-colors shadow-sm self-start md:self-auto"
              >
                <Download className="w-4 h-4" />
                <span>Download Proposal PDF</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <p className="text-base sm:text-lg text-charcoal-soft leading-relaxed font-sans">
              A network of <strong className="text-charcoal font-medium">dynamic, inventive, skilled, articulate, accountable and professional human rights lawyers</strong> with exposure in the legal field and immense ambition to develop and expand human rights lawyering as a practice.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 font-sans text-xs sm:text-sm text-charcoal-soft">
              <div className="p-4 rounded-xl bg-terracotta-tint/65 border border-terracotta/25">
                <span className="font-hand text-sm text-terracotta-ink block mb-1">
                  01. Litigation Clinics
                </span>
                Hands-on drafting and courtroom advocacy before High Courts and tribunals.
              </div>
              <div className="p-4 rounded-xl bg-sage-tint/70 border border-sage/35">
                <span className="font-hand text-sm text-sage-ink block mb-1">
                  02. Ethical Cadre
                </span>
                Accountability to client confidentiality and feminist legal principles.
              </div>
              <div className="p-4 rounded-xl bg-dusty-tint/70 border border-dusty/30">
                <span className="font-hand text-sm text-dusty-ink block mb-1">
                  03. Global Exposure
                </span>
                Collaborative research and international human rights exchanges.
              </div>
            </div>
          </div>
        </section>

        {/* 2. The Young Lawyers Diary */}
        <section id="young-lawyers-diary" className="scroll-mt-24">
          <div className="bg-paper-ivory rounded-2xl border border-teal/35 p-7 sm:p-12 space-y-6 shadow-paper">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-paper-edge pb-5">
              <div className="space-y-1">
                <span className="font-hand text-sm text-teal-ink flex items-center gap-2">
                  <Feather className="w-4 h-4 text-teal-dark" />
                  <span>Blog &amp; Reflections</span>
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-charcoal">
                  The Young Lawyers Diary
                </h2>
              </div>
              <span className="px-3 py-1 rounded-full bg-teal-wash border border-teal/35 font-hand text-sm text-teal-ink">
                Lived Experiences · Field Journal
              </span>
            </div>

            <p className="text-base sm:text-lg text-charcoal-soft leading-relaxed font-sans">
              A dedicated platform and blog for young lawyers to share their lived experiences from courtrooms, detention centres, rural legal aid clinics, and community visits. Bringing honest perspectives on the psychological and moral reality of human rights lawyering.
            </p>

            <blockquote className="p-6 rounded-xl bg-teal-tint/70 border-l-2 border-teal font-serif italic text-lg sm:text-xl text-charcoal leading-relaxed">
              &ldquo;Justice is not a sterile legal theorem; it is forged in the sweat of dusty district court corridors, the tears of mothers outside holding cells, and the courage of junior advocates who refuse to look away.&rdquo;
            </blockquote>
          </div>
        </section>

        <BotanicalDivider variant="olive" />

        {/* 3. Rising Peacock & Virtuosity Legal */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Rising Peacock */}
          <div className="bg-paper-ivory rounded-2xl border border-ochre/40 p-7 sm:p-10 space-y-6 flex flex-col justify-between hover:-translate-y-1 shadow-paper hover:shadow-paper-hover transition-all">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-paper-edge pb-4">
                <span className="px-3 py-0.5 rounded-full bg-ochre-wash border border-ochre/40 font-hand text-sm text-ochre-ink">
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
                  <GraduationCap className="w-5 h-5 text-ochre-dark" />
                </div>
              </div>

              <h3 className="font-serif text-3xl font-medium text-charcoal">
                Rising Peacock
              </h3>

              <p className="text-sm sm:text-base text-charcoal-soft leading-relaxed font-sans">
                The educational wing of Chamber.MU and LSI that actively works towards transforming education through globally aligned learning, educator excellence, and future-ready student development. Equipping students with critical thinking, ethical leadership, and global civic awareness.
              </p>
            </div>

            <div className="pt-4 border-t border-paper-edge">
              <a
                href="https://risingpeacock.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-sans font-medium text-ochre-ink hover:text-charcoal transition-colors ink-underline"
              >
                <span>Visit Rising Peacock</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Virtuosity Legal */}
          <div className="bg-paper-ivory rounded-2xl border border-lavender/45 p-7 sm:p-10 space-y-6 flex flex-col justify-between hover:-translate-y-1 shadow-paper hover:shadow-paper-hover transition-all">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-paper-edge pb-4">
                <span className="px-3 py-0.5 rounded-full bg-lavender-wash border border-lavender/40 font-hand text-sm text-lavender-ink">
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
                  <BookOpen className="w-5 h-5 text-lavender-dark" />
                </div>
              </div>

              <h3 className="font-serif text-3xl font-medium text-charcoal">
                Virtuosity Legal
              </h3>

              <p className="text-sm sm:text-base text-charcoal-soft leading-relaxed font-sans">
                The Knowledge Partner to Chamber.MU and LSI, Virtuosity Legal is an independent, student-driven initiative with a clear vision: to bring clarity, authenticity, and depth to the study and practice of law. Regularly publishing academic commentaries on technology regulation, constitutional theory, and contemporary legal thought.
              </p>
            </div>

            <div className="pt-4 border-t border-paper-edge">
              <a
                href="https://virtuositylegal.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-sans font-medium text-lavender-ink hover:text-charcoal transition-colors ink-underline"
              >
                <span>Visit Virtuosity Legal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
