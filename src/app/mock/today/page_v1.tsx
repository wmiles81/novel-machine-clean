import { TopMast, PhaseRail, FootMark } from "../_components/Chrome";
import { SectionMark, Slug, PrinterMark, Confidence } from "../_components/Marks";

const ACTIVITY = [
  { time: "10:42", actor: "intake-analyzer", message: "produced book-order_v2.md from intake/source.md" },
  { time: "10:42", actor: "orchestrator", message: "wrote gate-check.md with setup-phase ownership map" },
  { time: "10:41", actor: "orchestrator", message: "loaded theme F1 — Team Principal vocabulary active" },
  { time: "10:38", actor: "git", message: "baseline commit 3f7cac6 — 137 files tracked" },
];

const SET_PIECES = [
  { roman: "I", title: "The interview at Marcus's cabin", body: "Sarah goes alone, intending to clear him. He's funny and warm. She leaves convinced. Then she finds an arson timeline taped to the inside of his pantry door." },
  { roman: "II", title: "The night the fire reaches Daniel's road", body: "They evacuate together with the dog. Daniel tells her about the man who died on his last fire — a death the official report misrepresented. She tells him about Marcus." },
  { roman: "III", title: "The confrontation at the staging area", body: "Marcus, with a gas can. The fire is already moving. Sarah has her sidearm. Daniel is twenty yards away and unarmed. Marcus knows exactly what Sarah will and won't do, because he taught her." },
];

export default function TodayPage() {
  return (
    <div className="max-w-[1280px] mx-auto px-12 pb-20">
      <TopMast active="today" />

      {/* Hero — current book */}
      <header className="pt-16 pb-10">
        <div className="grid grid-cols-12 gap-8 items-end">
          <div className="col-span-8">
            <div className="mock-eyebrow mb-5">Saturday · 30 May 2026 · folio i</div>
            <h1 className="mock-display text-[108px] leading-[0.94] tracking-[-0.025em]">
              Coldwater
            </h1>
            <p className="mock-caption mt-6 text-[22px] leading-snug max-w-[42ch]">
              A small-town Pacific Northwest noir, in the Garage. Intake complete; awaiting your review.
            </p>
          </div>
          <div className="col-span-4 flex flex-col items-end gap-3">
            <div className="mock-eyebrow">Author</div>
            <div className="mock-display text-[18px]">William Miles</div>
            <div className="mock-eyebrow mt-4">World</div>
            <div className="mock-display text-[18px]">F1 — Team Principal</div>
            <div className="mock-eyebrow mt-4">Target</div>
            <div className="mock-display text-[18px]">90,000 words</div>
          </div>
        </div>
      </header>

      <div className="border-t-2 border-[var(--color-ink)]" />
      <div className="border-t border-[var(--color-ink)] mt-[3px] mb-12" />

      {/* Phase rail */}
      <section className="mb-16">
        <SectionMark n={1} label="Phase" count="Lap 0" />
        <PhaseRail current="scrutineering" />
      </section>

      {/* Status + CTA */}
      <section className="mb-16 grid grid-cols-12 gap-10">
        <div className="col-span-8">
          <SectionMark n={2} label="Status" />
          <p className="text-[18px] leading-[1.65] mock-dropcap max-w-[58ch]">
            Intake is complete. The treatment named all four required fields with high confidence and eight setup-phase fields — working title, length, audience, voice anchor, POV, tense, heat level, and content warnings — author-supplied verbatim. Five proposed payoffs and three set-pieces have been flagged for the dossier cascade. Six hard mandates from the author are logged and will travel with every Garage skill and every per-lap audit.
          </p>
          <p className="text-[18px] leading-[1.65] mt-4 max-w-[58ch] text-[var(--color-ink-2)]">
            The Book Order is ready for your review. After scrutineering, the Garage opens: story-engineer, world-engineer, character-lead, naming-mechanic, style-auditor — in order.
          </p>

          <div className="mt-10 flex items-center gap-4">
            <Slug href="/mock/book-order" kind="ghost">Open Book Order</Slug>
            <Slug href="/mock/scrutineering" kind="accent">Go to Scrutineering →</Slug>
          </div>
        </div>

        <aside className="col-span-4">
          <div className="mock-eyebrow mb-4">Book Order at a glance</div>
          <ul className="space-y-3">
            <Glance label="Required fields" value="4 / 4" mark="high" />
            <Glance label="Author-supplied" value="8 fields" mark="high" />
            <Glance label="Proposed payoffs" value="5" mark="medium" />
            <Glance label="Hard mandates" value="6" mark="high" />
            <Glance label="Set-pieces flagged" value="3" mark="high" />
            <Glance label="Scrutineering" value="0 / 12 ratified" mark="low" />
          </ul>
        </aside>
      </section>

      <PrinterMark />

      {/* Set pieces */}
      <section className="mb-16">
        <SectionMark n={3} label="Set-pieces flagged in source" count="3 / 3" />
        <div className="grid grid-cols-3 gap-6">
          {SET_PIECES.map((sp) => (
            <article key={sp.roman} className="mock-card">
              <div className="flex items-baseline justify-between mb-3">
                <span className="mock-display text-[44px] leading-none">{sp.roman}</span>
                <Confidence level="high" />
              </div>
              <h3 className="mock-display text-[20px] leading-tight mb-3" style={{ fontStyle: "italic" }}>
                {sp.title}
              </h3>
              <p className="text-[14px] leading-[1.55] text-[var(--color-ink-2)]">{sp.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Recent activity */}
      <section className="mb-16">
        <SectionMark n={4} label="Recent" count={`${ACTIVITY.length} entries`} />
        <ul className="border-t border-[var(--color-rule)]">
          {ACTIVITY.map((a, i) => (
            <li key={i} className="grid grid-cols-12 gap-4 py-3 border-b border-[var(--color-rule)]">
              <span className="col-span-1 mock-mono text-[13px] text-[var(--color-mute)]">{a.time}</span>
              <span className="col-span-3 mock-eyebrow-ink text-[11px] pt-1">{a.actor}</span>
              <span className="col-span-8 text-[15px] text-[var(--color-ink-2)]">{a.message}</span>
            </li>
          ))}
        </ul>
      </section>

      <FootMark date="Saturday · 30 May · 2026" />
    </div>
  );
}

function Glance({ label, value, mark }: { label: string; value: string; mark: "high" | "medium" | "low" }) {
  return (
    <li className="flex items-baseline justify-between border-b border-[var(--color-rule)] pb-2">
      <span className="mock-eyebrow">{label}</span>
      <span className="flex items-baseline gap-3">
        <span className="mock-display text-[18px]">{value}</span>
        <Confidence level={mark} />
      </span>
    </li>
  );
}
