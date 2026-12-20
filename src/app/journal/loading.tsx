import {
  ArchiveRowSkeleton,
  LoadingRegion,
  Skeleton,
} from "@/components/skeletons";

export default function Loading() {
  return (
    <main className="site-container min-h-[60vh] py-10 sm:py-12">
      <LoadingRegion>
        <Skeleton className="mb-3 h-3 w-24" />
        <Skeleton className="mb-10 h-10 w-full max-w-2xl" />
        <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_180px]">
          <Skeleton className="h-11 w-full" />
          <Skeleton className="h-11 w-full" />
        </div>
        <div className="my-4 flex flex-wrap gap-6 border-b border-line pb-3">
          {[0, 1, 2, 3].map((item) => (
            <Skeleton className="h-8 w-20" key={item} />
          ))}
        </div>
        <Skeleton className="my-5 h-3 w-36" />
        {[0, 1, 2, 3, 4, 5].map((item) => (
          <ArchiveRowSkeleton key={item} />
        ))}
      </LoadingRegion>
    </main>
  );
}
