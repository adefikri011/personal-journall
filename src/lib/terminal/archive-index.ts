import type { CollectionEntry } from "@/lib/data/queries";
import type { ArchiveIndexEntry } from "./types";

const extensions = {
  artikel: ".md",
  foto: ".jpg",
  video: ".mp4",
} as const;

export function toArchiveIndex(entries: CollectionEntry[]): ArchiveIndexEntry[] {
  return entries.map((entry) => ({
    number: entry.number,
    slug: entry.slug,
    title: entry.title,
    kind: entry.kind,
    extension: extensions[entry.kind],
    fileName: entry.fileName,
    publishedAt: entry.publishedAt,
    chapterSlug: entry.categorySlug,
    chapterName: entry.chapter,
    excerpt: entry.excerpt.slice(0, 160),
    tags: entry.tags,
    readTime: entry.kind === "artikel" ? entry.readTime : undefined,
    photoCount: entry.kind === "foto" ? entry.gallery?.length : undefined,
    durationSeconds: entry.kind === "video" ? entry.video?.durationSeconds : undefined,
  }));
}
