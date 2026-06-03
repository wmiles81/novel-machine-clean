import Link from "next/link";
import { Shell } from "../_components/Shell";
import { Confidence } from "../_components/Marks";

const PHASES = [
  {
    key: "brief",
    label: "Brief",
    sub: "Garage",
    summary: "The contract. What we're making.",
    status: "in-progress" as const,
    statusLabel: "Intake complete",
    next: "Sign 12 scrutineering items to lock the contract.",
    modules: 4,
    metrics: [
      { label: "Required", value: "4 / 4" },
      { label: "Mandates", value: "6" },
      { label: "Set-pieces", value: "3" },
      { label: "Awaiting", value: "12", accent: true },
    ],
    href: "/mock/brief",
  },
  {
    key: "foundation",
    label: "Foundation",
    sub: "Garage",
    summary: "The world. What we know.",
    status: "locked" as const,
    statusLabel: "Awaits Brief sign-off",
    next: "Dossier, ledger, characters, naming, voice.",
    modules: 5,
    metrics: [
      { label: "Dossier", value: "—" },
      { label: "Characters", value: "—" },
      { label: "Names", value: "—" },
      { label: "Voice", value: "—" },
    ],
  },
  {
    key: "workshop",
    label: "Workshop",
    sub: "Race",
    summary: "The writing. What's drafted.",
    status: "locked" as const,
    statusLabel: "Awaits Foundation",
    next: "Per-scene drafting with audit panels.",
    modules: 4,
    metrics: [
      { label: "Scenes", value: "0 / ~36" },
      { label: "Words", value: "0 / 90K" },
      { label: "Audits", value: "—" },
      { label: "Open flags", value: "—" },
    ],
  },
  {
    key: "inspection",
    label: "Inspection",
    sub: "Parc Fermé",
    summary: "The finish. What's ratified.",
    status: "locked" as const,
    statusLabel: "Awaits Workshop",
    next: "Six inspectors · ratification queue · export.",
    modules: 4,
    metrics: [
      { label: "Inspectors", value: "6" },
      { label: "Flags", value: "—" },
      { label: "Ratified", value: "—" },
      { label: "Export", value: "—" },
    ],
  },
];

const DECISIONS = [
  { id: "working_title", label: "working_title", value: "Coldwater", owner: "Technical Director", supplied: true },
  { id: "length_target", label: "length_target", value: "90,000 words", owner: "Race Engineer", supplied: true },
  { id: "audience", label: "audience", value: "Tana French / Lisa Unger…", owner: "Race Engineer", supplied: true },
  { id: "comp_titles", label: "comp_titles", value: "Authors named; titles pending", owner: "Strategy Analyst", supplied: false },
];

const ACTIVITY = [
  { time: "10:42", actor: "intake-analyzer", message: "produced book-order_v2.md" },
  { time: "10:42", actor: "orchestrator", message: "wrote gate-check.md" },
  { time: "10:41", actor: "orchestrator", message: "loaded theme F1" },
];

