import Link from 'next/link';
import {
  Scale,
  Feather,
  ShieldCheck,
  MessageCircle,
  BookOpen,
  Users,
  Sparkles,
  Compass,
  Palette,
} from 'lucide-react';
import type { StoryEntry } from '@/lib/stories-data';
import { BotanicalDivider } from '@/components/journal/WatercolorDecor';
import { getStoryEditorialLabels, getStoryPigment } from './story-theme';

export default function StoryDossierRecord({ story }: { story: StoryEntry }) {
  const labels = getStoryEditorialLabels(story.category);
  const pigment = getStoryPigment(story.accentPigment);

  const renderPanelOneIcon = () => {
    switch (labels.categoryKind) {
      case 'litigation':
        return <Scale className="w-4 h-4 shrink-0" />;
      case 'reporting':
        return <Compass className="w-4 h-4 shrink-0" />;
      case 'art':
        return <Palette className="w-4 h-4 shrink-0" />;
      case 'theatre':
      case 'storytelling':
      default:
        return <BookOpen className="w-4 h-4 shrink-0" />;
    }
  };

  return (
    <section
      aria-label={labels.closingHeading}
      className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-12 sm:pb-16 space-y-8"
    >
      {/* Subtle Watercolor Transition Wash */}
      <div
        className={`absolute -top-6 left-1/2 -translate-x-1/2 w-[520px] h-[180px] ${pigment.washSecondary} opacity-35 pointer-events-none`}
        aria-hidden="true"
      />

      <BotanicalDivider variant="olive" />

      <div className="relative z-10 space-y-7">
        <div className="space-y-1.5">
          <span className={`font-hand text-sm ${pigment.accentText} block`}>
            {labels.closingEyebrow}
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-charcoal">
            {labels.closingHeading}
          </h2>
        </div>

        {/* Structured Two-Column Substance & Ground/Community Panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-sans">
          <div className={`p-6 sm:p-7 rounded-2xl border space-y-3 shadow-sm ${pigment.panelTint}`}>
            <h3 className={`font-hand text-base flex items-center gap-2 ${pigment.accentText}`}>
              {renderPanelOneIcon()}
              <span>{labels.panelOneTitle}</span>
            </h3>
            <p className="text-sm sm:text-[15px] leading-[1.75] text-charcoal-soft">
              {story.legalSummary}
            </p>
          </div>

          <div className="p-6 sm:p-7 rounded-2xl bg-sage-mint/60 border border-sage/60 space-y-3 shadow-sm">
            <h3 className="font-hand text-base text-sage-ink flex items-center gap-2">
              {labels.categoryKind === 'litigation' || labels.categoryKind === 'reporting' ? (
                <Feather className="w-4 h-4 text-sage-forest shrink-0" />
              ) : (
                <Users className="w-4 h-4 text-sage-forest shrink-0" />
              )}
              <span>{labels.panelTwoTitle}</span>
            </h3>
            <p className="text-sm sm:text-[15px] leading-[1.75] text-charcoal-soft">
              {story.fieldReality}
            </p>
          </div>
        </div>

        {/* Themes / Provisions */}
        <div className="space-y-2.5">
          <span className="font-hand text-sm text-umber block">
            {labels.tagsLabel}
          </span>
          <div className="flex flex-wrap gap-2">
            {story.provisions.map((prov) => (
              <span
                key={prov}
                className="px-3.5 py-1.5 rounded-full bg-paper-white border border-paper-edge text-xs font-sans text-charcoal shadow-sm"
              >
                {prov}
              </span>
            ))}
          </div>
        </div>

        {/* Precedent / Resonance & Lasting Impact */}
        <div className="p-6 sm:p-7 rounded-2xl bg-butter-wash/75 border border-butter/90 space-y-2.5 shadow-sm">
          <div className="font-hand text-base text-butter-ink flex items-center gap-2">
            {labels.categoryKind === 'litigation' ? (
              <ShieldCheck className="w-4 h-4 shrink-0" />
            ) : (
              <Sparkles className="w-4 h-4 shrink-0" />
            )}
            <span>{labels.impactTitle}</span>
          </div>
          <p className="text-sm sm:text-base text-charcoal leading-[1.75] font-sans">
            {story.impactVerdict}
          </p>
        </div>

        {/* Correspondence Strip */}
        <div className="pt-6 border-t border-paper-edge flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
          <div className="space-y-0.5">
            <span className="font-hand text-base text-charcoal block">
              {labels.correspondencePrompt}
            </span>
            <span className="text-xs font-sans text-umber">
              {labels.correspondenceNote}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="https://wa.me/918860799513?text=Inquiry%20regarding%20LSI%20Story"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] sm:min-h-[40px] px-5 py-2.5 rounded-full bg-charcoal hover:bg-lavender-ink text-paper-white text-xs font-sans font-medium transition-colors shadow-sm"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Write via WhatsApp</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center min-h-[44px] sm:min-h-[40px] px-5 py-2.5 rounded-full bg-sage-forest hover:bg-sage-ink text-paper-white text-xs font-sans font-medium transition-colors shadow-sm"
            >
              Write to Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
