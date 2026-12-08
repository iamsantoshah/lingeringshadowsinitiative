import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ALL_STORIES, getStoryById, getRelatedStories } from '@/lib/stories-data';
import StoryChapterTemplate from '@/components/stories/StoryChapterTemplate';

export function generateStaticParams() {
  return ALL_STORIES.map((story) => ({ id: story.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const story = getStoryById(id);
  if (!story) {
    return {
      title: 'Story Not Found | The Lingering Shadows Initiative',
    };
  }
  return {
    title: `${story.title} | The Lingering Shadows Initiative`,
    description: story.openingPassage,
  };
}

export default async function StoryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const story = getStoryById(id);

  if (!story) {
    notFound();
  }

  const related = getRelatedStories(story.id, 3);

  return <StoryChapterTemplate story={story} related={related} />;
}
