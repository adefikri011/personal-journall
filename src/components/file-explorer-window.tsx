import { FileText, FolderOpen } from "lucide-react";
import Link from "next/link";
import type { JournalPost } from "@/lib/data/types";
import { formatDate } from "@/lib/formatters";

type FileExplorerWindowProps = {
  path: string;
  posts: JournalPost[];
  emptyMessage?: string;
  limit?: number;
};

export function FileExplorerWindow({
  path,
  posts,
  emptyMessage = "Belum ada file di folder ini.",
  limit,
}: FileExplorerWindowProps) {
  const entries = limit ? posts.slice(0, limit) : posts;

  return (
    <section
      aria-label={`Daftar tulisan di ${path}`}
      className="overflow-hidden rounded-xl border border-line bg-surface"
    >
      <div className="flex min-h-12 items-center justify-between gap-4 border-b border-line bg-surface-muted px-4 sm:px-5">
        <p className="truncate font-mono text-small text-ink-secondary">{path}</p>
        <div aria-hidden="true" className="flex shrink-0 items-center gap-1.5">
          <span className="size-2 rounded-full bg-ink-tertiary/50" />
          <span className="size-2 rounded-full bg-ink-tertiary/50" />
          <span className="size-2 rounded-full bg-ink-tertiary/50" />
        </div>
      </div>

      {entries.length > 0 ? (
        <ul className="divide-y divide-line">
          {entries.map((post) => (
            <li key={post.id}>
              <Link
                className="group grid min-h-[68px] grid-cols-[24px_minmax(0,1fr)] items-center gap-x-3 gap-y-1 px-4 py-3 text-ink no-underline transition-colors hover:bg-surface-muted sm:grid-cols-[24px_minmax(0,1fr)_auto] sm:px-5"
                href={`/journal/${post.slug}`}
              >
                <FileText
                  aria-hidden="true"
                  className="size-5 text-ink-tertiary group-hover:text-ink"
                  strokeWidth={1.6}
                />
                <span className="min-w-0 truncate text-ui font-medium group-hover:underline group-hover:underline-offset-4">
                  {post.slug}.md
                </span>
                <span className="col-start-2 text-small text-ink-secondary sm:col-start-auto sm:text-right">
                  {formatDate(post.publishedAt)} · {post.readTime} menit baca
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex min-h-40 flex-col items-center justify-center px-6 py-10 text-center">
          <FolderOpen aria-hidden="true" className="size-7 text-ink-tertiary" />
          <p className="mt-3 max-w-md text-body text-ink-secondary">
            {emptyMessage}
          </p>
        </div>
      )}
    </section>
  );
}
