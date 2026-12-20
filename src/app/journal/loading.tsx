import { PathLabel } from "@/components/path-label";
import {
  LoadingRegion,
  PostGridSkeleton,
  Skeleton,
} from "@/components/skeletons";

export default function Loading() {
  return (
    <main className="site-container min-h-[60vh] py-10 sm:py-12">
      <LoadingRegion>
        <PathLabel path={String.raw`C:\Journal\Entries`} />
        <Skeleton className="mb-4 h-3 w-20" />
        <Skeleton className="h-10 w-full max-w-2xl" />
        <Skeleton className="mt-4 h-5 w-full max-w-xl" />
        <Skeleton className="mt-2 h-5 w-4/5 max-w-lg" />
        <div className="mt-8 rounded-xl border border-line bg-surface p-5">
          <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_200px]">
            <Skeleton className="h-11 rounded-md" />
            <Skeleton className="h-11 rounded-md" />
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {[0, 1, 2, 3, 4, 5].map((item) => (
              <Skeleton className="h-10 w-32 rounded-md" key={item} />
            ))}
          </div>
        </div>
        <div className="mt-8">
          <PostGridSkeleton count={6} />
        </div>
      </LoadingRegion>
    </main>
  );
}
