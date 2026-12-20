import { PathLabel } from "@/components/path-label";
import { LoadingRegion, Skeleton } from "@/components/skeletons";

export default function Loading() {
  return (
    <main className="site-container min-h-[60vh] py-10 sm:py-12">
      <LoadingRegion>
        <PathLabel path={String.raw`C:\Journal\About`} />
        <Skeleton className="mb-4 h-3 w-24" />
        <Skeleton className="h-10 w-full max-w-2xl" />
        <Skeleton className="mt-4 h-5 w-full max-w-xl" />
        <div className="mt-8 grid gap-8 md:grid-cols-12">
          <Skeleton className="aspect-[4/5] rounded-xl md:col-span-4" />
          <div className="space-y-4 md:col-span-7 md:col-start-6">
            <Skeleton className="h-9 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
          </div>
        </div>
        <div className="mt-14 space-y-4">
          <Skeleton className="h-9 w-2/3" />
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-16 w-full" />
        </div>
      </LoadingRegion>
    </main>
  );
}
