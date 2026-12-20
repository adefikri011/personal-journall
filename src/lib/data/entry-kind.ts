import "server-only";
import type { JournalPost } from "./types";

export type EntryKind = "artikel" | "foto" | "video";

export function getEntryKind(entry: JournalPost): EntryKind {
  if (entry.video) {
    return "video";
  }

  if (entry.gallery?.length) {
    return "foto";
  }

  return "artikel";
}
