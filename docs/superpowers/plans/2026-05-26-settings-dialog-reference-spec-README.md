# Settings Dialog — Administrator Guide

This is the operator's manual for the application's Settings dialog. Read this if you are the person responsible for keeping the app keyed, routed, and configured — not for rebuilding the dialog (see the spec `_v2.md` for that).

It explains, in order: how to open the dialog, what each of its three tabs does, what every control means, what happens behind the scenes, and how to recover when something looks wrong.

---

## At a glance

The dialog is the application's **only** configuration surface. Three tabs:

| Tab | What it controls |
|---|---|
| **Credentials** | API keys for the AI providers the app can talk to |
| **Routing** | Which model the app uses for each phase, station, or variant slot |
| **Preferences** | Application-wide toggles and selectors (guardrails, output policy, etc.) |

Nothing else in the app exposes any of this. There is no per-project override, no CLI flag, no environment variable for routing. The settings file on disk is the source of truth; this dialog is the editor.

---

## Opening and closing

- **Open:** click the gear icon in the left sidebar. The icon is always available, regardless of which project is loaded.
- **Close:** click the `×` in the top-right corner of the dialog, click the dimmed background outside the modal, or press `Escape`. All three are equivalent.
- **Page scroll is locked** while the dialog is open and restored as soon as it closes. If the page underneath remains "stuck," that means a script crashed mid-render — reload the page; nothing was lost.

The dialog re-reads the settings file every time you open it. So opening the dialog twice in a row will show the latest state, even if you edited the file by hand between opens.

---

## Tab 1: Credentials

### What you do here

You enter and validate API keys for each AI provider. A provider with a key is **activated**; one without a key is dormant. The Routing tab only lets you assign work to activated providers.

### What you see for each provider

A single row per provider. From left to right:

1. **Provider label.** The provider's display name.
2. **Key input.** Type your API key here. It is always blank when the dialog opens — the saved key is never shown back to you.
3. **Eye (👁) button.** Toggle between hidden and visible input *for the value you just typed only*. It will never reveal a saved key (because the input is empty after save).
4. **Save button.** Stores whatever you typed. Empty input is a no-op (so accidentally clicking Save will not wipe an existing key).
5. **Test button.** Sends a small authenticated probe to the provider and reports the result.
6. **Status badge.** `active` (green) if a key is stored for this provider, `—` (grey dash) if not.
7. **Status line.** Result of the most recent Test, colour-coded.

### Placeholder text — what it tells you

| Placeholder | Meaning |
|---|---|
| `Enter API key` | No key is stored for this provider |
| `•••• •••• <last4>` | A key is stored; the last four characters are shown for identification |
| `•••• saved` | You just saved a key in this session |

### Saving a key

1. Type or paste the key.
2. Click **Save**.
3. The input clears, the placeholder becomes `•••• saved`, the badge flips to `active`, and a Test fires automatically. You should see `✓ valid` within a second or two.

If the auto-test fails (`✗ rejected — bad or expired key`), the key was saved but it does not work. Re-enter the correct key and Save again. The app will keep failing to use this provider until you do.

### Testing a key

You can Test at any time, with or without a value in the input.

- **Input empty** → the server tests the **stored** key. Use this to check whether a previously-saved key still works (e.g. after a billing change or revocation).
- **Input filled** → the server tests the **typed** value without saving it. Use this to verify a new key before committing.

#### Possible Test outcomes

| Status line | What it means | What to do |
|---|---|---|
| `testing…` | Probe in flight | Wait. It should resolve in <10s. |
| `✓ valid` | The key works. | Nothing. |
| `✓ valid (rate-limited right now)` | The key works but the provider returned 429. | Nothing — the key is good. The rate-limit is transient. |
| `✓ valid (key accepted)` | The provider has no list endpoint; auth succeeded against a minimal request. | Nothing. |
| `✗ rejected — bad or expired key` | The provider returned 401/403. | Verify the key, regenerate it if needed, save again. |
| `✗ rejected — invalid key` | Provider explicitly refused the key (e.g. Google `API_KEY_INVALID`). | Same as above. |
| `✗ unexpected response (NNN)` | The probe got an HTTP status the app could not classify. | Check whether the provider is having an outage; retry. If persistent, capture the status code and file an issue. |
| `✗ could not reach <provider> (<Exception>)` | Network failure before the provider responded. | Check connectivity, proxy/firewall, DNS. |
| `✗ test failed` | Client-side failure (the call itself errored). | Reload the page; check the browser console. |

