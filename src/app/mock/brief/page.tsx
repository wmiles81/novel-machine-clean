import Link from "next/link";
import { Shell } from "../_components/Shell";
import { Confidence } from "../_components/Marks";

const MODULES = [
  {
    key: "book-order",
    href: "/mock/book-order",
    label: "Book Order",
    summary: "The contract proper. Required fields, setup-phase fills, proposed payoffs.",
    state: "Complete",
    stateLevel: "high" as const,
    primaryMetric: { label: "Required", value: "4 / 4" },
    sub: [
      { label: "Author-supplied", value: "8" },
      { label: "Proposed payoffs", value: "5" },
      { label: "Confidence", value: "High" },
    ],
    next: "Setup-phase fields await scrutineering.",
  },
  {
    key: "mandates",
    href: "/mock/brief",
    label: "Mandates",
    summary: "The author's non-negotiables. Carried verbatim to every skill and every audit.",
    state: "Locked",
    stateLevel: "high" as const,
    primaryMetric: { label: "Hard mandates", value: "6" },
    sub: [
      { label: "Source", value: "Treatment" },
      { label: "Verbatim", value: "Yes" },
      { label: "Override gate", value: "Author only" },
    ],
    next: "Reviewed at every gate. Violations block.",
  },
  {
    key: "set-pieces",
    href: "/mock/brief",
    label: "Set-pieces",
    summary: "Author-flagged scenes the outline must integrate. Compositional anchors.",
    state: "Flagged",
    stateLevel: "high" as const,
    primaryMetric: { label: "Flagged", value: "3" },
    sub: [
      { label: "Cabin pantry", value: "I" },
      { label: "Evacuation", value: "II" },
      { label: "Staging area", value: "III" },
    ],
    next: "Hand off to Race Engineer for outline integration.",
  },
  {
    key: "source",
    href: "/mock/brief",
    label: "Source Document",
    summary: "The author's original treatment. The single source of truth that intake-analyzer extracted from.",
    state: "Archived",
    stateLevel: "medium" as const,
    primaryMetric: { label: "Type", value: "Treatment" },
    sub: [
      { label: "Pages", value: "1" },
      { label: "Ingested", value: "30 May" },
      { label: "Provenance", value: "author" },
    ],
    next: "Re-analyze if the treatment is revised.",
  },
];

export default function BriefPage() {
  return (
    <Shell active="brief">
      <div className="h-full flex flex-col px-8 py-7">
        {/* Phase header */}
        <header className="flex items-end justify-between mb-2 flex-shrink-0">
          <div>
            <div className="mock-eyebrow">Phase 01 of 04</div>
            <h1 className="mock-display text-[56px] leading-none mt-1">Brief</h1>
            <p className="mock-caption text-[16px] mt-2 max-w-[58ch]">
              The contract. What we're making, who it's for, and the constraints the team must honor at every gate.
            </p>
          </div>
          <PhaseStatus />
        </header>

        <div className="border-t border-[var(--color-ink)] mb-6 mt-4" />

        {/* Modules — 2x2 grid */}
        <section className="grid grid-cols-2 gap-5 mb-6 flex-1 min-h-0">
          {MODULES.map((m) => (
            <ModuleCard key={m.key} m={m} />
          ))}
        </section>

        {/* Sub-phase: Scrutineering */}
        <section className="flex-shrink-0 border-t-2 border-[var(--color-ink)] pt-5 grid grid-cols-12 gap-6 items-end">
          <div className="col-span-7">
            <div className="mock-eyebrow text-[var(--color-accent)] mb-1">Sub-phase · Gate</div>
            <h2 className="mock-display text-[26px] leading-tight">Scrutineering</h2>
            <p className="mock-caption text-[14px] mt-1.5 max-w-[54ch]">
              Twelve setup-phase items await your ratification. The Foundation phase opens once you've signed.
            </p>
          </div>
          <div className="col-span-2">
            <div className="mock-eyebrow mb-1">Progress</div>
            <div className="mock-display text-[28px] leading-none">
              0 <span className="text-[var(--color-mute)]">/ 12</span>
            </div>
          </div>
          <div className="col-span-3 flex justify-end">
            <Link href="/mock/scrutineering" className="mock-slug mock-slug-accent no-underline">
              Open Scrutineering →
            </Link>
          </div>
        </section>
      </div>
    </Shell>
  );
}

function ModuleCard({ m }: { m: typeof MODULES[number] }) {
  return (
    <Link
      href={m.href}
      className="group block p-5 border border-[var(--color-rule)] bg-[var(--color-paper-2)] hover:border-[var(--color-ink)] transition-colors no-underline relative"
    >
      <div className="flex items-baseline justify-between mb-3">
        <h3 className="mock-display text-[28px] leading-none">{m.label}</h3>
        <Confidence level={m.stateLevel} />
      </div>

      <p className="text-[14px] leading-[1.5] text-[var(--color-ink-2)] mb-5 max-w-[44ch]">{m.summary}</p>

      <div className="grid grid-cols-4 gap-3 mb-5">
        <div className="col-span-1 border-r border-[var(--color-rule)] pr-3">
          <div className="mock-eyebrow" style={{ fontSize: "9px" }}>{m.primaryMetric.label}</div>
          <div className="mock-display text-[28px] leading-none mt-1.5">{m.primaryMetric.value}</div>
        </div>
        <div className="col-span-3 grid grid-cols-3 gap-3">
          {m.sub.map((s) => (
            <div key={s.label}>
              <div className="mock-eyebrow" style={{ fontSize: "9px" }}>{s.label}</div>
              <div className="mock-display text-[14px] mt-1.5">{s.value}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-baseline justify-between border-t border-[var(--color-rule)] pt-3">
        <span className="mock-eyebrow text-[var(--color-mute)] flex-1 truncate pr-3">{m.next}</span>
        <span className="mock-eyebrow text-[var(--color-accent)] group-hover:translate-x-0.5 transition-transform whitespace-nowrap">
          Open →
        </span>
      </div>
    </Link>
  );
}

function PhaseStatus() {
  return (
    <div className="grid grid-cols-3 gap-6">
      <Metric label="State" value="Intake complete" accent />
      <Metric label="Modules" value="4" />
      <Metric label="Author-supplied" value="8 fields" />
    </div>
  );
}

function Metric({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="text-right">
      <div className="mock-eyebrow">{label}</div>
      <div
        className="mock-display text-[18px] leading-none mt-1.5 whitespace-nowrap"
        style={accent ? { color: "var(--color-conf-high)" } : undefined}
      >
        {value}
      </div>
    </div>
  );
}
