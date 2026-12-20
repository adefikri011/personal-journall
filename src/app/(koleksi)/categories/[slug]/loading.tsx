import {
  LoadingRegion,
  PostGridSkeleton,
  Skeleton,
} from "@/components/skeletons";

export default function CategoryCollectionLoading() {
  return (
    <main className="collection-page" id="main">
      <LoadingRegion>
        <Skeleton className="mb-3 h-3 w-32" />
        <Skeleton className="mb-4 h-10 w-full max-w-xl" />
        <Skeleton className="mb-8 h-20 w-full" />
        <PostGridSkeleton count={6} />
      </LoadingRegion>
    </main>
  );
}
