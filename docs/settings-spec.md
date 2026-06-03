# Settings Dialog — Generalized Reference Spec

A reusable specification for a three-tab application-settings modal: **Credentials**, **Routing**, **Preferences**. The dialog has no domain-specific content of its own — it renders entirely from a server-provided schema. To adapt it to a new project, the host supplies one snapshot endpoint that declares which providers, routing scopes, items, and preference fields exist; the client is project-agnostic.

This file replaces v1 (which was reverse-engineered with the original project's vocabulary). Everything project-specific has been parameterized.

---

## 0. Design Premises

1. **Single source of truth.** Every label, list, option, and default the dialog renders comes from one snapshot endpoint. The client hard-codes nothing about the host domain.
2. **Server merges, client renders.** Catalog enrichment, recommendation logic, and validation rules live behind the API. The client is a thin renderer plus a few interaction conveniences.
3. **Secret safety.** API keys are write-only. The server never returns key material; the client never displays it after save.
4. **Tolerant partial state.** A half-configured routing row must not block a save. Empty slots fall back to whatever the consuming runtime chooses.
5. **Optimistic immediacy.** Toggles, selects, and routing changes persist on every change event; there is no global Save / Apply / Cancel.
6. **One overlay, one mount.** The dialog is created once on the body, reused across opens, and torn down only when the page unloads.

---

## 1. Schema (Server → Client)

The dialog consumes one JSON document — the **settings snapshot** — at `GET <settings-base>` (default: `/api/settings`). Every field below is required unless marked optional.

```ts
type Snapshot = {
  // ───────── Credentials tab ─────────
  providers: Record<ProviderId, {
    label: string;        // display name
    key_set: boolean;     // true when the server holds a non-empty key
    key_last4: string;    // last 4 chars of the stored key, or "" when key_set is false
  }>;
  activated: ProviderId[]; // providers with a non-empty key, in display order

  // ───────── Routing tab ─────────
  flows: Record<ScopeId, ScopeValue>;
  // Where ScopeValue is one of:
  //   - keyed:   Record<ItemName, { provider: ProviderId | ""; model: ModelId | "" }>
  //   - ordered: Array<{ provider: ProviderId | ""; model: ModelId | "" }>

  // ───────── Preferences tab ─────────
  studio: Record<PrefKey, PrefValue>; // values for the preference fields

  // ───────── Meta (drives the rendering) ─────────
  meta: {
    provider_order: ProviderId[];          // canonical order on the Credentials tab

    flow_scopes: Array<{                   // declares the Routing tab's scope selector
      id: ScopeId;                         // matches a key in `flows`
      label: string;                       // displayed on the scope pill
      kind: "keyed" | "ordered";           // shape of the corresponding `flows[id]`
      items?: ItemName[];                  // required when kind === "keyed"
      hint?: string;                       // optional copy shown above the list
      max_slots?: number;                  // required when kind === "ordered" (cap on add)
      empty_hint?: string;                 // optional copy shown when ordered list is empty
    }>;

    preferences: Array<                    // declares the Preferences tab fields
      | { key: PrefKey; type: "toggle"; label: string }
      | { key: PrefKey; type: "select"; label: string; options: string[] }
    >;

    recommend?: {                          // optional "fill from preset" button
      enabled_when: "any_provider_activated" | "always";
      label: string;                       // default: "Use recommended"
      enabled_tooltip?: string;
      disabled_tooltip?: string;
    };
  };
};
```

`ProviderId`, `ScopeId`, `ItemName`, `ModelId`, `PrefKey`, `PrefValue` are all opaque strings/values from the host — the client never parses them.

The client must render in the order the server declares; it does not sort.

---

## 2. HTTP Contract

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/api/settings` | Returns the snapshot in §1 |
| `PUT` | `/api/settings` | Partial patch; returns the updated snapshot |
| `POST` | `/api/settings/recommend` | Server fills routing with a preset; returns the updated snapshot |
| `GET` | `/api/models?provider=<id>` | `{ provider, models: Model[] }` |
| `POST` | `/api/settings/test-key` | `{ provider, key? }` → `{ provider, ok: boolean, detail: string }` |

`Model` shape:

```ts
type Model = {
  id: string;          // canonical id used by the host runtime
  name?: string;       // display label; fallback to id
  ctx_k?: number;      // context window in thousands
  in?: number;         // input price per 1M tokens
  out?: number;        // output price per 1M tokens
  tool_user?: boolean; // highlights as a tool-calling model
  source?: string;     // informational only; "live" | "bundled" | etc.
};
```

### Patch rules (`PUT /api/settings`)

The server **must** honour these so the dialog's UX guarantees hold:

- `providers[p].key` **empty or omitted** ⇒ leave the existing key intact.
- `providers[p].key` **non-empty** ⇒ overwrite.
- `flows[scope][item].{provider,model}` ⇒ shallow-merged for `"keyed"` scopes; only the `provider` and `model` fields are writable.
- `flows[scope]` ⇒ when the scope is `"ordered"`, the whole array is replaced.
- `studio[key]` ⇒ overwrites; the server validates the value matches the declared type/options.
- Unknown providers, scopes, items, or preference keys are ignored (not an error).

### Test-key contract

Body: `{ provider, key }`. If `key` is empty, the server probes with the stored key. Response: `{ provider, ok, detail }`. The client renders `detail` verbatim, prefixed with `✓ ` when `ok` is true and `✗ ` when false.

Recommended `detail` strings (the client treats them as opaque; this list documents what implementations have used):

| ok | detail |
|---|---|
| true | `valid` |
| true | `valid (rate-limited right now)` |
| true | `valid (key accepted)` (when provider lacks a list endpoint) |
| false | `rejected — bad or expired key` |
| false | `rejected — invalid key` |
| false | `unexpected response (<n>)` |
| false | `could not reach <provider> (<ExceptionClass>)` |

---

## 3. Modal Shell

### Entry point

The host page provides a single trigger element with a known data attribute (default `data-tool="settings"`). The dialog script registers **one** delegated click listener at document level; no other entry points exist.

### DOM structure

```
.fk-overlay#fkSettings              ← fixed, full viewport, centered, blurred backdrop
  .fk-modal[role=dialog][aria-modal=true][aria-label=Settings]
    header.fk-modal-head            ← title + × close
    div.fk-tabs                     ← three tab buttons
    div.fk-body#fkBody              ← scrollable body
```

The overlay is created lazily on first open and reused. A second sibling element, `#fkModelFloat`, is appended to `<body>` and used as the model-picker dropdown (see §5.5) — it lives outside the modal so it is never clipped.

### Behaviour

| Behaviour | Required |
|---|---|
| Mount lazily on first open | yes |
| Locks `document.body.style.overflow = "hidden"` while open | yes |
| Restores prior overflow on close | yes |
| Closes on backdrop click (target is the overlay itself) | yes |
| Closes on the × button | yes |
| Closes on `Escape` | yes |
| Tab and scope state persist across close + reopen within the page lifetime | yes |
| Re-fetches the snapshot on every open | yes (cheap, keeps the dialog truthful) |
| Closes the floating model dropdown on close | yes |

### Module state

```ts
const S = {
  data: null as Snapshot | null,
  models: {} as Record<ProviderId, Model[]>, // lazy per-provider cache
  tab: "credentials" as "credentials" | "routing" | "preferences",
  scope: null as ScopeId | null,             // first scope in meta.flow_scopes by default
};
```

The cache `S.models[p]` is invalidated whenever a key is saved for `p` (the catalog may now expand).

### Accessibility

- `role="dialog"`, `aria-modal="true"`, `aria-label="Settings"` on the modal.
- The close button has `aria-label="Close"`.
- Status text near the test-key button uses `aria-live="polite"`.
- Tab buttons are real `<button type="button">` with `.active` denoting the current tab.

---

## 4. Tab: Credentials

### Purpose

Authenticate the app against external providers. Keys are stored server-side and never echoed to the client.

### Rendering rules

- One row per `providers[p]` in `meta.provider_order`.
- The row layout uses six grid columns plus a status line that spans the row.

### Per-row controls

| Control | Source | Notes |
|---|---|---|
| Label | `providers[p].label` | bold, fixed-width left column |
| Key input | empty | `<input type="password" autocomplete="off">` — never pre-filled |
| Placeholder (no key) | `Enter API key` | |
| Placeholder (key set) | `•••• •••• <last4>` | from `providers[p].key_last4` |
| Eye toggle | — | flips the input between `password` and `text` for this row only |
| Save button | — | gradient CTA |
| Test button | — | secondary style |
| Status badge | `providers[p].key_set` | `active` (success colour) or `—` (muted) |
| Status line | — | colour-coded test result; full-row width |

### Save semantics

- Empty input ⇒ no-op (early return). Never wipe the stored key.
- Non-empty input ⇒ `PUT /api/settings` with `{ providers: { [p]: { key: <value> } } }`.
- On success:
  1. Clear the input.
  2. Set the placeholder to `•••• saved`.
  3. Set the badge to `active`.
  4. Invalidate `S.models[p]`.
  5. Auto-trigger a Test (uses the now-stored key because the input is empty).

### Test semantics

- `POST /api/settings/test-key` with `{ provider, key }`. The body's `key` is the current input value (may be empty — server falls back to the stored key).
- While in flight: status line shows `testing…` with a muted colour.
- On response: status line shows `✓ <detail>` (success colour) or `✗ <detail>` (error colour).
- On network failure: `✗ test failed`.

### Tab hint (top of tab)

> Enter a key to activate a provider. Keys are stored locally and never shown again.

The hint is **client-provided** (it documents the dialog's own contract, not the host's content). A host project may override it via a hypothetical `meta.credentials.hint` if needed, but the default is the line above.

### Acceptance — never leak the key

After save, the input is empty. Flipping the eye toggle must reveal nothing but the empty field. There is no UI path that surfaces the just-saved key in plain text.

---

## 5. Tab: Routing

### Purpose

Choose `{provider, model}` per item across one or more scopes. The host declares the scopes; the client renders whichever it gets.

### 5.1 Scope selector

A horizontal pill row built from `meta.flow_scopes`. The current scope is highlighted. A scope is one of two kinds:

| `kind` | What it is | UI |
|---|---|---|
| `keyed` | A fixed dictionary of named items, each routed independently | A vertical list of named rows |
| `ordered` | An ordered list of slots, mutable in length | A vertical list of numbered rows with × delete; a `+ Add` button below |

If `meta.flow_scopes` has only one entry, the scope selector is still rendered (so the structure is consistent) but no toggling is possible.

The first scope in `meta.flow_scopes` is the default selection.

### 5.2 Recommend button

If `meta.recommend` is present, render a right-aligned button on the scope row with `meta.recommend.label` (default `Use recommended`).

- **Disabled** when `meta.recommend.enabled_when === "any_provider_activated"` and `activated.length === 0`.
- Tooltips switch between `enabled_tooltip` and `disabled_tooltip`.
- On click: disables itself with text `Applying…`, calls `POST /api/settings/recommend`, replaces the local snapshot with the response, fires the host hook `window.refreshRoutingDependents?.()` (so the host UI can update any chips that count routing slots), and re-renders the tab.

### 5.3 Keyed scope rendering

Three grid columns: name, provider `<select>`, model picker `<button>`.

| Element | Behaviour |
|---|---|
| Name | bold; verbatim `ItemName` |
| Provider `<select>` | first option is `Provider` (if any provider is activated) or `Add a key first` (otherwise); remaining options are the `activated` providers in display order; the current selection is `selected` |
| Provider change | `PUT /api/settings` with `{ flows: { [scope]: { [item]: { provider, model: "" } } } }` (model cleared) |
| Model `<button>` | left-aligned; label is the current model id or `Select model`; disabled when no provider chosen; opens the floating dropdown |

If the scope has a `hint`, render it above the list.

### 5.4 Ordered scope rendering

Four grid columns: index, provider `<select>`, model `<button>`, delete `×`.

- Slots are 1-indexed in the label column (`#1`, `#2`, …).
- The delete button removes the slot; the list is then PUT wholesale.
- A `+ Add <singular noun>` button sits below the list. Use `meta.flow_scopes[i].label` to derive the noun if the host wants (else `+ Add`). It is disabled when `activated.length === 0`.
- The list is capped at `max_slots`. Over-cap clicks on the add button silently no-op.
- Empty list ⇒ render `meta.flow_scopes[i].empty_hint` (when present) as a muted line.
- Every mutation (add, remove, slot edit) PUTs the entire list and then fires `window.refreshRoutingDependents?.()`.

### 5.5 Floating model dropdown

Implemented as a body-level `<div id="fkModelFloat">` so it is never clipped by the modal's `overflow: auto`.

| Behaviour | Required |
|---|---|
| Opens on model-button click; positions itself to the anchor | yes |
| Toggling the same anchor closes the dropdown | yes |
| `position: fixed`; left aligned to anchor; `width = max(anchor.width, 420px)` | yes |
| Placed below the anchor when ≥ 220px clearance, else above | yes |
| `max-height` set to the available space in the chosen direction | yes |
| Repositions on window resize while open | yes |
| Repositions on scroll **without closing**; the dropdown's own internal scroll is exempt | yes |
| Closes on outside click; clicks inside the dropdown or on any `.fk-model-btn` are exempt | yes |
| Closes when the modal closes | yes |

#### States

- **Loading** — `Loading…` (muted, small).
- **Empty** — `No models found (add a valid key, or check the bundled catalog).`
- **Populated** — list of `.fk-model-item` rows.

#### Model row

Three-column grid: name | context | price.

| Column | Source | Notes |
|---|---|---|
| Name | `m.name ?? m.id` | If `m.tool_user`, the name is rendered in the accent colour with weight 700 |
| Context | `(<m.ctx_k>k)` or empty | tabular numerals |
| Price | `$<m.in>/<m.out>` per 1M tokens; `$ —` when unknown | right-aligned, tabular numerals |

#### Selection

- Keyed scope: `PUT /api/settings` with `{ flows: { [scope]: { [item]: { provider, model } } } }`.
- Ordered scope: replace the slot at the given index in `flows[scope]` and PUT the whole array.

In both cases, close the dropdown after applying.

---

## 6. Tab: Preferences

### Rendering rules

Render one row per `meta.preferences[i]`. The row layout is:

- `type: "toggle"` → label on the left, checkbox on the right.
- `type: "select"` → label on the left, `<select>` on the right.

Options for `select` come from the entry's `options` array, not the client.

### Persistence

Every `change` event PUTs a single-key patch:

```json
{ "studio": { "<key>": <value> } }
```

There is no Save button on this tab.

---

## 7. Visual Style

These are the design tokens the dialog relies on. The host theme supplies values; the dialog only assumes the **roles** exist.

| Token | Role |
|---|---|
| `--paper` | page background of the modal |
| `--tile` | raised surface for inputs and buttons |
| `--soft` | tint for hover/active states (accent at ~10% alpha) |
| `--line` | 1px hairline border |
| `--ink` | default text |
| `--muted` | secondary text (~50%) |
| `--accent` | primary brand colour (e.g. tomato) — used for the active-tab underline, scope-pill active border, badge `active`, etc. |
| `--accent-dark` | darker accent for tool-user model names and error text |
| `--accent-2` | secondary gradient stop for CTAs |
| `--success` | success colour for `key_set` badges and `✓` status |
| `--shadow` | large soft drop-shadow for elevated surfaces |

Shape vocabulary:

- Modal radius: 18px.
- Inputs and buttons: 12px radius.
- Scope pills: 999px (fully rounded).
- Model rows in the dropdown: 8px.
- Primary CTAs (Save, Use recommended, + Add) share a gradient `accent → accent-2` with transparent border and paper-coloured text.
- Hairline borders elsewhere; no heavy strokes.
- Modal head has a faint accent gradient wash (≤ 10% alpha) — decorative.

---

## 8. Persistence (Backend Sketch)

The dialog does not dictate storage, but assumes the server's writable surface matches §1–§2. A typical implementation:

- Single JSON config file at a host-defined path; environment variable to override.
- Default values for every field the snapshot exposes; load is fault-tolerant (malformed file ⇒ `{}` deep-merged into defaults).
- Save is a deep merge with three special rules:
  1. Empty `providers[p].key` preserves the existing key.
  2. `flows[scope]` of `kind: "ordered"` is replaced wholesale.
  3. Unknown providers / scopes / items / preference keys are dropped silently.

API keys are stored in the same file (the app needs them) but the snapshot returned to the client masks them to `{key_set, key_last4}`.

---

## 9. Acceptance Criteria

A rebuild is correct iff **all** of the following hold. Each clause is independently testable.

### Modal shell

- The trigger element (default `[data-tool="settings"]`) is the only entry point.
- Background scroll is locked on open and restored on close.
- Backdrop click, × button, and Escape each close the modal.
- Tabs switch without remounting the modal; tab and scope state persist across close + reopen.
- The snapshot is fetched on every open.

### Credentials tab

- Each row's placeholder reflects `key_set` / `key_last4` exactly.
- Empty Save is a no-op; the stored key is preserved server-side.
- After a successful Save: input cleared, placeholder `•••• saved`, badge `active`, model cache for that provider invalidated, Test auto-fired.
- Eye toggle flips the input type for that row only; nothing else.
- Test status text matches the server's `detail`, prefixed with `✓ ` / `✗ `.
- Flipping the eye after Save never reveals plaintext (because the input is empty).

### Routing tab

- The scope pill row is built from `meta.flow_scopes` in declared order; the first scope is the default.
- Recommend button is gated exactly by `meta.recommend.enabled_when`.
- Keyed-scope rows render only `activated` providers in the `<select>`; the first option is `Provider` or `Add a key first` depending on `activated.length`.
- Changing the provider clears that row's model.
- Model button is disabled until a provider is chosen.
- The floating model dropdown lives on `<body>`, follows its anchor during modal scroll, and never closes on scroll.
- Ordered scopes obey `max_slots`; over-cap add clicks no-op.
- Every routing edit round-trips through the server — refresh restores identical state.
- Slot removal in an ordered scope persists immediately and invokes `refreshRoutingDependents` if defined.

### Preferences tab

- Render order matches `meta.preferences`.
- `toggle` and `select` controls fire a single-key PUT on `change`.
- Select options come from the snapshot, not the client.

### Server contract

- All five endpoints behave per §2.
- `GET /api/settings` never includes key material.
- `flows[scope]` of `kind: "ordered"` is replace-only on PUT.

---

## 10. Adapting to a Host Project

To wire this dialog into a new project:

1. **Define the snapshot.** Decide the project's `providers`, `flow_scopes`, and `preferences`. Most projects need 3–5 providers, 1–3 routing scopes, and a handful of preferences.
2. **Implement the five endpoints** in §2. Persistence shape is free; the snapshot shape is fixed.
3. **Add the trigger element** to the host UI (`<button data-tool="settings">` is the default selector).
4. **Theme tokens.** Map the host theme onto the tokens in §7.
5. **Optional hooks the dialog calls if defined:**
   - `window.refreshRoutingDependents()` — invoked after any routing change (add/remove/edit a slot, apply recommended). Use it to update host chips that depend on slot counts.
6. **Optional `meta.recommend`** — if a recommended-preset endpoint exists, declare it here and the button appears. If absent, the button does not render.
7. **Verify against §9.** If any acceptance clause fails, the rebuild is non-conforming and a host adaptation will likely break.

### What the host **must not** do

- Hard-code provider names or station names in the client — they belong in the snapshot.
- Return key material from `GET /api/settings`.
- Reject unknown fields in PUT — ignore them silently, per §2.
- Sort scopes, items, or providers; render in server order.

### What the host **may** add without breaking the spec

- Additional providers (any string id), additional scopes, additional preferences — the client renders whatever the snapshot declares.
- Additional fields on `Model` — the client ignores anything beyond §2.
- Server-side validation that rejects PUTs with malformed values (HTTP 4xx). The client surfaces these via a flash/toast — the dialog itself does not require any specific error handling beyond `fetch` rejecting on non-2xx.

---

## Appendix — Minimal Snapshot Example

For a host with two providers, one keyed routing scope of four phases, one ordered scope capped at six, and three preferences:

```json
{
  "providers": {
    "anthropic": { "label": "Anthropic", "key_set": true,  "key_last4": "abcd" },
    "openai":    { "label": "OpenAI",    "key_set": false, "key_last4": ""     }
  },
  "activated": ["anthropic"],
  "flows": {
    "phases":  { "Plan": {"provider":"anthropic","model":"x"}, "Draft": {...}, "Review": {...}, "Final": {...} },
    "variants": [ {"provider":"anthropic","model":"x"} ]
  },
  "studio": { "guardrails": true, "auto_canon": false, "verbosity": "Normal" },
  "meta": {
    "provider_order": ["anthropic", "openai"],
    "flow_scopes": [
      { "id": "phases",  "label": "Phases",  "kind": "keyed",   "items": ["Plan","Draft","Review","Final"], "hint": "One model per phase." },
      { "id": "variants","label": "Variants","kind": "ordered", "max_slots": 6, "empty_hint": "No variants set — falls back to defaults." }
    ],
    "preferences": [
      { "key": "guardrails", "type": "toggle", "label": "Guardrails" },
      { "key": "auto_canon", "type": "toggle", "label": "Auto-canon" },
      { "key": "verbosity",  "type": "select", "label": "Verbosity", "options": ["Quiet","Normal","Verbose"] }
    ],
    "recommend": {
      "enabled_when": "any_provider_activated",
      "label": "Use recommended",
      "enabled_tooltip": "Fill from the recommended preset, using only activated providers.",
      "disabled_tooltip": "Add a provider key first."
    }
  }
}
```

A correct rebuild renders the dialog for this snapshot without any project-specific code on the client.
