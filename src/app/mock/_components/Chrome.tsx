import Link from "next/link";

export function TopMast({
  active,
}: {
  active: "today" | "book-order" | "scrutineering";
}) {
  return (
    <div className="mock-mast">
      <div className="flex items-baseline gap-8">
        <Link href="/mock/today" className="mock-display text-[19px] tracking-tight no-underline text-[var(--color-ink)]">
          Novel&nbsp;Machine
        </Link>
        <nav className="flex items-baseline gap-6">
          <NavLink href="/mock/today" active={active === "today"}>Today</NavLink>
          <NavLink href="/mock/book-order" active={active === "book-order"}>Book&nbsp;Order</NavLink>
          <NavLink href="/mock/scrutineering" active={active === "scrutineering"}>Scrutineering</NavLink>
        </nav>
      </div>
      <div className="flex items-baseline gap-8">
        <span className="mock-eyebrow">Coldwater · Garage · Lap 0</span>
        <span className="mock-eyebrow">F1 — Team Principal</span>
      </div>
    </div>
  );
}

function NavLink({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className={`mock-eyebrow no-underline transition-colors ${active ? "text-[var(--color-accent)]" : "text-[var(--color-mute)] hover:text-[var(--color-ink)]"}`}
    >
      {children}
    </Link>
  );
}

export function PhaseRail({
  current,
}: {
  current: "garage" | "scrutineering" | "race" | "parc-ferme";
}) {
  const stops: { key: typeof current; label: string; sub: string }[] = [
    { key: "garage", label: "Garage", sub: "Setup" },
    { key: "scrutineering", label: "Scrutineering", sub: "Gate" },
    { key: "race", label: "Race", sub: "Drafting" },
    { key: "parc-ferme", label: "Parc Fermé", sub: "Audit" },
  ];
  const currentIdx = stops.findIndex((s) => s.key === current);

  return (
    <div className="flex items-stretch">
      {stops.map((s, i) => {
        const past = i < currentIdx;
        const now = i === currentIdx;
        return (
          <div key={s.key} className="flex-1 flex items-start gap-3 pr-4 relative">
            <div className="flex flex-col items-center pt-1">
              <div
                className={`w-3 h-3 ${past ? "bg-[var(--color-ink)]" : now ? "bg-[var(--color-accent)]" : "bg-[var(--color-paper-2)] border border-[var(--color-rule)]"}`}
                style={{ transform: "rotate(45deg)" }}
              />
              {i < stops.length - 1 && (
                <div className="w-px flex-1 mt-1 bg-[var(--color-rule)]" />
              )}
            </div>
            <div className={`${now ? "text-[var(--color-ink)]" : past ? "text-[var(--color-mute)]" : "text-[var(--color-rule)]"}`}>
              <div className="mock-section-mark">{`§ ${String(i + 1).padStart(2, "0")}`}</div>
              <div className="mock-display text-[22px] mt-1">{s.label}</div>
              <div className="mock-eyebrow mt-1">{s.sub}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function FootMark({ date }: { date: string }) {
  return (
    <div className="border-t border-[var(--color-rule)] pt-4 mt-16 flex items-center justify-between">
      <span className="mock-eyebrow">Novel Machine · v3</span>
      <span className="mock-eyebrow">Folio &nbsp;·&nbsp; {date}</span>
    </div>
  );
}
