import { describe, expect, it } from "vitest";
import type { Prediction } from "@/eval/evaluate";
import { scores, type SweepRow } from "@/eval/metrics";
import { renderReport, type ReportInput } from "@/eval/report";

const row = (method: SweepRow["method"], threshold: number, c: SweepRow["confusion"]): SweepRow => ({
  method,
  threshold,
  confusion: c,
  ...scores(c),
});

const prediction = (code: string, truth: Prediction["truth"], label: Prediction["label"], correct: boolean): Prediction => ({
  code,
  source: code,
  truth,
  label,
  score: 0.42,
  reasons: ["Kandidat | terdekat kurang mirip."],
  correct,
});

const rows = [row("jw", 0.85, { tp: 50, fp: 25, tn: 29, fn: 7 }), row("jw", 0.7, { tp: 52, fp: 20, tn: 34, fn: 5 })];

const input = (overrides: Partial<ReportInput> = {}): ReportInput => ({
  date: "2026-12-08",
  demoMode: false,
  totals: { all: 111, real: 54, problematic: 57 },
  unavailable: [],
  cacheHits: 111,
  lookupMsPerEntry: 12.5,
  judgeMsPerEntry: { jw: 0.21, jaccard: 0.18 },
  current: { method: "jw", threshold: 0.85, partial: 0.6 },
  rows,
  partialRows: [
    { partial: 0.6, real: { match: 25, partial: 19, not_found: 10 }, problematic: { match: 0, partial: 32, not_found: 25 } },
    { partial: 0.7, real: { match: 25, partial: 5, not_found: 24 }, problematic: { match: 0, partial: 6, not_found: 51 } },
  ],
  recommended: rows[1],
  currentPredictions: [prediction("P26", "real", "not_found", false), prediction("C08", "problematic", "not_found", true)],
  recommendedPredictions: [prediction("P26", "real", "not_found", false)],
  ...overrides,
});

describe("renderReport", () => {
  it("marks the current setting and the recommendation in the sweep table", () => {
    const md = renderReport(input());
    expect(md).toContain("| Jaro-Winkler | 0.85 |");
    expect(md).toMatch(/\| Jaro-Winkler \| 0\.85 \|.*config sekarang \|/);
    expect(md).toMatch(/\| Jaro-Winkler \| 0\.70 \|.*\*\*rekomendasi\*\* \|/);
    expect(md).toContain("F1 0.758 → 0.806, FP 25 → 20, FN 7 → 5");
    expect(md).toContain("**Config tidak diubah oleh skrip ini.**");
  });

  it("lists wrong predictions with escaped table cells", () => {
    const md = renderReport(input());
    expect(md).toContain("| P26 | real | Tidak Ditemukan di Database | 42% | Kandidat \\| terdekat kurang mirip. |");
    expect(md).not.toContain("| C08 | problematic |");
  });

  it("shows how the partial threshold splits flagged entries", () => {
    const md = renderReport(input());
    expect(md).toContain("| 0.60 | 19 | 10 | 32 | 25 | config sekarang |");
    expect(md).toContain("| 0.70 | 5 | 24 | 6 | 51 |  |");
    expect(renderReport(input({ partialRows: [] }))).not.toContain("### Ambang Cocok Sebagian");
  });

  it("says so when the current setting is already the best", () => {
    const md = renderReport(input({ recommended: rows[0], recommendedPredictions: null }));
    expect(md).toContain("Config sekarang sudah merupakan kombinasi terbaik");
  });

  it("names entries left out because Crossref could not be asked", () => {
    const md = renderReport(input({ unavailable: ["C10", "P03"] }));
    expect(md).toContain("**tidak dihitung**: C10, P03.");
  });
});
