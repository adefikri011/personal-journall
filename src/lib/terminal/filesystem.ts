import type { ArchiveIndexEntry } from "./types";

export type TerminalOptions = {
  long?: boolean;
  bab?: string;
  jenis?: "artikel" | "foto" | "video";
  urut?: "terbaru" | "terlama";
};

export function parseOptions(tokens: string[]): {
  args: string[];
  options: TerminalOptions;
  error?: string;
} {
  const args: string[] = [];
  const options: TerminalOptions = {};

  for (const token of tokens) {
    if (token === "-l") {
      options.long = true;
      continue;
    }
    if (token.startsWith("--bab=")) {
      options.bab = token.slice("--bab=".length);
      continue;
    }
    if (token.startsWith("--jenis=")) {
      const value = token.slice("--jenis=".length);
      if (!["artikel", "foto", "video"].includes(value)) {
        return { args, options, error: `error: nilai --jenis tidak dikenal: ${value}` };
      }
      options.jenis = value as TerminalOptions["jenis"];
      continue;
    }
    if (token.startsWith("--urut=")) {
      const value = token.slice("--urut=".length);
      if (!["terbaru", "terlama"].includes(value)) {
        return { args, options, error: `error: nilai --urut tidak dikenal: ${value}` };
      }
      options.urut = value as TerminalOptions["urut"];
      continue;
    }
    if (token.startsWith("-") || token.startsWith("--")) {
      return { args, options, error: `error: opsi tidak dikenal: ${token}` };
    }
    args.push(token);
  }

  return { args, options };
}

export function entriesForCwd(entries: ArchiveIndexEntry[], cwd: string): ArchiveIndexEntry[] {
  const parts = cwd.split("/").filter(Boolean);
  if (parts.length === 0) return entries;
  if (parts.length === 1) return entries.filter((entry) => entry.publishedAt.startsWith(`${parts[0]}-`));
  return entries.filter((entry) => entry.publishedAt.startsWith(`${parts[0]}-${parts[1]}`));
}

export function filterEntries(entries: ArchiveIndexEntry[], options: TerminalOptions): ArchiveIndexEntry[] {
  let result = [...entries];
  if (options.bab) result = result.filter((entry) => entry.chapterSlug === options.bab);
  if (options.jenis) result = result.filter((entry) => entry.kind === options.jenis);
  if (options.urut === "terlama") result.sort((a, b) => a.publishedAt.localeCompare(b.publishedAt));
  else result.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  return result;
}

export function resolveCwd(current: string, input: string, entries: ArchiveIndexEntry[]): {
  cwd?: string;
  error?: string;
} {
  if (!input || input === "/") return { cwd: "/" };
  if (input === "..") {
    const parts = current.split("/").filter(Boolean);
    parts.pop();
    return { cwd: parts.length ? `/${parts.join("/")}` : "/" };
  }

  let parts: string[];
  if (input.startsWith("/")) {
    parts = input.split("/").filter(Boolean);
  } else if (/^\d{4}$/.test(input) && current === "/") {
    parts = [input];
  } else if (/^\d{2}$/.test(input) && current.split("/").filter(Boolean).length === 1) {
    parts = [...current.split("/").filter(Boolean), input];
  } else {
    parts = [...current.split("/").filter(Boolean), ...input.split("/").filter(Boolean)];
  }

  if (parts.length > 2) return { error: "error: jalur arsip tidak ditemukan." };
  if (parts.length === 1) {
    if (!entries.some((entry) => entry.publishedAt.startsWith(`${parts[0]}-`))) {
      return { error: "error: jalur arsip tidak ditemukan." };
    }
  }
  if (parts.length === 2) {
    const monthNumber = Number(parts[1]);
    if (!/^\d{2}$/.test(parts[1]) || monthNumber < 1 || monthNumber > 12) {
      return { error: "error: jalur arsip tidak ditemukan." };
    }
    if (!entries.some((entry) => entry.publishedAt.startsWith(`${parts[0]}-${parts[1]}`))) {
      return { error: "error: jalur arsip tidak ditemukan." };
    }
  }

  return { cwd: `/${parts.join("/")}` };
}

export function formatShortDate(value: string): string {
  const months = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  const [, month, day] = value.split("-");
  return `${Number(day)} ${months[Number(month) - 1]}`;
}
