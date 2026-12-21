import { nearestCommand, terminalCommands } from "./completion";
import {
  entriesForCwd,
  filterEntries,
  formatShortDate,
  parseOptions,
  resolveCwd,
  type TerminalOptions,
} from "./filesystem";
import { parseCommand } from "./parser";
import type { ArchiveIndexEntry, TerminalNode } from "./types";

export type CommandContext = {
  entries: ArchiveIndexEntry[];
  cwd: string;
  history: string[];
};

export type CommandResult = {
  nodes: TerminalNode[];
  cwd?: string;
  action?: "clear" | "open";
  openSlug?: string;
};

function usage(syntax: string): TerminalNode[] {
  return [
    { type: "dim", text: `pakai: ${syntax}` },
  ];
}

function getByReference(entries: ArchiveIndexEntry[], reference: string): ArchiveIndexEntry[] {
  const normalized = reference.toLocaleLowerCase("id-ID").replace(/^[/\\]+|[/\\]+$/g, "");
  return entries.filter((entry) =>
    entry.slug.toLocaleLowerCase("id-ID") === normalized ||
    entry.number === normalized ||
    entry.number.replace(/^0+/, "") === normalized.replace(/^0+/, "") ||
    entry.fileName.toLocaleLowerCase("id-ID") === normalized,
  );
}

function findEntry(entries: ArchiveIndexEntry[], cwd: string, reference: string): {
  entry?: ArchiveIndexEntry;
  candidates?: ArchiveIndexEntry[];
  error?: TerminalNode[];
} {
  const inCwd = getByReference(entriesForCwd(entries, cwd), reference);
  const candidates = inCwd.length ? inCwd : getByReference(entries, reference);
  if (candidates.length === 1) return { entry: candidates[0] };
  if (candidates.length > 1) return { candidates };
  return { error: [{ type: "error", text: `error: entri tidak ditemukan: ${reference}` }] };
}

function entryCat(entry: ArchiveIndexEntry): TerminalNode[] {
  return [
    { type: "kv", key: "judul", value: entry.title },
    { type: "kv", key: "nomor", value: entry.number },
    { type: "kv", key: "jenis", value: entry.kind },
    { type: "kv", key: "bab", value: entry.chapterName },
    { type: "kv", key: "tanggal", value: formatShortDate(entry.publishedAt) },
    ...(entry.kind === "artikel" && entry.readTime
      ? [{ type: "kv", key: "bacaan", value: `${entry.readTime} menit` } as TerminalNode]
      : []),
    ...(entry.kind === "foto" && entry.photoCount
      ? [{ type: "kv", key: "foto", value: `${entry.photoCount} foto` } as TerminalNode]
      : []),
    ...(entry.kind === "video" && entry.durationSeconds
      ? [{ type: "kv", key: "durasi", value: `${entry.durationSeconds} detik` } as TerminalNode]
      : []),
    { type: "text", text: entry.excerpt },
    { type: "fileLink", text: `buka: /journal/${entry.slug}`, href: `/journal/${entry.slug}` },
  ];
}

function lsNodes(entries: ArchiveIndexEntry[], cwd: string, options: TerminalOptions): TerminalNode[] {
  const root = cwd === "/";
  const parts = cwd.split("/").filter(Boolean);
  if (root) {
    const grouped = new Map<string, ArchiveIndexEntry[]>();
    for (const entry of filterEntries(entries, options)) {
      const year = entry.publishedAt.slice(0, 4);
      grouped.set(year, [...(grouped.get(year) ?? []), entry]);
    }
    return [...grouped.entries()].sort(([a], [b]) => b.localeCompare(a)).flatMap(([year, items]) =>
      [{ type: "dir", text: `${year}/`, href: `/archive#archive-${year}` }, { type: "dim", text: `  ${items.length} entri` }] as TerminalNode[],
    );
  }

  if (parts.length === 1) {
    const grouped = new Map<string, ArchiveIndexEntry[]>();
    for (const entry of filterEntries(entries.filter((item) => item.publishedAt.startsWith(`${parts[0]}-`)), options)) {
      const month = entry.publishedAt.slice(5, 7);
      grouped.set(month, [...(grouped.get(month) ?? []), entry]);
    }
    return [...grouped.entries()].sort(([a], [b]) => b.localeCompare(a)).flatMap(([month, items]) =>
      [{ type: "dir", text: `${month}/`, href: `/archive#archive-${parts[0]}-${month}` }, { type: "dim", text: `  ${items.length} entri` }] as TerminalNode[],
    );
  }

  const inMonth = filterEntries(entriesForCwd(entries, cwd), options);
  return inMonth.map((entry) => ({
    type: "fileLink",
    text: `${entry.number} ${entry.fileName} ${formatShortDate(entry.publishedAt)} ${entry.chapterName}`,
    href: `/journal/${entry.slug}`,
    meta: options.long
      ? entry.kind === "artikel"
        ? `${entry.kind} ${entry.readTime ?? 0} menit`
        : entry.kind === "foto"
          ? `${entry.kind} ${entry.photoCount ?? 0} foto`
          : `${entry.kind} ${entry.durationSeconds ?? 0} detik`
      : undefined,
  }));
}

