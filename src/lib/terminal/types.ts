export type ArchiveIndexEntry = {
  number: string;
  slug: string;
  title: string;
  kind: "artikel" | "foto" | "video";
  extension: ".md" | ".jpg" | ".mp4";
  fileName: string;
  publishedAt: string;
  chapterSlug: string;
  chapterName: string;
  excerpt: string;
  tags: string[];
  readTime?: number;
  photoCount?: number;
  durationSeconds?: number;
};

export type TerminalNode =
  | { type: "text"; text: string }
  | { type: "dir"; text: string; href?: string }
  | { type: "fileLink"; text: string; href: string; meta?: string }
  | { type: "kv"; key: string; value: string }
  | { type: "error"; text: string }
  | { type: "ok"; text: string }
  | { type: "dim"; text: string }
  | { type: "mark"; text: string }
  | { type: "bar"; label: string; count: number; width: number }
  | { type: "tree"; text: string }
  | { type: "blank" };

export type TerminalBlock = {
  id: number;
  command?: string;
  prompt?: string;
  cwd?: string;
  nodes: TerminalNode[];
};
