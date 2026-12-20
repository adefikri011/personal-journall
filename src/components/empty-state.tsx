import Link from "next/link";
import { FolderOpen, NotebookPen } from "lucide-react";

type EmptyStateProps = {
  title: string;
  description: string;
  href?: string;
  linkLabel?: string;
  icon?: "folder" | "notebook";
};

export function EmptyState({
  title,
  description,
  href,
  linkLabel,
  icon = "notebook",
}: EmptyStateProps) {
  const Icon = icon === "folder" ? FolderOpen : NotebookPen;

  return (
    <div className="flex min-h-64 flex-col items-center justify-center rounded-xl border border-dashed border-line bg-surface px-6 py-10 text-center">
      <Icon aria-hidden="true" className="size-8 text-ink-secondary" />
      <h2 className="mt-4 font-editorial text-h3 font-bold tracking-tight text-ink">
        {title}
      </h2>
      <p className="mt-2 max-w-lg text-body text-ink-secondary">{description}</p>
      {href && linkLabel ? (
        <Link
          className="mt-5 inline-flex min-h-11 items-center rounded-md bg-brand-accent px-4 font-semibold text-ink no-underline hover:bg-brand-accent/80"
          href={href}
        >
          {linkLabel}
        </Link>
      ) : null}
    </div>
  );
}
