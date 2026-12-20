import {
  JejakStatusSkeleton,
  JejakTimelineSkeleton,
} from "@/components/desk/skeleton/page-skeletons";

export default function Loading() {
  return (
    <main className="site-container jejak-page page-loading-shell" id="main">
      <header className="jejak-header">
        <p className="jejak-eyebrow numeric">Kronologi / Journal</p>
        <h1>Jejak dari waktu ke waktu.</h1>
        <p>
          Milestone dan foto dalam satu urutan bulanan. Setiap catatan tetap
          terhubung pada tanggal dan keterangan sumbernya.
        </p>
      </header>
      <JejakStatusSkeleton />
      <JejakTimelineSkeleton />
    </main>
  );
}
