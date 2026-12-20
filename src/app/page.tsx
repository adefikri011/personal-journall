import { Suspense } from "react";
import {
  HomeAboutSection,
  HomeArchiveSection,
  HomeCategoriesSection,
  HomeHeroSection,
  HomeLatestSection,
  HomeMilestonesSection,
  HomeMomentsSection,
  HomeNowSection,
} from "@/components/home-sections";
import {
  HeroSkeleton,
  HomeArchiveSkeleton,
  HomeCategoriesSkeleton,
  HomeLatestSkeleton,
  HomeMilestonesSkeleton,
  HomeMomentsSkeleton,
  HomeNowSkeleton,
} from "@/components/skeletons";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  IS_DEMO_MODE,
} from "@/lib/site-config";
import { serializeJsonLd } from "@/lib/json-ld";

export default function HomePage() {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
  };

  return (
    <main>
      {!IS_DEMO_MODE ? (
        <script
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(websiteSchema),
          }}
          type="application/ld+json"
        />
      ) : null}
      <Suspense fallback={<HeroSkeleton />}>
        <HomeHeroSection />
      </Suspense>
      <Suspense fallback={<HomeNowSkeleton />}>
        <HomeNowSection />
      </Suspense>
      <Suspense fallback={<HomeLatestSkeleton />}>
        <HomeLatestSection />
      </Suspense>
      <Suspense fallback={<HomeCategoriesSkeleton />}>
        <HomeCategoriesSection />
      </Suspense>
      <Suspense fallback={<HomeArchiveSkeleton />}>
        <HomeArchiveSection />
      </Suspense>
      <Suspense fallback={<HomeMilestonesSkeleton />}>
        <HomeMilestonesSection />
      </Suspense>
      <Suspense fallback={<HomeMomentsSkeleton />}>
        <HomeMomentsSection />
      </Suspense>
      <HomeAboutSection />
    </main>
  );
}
