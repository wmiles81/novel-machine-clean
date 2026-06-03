import { Shell } from "../_components/Shell";
import { Confidence, Slug } from "../_components/Marks";

const SET_PIECES = [
  { roman: "I", title: "The interview at Marcus's cabin", body: "Sarah goes alone, intending to clear him. He's funny and warm — exactly the man she remembers. Then she finds the arson timeline taped inside his pantry door." },
  { roman: "II", title: "The night the fire reaches Daniel's road", body: "They evacuate together with the dog. Daniel tells her about the man who died on his last fire — whose death the report misrepresented. She tells him about Marcus." },
  { roman: "III", title: "The confrontation at the staging area", body: "Marcus, with a gas can. The fire is already moving. Sarah has her sidearm. Daniel is twenty yards away, unarmed. Marcus knows what she will and won't do — he taught her." },
];

const ACTIVITY = [
  { time: "10:42", actor: "intake-analyzer", message: "produced book-order_v2.md" },
  { time: "10:42", actor: "orchestrator", message: "wrote gate-check.md" },
  { time: "10:41", actor: "orchestrator", message: "loaded theme F1" },
  { time: "10:38", actor: "git", message: "baseline commit 3f7cac6" },
];

export default function TodayPage() {
  return (
    <Shell active="today">
      <div className="h-full grid grid-cols-12 gap-6 px-8 py-7">
        {/* Phase column */}
        <aside className="col-span-2 flex flex-col">
          <div className="mock-section-mark mb-4">§ 01 / Phase</div>
          <PhaseList current="scrutineering" />
          <div className="flex-1" />
        </aside>

        {/* Center column — hero + set-pieces */}
        <section className="col-span-7 flex flex-col min-h-0">
          <div className="flex-shrink-0">
            <div className="mock-eyebrow">Saturday · 30 May · 2026</div>
            <h1 className="mock-display text-[78px] leading-[0.95] tracking-[-0.025em] mt-1">Coldwater</h1>
            <p className="mock-caption text-[18px] mt-3 max-w-[52ch]">
              A small-town Pacific Northwest noir, in the Garage. Intake complete; awaiting your review.
            </p>
            <p className="text-[15.5px] leading-[1.55] mt-5 max-w-[60ch] text-[var(--color-ink-2)]">
              The treatment named all four required fields with high confidence and eight setup-phase fields verbatim. Five proposed payoffs, three set-pieces, six hard mandates logged. Book Order is ready for review; setup-phase opens after scrutineering.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <Slug href="/mock/book-order" kind="ghost">Open Book Order</Slug>
              <Slug href="/mock/scrutineering" kind="accent">Go to Scrutineering →</Slug>
            </div>
          </div>

          {/* Set-pieces strip */}
          <div className="flex-1 min-h-0 mt-8 flex flex-col">
            <div className="mock-section-mark mb-3">§ 02 / Set-pieces flagged in source</div>
            <div className="grid grid-cols-3 gap-3 flex-1 min-h-0">
              {SET_PIECES.map((sp) => (
                <article key={sp.roman} className="mock-card flex flex-col">
                  <div className="flex items-baseline justify-between mb-2">
                    <span className="mock-display text-[36px] leading-none">{sp.roman}</span>
                    <Confidence level="high" />
                  </div>
                  <h3 className="mock-display italic text-[15px] leading-[1.2] mb-2">{sp.title}</h3>
                  <p className="text-[12.5px] leading-[1.5] text-[var(--color-ink-2)] flex-1">{sp.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Right column — at-a-glance + recent */}
        <aside className="col-span-3 flex flex-col min-h-0 border-l border-[var(--color-rule)] pl-6">
          <div className="mock-section-mark mb-4">§ 03 / At a glance</div>
          <ul className="space-y-2">
            <Glance label="Required fields" value="4 / 4" mark="high" />
            <Glance label="Author-supplied" value="8 fields" mark="high" />
            <Glance label="Proposed payoffs" value="5" mark="medium" />
            <Glance label="Hard mandates" value="6" mark="high" />
            <Glance label="Set-pieces" value="3" mark="high" />
            <Glance label="Scrutineering" value="0 / 12" mark="low" />
          </ul>

          <div className="mock-section-mark mt-8 mb-3">§ 04 / Recent</div>
          <ul className="space-y-2 min-h-0 overflow-y-auto pr-1">
            {ACTIVITY.map((a, i) => (
              <li key={i} className="border-b border-[var(--color-rule)] pb-2">
                <div className="flex items-baseline justify-between mb-0.5">
                  <span className="mock-mono text-[11px] text-[var(--color-mute)]">{a.time}</span>
                  <span className="mock-eyebrow-ink" style={{ fontSize: "9px" }}>{a.actor}</span>
                </div>
                <div className="text-[12px] text-[var(--color-ink-2)] leading-tight">{a.message}</div>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </Shell>
  );
}

function Glance({ label, value, mark }: { label: string; value: string; mark: "high" | "medium" | "low" }) {
  return (
    <li className="flex items-baseline justify-between border-b border-[var(--color-rule)] pb-1.5">
      <span className="mock-eyebrow">{label}</span>
      <span className="flex items-baseline gap-2">
        <span className="mock-display text-[15px]">{value}</span>
        <Confidence level={mark} />
      </span>
    </li>
  );
}

function PhaseList({ current }: { current: "garage" | "scrutineering" | "race" | "parc-ferme" }) {
  const stops: { key: typeof current; label: string; sub: string; done?: boolean }[] = [
    { key: "garage", label: "Garage", sub: "Intake complete", done: true },
    { key: "scrutineering", label: "Scrutineering", sub: "0 / 12 ratified" },
    { key: "race", label: "Race", sub: "Pending" },
    { key: "parc-ferme", label: "Parc Fermé", sub: "Pending" },
  ];
  const currentIdx = stops.findIndex((s) => s.key === current);

  return (
    <div className="space-y-3">
      {stops.map((s, i) => {
        const past = i < currentIdx;
        const now = i === currentIdx;
        return (
          <div key={s.key} className="flex items-start gap-3">
            <div
              className={`w-2.5 h-2.5 mt-1.5 flex-shrink-0 ${past ? "bg-[var(--color-ink)]" : now ? "bg-[var(--color-accent)]" : "bg-[var(--color-paper-2)] border border-[var(--color-rule)]"}`}
              style={{ transform: "rotate(45deg)" }}
            />
            <div className={`${now ? "text-[var(--color-ink)]" : past ? "text-[var(--color-mute)]" : "text-[var(--color-rule)]"}`}>
              <div className="mock-display text-[18px] leading-tight">{s.label}</div>
              <div className="mock-eyebrow mt-0.5" style={{ fontSize: "9px" }}>{s.sub}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
