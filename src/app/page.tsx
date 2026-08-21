import { ShowcaseSection } from '@/sections/ShowcaseSection';
import { JdcaIntroSection } from '@/sections/JdcaIntroSection';
import { CricketLevelsSection } from '@/sections/CricketLevelsSection';
import { TournamentsSection } from '@/sections/TournamentsSection';
import { FixturesSection } from '@/sections/FixturesSection';
import { PlayersSection } from '@/sections/PlayersSection';
import { OfficialsSection } from '@/sections/OfficialsSection';
import { GallerySection } from '@/sections/GallerySection';
import { VenuesSection } from '@/sections/VenuesSection';
import { InformationSection } from '@/sections/InformationSection';
import { NewsSection } from '@/sections/NewsSection';
import { StorySection } from '@/sections/StorySection';
import { CtaSection } from '@/sections/CtaSection';

export default function Home() {
  return (
    <>
      <ShowcaseSection />
      <JdcaIntroSection />
      <CricketLevelsSection />
      <TournamentsSection />
      <FixturesSection />
      <PlayersSection />
      <OfficialsSection />
      <GallerySection />
      <VenuesSection />
      <InformationSection />
      <NewsSection />
      <StorySection />
      <CtaSection />
    </>
  );
}
