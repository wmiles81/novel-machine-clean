"use client";

import { useEffect, useState } from "react";
import { Shell } from "../_components/Shell";
import { Confidence, AuthorChip, Slug } from "../_components/Marks";
import { setPending } from "../_components/decisionsStore";

const ITEMS = [
  { field: "working_title", value: "Coldwater", owner: "Technical Director", supplied: true, conf: "high" as const, evidence: 'Source document title: "Coldwater — Treatment"' },
  { field: "length_target", value: "90,000 words", owner: "Race Engineer", supplied: true, conf: "high" as const, evidence: 'Notes §: "I\'m imagining 90K words"' },
  { field: "audience", value: "Readers of Tana French and Lisa Unger — literary thriller with a romance load-bearing in the back third", owner: "Race Engineer", supplied: true, conf: "high" as const, evidence: "Audience § — verbatim from source" },
  { field: "comp_titles", value: "Tana French, Lisa Unger (authors named; specific titles pending Strategy Analyst)", owner: "Race Engineer + Strategy Analyst", supplied: false, conf: "medium" as const, evidence: 'Audience §: "For readers of Tana French and Lisa Unger"' },
  { field: "voice_reference", value: "The Quiet Year (author's prior novel)", owner: "Voice Engineer", supplied: true, conf: "high" as const, evidence: 'Voice anchor §: "My earlier novel The Quiet Year"' },
  { field: "pov", value: "Third-limited, alternating Sarah & Daniel", owner: "Race Engineer", supplied: true, conf: "high" as const, evidence: 'Notes §: "POV is third-limited, alternating Sarah and Daniel, past tense"' },
  { field: "tense", value: "Past", owner: "Race Engineer", supplied: true, conf: "high" as const, evidence: "Notes § — same passage as POV" },
  { field: "heat_level", value: "Closed-door — sex offstage", owner: "Race Engineer", supplied: true, conf: "high" as const, evidence: 'Voice anchor §: "Closed-door heat level — sex offstage"' },
  { field: "content_warnings", value: "On-page violence; moral injury (Sarah's bad-shoot backstory); betrayal-by-mentor", owner: "Race Engineer", supplied: false, conf: "medium" as const, evidence: "Audience § + setup § + set-piece III; inferred composite" },
  { field: "proposed_payoffs", value: "5 candidate payoffs flagged — confirm or replace at dossier cascade", owner: "Race Engineer", supplied: false, conf: "medium" as const, evidence: "What I want readers to feel § — 4 explicit + 1 inferred" },
  { field: "series_position", value: "Not addressed in source", owner: "Technical Director", supplied: false, conf: "low" as const, evidence: "Not present in source document" },
  { field: "brand_notes", value: "Not addressed in source", owner: "Technical Director", supplied: false, conf: "low" as const, evidence: "Not present in source document" },
];

type Decision = "pending" | "confirmed" | "edited" | "kicked";

