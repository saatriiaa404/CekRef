import { describe, expect, it } from "vitest";
import { confusion, recommend, scores, thresholdRange, type SweepRow } from "@/eval/metrics";

describe("confusion", () => {
  it("treats every label other than Cocok as flagged (positive = problematic)", () => {
    expect(
      confusion([
        { truth: "problematic", label: "not_found" },
        { truth: "problematic", label: "partial" },
        { truth: "problematic", label: "match" },
        { truth: "real", label: "match" },
        { truth: "real", label: "partial" },
      ]),
    ).toEqual({ tp: 2, fn: 1, tn: 1, fp: 1 });
  });
});

describe("scores", () => {
  it("computes precision, recall, F1 and accuracy", () => {
    const s = scores({ tp: 8, fp: 2, tn: 6, fn: 4 });
    expect(s.precision).toBeCloseTo(0.8);
    expect(s.recall).toBeCloseTo(8 / 12);
    expect(s.f1).toBeCloseTo((2 * 0.8 * (8 / 12)) / (0.8 + 8 / 12));
    expect(s.accuracy).toBeCloseTo(14 / 20);
  });

  it("returns 0 instead of NaN when nothing was flagged or nothing is positive", () => {
    expect(scores({ tp: 0, fp: 0, tn: 5, fn: 0 })).toEqual({ precision: 0, recall: 0, f1: 0, accuracy: 1 });
    expect(scores({ tp: 0, fp: 0, tn: 0, fn: 0 }).accuracy).toBe(0);
  });
});

describe("thresholdRange", () => {
  it("produces clean two-decimal steps including both ends", () => {
    expect(thresholdRange(0.55, 0.9, 0.05)).toEqual([0.55, 0.6, 0.65, 0.7, 0.75, 0.8, 0.85, 0.9]);
  });
});

describe("recommend", () => {
  const row = (method: SweepRow["method"], threshold: number, f1: number, fp: number): SweepRow => ({
    method,
    threshold,
    f1,
    precision: 0,
    recall: 0,
    accuracy: 0,
    confusion: { tp: 0, fp, tn: 0, fn: 0 },
  });
  const current = { method: "jw" as const, threshold: 0.85 };

  it("picks the highest F1", () => {
    expect(recommend([row("jw", 0.85, 0.7, 1), row("jaccard", 0.6, 0.8, 9)], current)?.threshold).toBe(0.6);
  });

  it("breaks F1 ties by fewer false positives, then closeness to the current threshold, then the current method", () => {
    expect(recommend([row("jw", 0.6, 0.8, 5), row("jw", 0.7, 0.8, 3)], current)?.threshold).toBe(0.7);
    expect(recommend([row("jw", 0.6, 0.8, 3), row("jw", 0.8, 0.8, 3)], current)?.threshold).toBe(0.8);
    expect(recommend([row("jaccard", 0.85, 0.8, 3), row("jw", 0.85, 0.8, 3)], current)?.method).toBe("jw");
  });

  it("returns null for an empty sweep", () => {
    expect(recommend([], current)).toBeNull();
  });
});
