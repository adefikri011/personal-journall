import { ArchiveTreeSkeleton } from "@/components/desk/skeleton/page-skeletons";
import { PageIntro } from "@/components/page-intro";

export default function Loading() {
  return (
    <main className="site-container page-loading-shell py-10 sm:py-12">
      <PageIntro
        description="Telusuri tulisan berdasarkan tahun dan bulan. Setiap entri memiliki tautan permanen."
        eyebrow="Kronologi"
        title="Arsip dari waktu ke waktu."
      />
      <ArchiveTreeSkeleton />
    </main>
  );
}
