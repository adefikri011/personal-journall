import type { EntryKind } from "@/lib/data/entry-kind";

export type CollectionSort = "terbaru" | "terlama";
export type CollectionView = "daftar" | "galeri";

export type CollectionQuery = {
  kind: EntryKind | null;
  sort: CollectionSort;
  query: string;
  view: CollectionView;
  page: number;
};

export type CollectionSearchParams = Record<
  string,
  string | string[] | undefined
>;

const kinds: EntryKind[] = ["artikel", "foto", "video"];

function firstValue(value?: string | string[]) {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

export function parseCollectionQuery(
  params: CollectionSearchParams,
): CollectionQuery {
  const rawKind = firstValue(params.jenis);
  const rawSort = firstValue(params.urut);
  const rawView = firstValue(params.tampilan);
  const parsedPage = Number.parseInt(firstValue(params.page), 10);

  return {
    kind: kinds.includes(rawKind as EntryKind)
      ? (rawKind as EntryKind)
      : null,
    sort: rawSort === "terlama" ? "terlama" : "terbaru",
    query: firstValue(params.q).trim().slice(0, 120),
    view: rawView === "galeri" ? "galeri" : "daftar",
    page:
      Number.isSafeInteger(parsedPage) && parsedPage > 0
        ? Math.min(parsedPage, 10000)
        : 1,
  };
}

export function hasCollectionQueryParams(params: CollectionSearchParams) {
  return Object.values(params).some((value) =>
    Array.isArray(value) ? value.length > 0 : Boolean(value),
  );
}
