// The demo scenario (demo/skenario.txt) must run fully offline from demo/crossref-cache.json,
// with the labels the presentation in demo/README.md relies on.
// Re-record with `npm run demo:record` if the scenario changes.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { checkReferences } from "@/engine/check";
import type { CheckResult } from "@/engine/types";
import { createCrossrefClient } from "@/lib/crossref";
import { parseRecording } from "@/lib/crossref-recording";
import { createMemoryCache } from "@/lib/memory-cache";

const DEMO = join(__dirname, "../../demo");
const scenario = readFileSync(join(DEMO, "skenario.txt"), "utf8");
const recording = parseRecording(readFileSync(join(DEMO, "crossref-cache.json"), "utf8"));

async function runDemo(): Promise<CheckResult[]> {
  // Same setting as DEMO_MODE=true: cache only, a missing recording shows up as a "Mode demo" reason.
  const crossref = createCrossrefClient({ cache: createMemoryCache(recording), demoMode: true });
  return checkReferences(scenario, { crossref });
}

describe("demo scenario", () => {
  it("answers every entry from the recording, without the network", async () => {
    const results = await runDemo();
    expect(results).toHaveLength(8);
    for (const result of results) {
      expect(result.fromCache).toBe(true);
      expect(result.reasons.join(" ")).not.toContain("Mode demo");
    }
  });

  it("shows all three labels in the order the presentation follows", async () => {
    const labels = (await runDemo()).map((r) => r.label);
    expect(labels).toEqual(["match", "match", "partial", "not_found", "not_found", "not_found", "partial", "not_found"]);
  });

  it("finds the real DOI of entry 8 pointing to a different article", async () => {
    const entry8 = (await runDemo())[7];
    expect(entry8.lookup).toBe("doi");
    expect(entry8.best?.doi).toBe("10.29207/resti.v5i4.3210");
    expect(entry8.best?.title).toMatch(/Lovebird/);
  });

  it("never uses the word 'palsu'", async () => {
    const all = (await runDemo()).flatMap((r) => r.reasons).join(" ").toLowerCase();
    expect(all).not.toContain("palsu");
  });
});