### Where keys are stored

Keys live in a single JSON file on the local machine. The default path is `~/.fiction_kitchen/settings.json`; the environment variable `FICTION_KITCHEN_CONFIG` overrides it. The file is git-ignored.

**The file contains the keys in plaintext** — they have to, because the app needs them to call the providers. Treat the file like an `.ssh/id_rsa`: do not commit it, do not paste it into chat, do not sync it through anything that snapshots cleartext.

The only thing returned to the browser is the boolean `key_set` and the last four characters (`key_last4`) so the UI can show `•••• •••• abcd`.

### Rotating a key

1. Generate the new key in the provider's console.
2. Open Settings → Credentials.
3. Type the new key into the row.
4. Click **Save**. (This overwrites the old key.)
5. Confirm the auto-test reports `✓ valid`.

There is **no explicit "delete key" button**. If you need to deactivate a provider, the supported workflow is:

1. Generate a deliberately-broken key in the provider's console, or
2. Edit the JSON file directly and set the `key` to `""`, then reload the page.

The dialog will not wipe a key by saving an empty value — that behaviour is deliberate and protects against accidental deletion.

### Where the keys go from here

A provider is **activated** the moment it has a stored key. The Activated set is visible in two places:

- The Routing tab's provider dropdowns list activated providers only.
- The "Use recommended" button on the Routing tab is enabled iff at least one provider is activated.

If you save a key and the Routing tab still won't let you pick that provider, reload the page — a render glitch can hold a stale activation list.

---

## Tab 2: Routing

### What you do here

You assign `(provider, model)` pairs to the work the app does. The app's runtime calls "the right model for the job" — but **what counts as right is whatever you set here.** A blank row means "fall back to the runtime default."

### The scope selector

At the top of the tab is a pill row that switches what you are configuring. The project may declare any combination of scopes; the dialog renders only those the server tells it about. In the original project these are:

| Scope | What it routes | Shape |
|---|---|---|
| **Workflow** | One row per macro phase (e.g. Mise / Fire / Taste / Canonize) | Fixed list of named rows |
| **Stations** | One row per processing station (the per-stage worker pool) | Fixed list of named rows |
| **Variants** | An ordered list of `(provider, model)` slots for the parallel-draft "bake-off" | Numbered list with add/remove |

Click a pill to switch scopes. Your settings are saved per scope; switching does not lose work.

### The "Use recommended" button

Right-aligned on the scope row. One click fills **every** routing slot in **every** scope (workflow, stations, *and* variants) with a sensible default that respects which providers you have keyed.

- Disabled until at least one provider is activated.
- Tooltips spell out both states ("Add a provider key first" vs. the active explanation).
- Clicking shows `Applying…`, sends the request, and re-renders when the response comes back.

Use this when:

- You just keyed your first provider and want everything wired up immediately.
- You added a new provider key and want the preset re-resolved (it will prefer the better-positioned model if you just added one).
- You want a known-good baseline before tweaking a few rows by hand.

It is destructive in the sense that it overwrites every row — but the rows it overwrites are all model choices, and you can change them back individually. Keys are untouched.

### Workflow and Stations scopes (fixed lists)

Each row has three controls:

1. **Name** — the phase or station the row routes. You cannot rename it from the dialog.
2. **Provider `<select>`** — choose from your activated providers. The dropdown's first option is either `Provider` (if you have activated providers) or `Add a key first` (if you don't). Changing the provider clears the model on that row, because the previous model is provider-specific.
3. **Model button** — opens the model picker for the chosen provider. Disabled until a provider is chosen. Shows the current model id, or `Select model` when blank.

A blank row (provider empty or model empty) is **legal**. At run time the app will fall back to its default behaviour for that step. This is intentional: half-configured routing must not block work.

### Variants scope (ordered list)

This is the parallel-draft slot list. The runtime fires one draft per slot, each on its own model, in parallel.

Per slot, you control: provider, model, and slot index (implicit in position). Plus a delete button per slot.

