"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Command = {
  group: "Go to" | "Action" | "Decision queue" | "Open";
  label: string;
  shortcut?: string;
  hint?: string;
  href?: string;
  disabled?: boolean;
};

const COMMANDS: Command[] = [
  // Direct actions
  { group: "Action", label: "Start a new book", shortcut: "⌘ N", hint: "Begin intake — analyzer or interview", href: "#" },
  { group: "Action", label: "Resume drafting", shortcut: "⌘ R", hint: "No scenes drafted yet — Workshop locked", disabled: true },
  { group: "Action", label: "Open decisions queue", shortcut: "⌘ D", hint: "12 items await your ratification", href: "/mock/scrutineering" },

  // Navigation
  { group: "Go to", label: "Workspace", shortcut: "⌘ 0", href: "/mock/workspace" },
  { group: "Go to", label: "Brief", shortcut: "⌘ 1", href: "/mock/brief" },
  { group: "Go to", label: "Foundation", hint: "Locked — sign Brief first", disabled: true },
  { group: "Go to", label: "Workshop", hint: "Locked — Foundation pending", disabled: true },
  { group: "Go to", label: "Inspection", hint: "Locked — Workshop pending", disabled: true },

  // Module pages
  { group: "Open", label: "Book Order", href: "/mock/book-order" },
  { group: "Open", label: "Scrutineering", href: "/mock/scrutineering" },
  { group: "Open", label: "Mandates", href: "/mock/brief", hint: "→ Brief / Mandates" },
  { group: "Open", label: "Set-pieces", href: "/mock/brief", hint: "→ Brief / Set-pieces" },
  { group: "Open", label: "Source document", href: "/mock/brief", hint: "→ Brief / Source" },

  // Decision queue items (from Coldwater scrutineering)
  { group: "Decision queue", label: "working_title — Coldwater", hint: "story-architect · awaiting ratification", href: "/mock/scrutineering" },
  { group: "Decision queue", label: "length_target — 90,000 words", hint: "story-engineer · awaiting ratification", href: "/mock/scrutineering" },
  { group: "Decision queue", label: "audience — Tana French / Lisa Unger", hint: "story-engineer · awaiting ratification", href: "/mock/scrutineering" },
  { group: "Decision queue", label: "comp_titles — pending titles", hint: "story-engineer + comp-title-analyst", href: "/mock/scrutineering" },
  { group: "Decision queue", label: "voice_reference — The Quiet Year", hint: "style-auditor · awaiting ratification", href: "/mock/scrutineering" },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    (window as unknown as { __paletteMounted?: boolean }).__paletteMounted = true;
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    }
    function onCustom() { setOpen(true); }
    window.addEventListener("keydown", onKey);
    window.addEventListener("__open-palette", onCustom);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("__open-palette", onCustom);
    };
  }, []);

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const filtered = q
    ? COMMANDS.filter((c) => `${c.label} ${c.hint ?? ""} ${c.group}`.toLowerCase().includes(q))
    : COMMANDS;

  // Group preserving original order
  const groups = ["Action", "Go to", "Open", "Decision queue"] as const;
  const grouped = groups
    .map((g) => ({ group: g, items: filtered.filter((c) => c.group === g) }))
    .filter((g) => g.items.length > 0);

  function activate(c: Command) {
    if (c.disabled) return;
    if (c.href) {
      router.push(c.href);
    }
    setOpen(false);
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center pt-[10vh] px-4"
      style={{ background: "rgba(20, 17, 14, 0.45)" }}
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-[640px] max-h-[78vh] flex flex-col bg-[var(--color-paper)] border border-[var(--color-ink)]"
        onClick={(e) => e.stopPropagation()}
        style={{ boxShadow: "0 24px 64px rgba(20,17,14,0.32)" }}
      >
        {/* Input */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[var(--color-rule)]">
          <span className="mock-mono text-[13px] text-[var(--color-mute)]">⌘ K</span>
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search commands, decisions, pages…"
            className="flex-1 bg-transparent border-none outline-none mock-display text-[18px] tracking-tight placeholder:text-[var(--color-mute)]"
          />
          <button
            onClick={() => setOpen(false)}
            className="mock-eyebrow text-[var(--color-mute)] hover:text-[var(--color-ink)]"
          >
            Esc
          </button>
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto py-2">
          {grouped.length === 0 ? (
            <div className="px-5 py-8 text-center mock-caption">No commands match "{query}"</div>
          ) : (
            grouped.map(({ group, items }) => (
              <section key={group} className="mb-2">
                <div className="mock-eyebrow px-5 pt-2 pb-1 text-[var(--color-mute)]">{group}</div>
                <ul>
                  {items.map((c, i) => (
                    <li key={`${group}-${i}`}>
                      <button
                        onClick={() => activate(c)}
                        disabled={c.disabled}
                        className={`w-full text-left flex items-center gap-3 px-5 py-2 transition-colors ${c.disabled ? "opacity-50 cursor-not-allowed" : "hover:bg-[var(--color-paper-2)]"}`}
                      >
                        <span
                          className="w-1.5 h-1.5 flex-shrink-0"
                          style={{
                            background: c.disabled ? "var(--color-rule)" : "var(--color-accent)",
                            transform: "rotate(45deg)",
                          }}
                        />
                        <span className="text-[14.5px] flex-1 min-w-0 truncate">{c.label}</span>
                        {c.hint && (
                          <span className="mock-eyebrow text-[var(--color-mute)] truncate max-w-[42%]">{c.hint}</span>
                        )}
                        {c.shortcut && (
                          <span className="mock-mono text-[11px] text-[var(--color-mute)] flex-shrink-0">{c.shortcut}</span>
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-5 py-2.5 border-t border-[var(--color-rule)] bg-[var(--color-paper-2)]">
          <span className="mock-eyebrow text-[var(--color-mute)]">
            <span className="mock-mono">↑↓</span> navigate · <span className="mock-mono">↵</span> open · <span className="mock-mono">Esc</span> close
          </span>
          <span className="mock-eyebrow text-[var(--color-mute)]">Coldwater · Brief</span>
        </div>
      </div>
    </div>
  );
}
