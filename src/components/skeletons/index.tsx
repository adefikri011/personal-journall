import type { ReactNode } from "react";
import { Skeleton } from "@/components/ui/skeleton";

export { Skeleton };

export function LoadingRegion({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      aria-busy="true"
      aria-live="polite"
      className={className}
      role="status"
    >
      <span className="sr-only">Memuat...</span>
      {children}
    </div>
  );
}

export function PostCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <Skeleton className="aspect-[16/10] rounded-none" />
      <div className="space-y-4 p-5 sm:p-6">
        <Skeleton className="h-3 w-2/5" />
        <Skeleton className="h-7 w-4/5" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
      </div>
    </div>
  );
}

export function FeaturedPostSkeleton() {
  return (
    <LoadingRegion>
      <div className="grid overflow-hidden rounded-xl border border-line bg-surface md:grid-cols-12">
        <Skeleton className="aspect-[16/10] rounded-none md:col-span-7 md:aspect-auto md:min-h-[420px]" />
        <div className="space-y-5 p-5 sm:p-8 md:col-span-5 md:p-10">
          <Skeleton className="h-3 w-16" />
          <Skeleton className="h-6 w-40" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
        </div>
      </div>
    </LoadingRegion>
  );
}

export function CategoryCardSkeleton() {
  return (
    <div className="min-h-52 rounded-xl border border-line bg-surface p-5 sm:p-6">
      <Skeleton className="size-7" />
      <Skeleton className="mt-6 h-7 w-3/4" />
      <Skeleton className="mt-3 h-4 w-full" />
      <Skeleton className="mt-2 h-4 w-4/5" />
      <Skeleton className="mt-6 h-4 w-28" />
    </div>
  );
}

export function ArchiveRowSkeleton() {
  return (
    <div className="flex min-h-16 items-center justify-between gap-4 border-b border-line py-4">
      <Skeleton className="h-5 w-3/5" />
      <Skeleton className="h-4 w-24 shrink-0" />
    </div>
  );
}

export function MilestoneCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <Skeleton className="aspect-[16/10] rounded-none" />
      <div className="space-y-4 p-5">
        <Skeleton className="h-3 w-1/2" />
        <Skeleton className="h-7 w-4/5" />
        <Skeleton className="h-4 w-2/5" />
      </div>
    </div>
  );
}

export function MomentTileSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <Skeleton className="aspect-[4/3] rounded-none" />
      <div className="space-y-3 p-4">
        <Skeleton className="h-3 w-2/5" />
        <Skeleton className="h-5 w-4/5" />
      </div>
    </div>
  );
}

export function FileExplorerSkeleton() {
  return (
    <LoadingRegion>
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <Skeleton className="h-12 rounded-none" />
        {[0, 1, 2, 3].map((item) => (
          <div
            className="flex min-h-[68px] items-center gap-3 border-b border-line px-5"
            key={item}
          >
            <Skeleton className="size-5 shrink-0" />
            <Skeleton className="h-4 flex-1" />
            <Skeleton className="hidden h-3 w-32 sm:block" />
          </div>
        ))}
      </div>
    </LoadingRegion>
  );
}

export function HeroSkeleton() {
  return (
    <LoadingRegion>
      <div className="site-container grid gap-10 py-12 md:grid-cols-12 md:gap-8 lg:py-16">
        <div className="space-y-6 md:col-span-6">
          <Skeleton className="h-3 w-32" />
          <Skeleton className="h-14 w-full max-w-xl" />
          <Skeleton className="h-5 w-full max-w-lg" />
          <Skeleton className="h-5 w-4/5 max-w-lg" />
          <div className="flex gap-3 pt-2">
            <Skeleton className="h-11 w-36 rounded-md" />
            <Skeleton className="h-11 w-32 rounded-md" />
          </div>
        </div>
        <div className="md:col-span-6">
          <Skeleton className="aspect-[16/10] rounded-xl" />
        </div>
      </div>
    </LoadingRegion>
  );
}

export function ArticleSkeleton() {
  return (
    <LoadingRegion className="site-container py-12 lg:py-16">
      <div className="mx-auto max-w-[var(--reading-max)]">
        <Skeleton className="h-3 w-40" />
        <Skeleton className="mt-6 h-12 w-full" />
        <Skeleton className="mt-3 h-12 w-4/5" />
        <Skeleton className="mt-5 h-5 w-full" />
        <Skeleton className="mt-2 h-5 w-3/4" />
        <Skeleton className="mt-6 h-3 w-48" />
        <Skeleton className="mt-8 aspect-[16/9] rounded-xl" />
        <div className="mt-10 space-y-4">
          {[0, 1, 2, 3, 4].map((item) => (
            <Skeleton className="h-4 w-full" key={item} />
          ))}
        </div>
      </div>
    </LoadingRegion>
  );
}