- The `+ Add variant` button appends a new empty slot. It is disabled until at least one provider is activated.
- The list is **capped at 6 slots**. Clicking add a seventh time is silently ignored.
- Empty list → the runtime falls back to a default trio (e.g. Opus / Sonnet / Haiku in the original project).
- The list is **ordered**. The leftmost slot draws first; downstream features (kitbash, scorecard) preserve that order.

Every edit to a variant slot persists immediately. The app's chip that shows "Fire ×N" reflects the new count as soon as you change it.

### The model picker

Click any **model button** and a floating dropdown anchored to that button appears. It:

- Lists models for the chosen provider, with name, context window, and price-per-1M-tokens.
- Highlights tool-capable models in the accent colour.
- Stays open while you scroll the modal — it follows the button.
- Closes when you click outside it, click the same button again, or close the dialog.

If you see `Loading…` for more than a few seconds, the model catalog request is slow — usually because the provider's list endpoint is slow or you have no key for that provider (so the dialog falls back to the bundled catalog). If you see `No models found`, the bundled catalog is empty for that provider; save a valid key and retry.

### Model row anatomy

```
Claude Opus 4.7              (200k)         $15/75
[ name in accent if tool ]   [ context ]    [ in/out price per 1M tokens ]
```

- A missing context value shows nothing (no `0k`).
- A missing price shows `$ —`.
- Tool-capable models are bolded in the accent colour for visibility.

### Saving routing changes

There is **no Save button on this tab**. Every change — provider swap, model pick, slot add, slot delete, recommend-fill — is saved as soon as you make it, and the dialog re-renders from the server's response. If you close the dialog without changing anything, no save was needed.

---

## Tab 3: Preferences

### What you do here

App-wide toggles and selectors. There is no "this project only" scope — preferences are global.

### Controls (in the original project)

| Field | Type | Default | What it does |
|---|---|---|---|
| **POV guardrails** | Toggle | On | Enforces point-of-view consistency at draft time. Turn off to allow free-roaming POV (rarely useful — usually a bug indicator). |
| **Auto-canon** | Toggle | Off | When on, accepted drafts are automatically promoted to the project's canon without explicit confirmation. Off is safer. |
| **Version output** | Select: `Always` / `On accept` / `Manual` | `Always` | Controls when the runtime writes a new versioned output file. `Always` matches the project's house rule that no file is ever overwritten. |

A new project may declare its own preferences; the dialog renders whatever the server says.

### How saves work

Every change writes immediately. There is no Save button. If you toggle a checkbox and your network is slow, the dialog stays usable but the change is still in flight until you see the next render reflect it.

---

## What is stored where

| Setting | Storage |
|---|---|
| Provider API keys | `<config>/settings.json` → `providers.<id>.key` (plaintext) |
| Routing (workflow + stations) | `<config>/settings.json` → `flows.workflow` / `flows.stations` |
| Variant slots | `<config>/settings.json` → `flows.variants` (ordered array) |
| Preferences | `<config>/settings.json` → `studio.*` |

Default `<config>` is `~/.fiction_kitchen/settings.json`. Override with the environment variable `FICTION_KITCHEN_CONFIG=/some/path/settings.json` before launching the server.

The file is created on first save. A missing file means nothing has been saved yet — the dialog shows the in-memory defaults.

### Editing the file directly

You can hand-edit the JSON file if the dialog won't do what you need (e.g. to delete a key without saving an empty replacement, or to bulk-change a setting). Rules:

- The file must be valid JSON; malformed files are silently treated as `{}` at load time, which **wipes routing and preferences back to defaults but leaves keys intact**.
- After hand-editing, **reload the page or restart the server** so the in-memory state matches the file.
- Schema changes between app versions may add fields; the load is a deep merge into defaults, so old files stay compatible. New defaults appear automatically.

### Backups and migration

Treat `settings.json` like a 1KB secrets file:

- **Back it up.** A lost file means re-entering every key and re-doing every routing pick. The dialog will not warn you before you lose it.
- **Don't commit it.** It is git-ignored by default; do not add an exception.
- **Don't sync it** through anything that records cleartext history (cloud notes apps, screenshot snippets, chat).
- **To move to a new machine,** copy the file directly. There is no export/import UI.

---

## Troubleshooting

### "I saved a key but Test still says rejected."

