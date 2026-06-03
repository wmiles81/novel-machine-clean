"use client";

import { useState } from "react";
import { Shell } from "../_components/Shell";
import { Confidence, AuthorChip, Slug } from "../_components/Marks";

const REQUIRED = [
  { field: "genre", value: "Literary thriller", conf: "high" as const, evidence: '"people who buy literary thrillers with a romance load-bearing in the back third"' },
  { field: "subgenre", value: "Small-town / Pacific Northwest noir", conf: "high" as const, evidence: '"Coldwater, Washington" + fire motif + Tana French comp' },
  { field: "hook", value: "When her former mentor turns out to be the arsonist she's been hunting, a disgraced ex-FBI investigator must choose between justice and the fire chief who's hiding his own past.", conf: "high" as const, evidence: "Pitch §, author's verbatim one-line" },
  { field: "premise", value: "Sarah Kowalski returns to Coldwater after losing her FBI career to a bad-shoot review. She intends to disappear. The first wildfire of the season starts the night she arrives. The fire chief — Daniel Reyes, a man she knew once at Quantico — needs an investigator. So does the FBI: their best arson lead is Marcus Anders, the man who trained her.", conf: "high" as const, evidence: "Setup §, ¶ 1–3" },
];

const MANDATES = [
  { roman: "I", text: "The fire is a character. The town's relationship with the fires is older than either protagonist; preserve it." },
  { roman: "II", text: "No \"mentor was secretly evil\" reveal. Marcus's slide into arson has a specific origin. The tragedy is that he is, in some way still, the man Sarah loved." },
  { roman: "III", text: "Daniel's past must land without redemption-arc cliché. He is not absolved; he is seen." },
  { roman: "IV", text: "Sarah's professional shame is real. The bad-shoot wasn't a frame-up. She is not innocent; she is recovered." },
  { roman: "V", text: "The romance earns its closing kiss by being a choice both characters could have refused." },
  { roman: "VI", text: "Closed-door heat — sex offstage. The emotional weight is the engine; do not soften it." },
];

const SETUP = [
  { field: "working_title", value: "Coldwater", owner: "Technical Director", supplied: true, conf: "high" as const },
  { field: "length_target", value: "90,000 words", owner: "Race Engineer", supplied: true, conf: "high" as const },
  { field: "audience", value: "Readers of Tana French and Lisa Unger — literary thriller, romance back third", owner: "Race Engineer", supplied: true, conf: "high" as const },
  { field: "comp_titles", value: "Tana French, Lisa Unger — authors only; titles pending", owner: "Race Engineer + Strategy Analyst", supplied: false, conf: "medium" as const },
  { field: "voice_reference", value: "The Quiet Year (author's prior novel)", owner: "Voice Engineer", supplied: true, conf: "high" as const },
  { field: "pov", value: "Third-limited, alternating Sarah & Daniel", owner: "Race Engineer", supplied: true, conf: "high" as const },
  { field: "tense", value: "Past", owner: "Race Engineer", supplied: true, conf: "high" as const },
  { field: "heat_level", value: "Closed-door — sex offstage", owner: "Race Engineer", supplied: true, conf: "high" as const },
  { field: "content_warnings", value: "On-page violence; moral injury; betrayal-by-mentor", owner: "Race Engineer", supplied: false, conf: "medium" as const },
  { field: "series_position", value: "—", owner: "Technical Director", supplied: false, conf: "low" as const },
  { field: "brand_notes", value: "—", owner: "Technical Director", supplied: false, conf: "low" as const },
];

const PAYOFFS = [
  { id: "pp_1", text: "The pull of believing a mentor over evidence — and the cost of stopping. The reader should feel Sarah's resistance to seeing Marcus, and the specific moment it breaks.", conf: "high" as const },
  { id: "pp_2", text: "Daniel's past lands without redemption-arc cliché. He is not absolved; he is seen.", conf: "high" as const },
  { id: "pp_3", text: "Sarah's professional shame is real and earned. The bad-shoot wasn't a frame-up.", conf: "high" as const },
  { id: "pp_4", text: "The romance earns its closing kiss by being a choice both characters could have refused.", conf: "high" as const },
  { id: "pp_5", text: "The fire as a sustained character presence; not set-dressing.", conf: "medium" as const },
];