export function PostGridSkeleton({ count = 3 }: { count?: number }) {
  return (
    <LoadingRegion className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }, (_, index) => (
        <PostCardSkeleton key={index} />
      ))}
    </LoadingRegion>
  );
}

export function CategoryGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <LoadingRegion className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }, (_, index) => (
        <CategoryCardSkeleton key={index} />
      ))}
    </LoadingRegion>
  );
}

export function MilestoneGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <LoadingRegion className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }, (_, index) => (
        <MilestoneCardSkeleton key={index} />
      ))}
    </LoadingRegion>
  );
}

export function MomentGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <LoadingRegion className="columns-1 gap-5 sm:columns-2 lg:columns-3">
      {Array.from({ length: count }, (_, index) => (
        <div className="mb-5 break-inside-avoid" key={index}>
          <MomentTileSkeleton />
        </div>
      ))}
    </LoadingRegion>
  );
}

export function HomeSkeleton() {
  return (
    <main>
      <HeroSkeleton />
      <HomeNowSkeleton />
      <HomeLatestSkeleton />
      <HomeCategoriesSkeleton />
      <HomeArchiveSkeleton />
      <HomeMilestonesSkeleton />
      <HomeMomentsSkeleton />
      <LoadingRegion className="site-container border-t border-line py-14 sm:py-16">
        <Skeleton className="mb-3 h-3 w-36" />
        <Skeleton className="h-9 w-full max-w-2xl" />
        <Skeleton className="mt-4 h-4 w-full max-w-xl" />
      </LoadingRegion>
    </main>
  );
}

export function HomeNowSkeleton() {
  return (
    <LoadingRegion className="site-container py-14 sm:py-16">
      <div className="rounded-xl border border-line p-5 sm:p-7">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="mt-4 h-9 w-3/4 max-w-xl" />
        <Skeleton className="mt-4 h-4 w-full max-w-2xl" />
        <Skeleton className="mt-2 h-4 w-4/5 max-w-xl" />
      </div>
    </LoadingRegion>
  );
}

export function HomeLatestSkeleton() {
  return (
    <LoadingRegion className="site-container border-t border-line py-14 sm:py-16">
      <Skeleton className="mb-3 h-3 w-36" />
      <Skeleton className="mb-8 h-9 w-64" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((item) => (
          <PostCardSkeleton key={item} />
        ))}
      </div>
    </LoadingRegion>
  );
}

export function HomeCategoriesSkeleton() {
  return (
    <LoadingRegion className="site-container border-t border-line py-14 sm:py-16">
      <Skeleton className="mb-3 h-3 w-40" />
      <Skeleton className="mb-8 h-9 w-72" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((item) => (
          <CategoryCardSkeleton key={item} />
        ))}
      </div>
    </LoadingRegion>
  );
}

export function HomeMilestonesSkeleton() {
  return (
    <LoadingRegion className="site-container border-t border-line py-14 sm:py-16">
      <Skeleton className="mb-3 h-3 w-40" />
      <Skeleton className="mb-8 h-9 w-72" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((item) => (
          <MilestoneCardSkeleton key={item} />
        ))}
      </div>
    </LoadingRegion>
  );
}

export function HomeMomentsSkeleton() {
  return (
    <LoadingRegion className="site-container border-t border-line py-14 sm:py-16">
      <Skeleton className="mb-3 h-3 w-40" />
      <Skeleton className="mb-8 h-9 w-80 max-w-full" />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {[0, 1, 2, 3].map((item) => (
          <MomentTileSkeleton key={item} />
        ))}
      </div>
    </LoadingRegion>
  );
}

export function HomeArchiveSkeleton() {
  return (
    <LoadingRegion className="site-container border-t border-line py-14 sm:py-16">
      <div className="grid gap-6 rounded-xl border border-line bg-surface p-5 sm:p-7 md:grid-cols-12 md:items-center md:gap-8">
        <div className="space-y-4 md:col-span-8">
          <Skeleton className="h-3 w-36" />
          <Skeleton className="h-3 w-16" />
          <Skeleton className="h-9 w-full max-w-lg" />
          <Skeleton className="h-4 w-full max-w-xl" />
        </div>
        <Skeleton className="h-11 w-32 rounded-md md:col-span-4 md:justify-self-end" />
      </div>
    </LoadingRegion>
  );
}

export function ArchiveSkeleton() {
  return (
    <LoadingRegion className="site-container py-12 sm:py-16">
      <Skeleton className="mb-3 h-3 w-40" />
      <Skeleton className="mb-4 h-10 w-72" />
      <Skeleton className="mb-10 h-5 w-full max-w-xl" />
      <div className="max-w-3xl space-y-3">
        {[0, 1, 2, 3, 4, 5].map((item) => (
          <ArchiveRowSkeleton key={item} />
        ))}
      </div>
    </LoadingRegion>
  );
}

export function LoadingSection({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <LoadingRegion className={className}>
      <div className="site-container">{children}</div>
    </LoadingRegion>
  );
}