export default function WorkspacePage() {
  return (
    <Shell active="workspace">
      <div className="h-full flex flex-col px-8 py-7">
        {/* Title strip */}
        <div className="flex items-baseline justify-between mb-1 flex-shrink-0">
          <div>
            <div className="mock-eyebrow">Saturday · 30 May · 2026</div>
            <h1 className="mock-display text-[44px] leading-none mt-1">Workspace</h1>
          </div>
          <div className="flex items-center gap-2">
            <DirectAction href="#" shortcut="⌘ N" primary>+ New Book</DirectAction>
            <DirectAction disabled hint="No scenes drafted yet" shortcut="⌘ R">Resume</DirectAction>
            <DirectAction href="/mock/scrutineering" shortcut="⌘ D" accent badge="12">Decisions</DirectAction>
            <DirectAction shortcut="⌘ K" hint="press to open">Search</DirectAction>
          </div>
        </div>

        <p className="mock-caption text-[16px] mt-1 mb-6 max-w-[64ch] flex-shrink-0">
          One project active. Brief intake complete; 12 ratifications await before the Foundation phase opens.
        </p>

        {/* Pipeline — 4 phases */}
        <section className="mb-6 flex-shrink-0">
          <div className="mock-section-mark mb-3">§ 01 / Pipeline · Coldwater</div>
          <div className="grid grid-cols-4 gap-3">
            {PHASES.map((p, i) => (
              <PhaseCard key={p.key} phase={p} step={i + 1} />
            ))}
          </div>
        </section>

        {/* Bottom: decisions + activity */}
        <section className="flex-1 min-h-0 grid grid-cols-3 gap-6">
          {/* Decisions queue — span 2 */}
          <div className="col-span-2 flex flex-col min-h-0">
            <div className="flex items-baseline justify-between mb-3">
              <div className="mock-section-mark">§ 02 / Decisions queue</div>
              <Link href="/mock/scrutineering" className="mock-eyebrow text-[var(--color-accent)] hover:underline no-underline">
                Open Scrutineering (12) →
              </Link>
            </div>
            <p className="mock-caption text-[14px] mb-3">
              Every item the system is currently waiting on. Across all phases. Sorted by readiness.
            </p>
            <ul className="space-y-2 overflow-y-auto pr-1">
              {DECISIONS.map((d) => (
                <li key={d.id}>
                  <Link
                    href="/mock/scrutineering"
                    className="block p-3 border border-[var(--color-rule)] hover:border-[var(--color-ink)] hover:bg-[var(--color-paper-2)] transition-colors no-underline"
                  >
                    <div className="grid grid-cols-12 gap-3 items-baseline">
                      <span className="col-span-3 mock-mono text-[12.5px]">{d.label}</span>
                      <span className="col-span-5 text-[14px] truncate">{d.value}</span>
                      <span className="col-span-3 mock-mono text-[11.5px] text-[var(--color-mute)]">{d.owner}</span>
                      <span className="col-span-1 flex justify-end">
                        {d.supplied ? <Confidence level="high" /> : <Confidence level="medium" />}
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/mock/scrutineering" className="block p-3 text-center mock-eyebrow text-[var(--color-mute)] hover:text-[var(--color-ink)] border border-dashed border-[var(--color-rule)] no-underline">
                  See all 12 →
                </Link>
              </li>
            </ul>
          </div>

          {/* Activity */}
          <div className="flex flex-col min-h-0 border-l border-[var(--color-rule)] pl-6">
            <div className="mock-section-mark mb-3">§ 03 / Recent</div>
            <ul className="space-y-3 overflow-y-auto">
              {ACTIVITY.map((a, i) => (
                <li key={i} className="border-b border-[var(--color-rule)] pb-2.5">
                  <div className="flex items-baseline justify-between mb-0.5">
                    <span className="mock-mono text-[11px] text-[var(--color-mute)]">{a.time}</span>
                    <span className="mock-eyebrow-ink" style={{ fontSize: "9px" }}>{a.actor}</span>
                  </div>
                  <div className="text-[12.5px] text-[var(--color-ink-2)] leading-tight">{a.message}</div>
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-4">
              <div className="mock-eyebrow text-[var(--color-mute)] mb-2">Library</div>
              <Link href="#" className="block p-2.5 border border-[var(--color-rule)] hover:bg-[var(--color-paper-2)] no-underline">
                <div className="mock-display text-[15px]">Coldwater</div>
                <div className="mock-eyebrow mt-0.5" style={{ fontSize: "9px" }}>Active · 0 / 90K words</div>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </Shell>
  );
}

function PhaseCard({ phase, step }: { phase: typeof PHASES[number]; step: number }) {
  const status = phase.status;
  const isActive = status === "in-progress";
  const isLocked = status === "locked";

  return (
    <Link
      href={phase.href ?? "#"}
      className={`relative block p-4 border transition-colors no-underline group ${
        isLocked
          ? "border-[var(--color-rule)] bg-transparent cursor-not-allowed pointer-events-none opacity-65"
          : isActive
            ? "border-[var(--color-ink)] bg-[var(--color-paper-2)] hover:bg-[var(--color-paper-3)]"
            : "border-[var(--color-rule)] bg-[var(--color-paper-2)] hover:border-[var(--color-ink)]"
      }`}
      style={isActive ? { boxShadow: "inset 4px 0 0 var(--color-accent)" } : undefined}
    >
      <div className="flex items-baseline justify-between mb-2">
        <span className="mock-section-mark">{`§ 0${step}`}</span>
        <StatusMark status={status} />
      </div>
      <div className="flex items-baseline gap-2">
        <h3 className="mock-display text-[26px] leading-none">{phase.label}</h3>
        <span className="mock-eyebrow text-[var(--color-mute)]">{phase.sub}</span>
      </div>
      <p className="mock-caption text-[13px] mt-1.5">{phase.summary}</p>

      <div className="mt-4 pt-3 border-t border-[var(--color-rule)]">
        <div className="mock-eyebrow mb-1">{phase.statusLabel}</div>
        <p className="text-[12px] leading-tight text-[var(--color-ink-2)]">{phase.next}</p>
      </div>

      <div className="grid grid-cols-2 gap-x-3 gap-y-1 mt-4">
        {phase.metrics.map((m) => (
          <div key={m.label} className="flex items-baseline justify-between border-b border-[var(--color-rule)] pb-0.5">
            <span className="mock-eyebrow" style={{ fontSize: "8.5px" }}>{m.label}</span>
            <span
              className="mock-display text-[13px]"
              style={"accent" in m && m.accent ? { color: "var(--color-accent)" } : undefined}
            >
              {m.value}
            </span>
          </div>
        ))}
      </div>

      {!isLocked && (
        <div className="mt-4 flex items-center justify-between">
          <span className="mock-eyebrow text-[var(--color-mute)]">{phase.modules} modules</span>
          <span className="mock-eyebrow text-[var(--color-accent)] group-hover:translate-x-0.5 transition-transform">Open →</span>
        </div>
      )}
    </Link>
  );
}

function StatusMark({ status }: { status: "done" | "in-progress" | "locked" }) {
  const cfg = {
    done: { glyph: "◆", label: "Complete", color: "var(--color-conf-high)" },
    "in-progress": { glyph: "●", label: "Active", color: "var(--color-accent)" },
    locked: { glyph: "◇", label: "Locked", color: "var(--color-mute)" },
  }[status];
  return (
    <span className="inline-flex items-center gap-1.5 mock-eyebrow" style={{ color: cfg.color }}>
      <span style={{ fontSize: "12px" }}>{cfg.glyph}</span>
      {cfg.label}
    </span>
  );
}

function DirectAction({
  href,
  children,
  shortcut,
  hint,
  primary,
  accent,
  disabled,
  badge,
}: {
  href?: string;
  children: React.ReactNode;
  shortcut?: string;
  hint?: string;
  primary?: boolean;
  accent?: boolean;
  disabled?: boolean;
  badge?: string;
}) {
  const cls =
    "group inline-flex items-center gap-2 px-3 py-1.5 text-[12.5px] border transition-colors " +
    (disabled
      ? "border-dashed border-[var(--color-rule)] text-[var(--color-mute)] cursor-not-allowed"
      : primary
        ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-paper)] hover:bg-[var(--color-accent)] hover:border-[var(--color-accent)]"
        : accent
          ? "border-[var(--color-accent)] text-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-[var(--color-paper)]"
          : "border-[var(--color-ink)] text-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-paper)]");

  const inner = (
    <>
      <span className="mock-eyebrow tracking-[0.18em]" style={{ fontSize: "10px", color: "inherit", letterSpacing: "0.18em" }}>
        {children}
      </span>
      {badge && (
        <span
          className="px-1.5 py-px text-[10px] mock-mono"
          style={{
            background: "var(--color-accent)",
            color: "var(--color-paper)",
            border: "1px solid var(--color-accent)",
          }}
        >
          {badge}
        </span>
      )}
      {shortcut && !disabled && (
        <span className="mock-mono text-[9.5px] opacity-60 group-hover:opacity-90">{shortcut}</span>
      )}
      {hint && disabled && (
        <span className="mock-eyebrow text-[var(--color-mute)]" style={{ fontSize: "9px" }}>· {hint}</span>
      )}
    </>
  );

  if (disabled || !href) {
    return <span className={cls}>{inner}</span>;
  }
  return (
    <Link href={href} className={`${cls} no-underline`}>
      {inner}
    </Link>
  );
}