const SET_PIECES = [
  { roman: "I", title: "The interview at Marcus's cabin", body: "Sarah goes alone, intending to clear him. He's funny and warm. Then she finds an arson timeline taped to the inside of his pantry door." },
  { roman: "II", title: "The night the fire reaches Daniel's road", body: "They evacuate together with the dog. Daniel tells her about the man who died on his last fire. She tells him about Marcus." },
  { roman: "III", title: "The confrontation at the staging area", body: "Marcus, with a gas can. The fire is already moving. Sarah has her sidearm. Daniel is twenty yards away, unarmed. Marcus knows what she will and won't do — he taught her." },
];

type Tab = "required" | "mandates" | "setup" | "payoffs" | "sets";

export default function BookOrderPage() {
  const [tab, setTab] = useState<Tab>("required");

  return (
    <Shell active="book-order">
      <div className="h-full flex flex-col px-8 py-6">
        {/* Title strip */}
        <div className="flex items-baseline justify-between mb-5 flex-shrink-0">
          <div className="flex items-baseline gap-5">
            <div>
              <div className="mock-eyebrow">Book Order · Intake Path A · Treatment</div>
              <h1 className="mock-display text-[42px] leading-none mt-1">Coldwater</h1>
            </div>
            <span className="mock-caption text-[15px]">a small-town Pacific Northwest noir</span>
          </div>
          <div className="text-right">
            <div className="mock-eyebrow">intake-analyzer</div>
            <div className="mock-mono text-[12px] mt-0.5 text-[var(--color-mute)]">Saturday 30 May 2026</div>
          </div>
        </div>

        <div className="border-t border-[var(--color-ink)] mb-5" />

        {/* Tabs */}
        <nav className="flex items-stretch gap-0 border-b border-[var(--color-rule)] mb-6 flex-shrink-0">
          <TabBtn id="required" tab={tab} setTab={setTab} label="Required" count="4/4" />
          <TabBtn id="mandates" tab={tab} setTab={setTab} label="Notes to the Team" count="6" accent />
          <TabBtn id="setup" tab={tab} setTab={setTab} label="Setup-phase fills" count="11" />
          <TabBtn id="payoffs" tab={tab} setTab={setTab} label="Proposed Payoffs" count="5" />
          <TabBtn id="sets" tab={tab} setTab={setTab} label="Set-pieces" count="3" />
          <div className="flex-1" />
          <Slug href="/mock/scrutineering" kind="accent">Verify at Scrutineering →</Slug>
        </nav>

        {/* Single panel */}
        <section className="flex-1 min-h-0 overflow-y-auto pr-2">
          {tab === "required" && <RequiredPanel />}
          {tab === "mandates" && <MandatesPanel />}
          {tab === "setup" && <SetupPanel />}
          {tab === "payoffs" && <PayoffsPanel />}
          {tab === "sets" && <SetPiecesPanel />}
        </section>
      </div>
    </Shell>
  );
}

function TabBtn({ id, tab, setTab, label, count, accent }: { id: Tab; tab: Tab; setTab: (t: Tab) => void; label: string; count: string; accent?: boolean }) {
  const active = tab === id;
  return (
    <button
      onClick={() => setTab(id)}
      className={`px-4 py-2.5 mock-eyebrow flex items-center gap-2 transition-colors ${active ? "" : "text-[var(--color-mute)] hover:text-[var(--color-ink)]"}`}
      style={{
        color: active ? (accent ? "var(--color-accent)" : "var(--color-ink)") : undefined,
        borderBottom: active ? `2px solid ${accent ? "var(--color-accent)" : "var(--color-ink)"}` : "2px solid transparent",
        marginBottom: "-1px",
      }}
    >
      {label}
      <span className="mock-mono text-[10px] opacity-70">{count}</span>
    </button>
  );
}

