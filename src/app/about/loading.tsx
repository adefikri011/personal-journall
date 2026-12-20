import { AboutParagraphSkeleton } from "@/components/desk/skeleton/page-skeletons";
import { PageIntro } from "@/components/page-intro";

export default function Loading() {
  return (
    <main className="site-container page-loading-shell py-10 sm:py-12">
      <PageIntro
        description="Tentang ruang ini, hal-hal yang disimpan, dan fokus yang sedang dirawat."
        eyebrow="Tentang Journal"
        title="Sebuah ruang untuk terus belajar."
      />
      <AboutParagraphSkeleton />
    </main>
  );
}
