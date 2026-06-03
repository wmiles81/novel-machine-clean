import { describe, expect, it } from "vitest";
import { writeFile } from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { validateLedger } from "./validate";

const fixtures = path.resolve(__dirname, "__fixtures__");
const VALID = path.join(fixtures, "valid_ledger.yaml");
const MALFORMED = path.join(fixtures, "malformed_ledger.yaml");

describe("validateLedger — valid fixture", () => {
  it("has no errors", async () => {
    const { errors } = await validateLedger(VALID);
    expect(errors).toEqual([]);
  });
});

describe("validateLedger — malformed fixture", () => {
  it("flags mis-cased known_since", async () => {
    const { errors } = await validateLedger(MALFORMED);
    expect(errors.some((e) => e.includes("Scene_17"))).toBe(true);
  });

  it("flags wrong-namespace known_since", async () => {
    const { errors } = await validateLedger(MALFORMED);
    expect(errors.some((e) => e.includes("chapter-03-scene-02"))).toBe(true);
  });

  it("flags missing known_since", async () => {
    const { errors } = await validateLedger(MALFORMED);
    expect(errors.some((e) => e.includes("known_since"))).toBe(true);
  });

  it("warns on empty known_to", async () => {
    const { warnings } = await validateLedger(MALFORMED);
    expect(warnings.some((w) => w.includes("known_to"))).toBe(true);
  });

  it("enforces scene-id format on location_state keys", async () => {
    const tmp = path.join(os.tmpdir(), `bad_location_${Date.now()}.yaml`);
    await writeFile(
      tmp,
      [
        "meta: {book_title: X, generated_from: d, schema_version: '0.1'}",
        "setting: {era: e, geography: g, primary_locations: [], season_start: s}",
        "rules: []",
        "characters: {p: {physical: {eyes: dark}}}",
        "props: {}",
        "knowledge_state: []",
        "location_state: {Chapter1: {location: X, present: []}}",
        "relationship_state: {}",
        "prop_state: {}",
        "timeline: {}",
      ].join("\n")
    );
    const { errors } = await validateLedger(tmp);
    expect(
      errors.some((e) => e.includes("location_state") && e.includes("Chapter1"))
    ).toBe(true);
  });
});
