import { FolderClosed } from "lucide-react";

export function PathLabel({ path }: { path: string }) {
  return (
    <p className="mb-3 inline-flex max-w-full items-center gap-2 font-mono text-small text-ink-secondary">
      <FolderClosed aria-hidden="true" className="size-4 shrink-0" />
      <span className="truncate">{path}</span>
    </p>
  );
}
