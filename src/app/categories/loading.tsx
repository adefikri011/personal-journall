import {
  CategoryGridSkeleton,
  LoadingRegion,
  Skeleton,
} from "@/components/skeletons";

export default function Loading() {
  return (
    <main className="site-container min-h-[60vh] py-10 sm:py-12">
      <LoadingRegion>
        <Skeleton className="mb-3 h-3 w-28" />
        <Skeleton className="mb-4 h-10 w-full max-w-2xl" />
        <Skeleton className="mb-10 h-4 w-full max-w-xl" />
        <CategoryGridSkeleton />
      </LoadingRegion>
    </main>
  );
}
