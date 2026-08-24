import { ShowcaseSection } from '@/sections/ShowcaseSection';
import { JdcaIntroSection } from '@/sections/JdcaIntroSection';
import { TournamentsSection } from '@/sections/TournamentsSection';
import { FixturesSection } from '@/sections/FixturesSection';
import { PlayersSection } from '@/sections/PlayersSection';
import { OfficialsSection } from '@/sections/OfficialsSection';
import { GallerySection } from '@/sections/GallerySection';
import { VenuesSection } from '@/sections/VenuesSection';
import { InformationSection } from '@/sections/InformationSection';
import { NewsSection } from '@/sections/NewsSection';
import { StorySection } from '@/sections/StorySection';
import { sanityFetch } from '@/sanity/live';
import { 
  GET_LATEST_NEWS, 
  GET_ALL_VENUES, 
  GET_FEATURED_PLAYERS, 
  GET_OFFICIALS, 
  GET_GALLERY_IMAGES,
  GET_TOURNAMENTS,
  GET_FIXTURES
} from '@/sanity/queries';

export default async function Home() {
  const [
    { data: news },
    { data: venues },
    { data: players },
    { data: officials },
    { data: gallery },
    { data: tournaments },
    { data: fixtures }
  ] = await Promise.all([
    sanityFetch({ query: GET_LATEST_NEWS }),
    sanityFetch({ query: GET_ALL_VENUES }),
    sanityFetch({ query: GET_FEATURED_PLAYERS }),
    sanityFetch({ query: GET_OFFICIALS }),
    sanityFetch({ query: GET_GALLERY_IMAGES }),
    sanityFetch({ query: GET_TOURNAMENTS }),
    sanityFetch({ query: GET_FIXTURES })
  ]);

  return (
    <main className="relative min-h-screen w-full bg-[#FBE8CE] text-slate-900">
      <div className="relative z-0">
        <ShowcaseSection />
        <TournamentsSection tournaments={tournaments as any} />
        <FixturesSection fixtures={fixtures as any} />
        <OfficialsSection officials={officials as any} />
        <PlayersSection players={players as any} />
        <VenuesSection venues={venues as any} />
        <InformationSection />
        <NewsSection news={news as any} />
        <GallerySection images={gallery as any} />
        <StorySection />
        <JdcaIntroSection />
      </div>
    </main>
  );
}
