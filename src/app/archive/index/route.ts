import { NextResponse } from "next/server";
import { getCollectionCatalog } from "@/lib/data/queries";
import { toArchiveIndex } from "@/lib/terminal/archive-index";

export const dynamic = "force-static";

export async function GET() {
  const catalog = await getCollectionCatalog();
  return NextResponse.json(toArchiveIndex(catalog.entries), {
    headers: {
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=900",
    },
  });
}
