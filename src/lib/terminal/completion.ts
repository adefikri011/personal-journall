import type { ArchiveIndexEntry } from "./types";

export const terminalCommands = [
  "help",
  "man",
  "pwd",
  "ls",
  "tree",
  "cd",
  "cat",
  "open",
  "latest",
  "random",
  "grep",
  "stats",
  "history",
  "clear",
  "whoami",
  "date",
];

export function levenshtein(first: string, second: string): number {
  const a = first.toLocaleLowerCase("id-ID");
  const b = second.toLocaleLowerCase("id-ID");
  const matrix = Array.from({ length: b.length + 1 }, (_, row) =>
    Array.from({ length: a.length + 1 }, (_, column) =>
      row === 0 ? column : column === 0 ? row : 0,
    ),
  );

  for (let row = 1; row <= b.length; row += 1) {
    for (let column = 1; column <= a.length; column += 1) {
      matrix[row][column] = b[row - 1] === a[column - 1]
        ? matrix[row - 1][column - 1]
        : 1 + Math.min(
            matrix[row - 1][column],
            matrix[row][column - 1],
            matrix[row - 1][column - 1],
          );
    }
  }

  return matrix[b.length][a.length];
}

export function nearestCommand(input: string): string | undefined {
  let nearest: string | undefined;
  let distance = Number.POSITIVE_INFINITY;
  for (const command of terminalCommands) {
    const current = levenshtein(input, command);
    if (current < distance) {
      distance = current;
      nearest = command;
    }
  }
  return distance <= 2 ? nearest : undefined;
}

export function getCandidates(
  input: string,
  entries: ArchiveIndexEntry[],
  cwd: string,
): string[] {
  const parts = input.split(/\s+/);
  const command = parts[0]?.toLocaleLowerCase("id-ID") ?? "";

  if (parts.length <= 1) {
    return terminalCommands
      .filter((candidate) => candidate.startsWith(command))
      .slice(0, 6);
  }

  const fragment = parts.at(-1)?.toLocaleLowerCase("id-ID") ?? "";
  if (["ls", "tree", "cd"].includes(command)) {
    const yearSet = new Set(entries.map((entry) => entry.publishedAt.slice(0, 4)));
    const candidates = [
      "/",
      ...[...yearSet].map((year) => year),
      ...[...yearSet].flatMap((year) =>
        [...new Set(entries
          .filter((entry) => entry.publishedAt.startsWith(year))
          .map((entry) => entry.publishedAt.slice(5, 7)))]
          .map((month) => `${year}/${month}`),
      ),
      "..",
    ];
    return candidates
      .filter((candidate) => candidate.toLocaleLowerCase("id-ID").startsWith(fragment))
      .slice(0, 6);
  }

  if (["cat", "open"].includes(command)) {
    const cwdParts = cwd.split("/").filter(Boolean);
    const inCwd = entries.filter((entry) => {
      if (cwdParts.length === 0) return true;
      if (cwdParts.length === 1) return entry.publishedAt.startsWith(cwdParts[0]);
      return entry.publishedAt.startsWith(`${cwdParts[0]}-${cwdParts[1]}`);
    });
    const candidates = inCwd.flatMap((entry) => [
      entry.number,
      entry.slug,
      entry.fileName,
    ]);
    return [...new Set(candidates)]
      .filter((candidate) => candidate.toLocaleLowerCase("id-ID").includes(fragment))
      .slice(0, 6);
  }

  if (["ls", "grep"].includes(command) && fragment.startsWith("--bab=")) {
    const names = [...new Set(entries.map((entry) => entry.chapterSlug))];
    return names.map((name) => `--bab=${name}`).filter((name) => name.startsWith(fragment)).slice(0, 6);
  }

  if (["ls", "grep"].includes(command) && fragment.startsWith("--jenis=")) {
    return ["artikel", "foto", "video"]
      .map((kind) => `--jenis=${kind}`)
      .filter((candidate) => candidate.startsWith(fragment));
  }

  if (command === "ls" && fragment.startsWith("--urut=")) {
    return ["terbaru", "terlama"].map((sort) => `--urut=${sort}`).filter((candidate) => candidate.startsWith(fragment));
  }

  if (command === "help") {
    return terminalCommands
      .filter((candidate) => candidate.startsWith(fragment))
      .slice(0, 6);
  }

  return [];
}
