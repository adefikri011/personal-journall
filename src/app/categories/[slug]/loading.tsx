import {
  LoadingRegion,
  PostGridSkeleton,
  Skeleton,
} from "@/components/skeletons";

export default function Loading() {
  return (
    <main className="site-container min-h-[60vh] py-10 sm:py-12">
      <LoadingRegion>
        <Skeleton className="mb-3 h-3 w-32" />
        <Skeleton className="mb-4 h-10 w-full max-w-xl" />
        <Skeleton className="mb-10 h-4 w-full max-w-lg" />
        <PostGridSkeleton count={6} />
      </LoadingRegion>
    </main>
  );
}
