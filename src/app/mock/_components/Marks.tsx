import Link from "next/link";

export function SectionMark({
  n,
  label,
  count,
}: {
  n: number;
  label: string;
  count?: string;
}) {
  return (
    <div className="flex items-baseline gap-4 mb-6">
      <span className="mock-section-mark">{`§ ${String(n).padStart(2, "0")}`}</span>
      <span className="mock-display text-[26px]">{label}</span>
      <div className="flex-1 border-t border-[var(--color-rule)] translate-y-[-4px]" />
      {count && <span className="mock-eyebrow">{count}</span>}
    </div>
  );
}

export function Confidence({ level }: { level: "high" | "medium" | "low" }) {
  const map = {
    high: { glyph: "◆", label: "High", color: "var(--color-conf-high)" },
    medium: { glyph: "◈", label: "Medium", color: "var(--color-conf-med)" },
    low: { glyph: "◇", label: "Low", color: "var(--color-conf-low)" },
  } as const;
  const cfg = map[level];
  return (
    <span
      className="inline-flex items-center gap-1.5 mock-eyebrow"
      style={{ color: cfg.color }}
    >
      <span style={{ fontSize: "12px" }}>{cfg.glyph}</span>
      {cfg.label}
    </span>
  );
}

export function AuthorChip() {
  return (
    <span
      className="inline-flex items-center gap-1.5 px-1.5 py-0.5 mock-eyebrow border"
      style={{
        borderColor: "var(--color-accent)",
        color: "var(--color-accent)",
        fontSize: "9.5px",
      }}
    >
      Author-supplied
    </span>
  );
}

export function Marginalia({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <aside className="mock-margin mt-2">
      <span className="mock-margin-label">{label}</span>
      {children}
    </aside>
  );
}

export function Slug({
  href,
  kind = "primary",
  disabled,
  children,
}: {
  href?: string;
  kind?: "primary" | "ghost" | "accent" | "disabled";
  disabled?: boolean;
  children: React.ReactNode;
}) {
  const cls =
    "mock-slug " +
    (disabled || kind === "disabled"
      ? "mock-slug-disabled"
      : kind === "ghost"
        ? "mock-slug-ghost"
        : kind === "accent"
          ? "mock-slug-accent"
          : "");
  if (disabled || !href) {
    return <span className={cls}>{children}</span>;
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function PrinterMark() {
  return (
    <div className="flex items-center justify-center my-10 gap-4">
      <div className="w-12 h-px bg-[var(--color-rule)]" />
      <span className="mock-eyebrow text-[10px]" style={{ letterSpacing: "0.32em" }}>◆ ◆ ◆</span>
      <div className="w-12 h-px bg-[var(--color-rule)]" />
    </div>
  );
}
