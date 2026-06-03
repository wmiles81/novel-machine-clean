import { TopMast, FootMark } from "../_components/Chrome";
import { SectionMark, Confidence, Marginalia, Slug, AuthorChip, PrinterMark } from "../_components/Marks";

const REQUIRED = [
  {
    field: "genre",
    value: "Literary thriller",
    conf: "high" as const,
    evidence: '"people who buy literary thrillers with a romance load-bearing in the back third"',
    note: "Author markets this as a thriller, not a romance. Marketing position is explicit.",
    source: "intake/source.md · Audience §",
  },
  {
    field: "subgenre",
    value: "Small-town / Pacific Northwest noir",
    conf: "high" as const,
    evidence: '"Coldwater, Washington" + "fire motif" + comps include Tana French (rural noir)',
    source: "intake/source.md · Setup §",
  },
  {
    field: "hook",
    value:
      "When her former mentor turns out to be the arsonist she's been hunting, a disgraced ex-FBI investigator must choose between justice and the fire chief who's hiding his own past.",
    conf: "high" as const,
    evidence: "Pitch section, verbatim — author's one-line",
    source: "intake/source.md · Pitch §",
  },
  {
    field: "premise",
    value:
      "Sarah Kowalski returns to Coldwater after losing her FBI career to a bad-shoot review board. She intends to finalize the sale of her grandmother's house and disappear. She arrives the night the first wildfire of the season starts above the ridge. The fire chief — Daniel Reyes, a man she knew once at Quantico — needs an investigator. So does the FBI: their best arson lead is Marcus Anders, the man who trained her.",
    conf: "high" as const,
    evidence: "Setup section, paragraphs 1–3",
    source: "intake/source.md · Setup §",
  },
];

const MANDATES = [
  { roman: "I", text: "The fire is a character. The town's relationship with the fires is older than either protagonist; preserve it." },
  { roman: "II", text: "No \"mentor was secretly evil the whole time\" reveal. Marcus's slide into arson has a specific origin. The tragedy is that he is, in some way still, the man Sarah loved." },
  { roman: "III", text: "Daniel's past must land without redemption-arc cliché. He is not absolved; he is seen." },
  { roman: "IV", text: "Sarah's professional shame is real. The bad-shoot wasn't a frame-up. She is not innocent; she is recovered." },
  { roman: "V", text: "The romance earns its closing kiss by being a choice both characters could have refused." },
  { roman: "VI", text: "Closed-door heat — sex offstage. The emotional weight is the engine; do not soften it." },
];

const SETUP = [
  { field: "working_title", value: "Coldwater", owner: "story-architect", supplied: true, conf: "high" as const },
  { field: "length_target", value: "90,000 words", owner: "story-engineer", supplied: true, conf: "high" as const },
  { field: "audience", value: "Readers of Tana French and Lisa Unger — literary thriller, romance load-bearing in the back third", owner: "story-engineer", supplied: true, conf: "high" as const },
  { field: "comp_titles", value: "Tana French, Lisa Unger — authors named; titles pending", owner: "story-engineer + comp-title-analyst", supplied: false, conf: "medium" as const },
  { field: "voice_reference", value: "The Quiet Year (author's prior novel)", owner: "style-auditor", supplied: true, conf: "high" as const },
  { field: "pov", value: "Third-limited, alternating Sarah & Daniel", owner: "story-engineer", supplied: true, conf: "high" as const },
  { field: "tense", value: "Past", owner: "story-engineer", supplied: true, conf: "high" as const },
  { field: "heat_level", value: "Closed-door — sex offstage", owner: "story-engineer", supplied: true, conf: "high" as const },
  { field: "content_warnings", value: "On-page violence; moral injury; betrayal-by-mentor", owner: "story-engineer", supplied: false, conf: "medium" as const },
  { field: "series_position", value: "—", owner: "story-architect", supplied: false, conf: "low" as const },
  { field: "brand_notes", value: "—", owner: "story-architect", supplied: false, conf: "low" as const },
];

const PAYOFFS = [
  { id: "pp_1", text: "The pull of believing a mentor over evidence — and the cost of stopping. The reader should feel Sarah's resistance to seeing Marcus clearly, and the specific moment that resistance breaks.", conf: "high" as const },
  { id: "pp_2", text: "Daniel's past lands without redemption-arc cliché. He is not absolved; he is seen.", conf: "high" as const },
  { id: "pp_3", text: "Sarah's professional shame is real and earned. The bad-shoot wasn't a frame-up.", conf: "high" as const },
  { id: "pp_4", text: "The romance earns its closing kiss by being a choice both characters could have refused.", conf: "high" as const },
  { id: "pp_5", text: "The fire as a sustained character presence; not set-dressing.", conf: "medium" as const },
];

