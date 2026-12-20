import Link from "next/link";
import type { CSSProperties } from "react";
import { formatDate } from "@/lib/formatters";
import { getCategoryTint } from "./category-tints";

type FileRowProps = {
  slug: string;
  title: string;
  category: string;
  categorySlug: string;
  publishedAt: string;
  readTime: number;
  index: number;
};

export function FileRow({
  slug,
  title,
  category,
  categorySlug,
  publishedAt,
  readTime,
  index,
}: FileRowProps) {
  return (
    <li className={`desk-file-row${index === 4 ? " desk-file-row--fifth" : ""}`}>
      <Link
        className="desk-file-row__link"
        href={`/journal/${slug}`}
        style={{ "--file-tint": getCategoryTint(categorySlug) } as CSSProperties}
      >
        <span aria-hidden="true" className="desk-file-row__dot" />
        <span className="desk-file-row__filename">{slug}.md</span>
        <span className="desk-file-row__title">{title}</span>
        <span className="desk-file-row__category">{category}</span>
        <time className="desk-file-row__date" dateTime={publishedAt}>
          {formatDate(publishedAt)}
        </time>
        <span className="desk-file-row__read-time">{readTime} menit</span>
      </Link>
    </li>
  );
}