function treeNodes(entries: ArchiveIndexEntry[], cwd: string, depth = 2): TerminalNode[] {
  const nodes: TerminalNode[] = [];
  if (cwd !== "/") {
    const inCwd = entriesForCwd(entries, cwd);
    for (const [index, entry] of inCwd.entries()) {
      const prefix = index === inCwd.length - 1 ? "└── " : "├── ";
      nodes.push({ type: "fileLink", text: `${prefix}${entry.fileName}`, href: `/journal/${entry.slug}`, meta: formatShortDate(entry.publishedAt) });
    }
    return nodes;
  }

  const years = [...new Set(entries.map((entry) => entry.publishedAt.slice(0, 4)))].sort((a, b) => b.localeCompare(a));
  for (const [yearIndex, year] of years.entries()) {
    const yearPrefix = yearIndex === years.length - 1 ? "└── " : "├── ";
    nodes.push({ type: "dir", text: `${yearPrefix}${year}/`, href: `/archive#archive-${year}` });
    if (depth < 2) continue;
    const months = [...new Set(entries
      .filter((entry) => entry.publishedAt.startsWith(year))
      .map((entry) => entry.publishedAt.slice(5, 7)))]
      .sort((a, b) => b.localeCompare(a));
    for (const [monthIndex, month] of months.entries()) {
      const monthPrefix = monthIndex === months.length - 1 ? "└── " : "├── ";
      const count = entries.filter((entry) => entry.publishedAt.startsWith(`${year}-${month}`)).length;
      nodes.push({ type: "dir", text: `│   ${monthPrefix}${month}/ (${count})`, href: `/archive#archive-${year}-${month}` });
    }
  }
  return nodes;
}

