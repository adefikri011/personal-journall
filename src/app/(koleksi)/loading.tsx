import { LoadingRegion, Skeleton } from "@/components/skeletons";

export default function CollectionLoading() {
  return (
    <main className="site-container collection-route-layout" id="main">
      <LoadingRegion>
        <Skeleton className="mb-3 h-3 w-24" />
        <Skeleton className="mb-5 h-12 w-full max-w-2xl" />
        <Skeleton className="mb-8 h-4 w-full max-w-xl" />
        <Skeleton className="mb-4 h-10 w-full" />
        {[0, 1, 2, 3].map((item) => (
          <Skeleton className="mb-3 h-20 w-full" key={item} />
        ))}
      </LoadingRegion>
    </main>
  );
}
