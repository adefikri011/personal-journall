import type { Metadata } from "next";
import { ArchiveTerminal } from "@/components/archive-terminal";
import { PageIntro } from "@/components/page-intro";
import { getCollectionCatalog } from "@/lib/data/queries";
import { formatDate, getUtcYear } from "@/lib/formatters";
import { toArchiveIndex } from "@/lib/terminal/archive-index";

export const metadata: Metadata = {
  title: "Arsip",
  description:
    "Telusuri tulisan Journal secara kronologis, dikelompokkan berdasarkan tahun dan bulan.",
  alternates: { canonical: "/archive" },
  openGraph: {
    title: "Arsip — Journal",
    description:
      "Telusuri tulisan Journal secara kronologis, dikelompokkan berdasarkan tahun dan bulan.",
    url: "/archive",
  },
};

export default async function ArchivePage() {
  const catalog = await getCollectionCatalog();
  const entries = toArchiveIndex(catalog.entries);
  const years = entries.map((entry) => getUtcYear(entry.publishedAt));
  const firstYear = years.length ? String(Math.min(...years)) : "";
  const lastYear = years.length ? String(Math.max(...years)) : "";
  const yearRange = firstYear && lastYear ? `${firstYear}-${lastYear}` : "belum ada tahun";
  const latestDate = entries[0]?.publishedAt
    ? formatDate(entries[0].publishedAt)
    : "belum ada entri";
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
      <ArchiveTerminal
        entries={entries.slice(0, 300)}
        latestDate={latestDate}
        totalCount={entries.length}
        yearRange={yearRange}
      />
    </main>
  );
}
