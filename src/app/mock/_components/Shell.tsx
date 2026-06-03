import Link from "next/link";
import { CommandPalette } from "./CommandPalette";
import { DecisionsBadge } from "./DecisionsBadge";

type Page =
  // Tier 1
  | "workspace"
  // Tier 2 phases
  | "brief"
  | "foundation"
  | "workshop"
  | "inspection"
  // Tier 3 module pages (Brief)
  | "book-order"
  | "mandates"
  | "set-pieces"
  | "source"
  | "scrutineering"
  // Tools
  | "theme"
  | "settings"
  // Legacy
  | "today";

const BREADCRUMBS: Record<Page, string[]> = {
  workspace: ["Workspace"],
  brief: ["Workspace", "Brief"],
  foundation: ["Workspace", "Foundation"],
  workshop: ["Workspace", "Workshop"],
  inspection: ["Workspace", "Inspection"],
  "book-order": ["Workspace", "Brief", "Book Order"],
  mandates: ["Workspace", "Brief", "Mandates"],
  "set-pieces": ["Workspace", "Brief", "Set-pieces"],
  source: ["Workspace", "Brief", "Source Document"],
  scrutineering: ["Workspace", "Brief", "Scrutineering"],
  theme: ["Theme"],
  settings: ["Settings"],
  today: ["Today"],
};

const PHASE_OF: Partial<Record<Page, "brief" | "foundation" | "workshop" | "inspection">> = {
  brief: "brief",
  "book-order": "brief",
  mandates: "brief",
  "set-pieces": "brief",
  source: "brief",
  scrutineering: "brief",
  foundation: "foundation",
  workshop: "workshop",
  inspection: "inspection",
};

export function Shell({
  active,
  children,
}: {
  active: Page;
  children: React.ReactNode;
}) {
  return (
    <div className="h-screen flex overflow-hidden">
      <SidebarRail active={active} />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar active={active} />
        <main className="flex-1 min-h-0 overflow-hidden">{children}</main>
      </div>
      <CommandPalette />
    </div>
  );
}

function SidebarRail({ active }: { active: Page }) {
  const currentPhase = PHASE_OF[active];

  const items: { key: Page; label: string; icon: React.ReactNode; disabled?: boolean }[] = [
    { key: "workspace", label: "Workspace", icon: <IconHome /> },
  ];
  const phases: { key: Page; label: string; icon: React.ReactNode; disabled?: boolean }[] = [
    { key: "brief", label: "Brief", icon: <IconBrief /> },
    { key: "foundation", label: "Foundation", icon: <IconFoundation />, disabled: true },
    { key: "workshop", label: "Workshop", icon: <IconWorkshop />, disabled: true },
    { key: "inspection", label: "Inspection", icon: <IconInspection />, disabled: true },
  ];
  const tools: { key: Page; label: string; icon: React.ReactNode }[] = [
    { key: "theme", label: "Theme", icon: <IconTheme /> },
    { key: "settings", label: "Settings", icon: <IconSettings /> },
  ];

  return (
    <aside className="w-[64px] shrink-0 bg-[#14110e] flex flex-col items-center py-4 gap-1">
      {/* Logo */}
      <div className="w-9 h-9 grid place-items-center mb-1">
        <div className="w-3 h-3 bg-[var(--color-accent)]" style={{ transform: "rotate(45deg)" }} />
      </div>
      <div className="w-7 h-px bg-[#3a3328] mb-1" />

      {/* Tier 1 — Workspace */}
      {items.map((p) => (
        <RailItem
          key={p.key}
          active={p.key === active}
          href={`/mock/${p.key}`}
          label={p.label}
        >
          {p.icon}
        </RailItem>
      ))}

      <div className="w-7 h-px bg-[#3a3328] my-2" />

      {/* Tier 2 — Phases */}
      {phases.map((p) => (
        <RailItem
          key={p.key}
          active={p.key === currentPhase}
          disabled={p.disabled}
          href={p.disabled ? undefined : `/mock/${p.key}`}
          label={p.label}
        >
          {p.icon}
        </RailItem>
      ))}

      {/* Search anchor (visual only) */}
      <div className="mt-3 mb-1">
        <span
          className="text-[8.5px] font-mono tracking-[0.18em] text-[#5a5048]"
          style={{ writingMode: "vertical-rl" as const, transform: "rotate(180deg)" }}
        >
          ⌘ K
        </span>
      </div>

      <div className="flex-1" />

      {/* Tools */}
      <div className="w-7 h-px bg-[#3a3328] mb-1" />
      {tools.map((t) => (
        <RailItem key={t.key} active={t.key === active} label={t.label}>
          {t.icon}
        </RailItem>
      ))}
    </aside>
  );
}

