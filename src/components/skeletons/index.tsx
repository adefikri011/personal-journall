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
    <div aria-busy="true" aria-live="polite" className={className} role="status">
      <span className="sr-only">Memuat...</span>
      {children}
    </div>
  );
}

function EntryRows({ count = 4 }: { count?: number }) {
  return (
    <div className="border-t border-line">
      {Array.from({ length: count }, (_, index) => (
        <div
          className="flex min-h-[68px] items-center gap-4 border-b border-line py-4"
          key={index}
        >
          <Skeleton className="h-3 w-8 shrink-0" />
          <Skeleton className="h-5 w-3/5" />
          <Skeleton className="ml-auto hidden h-3 w-24 sm:block" />
        </div>
      ))}
    </div>
  );
}

export function CategoryCardSkeleton() {
  return (
    <div className="flex min-h-20 items-center gap-4 border-b border-line py-4">
      <Skeleton className="h-4 w-6 shrink-0" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-5 w-3/5" />
        <Skeleton className="h-3 w-4/5" />
      </div>
    </div>
  );
}

export function ArchiveRowSkeleton() {
  return (
    <div className="flex min-h-14 items-center justify-between gap-4 border-b border-line py-4">
      <Skeleton className="h-5 w-3/5" />
      <Skeleton className="h-3 w-24 shrink-0" />
    </div>
  );
}

export function MilestoneRowSkeleton() {
  return <ArchiveRowSkeleton />;
}

export function ArticleSkeleton() {
  return (
    <LoadingRegion className="site-container py-10 sm:py-14">
      <div className="mx-auto max-w-[var(--reading-max)]">
        <Skeleton className="h-3 w-28" />
        <Skeleton className="mt-5 h-12 w-full" />
        <Skeleton className="mt-2 h-12 w-4/5" />
        <Skeleton className="mt-5 h-4 w-full" />
        <Skeleton className="mt-2 h-4 w-3/4" />
        <Skeleton className="mt-7 h-3 w-48" />
        <div className="mt-10 space-y-7">
          {[0, 1, 2].map((section) => (
            <div className="space-y-3" key={section}>
              <Skeleton className="h-8 w-3/5" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-4/5" />
            </div>
          ))}
        </div>
      </div>
    </LoadingRegion>
  );
}

export function PostGridSkeleton({ count = 4 }: { count?: number }) {
  return (
    <LoadingRegion>
      <EntryRows count={count} />
    </LoadingRegion>
  );
}

export function CategoryGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <LoadingRegion className="grid gap-x-8 sm:grid-cols-2">
      {Array.from({ length: count }, (_, index) => (
        <CategoryCardSkeleton key={index} />
      ))}
    </LoadingRegion>
  );
}

export function MilestoneGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <LoadingRegion>
      <div className="border-t border-line">
        {Array.from({ length: count }, (_, index) => (
          <MilestoneRowSkeleton key={index} />
        ))}
      </div>
    </LoadingRegion>
  );
}

export function MomentGridSkeleton() {
  return (
    <LoadingRegion className="border-t border-line py-6">
      <Skeleton className="h-5 w-64" />
      <Skeleton className="mt-3 h-4 w-full max-w-xl" />
      <Skeleton className="mt-2 h-4 w-4/5 max-w-lg" />
    </LoadingRegion>
  );
}

export function HomeSkeleton() {
  return (
    <main>
      <LoadingRegion className="desk-hero">
        <div className="desk-container desk-hero__grid">
          <div>
            <Skeleton className="mb-4 h-3 w-28" />
            <Skeleton className="h-16 w-full max-w-xl" />
            <Skeleton className="mt-3 h-16 w-4/5 max-w-lg" />
            <Skeleton className="mt-5 h-4 w-full max-w-md" />
            <Skeleton className="mt-2 h-4 w-4/5 max-w-sm" />
            <Skeleton className="mt-6 h-11 w-52" />
          </div>
          <div className="desk-window">
            <div className="desk-window__bar" />
            <div className="desk-window__content p-4">
              {[0, 1, 2, 3].map((item) => (
                <Skeleton className="mb-4 h-8 w-full" key={item} />
              ))}
            </div>
          </div>
        </div>
      </LoadingRegion>
    </main>
  );
}

export function ArchiveSkeleton() {
  return (
    <LoadingRegion className="site-container py-10 sm:py-14">
      <Skeleton className="mb-3 h-3 w-32" />
      <Skeleton className="mb-4 h-10 w-64" />
      <Skeleton className="mb-10 h-4 w-full max-w-xl" />
      <div className="max-w-4xl border-t border-line">
        {[0, 1].map((year) => (
          <div className="grid grid-cols-[56px_minmax(0,1fr)] gap-4 py-6 sm:grid-cols-[92px_minmax(0,1fr)] sm:gap-6" key={year}>
            <Skeleton className="h-9 w-14" />
            <div>
              <Skeleton className="mb-5 h-3 w-24" />
              <ArchiveRowSkeleton />
              <ArchiveRowSkeleton />
            </div>
          </div>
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
