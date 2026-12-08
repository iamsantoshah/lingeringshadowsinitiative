import type { StoryEntry } from '@/lib/stories-data';
import { WatercolorArtwork } from '@/components/journal/WatercolorDecor';
import { getStoryPigment } from './story-theme';

export default function StoryLeadArtwork({ story }: { story: StoryEntry }) {
  const pigment = getStoryPigment(story.accentPigment);

  return (
    <figure className="relative py-4 sm:py-6">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative max-w-3xl mx-auto">
          {/* Luminous Watercolor Wash Halo on Textured White */}
          <div
            className={`absolute -inset-6 sm:-inset-10 ${pigment.washPrimary} opacity-75 pointer-events-none rounded-full`}
            aria-hidden="true"
          />
          <div
            className={`absolute -bottom-6 -right-6 w-2/3 h-2/3 ${pigment.washSecondary} opacity-55 pointer-events-none rounded-full`}
            aria-hidden="true"
          />

          {/* Seamless Watercolor Plate */}
          <div className="relative z-10 rounded-2xl bg-paper-white/85 border border-paper-edge/90 p-3 sm:p-5 shadow-paper">
            <div className={`relative aspect-[3/2] w-full rounded-xl overflow-hidden ${pigment.coverTint}`}>
              <WatercolorArtwork
                theme={story.coverVariant}
                alt={`Watercolor illustration for ${story.title}`}
              />
            </div>
          </div>
        </div>

        {story.marginNote && (
          <figcaption className="relative z-10 mt-4 font-hand text-sm text-umber text-center max-w-xl mx-auto">
            {story.marginNote}
          </figcaption>
        )}
      </div>
    </figure>
  );
}
