import type { StoryEntry } from '@/lib/stories-data';
import { getStoryPigment } from './story-theme';
import { ReadingProgressBar } from './StoryShareActions';
import StoryHeader from './StoryHeader';
import StoryLeadArtwork from './StoryLeadArtwork';
import StoryProse from './StoryProse';
import StoryDossierRecord from './StoryDossierRecord';
import RelatedStoriesSection from './RelatedStoriesSection';

export default function StoryChapterTemplate({
  story,
  related,
}: {
  story: StoryEntry;
  related: StoryEntry[];
}) {
  const pigment = getStoryPigment(story.accentPigment);

  return (
    <article className="relative bg-paper-ivory min-h-screen overflow-hidden">
      {/* Subtle Top Reading Progress Hairline */}
      <ReadingProgressBar />

      {/* Atmospheric Pastel Watercolor Washes Behind Opening Chapter */}
      <div
        className={`absolute -top-24 -left-24 w-[520px] h-[420px] ${pigment.washPrimary} opacity-70 pointer-events-none`}
        aria-hidden="true"
      />
      <div
        className={`absolute top-28 -right-24 w-[480px] h-[420px] ${pigment.washSecondary} opacity-55 pointer-events-none`}
        aria-hidden="true"
      />

      {/* 1. Journal Breadcrumb, Chapter Title & Metadata */}
      <div className="relative z-10">
        <StoryHeader story={story} />

        {/* 2. Illustrated Cover Plate & Margin Caption */}
        <StoryLeadArtwork story={story} />

        {/* 3. Long-Form Editorial Story Body (Optimal Reading Measure + Margin Notes) */}
        <StoryProse story={story} />

        {/* 4. Archival Case Dossier, Provisions & Confidential Correspondence */}
        <StoryDossierRecord story={story} />
      </div>

      {/* 5. Related Stories & Route Back to Archive */}
      <RelatedStoriesSection related={related} />
    </article>
  );
}