export default function ScrutineeringPage() {
  const [selected, setSelected] = useState(0);
  const [decisions, setDecisions] = useState<Record<string, Decision>>({});
  const [edits, setEdits] = useState<Record<string, string>>({});
  const [editingField, setEditingField] = useState<string | null>(null);
  const [draft, setDraft] = useState("");

  const item = ITEMS[selected];
  const ratified = Object.values(decisions).filter((d) => d !== "pending").length;
  const all = ITEMS.length;
  const isEditing = editingField === item.field;

  // Sync pending count to the global Decisions badge in the topbar.
  useEffect(() => {
    setPending(all - ratified);
  }, [all, ratified]);

  function decide(field: string, d: Decision) {
    setDecisions((prev) => ({ ...prev, [field]: d }));
  }

  function decisionFor(field: string): Decision {
    return decisions[field] ?? "pending";
  }

  function valueFor(it: typeof ITEMS[number]): string {
    return edits[it.field] ?? it.value;
  }

  function startEdit(it: typeof ITEMS[number]) {
    setEditingField(it.field);
    setDraft(valueFor(it));
  }

  function saveEdit(it: typeof ITEMS[number]) {
    const next = draft.trim();
    if (next.length === 0) return;
    setEdits((prev) => ({ ...prev, [it.field]: next }));
    setDecisions((prev) => ({ ...prev, [it.field]: "edited" }));
    setEditingField(null);
    setDraft("");
  }

  function cancelEdit() {
    setEditingField(null);
    setDraft("");
  }

  function isDirty(field: string): boolean {
    return edits[field] !== undefined;
  }

  return (
    <Shell active="scrutineering">
      <div className="h-full flex flex-col px-8 py-6">
        {/* Title strip */}
        <div className="flex items-baseline justify-between mb-4 flex-shrink-0">
          <div className="flex items-baseline gap-4">
            <div>
              <div className="mock-eyebrow">Gate · Coldwater · folio iii</div>
              <h1 className="mock-display text-[42px] leading-none mt-1">Scrutineering</h1>
            </div>
            <span className="mock-caption text-[15px]">Confirm or edit each setup-phase value before the Garage closes.</span>
          </div>
          <div className="flex items-center gap-5">
            <div className="text-right">
              <div className="mock-eyebrow">Progress</div>
              <div className="mock-display text-[28px] leading-none mt-1">
                {ratified}<span className="text-[var(--color-mute)]">/{all}</span>
              </div>
            </div>
            <Slug
              href={ratified === all ? "/mock/today" : undefined}
              kind={ratified === all ? "accent" : "disabled"}
              disabled={ratified !== all}
            >
              Pass Gate →
            </Slug>
          </div>
        </div>

        <div className="border-t border-[var(--color-ink)] mb-5" />

        {/* Master-detail */}
        <div className="flex-1 min-h-0 grid grid-cols-12 gap-6">
          {/* List */}
          <ul className="col-span-5 min-h-0 overflow-y-auto pr-2 border-r border-[var(--color-rule)]">
            {ITEMS.map((it, i) => {
              const d = decisionFor(it.field);
              const isSelected = i === selected;
              return (
                <li key={it.field}>
                  <button
                    onClick={() => setSelected(i)}
                    className={`w-full text-left p-3 mb-1.5 border transition-colors ${isSelected ? "bg-[var(--color-paper-2)] border-[var(--color-ink)]" : "border-[var(--color-rule)] bg-transparent hover:bg-[var(--color-paper-2)]"}`}
                  >
                    <div className="flex items-baseline gap-3 mb-1">
                      <span className="mock-mono text-[10px] text-[var(--color-mute)]">{`§ ${String(i + 1).padStart(2, "0")}`}</span>
                      <span className="mock-mono text-[12.5px] flex-1 truncate">{it.field}</span>
                      {it.supplied && <AuthorChip />}
                      <Confidence level={it.conf} />
                    </div>
                    <div className="flex items-baseline justify-between">
                      <div className="text-[13px] text-[var(--color-ink-2)] truncate max-w-[34ch]">
                        {valueFor(it)}
                        {isDirty(it.field) && <span className="mock-mono ml-1.5 text-[10px]" style={{ color: "var(--color-conf-med)" }}>•</span>}
                      </div>
                      <DecisionStamp d={d} />
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Detail */}
          <section className="col-span-7 min-h-0 flex flex-col">
            <div className="mb-1 flex items-baseline justify-between">
              <span className="mock-section-mark">{`§ ${String(selected + 1).padStart(2, "0")} / ${all}`}</span>
              <div className="flex gap-2">
                <button
                  className="mock-eyebrow text-[var(--color-mute)] hover:text-[var(--color-ink)]"
                  onClick={() => setSelected((i) => Math.max(0, i - 1))}
                  disabled={selected === 0}
                >
                  ← Previous
                </button>
                <span className="text-[var(--color-rule)]">·</span>
                <button
                  className="mock-eyebrow text-[var(--color-mute)] hover:text-[var(--color-ink)]"
                  onClick={() => setSelected((i) => Math.min(all - 1, i + 1))}
                  disabled={selected === all - 1}
                >
                  Next →
                </button>
              </div>
            </div>

            <div className="flex items-baseline gap-3 mb-3">
              <span className="mock-mono text-[15px]">{item.field}</span>
              {item.supplied && <AuthorChip />}
              <Confidence level={item.conf} />
            </div>

            {isEditing ? (
              <div className="flex flex-col gap-3 flex-1 min-h-0">
                <span className="mock-eyebrow text-[var(--color-conf-med)]">Editing</span>
                <textarea
                  autoFocus
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  className="flex-1 min-h-[140px] p-4 border border-[var(--color-ink)] bg-[var(--color-paper)] text-[17px] leading-[1.5] outline-none focus:bg-[var(--color-paper-2)]"
                  style={{ fontFamily: "var(--font-body), Georgia, serif", resize: "vertical" }}
                  spellCheck
                />
                {isDirty(item.field) && (
                  <div className="mock-eyebrow text-[var(--color-mute)]">
                    Original (from intake-analyzer): <span className="italic normal-case tracking-normal">{item.value.length > 140 ? item.value.slice(0, 140) + "…" : item.value}</span>
                  </div>
                )}
              </div>
            ) : (
              <p className={valueFor(item).length > 80 ? "text-[18px] leading-[1.5] max-w-[68ch]" : "mock-display text-[32px] leading-[1.15]"}>
                {valueFor(item)}
                {isDirty(item.field) && (
                  <span className="ml-2 mock-eyebrow align-middle" style={{ color: "var(--color-conf-med)" }}>· edited</span>
                )}
              </p>
            )}

            {!isEditing && (
              <div className="mt-5 pt-4 border-t border-[var(--color-rule)]">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <span className="mock-eyebrow block mb-1.5">Owner</span>
                    <span className="mock-mono text-[13px]">{item.owner}</span>
                  </div>
                  <div>
                    <span className="mock-eyebrow block mb-1.5">Evidence</span>
                    <span className="text-[13px] italic text-[var(--color-mute)] leading-[1.45]">{item.evidence}</span>
                  </div>
                </div>
              </div>
            )}

            <div className="flex-1" />

            <div className="border-t border-[var(--color-rule)] pt-4 flex items-center justify-between">
              <div>
                <span className="mock-eyebrow block mb-1">Decision</span>
                <DecisionStamp d={decisionFor(item.field)} large />
              </div>
              <div className="flex gap-2">
                {isEditing ? (
                  <>
                    <button
                      className="mock-slug mock-slug-accent"
                      onClick={() => saveEdit(item)}
                      disabled={draft.trim().length === 0 || draft === valueFor(item)}
                    >
                      Save Edit
                    </button>
                    <button
                      className="mock-slug mock-slug-ghost"
                      onClick={cancelEdit}
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      className="mock-slug mock-slug-accent"
                      onClick={() => decide(item.field, "confirmed")}
                    >
                      Confirm
                    </button>
                    <button
                      className="mock-slug mock-slug-ghost"
                      onClick={() => startEdit(item)}
                    >
                      Edit
                    </button>
                    <button
                      className="mock-slug mock-slug-ghost"
                      onClick={() => decide(item.field, "kicked")}
                    >
                      Kick Back
                    </button>
                  </>
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
    </Shell>
  );
}

function DecisionStamp({ d, large }: { d: Decision; large?: boolean }) {
  const cfg = {
    pending: { label: "Pending", color: "var(--color-mute)" },
    confirmed: { label: "Confirmed", color: "var(--color-conf-high)" },
    edited: { label: "Edited", color: "var(--color-conf-med)" },
    kicked: { label: "Kicked Back", color: "var(--color-accent)" },
  }[d];
  return (
    <span
      className="mock-eyebrow"
      style={{ color: cfg.color, fontSize: large ? "13px" : "9.5px" }}
    >
      {cfg.label}
    </span>
  );
}
