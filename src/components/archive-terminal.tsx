"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import { executeCommand, type CommandResult } from "@/lib/terminal/command-registry";
import { getCandidates } from "@/lib/terminal/completion";
import type { ArchiveIndexEntry, TerminalBlock, TerminalNode } from "@/lib/terminal/types";
import { Window } from "@/components/desk/window";

type ArchiveTerminalProps = {
  entries: ArchiveIndexEntry[];
  totalCount: number;
  yearRange: string;
  latestDate: string;
};

function initialBlocks(entries: ArchiveIndexEntry[]): TerminalBlock[] {
  const years = [...new Set(entries.map((entry) => entry.publishedAt.slice(0, 4)))].sort((a, b) => b.localeCompare(a));
  const firstYear = years.at(-1);
  const lastYear = years[0];
  const nodes: TerminalNode[] = [
    {
      type: "text",
      text: `journal arsip - ${entries.length} entri${firstYear && lastYear ? `, ${firstYear}-${lastYear}` : ""}`,
    },
    { type: "text", text: "ketik help untuk daftar perintah." },
  ];

  if (entries.length === 0) {
    nodes.push({ type: "dim", text: "arsip masih kosong." });
  }

  return [{ id: 0, nodes }];
}

function OutputNode({ node }: { node: TerminalNode }) {
  if (node.type === "blank") return <div className="archive-terminal__blank" />;
  if (node.type === "dir") {
    return node.href ? (
      <Link className="archive-terminal__dir" href={node.href}>{node.text}</Link>
    ) : (
      <span className="archive-terminal__dir">{node.text}</span>
    );
  }
  if (node.type === "fileLink") {
    return (
      <div className="archive-terminal__file-row">
        <Link className="archive-terminal__file" href={node.href}>{node.text}</Link>
        {node.meta ? <span className="archive-terminal__meta">{node.meta}</span> : null}
      </div>
    );
  }
  if (node.type === "kv") {
    return (
      <div className="archive-terminal__kv">
        <span>{node.key}</span>
        <span>{node.value}</span>
      </div>
    );
  }
  if (node.type === "error") return <div className="archive-terminal__error">{node.text}</div>;
  if (node.type === "ok") return <div className="archive-terminal__ok">{node.text}</div>;
  if (node.type === "dim") return <div className="archive-terminal__dim">{node.text}</div>;
  if (node.type === "mark") return <mark className="archive-terminal__mark">{node.text}</mark>;
  if (node.type === "bar") {
    return (
      <div className="archive-terminal__bar">
        <span>{node.label}</span>
        <span aria-label={`${node.count}`}><span aria-hidden="true">{"█".repeat(node.width)}{"░".repeat(10 - node.width)}</span> {node.count}</span>
      </div>
    );
  }
  if (node.type === "tree") return <pre className="archive-terminal__pre">{node.text}</pre>;
  return <div>{node.text}</div>;
}

