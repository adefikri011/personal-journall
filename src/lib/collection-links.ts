import type { CollectionQuery } from "@/lib/collection-params";

export function collectionHref(
  pathname: string,
  current: CollectionQuery,
  changes: Partial<CollectionQuery> = {},
) {
  const next = { ...current, ...changes };
  const params = new URLSearchParams();

  if (next.kind) params.set("jenis", next.kind);
  if (next.sort !== "terbaru") params.set("urut", next.sort);
  if (next.query) params.set("q", next.query);
  if (next.view !== "daftar") params.set("tampilan", next.view);
  if (next.page > 1) params.set("page", String(next.page));

  const query = params.toString();
  return query ? `${pathname}?${query}` : pathname;
}
