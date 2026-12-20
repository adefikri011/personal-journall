import type { ReactNode } from "react";
import { ChapterRailState } from "@/components/collection/chapter-rail-state";

export default async function CollectionLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <ChapterRailState>
      <div className="site-container collection-route-layout">{children}</div>
    </ChapterRailState>
  );
}