export function ArchiveTerminal({ entries: initialEntries, totalCount, yearRange, latestDate }: ArchiveTerminalProps) {
  const router = useRouter();
  const [entries, setEntries] = useState(initialEntries);
  const [hydrated, setHydrated] = useState(false);
  const [cwd, setCwd] = useState("/");
  const [input, setInput] = useState("");
  const [blocks, setBlocks] = useState<TerminalBlock[]>(() => initialBlocks(initialEntries));
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState("");
  const [loadingIndex, setLoadingIndex] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(1);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setHydrated(true);
      try {
        const stored = sessionStorage.getItem("journal.archive.history");
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed)) {
            setHistory(parsed.filter((item) => typeof item === "string").slice(-50));
          }
        }
      } catch {
        setHistory([]);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      sessionStorage.setItem("journal.archive.history", JSON.stringify(history.slice(-50)));
    } catch {
      // Riwayat bersifat opsional; terminal tetap berfungsi jika storage ditolak.
    }
  }, [history, hydrated]);

  useEffect(() => {
    outputRef.current?.scrollTo({ top: outputRef.current.scrollHeight, behavior: "auto" });
  }, [blocks]);

  const ensureFullIndex = async (): Promise<ArchiveIndexEntry[] | null> => {
    if (entries.length >= totalCount || totalCount <= 300) return entries;
    if (loadingIndex) return null;
    setLoadingIndex(true);
    setStatus("memuat arsip...");
    try {
      const response = await fetch("/archive/index", { headers: { Accept: "application/json" }, cache: "force-cache" });
      if (!response.ok) throw new Error("load failed");
      const fullEntries = (await response.json()) as ArchiveIndexEntry[];
      setEntries(fullEntries);
      return fullEntries;
    } catch {
      return null;
    } finally {
      setLoadingIndex(false);
      setStatus("");
    }
  };

  const runCommand = async (rawCommand: string, options?: { addToHistory?: boolean }) => {
    const command = rawCommand.trim();
    if (!command) return;
    if (options?.addToHistory !== false) {
      setHistory((current) => {
        if (current.at(-1) === command) return current.slice(-49);
        return [...current, command].slice(-50);
      });
    }
    setHistoryIndex(-1);
    setDraft("");

    let contextEntries = entries;
    if (["ls", "tree", "cd", "cat", "open", "grep", "stats", "latest", "random"].includes(command.split(/\s+/)[0]?.toLocaleLowerCase("id-ID") ?? "")) {
      const fullEntries = await ensureFullIndex();
      if (fullEntries) contextEntries = fullEntries;
      else if (entries.length < totalCount) {
        const nodes: TerminalNode[] = [{ type: "error", text: "error: gagal memuat arsip. coba lagi." }];
        setBlocks((current) => [
          ...current,
          { id: idRef.current++, prompt: cwd, command, nodes },
        ].slice(-300));
        setInput("");
        return;
      }
    }

    const result: CommandResult = executeCommand(command, { entries: contextEntries, cwd, history });
    if (result.action === "clear") {
      setBlocks([]);
      setStatus("keluaran dibersihkan");
      setInput("");
      return;
    }
    if (result.action === "open" && result.openSlug) {
      setBlocks((current) => [
        ...current,
        { id: idRef.current++, prompt: cwd, command, nodes: result.nodes },
      ].slice(-300));
      setStatus(`membuka ${result.openSlug}`);
      setInput("");
      router.push(`/journal/${result.openSlug}`);
      return;
    }
    if (result.cwd) setCwd(result.cwd);

    setBlocks((current) => [
      ...current,
      { id: idRef.current++, prompt: cwd, command, nodes: result.nodes },
    ].slice(-300));
    setStatus(`Perintah selesai: ${command}`);
    setInput("");
  };

  const candidates = input.trim() ? getCandidates(input, entries, cwd).slice(0, 6) : [];

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      void runCommand(input);
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (history.length === 0) return;
      if (historyIndex === -1) setDraft(input);
      const next = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(next);
      setInput(history[next] ?? "");
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyIndex === -1) return;
      const next = historyIndex + 1;
      if (next >= history.length) {
        setHistoryIndex(-1);
        setInput(draft);
      } else {
        setHistoryIndex(next);
        setInput(history[next] ?? "");
      }
      return;
    }
    if (event.key === "Tab") {
      if (event.shiftKey) return;
      if (!input || candidates.length === 0) return;
      event.preventDefault();
      setInput(candidates[0]);
      return;
    }
    if (event.key === "l" && event.ctrlKey) {
      event.preventDefault();
      setBlocks([]);
      setStatus("keluaran dibersihkan");
      return;
    }
    if (event.key === "c" && event.ctrlKey) {
      if (inputRef.current?.selectionStart !== inputRef.current?.selectionEnd) return;
      event.preventDefault();
      setBlocks((current) => [...current, { id: idRef.current++, prompt: cwd, command: "^C", nodes: [] }].slice(-300));
      setInput("");
      setStatus("Perintah dibatalkan");
    }
  };

  const focusInput = (event: MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest("a") || target.closest("mark") || window.getSelection()?.toString()) return;
    inputRef.current?.focus();
  };

  return (
    <div className="archive-terminal-shell">
      <noscript>
        <style>{`
          .archive-terminal__toolbar,
          .archive-terminal__input-region,
          .archive-terminal__keyboard {
            display: none;
          }
        `}</style>
      </noscript>
      <a className="sr-only archive-skip-link" href="#archive-list">Lewati terminal ke daftar biasa</a>
      <Window
        className="archive-terminal-window"
        headingLevel={2}
        tone="ink"
        title="arsip / terminal"
        status={`${totalCount} entri - ${yearRange} - diperbarui ${latestDate}`}
      >
        <div
          className="archive-terminal"
          data-hydrated={hydrated ? "true" : "false"}
          onClick={focusInput}
        >
          <div className="archive-terminal__toolbar">
            <span className="archive-terminal__cwd">cwd: {cwd}</span>
            <button
              className="archive-terminal__help-button"
              onClick={(event) => {
                event.stopPropagation();
                setInput("help");
                inputRef.current?.focus();
              }}
              type="button"
            >
              help
            </button>
          </div>

          <div aria-live="off" className="archive-terminal__output" ref={outputRef}>
            {blocks.map((block) => (
              <section className="archive-terminal__block" key={block.id}>
                {block.command ? (
                  <div className="archive-terminal__prompt-line">
                    <span>
                      <span className="archive-terminal__prompt-desktop">tamu@journal:{block.cwd ?? "/"}$</span>
                      <span className="archive-terminal__prompt-mobile">{block.cwd ?? "/"} $</span>
                    </span>
                    <span>{block.command}</span>
                  </div>
                ) : null}
                {block.nodes.map((node, index) => <OutputNode key={`${block.id}-${index}`} node={node} />)}
              </section>
            ))}
          </div>

          <div className="archive-terminal__input-region">
            <div className="archive-terminal__input-line">
              <label className="sr-only" htmlFor="archive-terminal-input">Ketik perintah</label>
              <span className="archive-terminal__prompt">
                <span className="archive-terminal__prompt-desktop">tamu@journal:{cwd}$</span>
                <span className="archive-terminal__prompt-mobile">{cwd} $</span>
              </span>
              <input
                aria-label="Ketik perintah"
                autoCapitalize="off"
                autoComplete="off"
                autoCorrect="off"
                enterKeyHint="go"
                id="archive-terminal-input"
                maxLength={200}
                onBlur={() => document.documentElement.removeAttribute("data-term-focus")}
                onChange={(event) => setInput(event.target.value)}
                onFocus={() => {
                  document.documentElement.setAttribute("data-term-focus", "true");
                }}
                onKeyDown={handleKeyDown}
                ref={inputRef}
                spellCheck={false}
                type="text"
                value={input}
              />
              <button className="archive-terminal__run-mobile" onClick={() => void runCommand(input)} type="button">go</button>
            </div>
          </div>
          <p aria-live="polite" className="sr-only">{status}</p>
        </div>
      </Window>

      <details className="archive-list-fallback" id="archive-list">
        <summary>Tampilkan sebagai daftar biasa</summary>
        <div>
          {[...new Set(entries.map((entry) => entry.publishedAt.slice(0, 4)))].sort((a, b) => b.localeCompare(a)).map((year) => (
            <section key={year}>
              <h2>{year}</h2>
              {[...new Set(entries
                .filter((entry) => entry.publishedAt.startsWith(year))
                .map((entry) => entry.publishedAt.slice(5, 7)))]
                .sort((a, b) => b.localeCompare(a))
                .map((month) => {
                  const count = entries.filter((entry) => entry.publishedAt.startsWith(`${year}-${month}`)).length;
                  return (
                    <Link href={`/archive#archive-${year}-${month}`} key={month}>
                      {year}/{month} ({count})
                    </Link>
                  );
                })}
            </section>
          ))}
        </div>
      </details>
    </div>
  );
}
