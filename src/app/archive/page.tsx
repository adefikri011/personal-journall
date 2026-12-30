import type { Metadata } from "next";
import { ArchiveTerminal } from "@/components/archive-terminal";
import { PageIntro } from "@/components/page-intro";
import { getCollectionCatalog } from "@/lib/data/queries";
import { formatDate, getUtcYear } from "@/lib/formatters";
import { toArchiveIndex } from "@/lib/terminal/archive-index";

const description =
  "Telusuri tulisan Journal secara kronologis, dikelompokkan berdasarkan tahun dan bulan.";

export async function generateMetadata(): Promise<Metadata> {
  const catalog = await getCollectionCatalog();
  const hasEntries = catalog.entries.length > 0;

  return {
    title: "Arsip",
    description,
    alternates: { canonical: "/archive" },
    robots: hasEntries
      ? { index: true, follow: true }
      : { index: false, follow: true },
    openGraph: {
      title: "Arsip: Journal",
      description,
      url: "/archive",
    },
  };
}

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
        description="Arsip journal dalam bentuk terminal sederhana."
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
