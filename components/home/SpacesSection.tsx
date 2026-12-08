'use client';

import Link from 'next/link';
import {
  Compass, Feather, GraduationCap, BookOpen, ArrowUpRight, Download, ExternalLink,
} from 'lucide-react';

const SPACES = [
  {
    id: 'young-lawyers-network',
    roman: 'Appendix I',
    title: 'The Young Lawyers Network',
    subtitle: 'Dynamic Human Rights Practice',
    icon: Compass,
    accentLabel: 'text-lavender-ink',
    borderTint: 'border-lavender-periwinkle/55 hover:border-lavender-violet',
    badgeBg: 'bg-lavender-wash',
    description:
      'A network of dynamic, inventive, skilled, articulate, accountable and professional human rights lawyers with exposure in the legal field and immense ambition to develop and expand human rights lawyering as a lifelong practice.',
    actionText: 'Download Proposal PDF',
    actionHref: '/docs/young-lawyers-network-proposal.pdf',
    isDownload: true,
    external: false,
  },
  {
    id: 'young-lawyers-diary',
    roman: 'Appendix II',
    title: 'The Young Lawyers Diary',
    subtitle: 'Lived Experiences & Field Accounts',
    icon: Feather,
    accentLabel: 'text-sage-ink',
    borderTint: 'border-sage/70 hover:border-sage-forest',
    badgeBg: 'bg-sage-mint',
    description:
      'A dedicated platform and blog for young lawyers to share their lived experiences from courtrooms, detention centres, rural legal aid clinics, and community visits—demystifying the psychological realities of justice work.',
    actionText: 'Explore Diary Space',
    actionHref: '/spaces#young-lawyers-diary',
    isDownload: false,
    external: false,
  },
  {
    id: 'rising-peacock',
    roman: 'Appendix III',
    title: 'Rising Peacock',
    subtitle: 'Educational Wing',
    icon: GraduationCap,
    accentLabel: 'text-butter-ink',
    borderTint: 'border-butter/95 hover:border-butter-dark',
    badgeBg: 'bg-butter-wash',
    description:
      'The educational wing of Chamber.MU and LSI that actively works towards transforming education through globally aligned learning, educator excellence, and future-ready student development across institutions.',
    actionText: 'Visit Rising Peacock',
    actionHref: 'https://risingpeacock.in',
    isDownload: false,
    external: true,
  },
  {
    id: 'virtuosity-legal',
    roman: 'Appendix IV',
    title: 'Virtuosity Legal',
    subtitle: 'Knowledge Partner',
    icon: BookOpen,
    accentLabel: 'text-blush-ink',
    borderTint: 'border-blush/80 hover:border-blush-rose',
    badgeBg: 'bg-blush-wash',
    description:
      'The Knowledge Partner to Chamber.MU and LSI, Virtuosity Legal is an independent, student-driven initiative with a clear vision: to bring clarity, authenticity, and depth to the study and practice of law.',
    actionText: 'Visit Virtuosity Legal',
    actionHref: 'https://virtuositylegal.com',
    isDownload: false,
    external: true,
  },
];

export default function SpacesSection() {
  return (
    <section className="py-20 lg:py-24 surface-aged border-b border-paper-edge">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-12 border-b border-paper-edge">
          <div className="space-y-2.5 max-w-2xl">
            <span className="font-hand text-base text-lavender-ink block">
              Chapter VI · Connected Ecosystem
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-charcoal">
              Rooms where stories are made and shared.
            </h2>
          </div>
          <p className="text-charcoal-soft text-sm sm:text-base font-sans max-w-md leading-relaxed">
            Step into any room in the connected ecosystem of LSI and Chamber.MU.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {SPACES.map((space) => {
            const Icon = space.icon;
            return (
              <div
                key={space.id}
                className={`bg-paper-white rounded-2xl border p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-paper hover:shadow-paper-hover ${space.borderTint}`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-paper-edge pb-3">
                    <span className={`px-3 py-0.5 rounded-full font-hand text-sm ${space.badgeBg} ${space.accentLabel}`}>
                      {space.roman}
                      {' '}
                      ·
                      {space.subtitle}
                    </span>
                    <Icon className={`w-4 h-4 ${space.accentLabel}`} />
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-charcoal">
                    {space.title}
                  </h3>

                  <p className="text-sm text-charcoal-soft leading-relaxed font-sans">
                    {space.description}
                  </p>
                </div>

                <div className="pt-5 mt-6 border-t border-paper-edge flex items-center justify-between">
                  {space.isDownload && (
                    <a
                      href={space.actionHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 text-xs font-sans font-medium hover:text-charcoal transition-colors ink-underline ${space.accentLabel}`}
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{space.actionText}</span>
                    </a>
                  )}
                  {!space.isDownload && space.external && (
                    <a
                      href={space.actionHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 text-xs font-sans font-medium hover:text-charcoal transition-colors ink-underline ${space.accentLabel}`}
                    >
                      <span>{space.actionText}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {!space.isDownload && !space.external && (
                    <Link
                      href={space.actionHref}
                      className={`inline-flex items-center gap-2 text-xs font-sans font-medium hover:text-charcoal transition-colors ink-underline ${space.accentLabel}`}
                    >
                      <span>{space.actionText}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
