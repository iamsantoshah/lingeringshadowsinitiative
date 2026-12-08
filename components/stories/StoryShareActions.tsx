'use client';

import { useEffect, useState } from 'react';
import {
  Check, Link2, Printer, Share2,
} from 'lucide-react';

export function ReadingProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      const ratio = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      setProgress(ratio);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return (
    <div
      className="fixed top-20 left-0 right-0 z-30 h-[2.5px] bg-paper-edge/40 pointer-events-none print:hidden"
      aria-hidden="true"
    >
      <div
        className="h-full bg-gradient-to-r from-lavender-periwinkle via-blush-rose to-sage-forest transition-[width] duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

export function StoryShareActions({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title,
          text: subtitle,
          url: window.location.href,
        });
        return;
      } catch {
        // User cancelled or share unsupported; fall back to copy
      }
    }
    await handleCopyLink();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-wrap items-center gap-2 whitespace-nowrap print:hidden">
      <button
        type="button"
        onClick={handleCopyLink}
        className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[34px] px-3.5 sm:px-3 py-2 sm:py-1.5 rounded-full bg-paper-white/85 hover:bg-lavender-wash border border-paper-edge hover:border-lavender-periwinkle/70 text-xs font-sans text-charcoal-soft hover:text-charcoal transition-colors"
        aria-label="Copy story link"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-sage-forest" />
            <span className="text-sage-ink font-medium">Link copied</span>
          </>
        ) : (
          <>
            <Link2 className="w-3.5 h-3.5 text-lavender-ink" />
            <span>Copy link</span>
          </>
        )}
      </button>

      <button
        type="button"
        onClick={handleNativeShare}
        className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[34px] px-3.5 sm:px-3 py-2 sm:py-1.5 rounded-full bg-paper-white/85 hover:bg-blush-wash border border-paper-edge hover:border-blush/80 text-xs font-sans text-charcoal-soft hover:text-charcoal transition-colors"
        aria-label="Share this story"
      >
        <Share2 className="w-3.5 h-3.5 text-blush-dark" />
        <span>Share</span>
      </button>

      <button
        type="button"
        onClick={handlePrint}
        className="hidden sm:inline-flex items-center gap-1.5 min-h-[34px] px-3 py-1.5 rounded-full bg-paper-white/85 hover:bg-sage-wash border border-paper-edge hover:border-sage/75 text-xs font-sans text-charcoal-soft hover:text-charcoal transition-colors"
        aria-label="Print or save entry as PDF"
      >
        <Printer className="w-3.5 h-3.5 text-sage-forest" />
        <span>Print</span>
      </button>
    </div>
  );
}
