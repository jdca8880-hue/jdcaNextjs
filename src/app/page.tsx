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
    <main className="relative min-h-screen w-full bg-[#FBE8CE] text-slate-900">
      <div className="relative z-0">
        <ShowcaseSection />
        <JdcaIntroSection />
        <CricketLevelsSection />
        <TournamentsSection />
        <FixturesSection />
        <OfficialsSection />
        <PlayersSection />
        <GallerySection />
        <VenuesSection />
        <InformationSection />
        <NewsSection />
        <StorySection />
        <CtaSection />
      </div>
    </main>
  );
}
