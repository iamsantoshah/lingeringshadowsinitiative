'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import {
  X, Scale, Feather, Printer, MessageCircle, BookOpen, ArrowUpRight,
} from 'lucide-react';
import { BotanicalDivider } from '@/components/journal/WatercolorDecor';

export interface CaseDocket {
  id: string;
  title: string;
  category: string;
  forum: string;
  provisions: string[];
  advocates: string;
  year: string;
  quote: string;
  legalSummary: string;
  fieldReality: string;
  impactVerdict: string;
}

interface CaseFileModalProps {
  docket: CaseDocket | null;
  onClose: () => void;
}

export default function CaseFileModal({ docket, onClose }: CaseFileModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (docket) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [docket, onClose]);

  if (!docket) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 lg:p-10 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="docket-modal-title"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close dossier backdrop"
        className="absolute inset-0 bg-charcoal-deep/55 backdrop-blur-sm transition-opacity"
      />

      {/* Clean White Journal Folio Modal */}
      <div className="relative w-full max-w-4xl max-h-[92vh] bg-paper-white border border-lavender-periwinkle/60 shadow-folio rounded-2xl overflow-hidden flex flex-col z-10 text-charcoal">
        {/* Soft Lavender-White Header Strip */}
        <div className="bg-paper-lilac px-6 sm:px-8 py-4 flex items-center justify-between border-b border-paper-edge">
          <div className="flex items-center gap-3">
            <span className="font-hand text-sm text-lavender-ink">
              The LSI Dossier Record
            </span>
            <span className="text-umber/40 hidden sm:inline">·</span>
            <span className="hidden sm:inline text-xs font-sans text-umber">
              Chamber.MU Strategic Archive
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrint}
              aria-label="Print or save docket"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-paper-white hover:bg-lavender-wash text-charcoal text-xs font-sans border border-paper-edge transition-colors"
            >
              <Printer className="w-3.5 h-3.5 text-lavender-ink" />
              <span>Print Entry</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-full bg-paper-white hover:bg-blush-wash text-charcoal border border-paper-edge transition-colors"
              aria-label="Close dossier"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Folio Content */}
        <div className="overflow-y-auto p-6 sm:p-10 space-y-8 bg-paper-white print:p-0">
          {/* Header Metadata */}
          <div className="space-y-4 border-b border-paper-edge pb-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="px-3 py-1 rounded-full bg-lavender-wash border border-lavender-periwinkle/55 text-xs font-medium text-lavender-ink">
                  {docket.category}
                </span>
                <span className="font-hand text-sm text-umber">
                  {docket.year}
                </span>
              </div>

              <div className="text-xs font-sans text-umber">
                Forum:
                {' '}
                <strong className="text-charcoal font-medium">{docket.forum}</strong>
              </div>
            </div>

            <h2
              id="docket-modal-title"
              className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-charcoal leading-tight"
            >
              {docket.title}
            </h2>

            <div className="flex flex-wrap items-center gap-4 text-xs font-sans text-umber">
              <span>
                Advocate of Record:
                {' '}
                <strong className="text-charcoal font-medium">{docket.advocates}</strong>
              </span>
              <span>·</span>
              <span className="text-sage-ink font-medium">Shared with informed consent</span>
            </div>
          </div>

          {/* Epigraph Pull Quote */}
          <blockquote className="p-6 rounded-xl bg-blush-wash/55 border-l-2 border-blush-rose font-serif italic text-xl sm:text-2xl text-charcoal leading-relaxed">
            &ldquo;
            {docket.quote}
            &rdquo;
          </blockquote>

          {/* Two-Column Substance & Ground Reality */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-sans">
            <div className="p-6 rounded-xl bg-lavender-wash/55 border border-lavender-periwinkle/45 space-y-2.5">
              <h3 className="font-hand text-base text-lavender-ink flex items-center gap-2">
                <Scale className="w-4 h-4 text-lavender-ink" />
                <span>Constitutional &amp; Legal Substance</span>
              </h3>
              <p className="text-sm leading-relaxed text-charcoal-soft">
                {docket.legalSummary}
              </p>
            </div>

            <div className="p-6 rounded-xl bg-sage-mint/60 border border-sage/60 space-y-2.5">
              <h3 className="font-hand text-base text-sage-ink flex items-center gap-2">
                <Feather className="w-4 h-4 text-sage-forest" />
                <span>Humanitarian &amp; Ground Reality</span>
              </h3>
              <p className="text-sm leading-relaxed text-charcoal-soft">
                {docket.fieldReality}
              </p>
            </div>
          </div>

          {/* Invoked Provisions */}
          <div className="space-y-2.5">
            <span className="font-hand text-sm text-umber block">
              Invoked provisions &amp; human rights standards:
            </span>
            <div className="flex flex-wrap gap-2">
              {docket.provisions.map((prov) => (
                <span
                  key={prov}
                  className="px-3 py-1 bg-paper-cool border border-paper-edge rounded-full text-xs text-charcoal font-sans"
                >
                  {prov}
                </span>
              ))}
            </div>
          </div>

          {/* Impact & Precedent */}
          <div className="p-6 rounded-xl bg-butter-wash/75 border border-butter/90 space-y-2">
            <div className="font-hand text-base text-butter-ink">
              Constitutional Precedent &amp; Lasting Impact
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-charcoal font-sans">
              {docket.impactVerdict}
            </p>
          </div>

          <BotanicalDivider variant="olive" />

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href={`/stories/${docket.id}`}
              onClick={onClose}
              className="inline-flex items-center gap-2 text-sm font-medium text-lavender-ink hover:text-charcoal transition-colors ink-underline"
            >
              <BookOpen className="w-4 h-4" />
              <span>Read Full Journal Story</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/918860799513?text=Inquiry%20regarding%20LSI%20Story"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-charcoal hover:bg-lavender-ink text-paper-white text-xs font-medium tracking-wide transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Inquire via WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-full border border-paper-deep hover:bg-paper-lilac text-charcoal text-xs font-medium transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