function RailItem({
  active,
  disabled,
  href,
  label,
  children,
}: {
  active?: boolean;
  disabled?: boolean;
  href?: string;
  label: string;
  children: React.ReactNode;
}) {
  const base =
    "group relative w-10 h-10 grid place-items-center transition-colors no-underline";
  const color = active
    ? "text-[var(--color-accent)]"
    : disabled
      ? "text-[#3a3328] cursor-not-allowed"
      : "text-[#a39888] hover:text-[#f7f2e7]";

  const inner = (
    <>
      {children}
      <span
        className="absolute left-[58px] top-1/2 -translate-y-1/2 bg-[#14110e] text-[#f7f2e7] px-2 py-1 mock-eyebrow opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50"
        style={{ fontSize: "9.5px" }}
      >
        {label}
      </span>
      {active && (
        <span className="absolute left-0 top-1.5 bottom-1.5 w-[2px] bg-[var(--color-accent)]" />
      )}
    </>
  );

  if (href && !disabled) {
    return (
      <Link href={href} className={`${base} ${color}`}>
        {inner}
      </Link>
    );
  }
  return <div className={`${base} ${color}`}>{inner}</div>;
}

function Topbar({ active }: { active: Page }) {
  const crumbs = BREADCRUMBS[active];
  return (
    <header className="h-[64px] shrink-0 border-b border-[var(--color-rule)] bg-[var(--color-paper-2)] flex items-stretch">
      <div className="flex items-center gap-5 px-6 border-r border-[var(--color-rule)] min-w-[280px]">
        <div className="min-w-0">
          <div className="mock-display text-[18px] leading-none truncate">Coldwater</div>
          <Breadcrumbs crumbs={crumbs} />
        </div>
      </div>
      <div className="flex items-center gap-3 px-6 border-r border-[var(--color-rule)]">
        <span className="mock-eyebrow text-[var(--color-mute)]">Phase</span>
        <span
          className="px-2.5 py-0.5 mock-eyebrow-ink"
          style={{
            background: "var(--color-paper)",
            border: "1px solid var(--color-ink)",
            fontSize: "10px",
          }}
        >
          Garage · Lap 0
        </span>
      </div>
      <div className="flex-1 flex items-center gap-7 px-6 overflow-hidden">
        <Stat label="Required" value="4 / 4" />
        <Stat label="Author-supplied" value="8" />
        <Stat label="Mandates" value="6" accent />
        <Stat label="Payoffs" value="5" />
        <Stat label="Set-pieces" value="3" />
        <DecisionsBadge />
      </div>
      <div className="flex items-center gap-3 px-6 border-l border-[var(--color-rule)]">
        <span className="mock-eyebrow text-[var(--color-mute)]">Theme</span>
        <span className="mock-display text-[14px]">F1 — Team Principal</span>
        <span className="mx-3 w-px h-7 bg-[var(--color-rule)]" />
        <span
          className="w-8 h-8 grid place-items-center mock-display text-[13px]"
          style={{
            background: "var(--color-ink)",
            color: "var(--color-paper)",
            border: "1px solid var(--color-ink)",
          }}
        >
          WM
        </span>
      </div>
    </header>
  );
}

function Breadcrumbs({ crumbs }: { crumbs: string[] }) {
  return (
    <nav className="mock-eyebrow mt-1 flex items-center gap-1.5 flex-wrap">
      {crumbs.map((c, i) => (
        <span key={i} className="flex items-center gap-1.5">
          <span className={i === crumbs.length - 1 ? "text-[var(--color-ink)]" : "text-[var(--color-mute)]"}>
            {c}
          </span>
          {i < crumbs.length - 1 && <span className="text-[var(--color-rule)]">›</span>}
        </span>
      ))}
    </nav>
  );
}

function Stat({ label, value, accent, alarm }: { label: string; value: string; accent?: boolean; alarm?: boolean }) {
  return (
    <div className="flex flex-col">
      <span className="mock-eyebrow" style={{ fontSize: "9px" }}>{label}</span>
      <span
        className="mock-display text-[18px] leading-none mt-1"
        style={{
          color: alarm
            ? "var(--color-accent)"
            : accent
              ? "var(--color-accent)"
              : undefined,
        }}
      >
        {value}
      </span>
    </div>
  );
}

// ─── Icons ──────────────────────────────────────────────────────────

const I = {
  width: 18,
  height: 18,
  viewBox: "0 0 18 18",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};
function IconHome() { return <svg {...I}><path d="M3 8 9 3l6 5v7H3V8z"/><path d="M7.5 15v-4h3v4"/></svg>; }
function IconBrief() { return <svg {...I}><rect x="3" y="4" width="12" height="11" rx="0"/><path d="M6 7h6M6 10h6M6 13h4"/></svg>; }
function IconFoundation() { return <svg {...I}><path d="M3 8h12M3 12h12"/><path d="M5 4l4 4M13 4l-4 4M5 14l4-4M13 14l-4-4"/></svg>; }
function IconWorkshop() { return <svg {...I}><path d="M3 4v3l4 4-4 4h12l-4-4 4-4V4"/></svg>; }
function IconInspection() { return <svg {...I}><circle cx="9" cy="9" r="5"/><path d="m13 13 2 2"/><path d="M7 9h4M9 7v4"/></svg>; }
function IconTheme() { return <svg {...I}><circle cx="9" cy="9" r="6"/><path d="M9 3a6 6 0 0 0 0 12z" fill="currentColor"/></svg>; }
function IconSettings() { return <svg {...I}><circle cx="9" cy="9" r="2"/><path d="M9 2v2M9 14v2M2 9h2M14 9h2M4 4l1.5 1.5M12.5 12.5 14 14M4 14l1.5-1.5M12.5 5.5 14 4"/></svg>; }