export default function BookOrderPage() {
  return (
    <div className="max-w-[1180px] mx-auto px-12 pb-20">
      <TopMast active="book-order" />

      {/* Hero — title block */}
      <header className="pt-16 pb-12 text-center">
        <div className="mock-eyebrow mb-4" style={{ letterSpacing: "0.28em" }}>Book Order · Intake Path A · Treatment</div>
        <h1 className="mock-display text-[140px] leading-[0.94] tracking-[-0.03em]">Coldwater</h1>
        <div className="flex items-center justify-center gap-4 mt-6">
          <div className="w-20 h-px bg-[var(--color-ink)]" />
          <span className="mock-caption text-[18px]">a small-town Pacific Northwest noir</span>
          <div className="w-20 h-px bg-[var(--color-ink)]" />
        </div>
        <div className="mock-eyebrow mt-6">intake-analyzer · Saturday 30 May 2026 · folio i</div>
      </header>

      <div className="border-t-2 border-[var(--color-ink)]" />
      <div className="border-t border-[var(--color-ink)] mt-[3px]" />

      {/* Required */}
      <section className="mt-14">
        <SectionMark n={1} label="Required" count="4 / 4 at high confidence" />
        <div className="space-y-12">
          {REQUIRED.map((f) => (
            <div key={f.field} className="grid grid-cols-12 gap-8">
              <div className="col-span-3 pt-2">
                <div className="mock-eyebrow mb-2">{f.field}</div>
                <Confidence level={f.conf} />
              </div>
              <div className="col-span-6">
                <p
                  className={
                    f.field === "hook" || f.field === "premise"
                      ? "mock-display italic text-[20px] leading-[1.4] text-[var(--color-ink)]"
                      : "mock-display text-[28px] leading-[1.18] text-[var(--color-ink)]"
                  }
                >
                  {f.value}
                </p>
                {f.note && (
                  <p className="mt-3 text-[14px] text-[var(--color-mute)] italic max-w-[52ch]">— {f.note}</p>
                )}
              </div>
              <div className="col-span-3">
                <Marginalia label="Source">
                  <span className="italic">{f.evidence}</span>
                  <div className="mock-mono mt-2 text-[11px] not-italic">{f.source}</div>
                </Marginalia>
              </div>
            </div>
          ))}
        </div>
      </section>

      <PrinterMark />

      {/* Notes to team */}
      <section>
        <SectionMark n={2} label="Notes to the Team" count="6 hard mandates" />
        <p className="mock-caption mb-8 max-w-[64ch]">
          The author has named six mandates the entire team must preserve verbatim. Violations are blocking at every gate.
        </p>
        <ol className="space-y-7 max-w-[72ch]">
          {MANDATES.map((m) => (
            <li key={m.roman} className="grid grid-cols-12 gap-6">
              <span className="col-span-1 mock-display text-[40px] leading-none text-[var(--color-accent)]">{m.roman}</span>
              <span className="col-span-11 text-[18px] leading-[1.5]">{m.text}</span>
            </li>
          ))}
        </ol>
      </section>

      <PrinterMark />

      {/* Setup-phase fills */}
      <section>
        <SectionMark n={3} label="Setup-phase Fills" count={`${SETUP.filter(s => s.supplied).length} author-supplied · ${SETUP.filter(s => !s.supplied).length} pending`} />
        <div className="border-t border-[var(--color-ink)]">
          <div className="grid grid-cols-12 py-3 border-b border-[var(--color-ink)]">
            <div className="col-span-3 mock-eyebrow-ink">Field</div>
            <div className="col-span-5 mock-eyebrow-ink">Value</div>
            <div className="col-span-3 mock-eyebrow-ink">Owner</div>
            <div className="col-span-1 mock-eyebrow-ink text-right">Conf.</div>
          </div>
          {SETUP.map((row) => (
            <div key={row.field} className="grid grid-cols-12 py-4 border-b border-[var(--color-rule)] items-baseline">
              <div className="col-span-3 mock-mono text-[14px] flex items-center gap-2">
                <span>{row.field}</span>
                {row.supplied && <AuthorChip />}
              </div>
              <div className="col-span-5 text-[15px] leading-[1.45]">{row.value}</div>
              <div className="col-span-3 mock-mono text-[13px] text-[var(--color-mute)]">{row.owner}</div>
              <div className="col-span-1 text-right"><Confidence level={row.conf} /></div>
            </div>
          ))}
        </div>
      </section>

      <PrinterMark />

      {/* Proposed payoffs */}
      <section>
        <SectionMark n={4} label="Proposed Payoffs" count={`${PAYOFFS.length} candidates`} />
        <p className="mock-caption mb-8 max-w-[64ch]">
          Extracted from the author's <em>What I want readers to feel</em>. The dossier cascade will refine, confirm, or replace at scrutineering.
        </p>
        <ol className="space-y-6 max-w-[78ch]">
          {PAYOFFS.map((p) => (
            <li key={p.id} className="grid grid-cols-12 gap-6 pb-6 border-b border-[var(--color-rule)]">
              <div className="col-span-1 mock-mono text-[13px] text-[var(--color-mute)] pt-1">{p.id}</div>
              <p className="col-span-9 text-[16.5px] leading-[1.55]">{p.text}</p>
              <div className="col-span-2 text-right pt-1"><Confidence level={p.conf} /></div>
            </li>
          ))}
        </ol>
      </section>

      <PrinterMark />

      {/* CTA */}
      <div className="flex items-center justify-between border-t-2 border-[var(--color-ink)] pt-8">
        <span className="mock-caption">All required fields confirmed. Setup-phase awaits scrutineering.</span>
        <Slug href="/mock/scrutineering" kind="accent">Verify at Scrutineering →</Slug>
      </div>

      <FootMark date="Saturday · 30 May · 2026" />
    </div>
  );
}