function RequiredPanel() {
  return (
    <div className="grid grid-cols-2 gap-5">
      {REQUIRED.map((f) => (
        <article key={f.field} className="mock-card">
          <div className="flex items-baseline justify-between mb-2">
            <span className="mock-eyebrow">{f.field}</span>
            <Confidence level={f.conf} />
          </div>
          <p className={f.field === "hook" || f.field === "premise" ? "mock-display italic text-[16px] leading-[1.4]" : "mock-display text-[24px] leading-[1.2]"}>
            {f.value}
          </p>
          <div className="mt-3 pt-3 border-t border-[var(--color-rule)]">
            <span className="mock-eyebrow block mb-1">Source</span>
            <span className="text-[12.5px] italic text-[var(--color-mute)]">{f.evidence}</span>
          </div>
        </article>
      ))}
    </div>
  );
}

function MandatesPanel() {
  return (
    <div className="max-w-[78ch] mx-auto">
      <p className="mock-caption mb-5 text-[15px]">
        Six mandates the entire team must preserve verbatim. Violations are blocking at every gate.
      </p>
      <ol className="space-y-4">
        {MANDATES.map((m) => (
          <li key={m.roman} className="grid grid-cols-[3.5rem_1fr] gap-4 items-baseline">
            <span className="mock-display text-[34px] leading-none text-[var(--color-accent)]">{m.roman}</span>
            <span className="text-[15.5px] leading-[1.5]">{m.text}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function SetupPanel() {
  return (
    <div className="border-t border-[var(--color-ink)]">
      <div className="grid grid-cols-12 py-2 border-b border-[var(--color-ink)] bg-[var(--color-paper-2)]">
        <div className="col-span-3 mock-eyebrow-ink px-2">Field</div>
        <div className="col-span-5 mock-eyebrow-ink px-2">Value</div>
        <div className="col-span-3 mock-eyebrow-ink px-2">Owner</div>
        <div className="col-span-1 mock-eyebrow-ink px-2 text-right">Conf.</div>
      </div>
      {SETUP.map((row) => (
        <div key={row.field} className="grid grid-cols-12 py-2.5 border-b border-[var(--color-rule)] items-baseline hover:bg-[var(--color-paper-2)] transition-colors">
          <div className="col-span-3 px-2 flex items-center gap-2">
            <span className="mock-mono text-[13px]">{row.field}</span>
            {row.supplied && <AuthorChip />}
          </div>
          <div className="col-span-5 px-2 text-[13.5px] leading-[1.4]">{row.value}</div>
          <div className="col-span-3 px-2 mock-mono text-[12px] text-[var(--color-mute)]">{row.owner}</div>
          <div className="col-span-1 px-2 text-right"><Confidence level={row.conf} /></div>
        </div>
      ))}
    </div>
  );
}

function PayoffsPanel() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {PAYOFFS.map((p) => (
        <article key={p.id} className="mock-card">
          <div className="flex items-baseline justify-between mb-2">
            <span className="mock-mono text-[12px] text-[var(--color-mute)]">{p.id}</span>
            <Confidence level={p.conf} />
          </div>
          <p className="text-[14.5px] leading-[1.55]">{p.text}</p>
        </article>
      ))}
    </div>
  );
}

function SetPiecesPanel() {
  return (
    <div className="grid grid-cols-3 gap-5">
      {SET_PIECES.map((sp) => (
        <article key={sp.roman} className="mock-card">
          <div className="flex items-baseline justify-between mb-3">
            <span className="mock-display text-[48px] leading-none">{sp.roman}</span>
            <Confidence level="high" />
          </div>
          <h3 className="mock-display italic text-[18px] leading-tight mb-3">{sp.title}</h3>
          <p className="text-[13.5px] leading-[1.55] text-[var(--color-ink-2)]">{sp.body}</p>
        </article>
      ))}
    </div>
  );
}