export function executeCommand(input: string, context: CommandContext): CommandResult {
  const parsed = parseCommand(input);
  if ("error" in parsed) return { nodes: [{ type: "error", text: parsed.error }] };

  const name = parsed.name;
  if (!terminalCommands.includes(name) && !["sudo", "rm", "exit"].includes(name)) {
    const suggestion = nearestCommand(name);
    return {
      nodes: [
        { type: "error", text: `error: perintah tidak dikenal: ${name}` },
        ...(suggestion ? [{ type: "dim", text: `maksudmu: ${suggestion}?` } as TerminalNode] : []),
        { type: "dim", text: "ketik help" },
      ],
    };
  }

  if (name === "sudo" || name === "rm") {
    return { nodes: [{ type: "error", text: "error: arsip ini baca-saja." }] };
  }
  if (name === "exit") {
    return { nodes: [{ type: "ok", text: "tidak ada yang perlu ditutup." }, { type: "fileLink", text: "kembali ke beranda: /", href: "/" }] };
  }

  if (name === "clear") return { nodes: [], action: "clear" };
  if (name === "pwd") return { nodes: [{ type: "text", text: context.cwd }] };
  if (name === "help") {
    if (parsed.args[0]) {
      const command = parsed.args[0];
      const details: Record<string, { syntax: string; description: string; example: string }> = {
        ls: { syntax: "ls [jalur] [-l] [--bab=<slug>] [--jenis=artikel|foto|video] [--urut=terbaru|terlama]", description: "Tampilkan tahun, bulan, atau entri.", example: "ls -l --jenis=artikel" },
        tree: { syntax: "tree [jalur]", description: "Tampilkan pohon virtual arsip.", example: "tree" },
        cd: { syntax: "cd [jalur]", description: "Pindah direktori virtual.", example: "cd 2026/12" },
        cat: { syntax: "cat <entri>", description: "Tampilkan ringkasan entri.", example: "cat 048" },
        open: { syntax: "open <entri>", description: "Baca entri di halaman artikel.", example: "open 048" },
        grep: { syntax: "grep <kata> [--bab=<slug>] [--jenis=artikel|foto|video]", description: "Cari judul, ringkasan, dan tag.", example: 'grep "belajar"' },
      };
      const detail = details[command];
      if (!detail) return { nodes: [{ type: "error", text: `error: tidak ada bantuan untuk ${command}.` }] };
      return { nodes: [
        { type: "kv", key: "sintaks", value: detail.syntax },
        { type: "text", text: detail.description },
        { type: "dim", text: `contoh: ${detail.example}` },
      ] };
    }
    return { nodes: [
      { type: "text", text: "JELAJAH" },
      { type: "dim", text: "ls [jalur] [-l] [--bab=<slug>] [--jenis=artikel|foto|video] [--urut=terbaru|terlama] - daftar isi" },
      { type: "dim", text: "tree [jalur] - pohon arsip" },
      { type: "dim", text: "cd [jalur] - pindah direktori" },
      { type: "dim", text: "pwd - cetak direktori saat ini" },
      { type: "text", text: "BACA" },
      { type: "dim", text: "cat <entri> - ringkasan entri" },
      { type: "dim", text: "open <entri> - buka entri" },
      { type: "dim", text: "latest [n] - entri terbaru" },
      { type: "dim", text: "random - satu entri acak" },
      { type: "text", text: "CARI" },
      { type: "dim", text: "grep <kata> [--bab=<slug>] [--jenis=...] - cari entri" },
      { type: "dim", text: "stats - ringkasan arsip" },
      { type: "text", text: "SESI" },
      { type: "dim", text: "history - riwayat perintah" },
      { type: "dim", text: "clear - bersihkan keluaran" },
      { type: "dim", text: "whoami - identitas pemilik" },
      { type: "dim", text: "date - tanggal-waktu klien" },
    ] };
  }
  if (name === "man") {
    return executeCommand(parsed.args.length ? `help ${parsed.args[0]}` : "help", context);
  }

  if (name === "ls" || name === "tree") {
    const parsedOptions = parseOptions(parsed.options.concat(parsed.args));
    if (parsedOptions.error) return { nodes: [{ type: "error", text: parsedOptions.error }] };
    let targetCwd = context.cwd;
    const pathArg = parsedOptions.args.find((arg) => !arg.startsWith("-"));
    if (pathArg) {
      const resolved = resolveCwd(context.cwd, pathArg, context.entries);
      if (resolved.error) return { nodes: [{ type: "error", text: resolved.error }] };
      targetCwd = resolved.cwd ?? context.cwd;
    }
    return { nodes: name === "ls"
      ? lsNodes(context.entries, targetCwd, parsedOptions.options)
      : treeNodes(context.entries, targetCwd),
    };
  }

  if (name === "cd") {
    if (parsed.args.length > 1) return { nodes: [{ type: "error", text: "error: cd hanya menerima satu jalur." }, ...usage("cd [jalur]")] };
    const resolved = resolveCwd(context.cwd, parsed.args[0] ?? "/", context.entries);
    if (resolved.error) return { nodes: [{ type: "error", text: resolved.error }, ...usage("cd [jalur]")] };
    return { nodes: [{ type: "ok", text: `cwd: ${resolved.cwd}` }], cwd: resolved.cwd };
  }

  if (name === "cat" || name === "open") {
    if (!parsed.args[0]) return { nodes: [{ type: "error", text: "error: entri wajib diberikan." }, ...usage(`${name} <entri>`)] };
    const reference = parsed.args.join(" ");
    const found = findEntry(context.entries, context.cwd, reference);
    if (found.error) return { nodes: found.error };
    if (found.candidates) {
      return { nodes: [
        { type: "error", text: "error: entri ambigu." },
        ...found.candidates.map((entry) => ({ type: "fileLink", text: entry.fileName, href: `/journal/${entry.slug}` }) as TerminalNode),
      ] };
    }
    if (found.entry) {
      if (name === "open") {
        return {
          nodes: [{ type: "ok", text: `membuka ${found.entry.slug}` }, ...entryCat(found.entry)],
          action: "open",
          openSlug: found.entry.slug,
        };
      }
      return { nodes: entryCat(found.entry) };
    }
  }

  if (name === "latest") {
    const count = parsed.args[0] ? Number(parsed.args[0]) : 5;
    if (!Number.isInteger(count) || count < 1 || count > 20) {
      return { nodes: [{ type: "error", text: "error: jumlah harus 1-20." }, ...usage("latest [n]")] };
    }
    const latest = [...context.entries].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, count);
    return { nodes: latest.map((entry) => ({
      type: "fileLink",
      text: `${entry.number} ${entry.fileName} ${formatShortDate(entry.publishedAt)} ${entry.chapterName}`,
      href: `/journal/${entry.slug}`,
      meta: `${entry.kind}${entry.kind === "artikel" ? ` ${entry.readTime ?? 0} menit` : ""}`,
    })) };
  }

  if (name === "random") {
    if (context.entries.length === 0) return { nodes: [{ type: "error", text: "error: arsip masih kosong." }] };
    const entry = context.entries[Math.floor(Math.random() * context.entries.length)];
    return { nodes: entryCat(entry) };
  }

  if (name === "grep") {
    if (!parsed.args[0]) return { nodes: [{ type: "error", text: "error: kata pencarian wajib diberikan." }, ...usage("grep <kata> [--bab=<slug>] [--jenis=artikel|foto|video]")] };
    const parsedOptions = parseOptions(parsed.options);
    if (parsedOptions.error) return { nodes: [{ type: "error", text: parsedOptions.error }] };
    const query = parsed.args.join(" ").toLocaleLowerCase("id-ID");
    let matches = context.entries.filter((entry) =>
      `${entry.title} ${entry.excerpt} ${entry.tags.join(" ")}`.toLocaleLowerCase("id-ID").includes(query),
    );
    if (parsedOptions.options.bab) matches = matches.filter((entry) => entry.chapterSlug === parsedOptions.options.bab);
    if (parsedOptions.options.jenis) matches = matches.filter((entry) => entry.kind === parsedOptions.options.jenis);
    matches = matches.slice(0, 20);
    if (matches.length === 0) return { nodes: [{ type: "dim", text: "0 cocok" }] };
    return { nodes: [
      ...matches.map((entry) => ({ type: "mark", text: entry.title }) as TerminalNode),
      ...matches.map((entry) => ({
        type: "fileLink",
        text: `${entry.number} ${entry.fileName} : ${entry.title}`,
        href: `/journal/${entry.slug}`,
      }) as TerminalNode),
      { type: "dim", text: `${matches.length} cocok${matches.length === 20 ? " (tampil 20 pertama)" : ""}` },
    ] };
  }

  if (name === "stats") {
    const kindCounts = { artikel: 0, foto: 0, video: 0 };
    const chapterCounts = new Map<string, { name: string; count: number }>();
    const yearCounts = new Map<string, number>();
    for (const entry of context.entries) {
      kindCounts[entry.kind] += 1;
      const chapter = chapterCounts.get(entry.chapterSlug) ?? { name: entry.chapterName, count: 0 };
      chapter.count += 1;
      chapterCounts.set(entry.chapterSlug, chapter);
      const year = entry.publishedAt.slice(0, 4);
      yearCounts.set(year, (yearCounts.get(year) ?? 0) + 1);
    }
    const nodes: TerminalNode[] = [{ type: "kv", key: "total", value: String(context.entries.length) }];
    for (const kind of ["artikel", "foto", "video"] as const) {
      nodes.push({ type: "kv", key: kind, value: String(kindCounts[kind]) });
    }
    nodes.push({ type: "text", text: "per bab" });
    const maxChapter = Math.max(1, ...[...chapterCounts.values()].map((item) => item.count));
    for (const [, item] of [...chapterCounts.entries()].sort((a, b) => b[1].count - a[1].count)) {
      nodes.push({ type: "bar", label: item.name, count: item.count, width: Math.round((item.count / maxChapter) * 10) });
    }
    nodes.push({ type: "text", text: "per tahun" });
    for (const [year, count] of [...yearCounts.entries()].sort(([a], [b]) => b.localeCompare(a))) {
      nodes.push({ type: "kv", key: year, value: String(count) });
    }
    if (context.entries.length) {
      const newest = [...context.entries].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))[0];
      const oldest = [...context.entries].sort((a, b) => a.publishedAt.localeCompare(b.publishedAt))[0];
      nodes.push({ type: "kv", key: "terbaru", value: newest.title });
      nodes.push({ type: "kv", key: "terlama", value: oldest.title });
    }
    return { nodes };
  }

  if (name === "history") {
    if (context.history.length === 0) return { nodes: [{ type: "dim", text: "riwayat kosong" }] };
    return { nodes: context.history.map((command, index) => ({ type: "text", text: `${index + 1}  ${command}` })) };
  }

  if (name === "whoami") {
    return { nodes: [
      { type: "text", text: "Ade Fikri A.A (@ficckryy)" },
      { type: "fileLink", text: "buka: /about", href: "/about" },
    ] };
  }

  if (name === "date") {
    const formatter = new Intl.DateTimeFormat("id-ID", {
      dateStyle: "full",
      timeStyle: "medium",
    });
    return { nodes: [{ type: "text", text: formatter.format(new Date()) }] };
  }

  return { nodes: [{ type: "error", text: `error: perintah belum tersedia: ${name}` }] };
}