The save succeeded — the key is in the file — but the provider does not recognise it. Causes, in order of likelihood:

1. Typo/whitespace. Open the file and look at the last 4 characters; compare to the provider console.
2. The key was revoked or expired. Generate a new one and Save again.
3. The provider's account has no quota / billing is paused. The probe returns 401/403 in this case; provider dashboards usually explain.

### "I saved a key but the Routing tab still says 'Add a key first.'"

A render glitch. Close and reopen the dialog. If the issue persists, reload the page; the snapshot is refetched on every page load. If still broken, inspect `settings.json` directly — `providers.<id>.key` must be a non-empty string.

### "Use recommended is greyed out and I have a key."

Either no key is actually stored (re-Save and watch the badge flip to `active`), or the snapshot the dialog has loaded is stale. Reload the page.

### "The model dropdown shows 'No models found.'"

For most providers this means the live list endpoint failed *and* no bundled catalog is available. Either:

- Save a valid key for that provider (some catalogs require auth), or
- Check `resources/models.json` for the project — the bundled catalog may be empty for that provider.

### "The dialog froze."

The most common cause is a network failure during PUT — the dialog issues the request optimistically and re-renders on the response, so a slow response feels like a freeze. Wait 10–15 seconds. If still unresponsive, reload the page; the in-flight write is either committed server-side or lost. Compare what you typed last with the file on disk to decide.

### "I want to undo the last Recommended fill."

The recommend action overwrites every routing slot and does not maintain history. Either:

- Edit individual rows back to what you want, or
- Restore `settings.json` from your last backup, then reload the page.

### "Keys leaked into a screenshot / commit / log."

Rotate immediately:

1. Revoke the key in the provider's console.
2. Generate a new one.
3. Save the new one in the dialog. Confirm `✓ valid`.

The dialog itself never displays the key in plaintext after save, but the input shows it as you type, and most clipboards keep the value briefly — so paste-and-Save quickly, then verify the input clears.

---

## Routine maintenance

- **Monthly:** open the dialog and Test each activated provider. Catches expired keys before they cause a failed run.
- **On provider price/model changes:** the bundled catalog is read-only; the dialog defers to live data when a key is present. If a model rename breaks an existing row, the row's button shows the *old* model id (because that's what's in the file). Re-pick from the dropdown to refresh.
- **After upgrading the app:** open the dialog once. Any newly-introduced preferences appear with their declared defaults; no migration is required.
- **Before sharing a project:** clear the `key` fields in `settings.json` (or work from a fresh config path) so the project's collaborators authenticate with their own keys.

---

## Quick reference

| Task | Where | Notes |
|---|---|---|
| Add a provider key | Credentials tab → Save | Auto-tests after save |
| Check a saved key still works | Credentials tab → Test with empty input | Tests the stored key |
| Verify a new key before saving | Credentials tab → type, Test | Does not save |
| Rotate a key | Credentials tab → type new, Save | Old key overwritten |
| Delete a key | Edit `settings.json` directly | No UI for delete |
| Wire everything up sensibly | Routing tab → Use recommended | Overwrites all routing rows |
| Set one phase's model | Routing tab → Workflow → pick provider, then model | Saves on every change |
| Add a parallel draft model | Routing tab → Variants → + Add variant | Capped at 6 |
| Change a global behaviour | Preferences tab | Saves on every change |
| Move config to a new path | Set `FICTION_KITCHEN_CONFIG` env var | Restart server |
| Back up | Copy `settings.json` to safe storage | Treat as secret |

---

## What the dialog does **not** do

It is worth being explicit about the omissions, since each is a frequent ask:

- **No undo.** Every change persists immediately and there is no history.
- **No per-project routing.** Routing is global. Different projects on the same machine share the same routing.
- **No key import/export.** Copy the JSON file by hand to move between machines.
- **No usage/cost dashboard.** Cost figures shown in the model picker are catalog prices, not metered spend.
- **No "delete key" button.** Deliberate, to avoid accidental destruction.
- **No "test all providers" button.** Test rows one at a time.
- **No save/cancel/apply lifecycle.** Everything is autosave. Close the dialog whenever — your work is already on disk.

If any of these become a real operational pain point, file an issue rather than working around them by hand-editing files in production.
