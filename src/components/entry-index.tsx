import Link from "next/link";
import type { JournalPost } from "@/lib/data/types";
import { getChapterLabel, getEntryNumber } from "@/lib/editorial";
import { formatDate } from "@/lib/formatters";

type EntryIndexProps = {
  entries: JournalPost[];
  allPosts: readonly JournalPost[];
  showChapter?: boolean;
  showExcerpt?: boolean;
};

export function EntryIndex({
  entries,
  allPosts,
  showChapter = false,
  showExcerpt = false,
}: EntryIndexProps) {
  if (entries.length === 0) {
    return null;
  }

  return (
    <ol className="entry-list">
      {entries.map((post) => (
        <li key={post.id}>
          <Link className="entry-list__link" href={`/journal/${post.slug}`}>
            <span className="entry-list__number">
              {getEntryNumber(post.slug, allPosts)}
            </span>
            <span className="entry-list__main">
              <span className="entry-list__title">{post.title}</span>
              {showChapter ? (
                <span className="entry-list__chapter">
                  {getChapterLabel(post.categorySlug)}
                </span>
              ) : null}
              {showExcerpt ? (
                <span className="entry-list__excerpt">{post.excerpt}</span>
              ) : null}
            </span>
            <span aria-hidden="true" className="entry-list__leader" />
            <time className="entry-list__date numeric" dateTime={post.publishedAt}>
              {formatDate(post.publishedAt)}
            </time>
            <span className="entry-list__read-time numeric">
              {post.readTime} menit
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
