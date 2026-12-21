import { ArchiveTerminalSkeleton } from "@/components/desk/skeleton/page-skeletons";
import { PageIntro } from "@/components/page-intro";

export default function Loading() {
  return (
    <main className="site-container archive-page py-10 sm:py-12">
      <PageIntro
        description="Arsip journal disusun seperti folder: tahun, bulan, lalu berkas. Pilih perintah dari daftar atau ketik sendiri; mulai dengan help."
        eyebrow="arsip /"
        title={
          <>
            Ketik, lalu <span className="page-highlight">telusuri</span>.
          </>
        }
      />
      <ArchiveTerminalSkeleton />
    </main>
  );
}
