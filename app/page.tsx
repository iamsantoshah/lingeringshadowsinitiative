import Hero from '@/components/home/Hero';
import EssenceSection from '@/components/home/EssenceSection';
import WhatWeDoSection from '@/components/home/WhatWeDoSection';
import StoriesArchiveSection from '@/components/home/StoriesArchiveSection';
import GlobetrottingSection from '@/components/home/GlobetrottingSection';
import PeopleSection from '@/components/home/PeopleSection';
import SpacesSection from '@/components/home/SpacesSection';
import CommunityCTA from '@/components/home/CommunityCTA';

export default function HomePage() {
  return (
    <>
      {/* 1. Opening Page: Where the lingering shadows meet the light */}
      <Hero />

      {/* 2. Introduction & Philosophy: The eccentric soul of Chamber.MU */}
      <EssenceSection />

      {/* 3. Four Channels of Resistance: Litigation, Reporting, Theatre, Art */}
      <WhatWeDoSection />

      {/* 4. Stories & Central Dossier: Illustrated literary archive */}
      <StoriesArchiveSection />

      {/* 5. Globetrotting & Human Rights: Vintage illustrated travelogue */}
      <GlobetrottingSection />

      {/* 6. The People Behind LSI: Founders, panel lawyers & researchers */}
      <PeopleSection />

      {/* 7. Connected Ecosystem: Young Lawyers Network, Diary, Rising Peacock, Virtuosity Legal */}
      <SpacesSection />

      {/* 8. Closing Section: The LSI Creed & Invitation */}
      <CommunityCTA />
    </>
  );
}
