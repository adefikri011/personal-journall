import { PathLabel } from "@/components/path-label";
import { CategoryGridSkeleton, LoadingRegion, Skeleton } from "@/components/skeletons";

export default function Loading() {
  return (
    <main className="site-container min-h-[60vh] py-10 sm:py-12">
      <LoadingRegion>
        <PathLabel path={String.raw`C:\Journal\Categories`} />
        <Skeleton className="mb-4 h-3 w-24" />
        <Skeleton className="h-10 w-full max-w-2xl" />
        <Skeleton className="mt-4 h-5 w-full max-w-xl" />
        <CategoryGridSkeleton />
      </LoadingRegion>
    </main>
  );
}
