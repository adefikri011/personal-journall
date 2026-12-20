import { MomentGridSkeleton } from "@/components/skeletons";

export default function Loading() {
  return (
    <main className="site-container min-h-[60vh] py-10 sm:py-12">
      <MomentGridSkeleton />
    </main>
  );
}
