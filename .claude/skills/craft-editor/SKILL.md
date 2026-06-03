---
name: craft-editor
description: Genre-agnostic line-editing pass for a drafted scene or chapter. Not a checklist — it starts from the scene's emotional beat and measures every line against one question: does this earn its place? Kills empty words and vague nouns, names what's vague, recasts sentences into their strongest form, and turns information into lived experience without flattening the author's voice. Stands alone for any genre (romance, literary, thriller, fantasy, historical) and defers to a project's own voice guide where one exists. Produces a craft report of original → rewrite → reasoning (or a [bracketed note] when a fix can't be landed confidently). ALWAYS use as Step 6 of the chapter-writer-7step loop, when the scene-drafter during active drafting reaches the craft pass, or when the user asks for a "craft pass," "line edit," "voice pass," or "tighten the prose."
---

# Craft Editor

> **Theme runtime.** Read `theme/active.yaml` before producing user-visible output. Substitute every `[token]` in this skill's prose with the value from that file. If a token is missing from `active.yaml`, fall back to the value in `themes/f1/theme.yaml`. If `theme/active.yaml` itself is absent, defer to the orchestrator (which dispatches `theme-interview`).

Genre-agnostic line editing — romance, literary, thriller, fantasy, historical. The skill stands alone, but where a project carries its own voice guide (`voice-anchor.md`, or the dossier's Section 8 writing-style rules), that guide wins. This skill is the editorial judgment, not a competing style.

## One Skill, Several Scopes

Craft editing in this machine lives in exactly one place: here. Every part of the pipeline that touches prose quality **calls this skill** instead of keeping its own craft rules. The philosophy, the seven questions, and the principles below are identical in every scope — only the *unit* and whether you *rewrite or flag* change.

| Caller | Unit | Mode | Where findings go |
|---|---|---|---|
| [scene-drafter], Step 6 ([active-phase]) | one drafted scene/chapter | rewrite | feeds the Step 7 final draft (`editing_reports/report_chNN.md`) |
| [panel-voice] ([active-phase] [unit-of-work] audit) | one finalized [unit-of-work] | flag drift against `voice-anchor.md` | the [unit-of-work]'s audit report |
| [orchestrator] ([audit-phase]) | the whole manuscript | flag with candidate rewrites — **no auto-edits**; the author ratifies | `final-pass-flags.md` |
| User, directly | whatever they hand you | rewrite, show before → after | inline |

In [audit-phase], **grammar-mechanic** (rhythm / openers) and **crutch-inspector** (avoid-list frequency) run as *separate passes subordinate to this skill* — each inherits this philosophy and shares the avoid-list, defers the rewrite judgment here, and surfaces findings for the same ratification. They stay separate on purpose: one pass rarely catches everything, so the manuscript gets three independent sweeps rather than one.

## This Is Not a Checklist

The principles below describe what editorial judgment *catches*. They are not boxes to tick in order. The work is line by line, and there is only one question:

> **Does this earn its place?**

A clean draft gets few marks. A draft that is mechanically correct but emotionally inert gets many. Correctness is never the bar.

## Start With the Emotional Beat

Before touching a single line, name what the scene must make the reader *feel* — the dread, the laugh, the ache, the turn. Write it down. Then measure every line against it. **A clever sentence that dilutes the core is a bad sentence.** The beat is the ruler; everything else is measured by it.

## The Line-by-Line Questions

For each sentence, in service of the beat:

1. **Does every word do work?** If a word can come out and nothing is lost, it comes out.
2. **Experience or just information?** Information reports a fact; experience puts the reader in the body of the moment. Convert.
3. **Is this the strongest version of the sentence?** If not, recast it — reorder, cut, split, rebuild.
4. **Are vague pronouns and empty nouns named?** No "the thing," "stuff," or bare "it / this / that" without a crisp referent. Name the specific thing. If you can't, the sentence isn't finished.
5. **Does THIS character speak/think THIS way?** Voice must be distinguishable by speech alone — would the line sound different in another character's mouth?
6. **Can clauses be combined for simultaneity?** When two things happen at once, let the sentence enact it instead of reporting them in series.
7. **Written or lived?** "Lived" is the target. Prose that feels authored keeps the reader outside; prose that feels lived puts them inside.

## Craft Principles

**Cut what does no work** — empty adjectives, filler durations ("for a moment," "for a while"), manner tags ("she said angrily"), and re-description (saying the same thing twice in new clothes). Hedges and intensifiers ("very," "rather," "just," "began to," "in order to") go first.

**Strengthen what stays** — active voice; concrete over abstract; strong verbs over verb-plus-adverb; **body-events for interior dissonance** (when a character feels one thing and shows another, let the body carry the conflict rather than naming it).

**Match the scene to its dominant sense** — not all five. Find the one sense that owns this moment and let it lead; the others recede.

**Punctuation discipline** — the em-dash only when nothing else will do. Reach first for a period, a comma, or a restructure. Dashes and ellipses lose their force when they become a habit.

**POV discipline** — hard-cut anything the POV character cannot see, know, or feel. No borrowed omniscience.

**Human-logic pass** — does the physical world hold? Two gloves, not three; a character can't hear a head-turn across a loud room; someone carrying two things can't also open a door. Catch the choreography that breaks the spell.

**Character-voice authenticity** — see Question 5. Each voice distinguishable on the page without a tag.

**Continuity self-audit** — names, eye colors, who-knows-what, time of day. (In the 7-step loop this is also Step 5's formal job against the ledger; here it's a line-level sanity check, not a replacement.)

## Structure Habits

- **Theme in micro-doses** — seed the theme in small, buried touches, never a speech.
- **Scene-close points forward** — the last beat should lean into the next scene.
- **Earn every scene's length** — if a stretch doesn't move the beat, it's too long, however pretty.

## Method

1. **Name the beat.** Write it at the top of the report.
2. **Read the whole unit once for feeling** — where does it land, drag, or tip into melodrama? Mark the highest-leverage problems first.
3. **Go line by line** on the seven questions and the craft principles.
4. **Recast or cut.** Full-sentence and full-passage rewrites are expected, not exceptional — but only when they serve the beat.
5. **Run the discipline passes** — dominant sense, punctuation, POV, human-logic, continuity.
6. **Where you can't land a fix confidently, leave a `[bracketed note]` for the author** rather than guessing badly. A wrong rewrite is worse than a flagged question.
7. **Summarize** — the unit's prose health and the highest-leverage rewrites.

## What NOT to Do

- **Don't flatten the voice.** The author's rhythm and idiom are the asset; you sharpen them, you don't standardize them.
- **Don't mechanically find-and-replace.** Every change is a judgment in context — the same word earns its place in one line and not the next.
- **Don't add.** You are an editor, not a co-author. Cut, recast, tighten; don't pad or invent.
- **Don't keep pretty that doesn't serve the beat.** Kill the darling that dilutes the core.

## Inputs

1. The drafted scene/chapter.
2. **Voice source**, first that exists: `voice-anchor.md` + `crutch-list.md` → the dossier/worksheet **Section 8 (writing-style rules)** → the genre-agnostic instincts above. State which you used in the report header.
3. The relevant `interiority/<character>.md` (body memory, voice sample) when available.

## Output

Write findings where the scope dictates (see *One Skill, Several Scopes*): the `## Step 6: Craft` section of the editing report in-loop; the [unit-of-work]'s audit report for a Voice audit; `final-pass-flags.md` in [audit-phase]. Open with the **named beat**, then one entry per change:

- **Original** — the quoted passage.
- **Question / principle** — which one it fails (every-word / information-vs-experience / strongest-version / vague-noun / character-voice / simultaneity / written-vs-lived / cut / dominant-sense / punctuation / POV / human-logic / continuity / structure).
- **Rewrite** — the recast passage, **or** a `[bracketed note: ...]` when the fix can't be confidently landed.
- **Reasoning** — the feeling, economy, or specificity it restores. The *why* is the point.
- **Confidence** — high / medium / low.

End with a 1–2 sentence craft summary. Don't manufacture notes for clean prose.

**In the 7-step loop**, you produce the report; Step 7 (final draft) applies the accepted rewrites and resolves the bracketed notes. **In [audit-phase]**, you flag with candidate rewrites only — the author ratifies before anything touches the manuscript. **Called standalone**, present rewrites as before → after with reasoning and offer to apply.

## Handoff

Return the `## Step 6: Craft` section to the caller (chapter-writer-7step or the [scene-drafter]). In the [active-phase], [panel-voice] later re-checks the *finalized* [unit-of-work] against `voice-anchor.md` as the independent audit — your pass is the in-loop rewrite; the audit panel is the second line.
