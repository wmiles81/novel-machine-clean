import { describe, expect, it } from "vitest";
import path from "node:path";
import { sceneIndex, queryKnownFacts } from "./query";

const fixtures = path.resolve(__dirname, "__fixtures__");
const VALID = path.join(fixtures, "valid_ledger.yaml");
const MALFORMED = path.join(fixtures, "malformed_ledger.yaml");

describe("sceneIndex", () => {
  it("returns integer for well-formed ids", () => {
    expect(sceneIndex("scene_17")).toBe(17);
  });
  it("handles scene_0", () => {
    expect(sceneIndex("scene_0")).toBe(0);
  });
  it("rejects mis-cased ids", () => {
    expect(() => sceneIndex("Scene_17")).toThrow();
  });
  it("rejects wrong-namespace ids", () => {
    expect(() => sceneIndex("chapter-03-scene-02")).toThrow();
  });
  it("rejects non-string input", () => {
    expect(() => sceneIndex(null as unknown)).toThrow();
  });
});

describe("queryKnownFacts", () => {
  it("returns a fact at or after its known_since", async () => {
    const known = await queryKnownFacts({
      ledgerPath: VALID,
      character: "elizabeth_bennet",
      currentScene: "scene_17",
    });
    expect(known).toContain("Darcy proposed at Hunsford");
  });

  it("hides a fact before its known_since", async () => {
    const known = await queryKnownFacts({
      ledgerPath: VALID,
      character: "elizabeth_bennet",
      currentScene: "scene_10",
    });
    expect(known).not.toContain("Darcy proposed at Hunsford");
  });

  it("hides facts for characters not in known_to", async () => {
    const known = await queryKnownFacts({
      ledgerPath: VALID,
      character: "fitzwilliam_darcy",
      currentScene: "scene_30",
    });
    expect(known).not.toContain("Wickham eloped with Lydia");
  });

  it("does not leak entries with malformed known_since (regression)", async () => {
    // The Python v1 returned -1 for malformed ids, which leaked every
    // malformed entry as 'known from the start.' This port skips silently.
    const known = await queryKnownFacts({
      ledgerPath: MALFORMED,
      character: "elizabeth_bennet",
      currentScene: "scene_01",
    });
    expect(known).toEqual([]);
  });

  it("throws on malformed currentScene", async () => {
    await expect(
      queryKnownFacts({
        ledgerPath: VALID,
        character: "elizabeth_bennet",
        currentScene: "Scene_17",
      })
    ).rejects.toThrow();
  });
});
