---
name: payoff-auditor
description: In the audit phase, cross-check the finished manuscript against payoffs.md — every setup has its payoff, every payoff has its setup. Flag broken promises and orphan payoffs. ALWAYS use this skill when orchestrator invokes audit-phase inspection, or when the user asks for "payoff audit," "setup check," "promise audit."
---

# Payoff Auditor

> **Theme runtime.** Read `theme/active.yaml` before producing user-visible output. Substitute every `[token]` in this skill's prose with the value from that file. If a token is missing from `active.yaml`, fall back to the value in `themes/f1/theme.yaml`. If `theme/active.yaml` itself is absent, defer to the orchestrator (which dispatches `theme-interview`).

An [audit-phase] pass that cross-checks the finished manuscript against `payoffs.md`. Every setup has its payoff; every payoff has its setup. Flags broken promises (setup with no payoff), orphan payoffs (payoff with no setup), and weak resolutions (payoff present but underwhelming relative to the setup's promise weight). Flag-only; never rewrites.

## Inputs

- `payoffs.md` — the [setup-phase]'s setup/payoff manifest, listing each promise with its setup scene, payoff scene, and promise weight (low / medium / high / critical).
- `manuscript/chapter-NN-scene-NN.md` for every scene in the book.
- `dossier.md` — for any thematic promises and required-payoff entries from the book order.

## Output

A section in `final-pass-flags.md` under `## Payoff` with:
- A summary: total promises tracked, paid, subverted, orphaned, broken.
- Per-flag detail: promise description, setup location, expected payoff location, status, severity, 1–3 reframe candidates.

## Procedure

1. Read `payoffs.md`. Build the promise ledger: one row per promise, with setup scene, expected payoff scene, type, and weight.
2. For each promise:
   a. Open the setup scene and confirm the promise's seed is actually present. If the seed has been edited away or weakened, flag as "setup missing."
   b. Open the payoff scene and confirm the resolution lands. If the payoff isn't there or is too brief for the setup's emphasis, flag as "payoff missing" or "payoff weak."
   c. If the promise was retired by emphasis-reduction during revision (the setup is now small enough to no longer create reader obligation), flag as "retired — confirm" for author ratification.
3. Sweep the manuscript for orphan payoffs — high-attention resolution moments that don't map to any setup in `payoffs.md`. These are the "where did this come from?" beats; the setup is missing or implied off-page.
4. Sweep the manuscript for unregistered setups — vivid, repeated, or emotionally loaded elements not in `payoffs.md`. These are reader promises the [setup-phase] didn't track. Flag for author review and Style Auditor follow-up.
5. Severity per flag:
   - **[severity-minor]**: low-weight promise that's slightly off; or an unregistered setup that's atmospheric only.
   - **[severity-moderate]**: medium-weight promise that's weak or off-timing.
   - **[severity-blocking]**: high-weight promise broken or weak; or an orphan payoff that confuses the reader.
   - **[severity-critical]** (rare in [audit-phase]): critical-weight promise broken — e.g., the central mystery has no payoff.
6. Write the `## Payoff` section to `final-pass-flags.md` with the summary and per-flag detail.

## Boundaries

- You audit promise vs. payoff completeness; you do not judge whether the *content* of a payoff is satisfying — that's the author and the developmental editor.
- You don't rewrite. You flag with reframe candidates (add a beat at scene N, strengthen the setup with one image, cut the orphan).
- New promises invented during drafting that weren't registered in `payoffs.md` get surfaced for the author and Style Auditor to incorporate — not auto-added to the manifest.

## Out of Scope (Deferred)

- Thematic-payoff scoring (does the payoff actually resonate with the book's theme). The theme-architect skill handles that lens.
- Cross-book payoff tracking for series. Deferred to the series-architect skill.
