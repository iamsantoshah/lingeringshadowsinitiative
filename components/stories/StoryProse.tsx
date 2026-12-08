import type { StoryEntry } from '@/lib/stories-data';
import { BotanicalDivider } from '@/components/journal/WatercolorDecor';
import { getStoryPigment, getStoryEditorialLabels } from './story-theme';
import { StoryInArticleVignette } from './StoryIllustrations';

const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI'];

export default function StoryProse({ story }: { story: StoryEntry }) {
  const pigment = getStoryPigment(story.accentPigment);
  const labels = getStoryEditorialLabels(story.category);
  const vignetteAfterIndex = story.narrativeSections.length >= 2 ? 0 : -1;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      {/* Introductory Passage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-start">
        <div className="lg:col-span-3 pt-1">
          <span className={`font-hand text-sm font-medium ${pigment.accentText} block`}>
            Opening Passage
          </span>
          <span
            className={`block w-12 h-px mt-1.5 bg-gradient-to-r ${pigment.accentLine} to-transparent`}
            aria-hidden="true"
          />
        </div>

        <div className="lg:col-span-9">
          <div className="max-w-[65ch]">
            <p className="journal-drop-cap text-lg sm:text-[1.2rem] text-charcoal leading-[1.82] font-sans">
              {story.openingPassage}
            </p>
          </div>
        </div>
      </div>

      <div className="my-8 sm:my-10 max-w-[65ch] lg:ml-[25%]">
        <BotanicalDivider variant="quill" />
      </div>

      {/* Narrative Sections with Margin Annotations & Pull Quotes */}
      <div className="space-y-10 sm:space-y-12">
        {story.narrativeSections.map((sec, idx) => {
          const numeral = ROMAN_NUMERALS[idx] || `${idx + 1}`;
          return (
            <div key={sec.heading} className="space-y-10 sm:space-y-12">
              <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 items-start">
                {/* Desktop Left Margin Rail for Section Label & Handwritten Annotations */}
                <aside className="lg:col-span-3 lg:pt-1.5 space-y-2">
                  <div>
                    <span
                      className={`font-hand text-sm font-medium tracking-wide ${pigment.accentText} block`}
                    >
                      Section
                      {' '}
                      {numeral}
                    </span>
                    <span
                      className={`block w-10 h-px mt-1 bg-gradient-to-r ${pigment.accentLine} to-transparent`}
                      aria-hidden="true"
                    />
                  </div>
                  {sec.annotation && (
                    <p className="font-hand text-[14.5px] text-charcoal-soft leading-relaxed lg:pr-4 border-l-2 border-paper-edge lg:border-l-0 pl-3 lg:pl-0">
                      {sec.annotation}
                    </p>
                  )}
                </aside>

                {/* Focused Long-Form Reading Column */}
                <div className="lg:col-span-9">
                  <div className="max-w-[65ch] space-y-5 sm:space-y-6">
                    <h2 className="font-serif text-2xl sm:text-[1.875rem] font-medium text-charcoal leading-[1.24] tracking-tight">
                      {sec.heading}
                    </h2>

                    <div className="space-y-5 sm:space-y-6 text-[17px] sm:text-[18px] text-charcoal-soft leading-[1.86] font-sans">
                      {sec.body.map((paragraph) => (
                        <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                      ))}
                    </div>

                    {sec.pullQuote && (
                      <blockquote
                        className={`relative my-8 py-6 px-7 sm:px-9 rounded-r-2xl border-l-[3px] ${pigment.quoteWash} ${pigment.quoteBorder}`}
                      >
                        <span
                          className={`block font-serif text-4xl leading-none ${pigment.accentText} opacity-45 mb-1 select-none`}
                          aria-hidden="true"
                        >
                          &ldquo;
                        </span>
                        <p className="font-serif italic text-xl sm:text-[1.45rem] text-charcoal leading-[1.56]">
                          {sec.pullQuote}
                        </p>
                      </blockquote>
                    )}
                  </div>
                </div>
              </section>

              {/* In-Article Watercolor Illustration at Natural Narrative Pause */}
              {idx === vignetteAfterIndex && (
                <div className="lg:grid lg:grid-cols-12 lg:gap-10">
                  <div className="hidden lg:block lg:col-span-3" aria-hidden="true" />
                  <div className="lg:col-span-9">
                    <div className="max-w-[65ch]">
                      <StoryInArticleVignette
                        variant={story.coverVariant}
                        accentPigment={story.accentPigment}
                        caption={labels.midVignetteCaption}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
