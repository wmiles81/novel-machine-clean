import { TopMast, FootMark } from "../_components/Chrome";
import { SectionMark, Confidence, AuthorChip, Slug, PrinterMark, Marginalia } from "../_components/Marks";

const ITEMS = [
  { field: "working_title", value: "Coldwater", owner: "story-architect", supplied: true, conf: "high" as const, evidence: 'Source document title: "Coldwater — Treatment"' },
  { field: "length_target", value: "90,000 words", owner: "story-engineer", supplied: true, conf: "high" as const, evidence: 'Notes §: "I\'m imagining 90K words"' },
  { field: "audience", value: "Readers of Tana French and Lisa Unger — literary thriller with a romance load-bearing in the back third", owner: "story-engineer", supplied: true, conf: "high" as const, evidence: "Audience § — verbatim from source" },
  { field: "comp_titles", value: "Tana French, Lisa Unger (authors named; specific titles pending comp-title-analyst)", owner: "story-engineer + comp-title-analyst", supplied: false, conf: "medium" as const, evidence: 'Audience §: "For readers of Tana French and Lisa Unger"' },
  { field: "voice_reference", value: "The Quiet Year (author's prior novel)", owner: "style-auditor", supplied: true, conf: "high" as const, evidence: 'Voice anchor §: "My earlier novel The Quiet Year"' },
  { field: "pov", value: "Third-limited, alternating Sarah & Daniel", owner: "story-engineer", supplied: true, conf: "high" as const, evidence: 'Notes §: "POV is third-limited, alternating Sarah and Daniel, past tense"' },
  { field: "tense", value: "Past", owner: "story-engineer", supplied: true, conf: "high" as const, evidence: "Notes § — same passage as POV" },
  { field: "heat_level", value: "Closed-door — sex offstage", owner: "story-engineer", supplied: true, conf: "high" as const, evidence: 'Voice anchor §: "Closed-door heat level — sex offstage"' },
  { field: "content_warnings", value: "On-page violence; moral injury (Sarah's bad-shoot backstory); betrayal-by-mentor", owner: "story-engineer", supplied: false, conf: "medium" as const, evidence: "Audience § + setup § + set-piece III; inferred composite" },
  { field: "proposed_payoffs", value: "5 candidate payoffs flagged — confirm or replace at dossier cascade", owner: "story-dossier-cascade", supplied: false, conf: "medium" as const, evidence: "What I want readers to feel § — 4 explicit + 1 inferred from fire-as-character note" },
  { field: "series_position", value: "Not addressed in source", owner: "story-architect", supplied: false, conf: "low" as const, evidence: "Not present in source document" },
  { field: "brand_notes", value: "Not addressed in source", owner: "story-architect", supplied: false, conf: "low" as const, evidence: "Not present in source document" },
];

export default function ScrutineeringPage() {
  const total = ITEMS.length;
  const ratified = 0;

  return (
    <div className="max-w-[1280px] mx-auto px-12 pb-20">
      <TopMast active="scrutineering" />

      {/* Hero */}
      <header className="pt-14 pb-10">
        <div className="grid grid-cols-12 items-end gap-8">
          <div className="col-span-8">
            <div className="mock-eyebrow mb-4">Gate · Coldwater · folio iii</div>
            <h1 className="mock-display text-[88px] leading-[0.94] tracking-[-0.025em]">Scrutineering</h1>
            <p className="mock-caption mt-5 text-[20px] max-w-[58ch]">
              Confirm or edit each setup-phase value before the Garage closes. Author-supplied items are presented for your signature; provisional items are presented for your decision.
            </p>
          </div>
          <div className="col-span-4 text-right">
            <div className="mock-eyebrow">Progress</div>
            <div className="mock-display text-[60px] leading-none mt-2">
              {ratified}<span className="text-[var(--color-mute)]">/{total}</span>
            </div>
            <div className="mock-eyebrow mt-2">ratified</div>
            <div className="mt-6 flex justify-end gap-3">
              <Slug href="#" kind="ghost">Confirm All Author-Supplied</Slug>
            </div>
          </div>
        </div>
      </header>

      <div className="border-t-2 border-[var(--color-ink)]" />
      <div className="border-t border-[var(--color-ink)] mt-[3px] mb-12" />

      {/* Status bar */}
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-6">
          <Pill label="High confidence" value={ITEMS.filter(i => i.conf === "high").length} color="var(--color-conf-high)" />
          <Pill label="Medium" value={ITEMS.filter(i => i.conf === "medium").length} color="var(--color-conf-med)" />
          <Pill label="Low" value={ITEMS.filter(i => i.conf === "low").length} color="var(--color-conf-low)" />
          <Pill label="Author-supplied" value={ITEMS.filter(i => i.supplied).length} color="var(--color-accent)" />
        </div>
        <div className="mock-eyebrow">Sort: order in book-order_v2.md</div>
      </div>

      {/* Items */}
      <SectionMark n={1} label="Items for ratification" count={`${total} total`} />
      <div className="space-y-5">
        {ITEMS.map((item, i) => (
          <article key={item.field} className="mock-card grid grid-cols-12 gap-6">
            <div className="col-span-1">
              <div className="mock-section-mark">{`§ ${String(i + 1).padStart(2, "0")}`}</div>
            </div>
            <div className="col-span-7">
              <div className="flex items-center gap-3 mb-2">
                <span className="mock-mono text-[13.5px] text-[var(--color-ink)]">{item.field}</span>
                {item.supplied && <AuthorChip />}
                <Confidence level={item.conf} />
              </div>
              <p className={
                item.value.length > 80
                  ? "text-[17px] leading-[1.45] max-w-[64ch]"
                  : "mock-display text-[26px] leading-[1.15]"
              }>
                {item.value}
              </p>
              <div className="mt-3 mock-mono text-[12px] text-[var(--color-mute)]">
                Owner: <span className="text-[var(--color-ink-2)]">{item.owner}</span>
              </div>
            </div>
            <div className="col-span-4">
              <Marginalia label="Evidence">
                <span className="italic text-[13px]">{item.evidence}</span>
              </Marginalia>
              <div className="flex gap-2 mt-4 justify-end">
                <Slug kind="primary">Confirm</Slug>
                <Slug kind="ghost">Edit</Slug>
                <Slug kind="ghost">Kick Back</Slug>
              </div>
            </div>
          </article>
        ))}
      </div>

      <PrinterMark />

      {/* Bottom CTA */}
      <div className="flex items-center justify-between border-t-2 border-[var(--color-ink)] pt-8">
        <div className="max-w-[58ch]">
          <div className="mock-eyebrow mb-2">Gate condition</div>
          <p className="text-[16px] leading-[1.5] text-[var(--color-ink-2)]">
            All items must be ratified — confirmed, edited, or kicked back to source — before the Garage opens. The Team Principal will hold the lap until you sign.
          </p>
        </div>
        <Slug kind="disabled" disabled>Pass Gate →</Slug>
      </div>

      <FootMark date="Saturday · 30 May · 2026" />
    </div>
  );
}

function Pill({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <span className="inline-flex items-baseline gap-2">
      <span className="mock-display text-[24px]" style={{ color }}>{value}</span>
      <span className="mock-eyebrow">{label}</span>
    </span>
  );
}
