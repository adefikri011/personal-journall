import { LoadingRegion, Skeleton } from "@/components/skeletons";

export default function Loading() {
  return (
    <main className="site-container min-h-[60vh] py-10 sm:py-12">
      <LoadingRegion>
        <Skeleton className="mb-3 h-3 w-28" />
        <Skeleton className="mb-4 h-10 w-full max-w-2xl" />
        <Skeleton className="mb-10 h-4 w-full max-w-xl" />
        {[0, 1, 2, 3].map((section) => (
          <div
            className="grid gap-6 border-t border-line py-8 md:grid-cols-12"
            key={section}
          >
            <Skeleton className="h-8 w-3/4 md:col-span-4" />
            <div className="space-y-3 md:col-span-7 md:col-start-6">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-4/5" />
            </div>
          </div>
        ))}
      </LoadingRegion>
    </main>
  );
}
