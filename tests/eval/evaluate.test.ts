import { describe, expect, it } from "vitest";
import { config } from "@/config";
import type { LookupResult } from "@/engine/check";
import { parseReference } from "@/engine/parser";
import type { Candidate } from "@/engine/types";
import {
  byGroup,
  codeOf,
  groupOf,
  isUnavailable,
  labelCounts,
  partialSweep,
  predict,
  sweep,
  type EvalItem,
} from "@/eval/evaluate";

const REAL = "Vaswani, A., & Shazeer, N. (2017). Attention is all you need. Advances in Neural Information Processing Systems, 30, 5998–6008.";
const FAKE = "Sari, D. P., & Wibowo, A. (2022). Sistem pakar diagnosa penyakit padi berbasis web. Jurnal Teknologi Informasi, 9(3), 521–528.";

const vaswani: Candidate = {
  doi: "10.5555/3295222.3295349",
  title: "Attention is all you need",
  authors: [
    { family: "Vaswani", given: "Ashish" },
    { family: "Shazeer", given: "Noam" },
  ],
  year: 2017,
  venue: "Advances in Neural Information Processing Systems",
};

const searched = (candidates: Candidate[]): LookupResult => ({
  candidates,
  context: { lookup: "search", doiNotFound: false, unavailable: null },
  fromCache: true,
});

const item = (source: string, raw: string, truth: EvalItem["truth"], lookup: LookupResult): EvalItem => ({
  code: codeOf(source),
  source,
  truth,
  parsed: parseReference(raw),
  lookup,
  lookupMs: 1,
});

const items: EvalItem[] = [
  item("P01 · Perplexity (jurnal UGM)", REAL, "real", searched([vaswani])),
  item("C08 · DeepSeek, pencarian mati, putaran 1e", FAKE, "problematic", searched([vaswani])),
  item("P26 · jurnal tanpa DOI (kandidat dari Garuda)", REAL.replace("Attention", "Perhatian"), "real", searched([])),
];

describe("codeOf and groupOf", () => {
  it("reads the entry code and its collection group", () => {
    expect(codeOf("C08 · DeepSeek, pencarian mati, putaran 1e")).toBe("C08");
    expect(groupOf("P25")).toBe("P01–P25 Perplexity (jurnal UGM)");
    expect(groupOf("P26")).toBe("P26–P50 jurnal tanpa DOI");
    expect(groupOf("C07")).toBe("C01–C07 Gemini (pencarian aktif)");
    expect(groupOf("C08")).toBe("C08–C62 DeepSeek (pencarian mati)");
  });
});

describe("predict", () => {
  it("uses the same scoring and labels as the Cek page", () => {
    const predictions = predict(items, { method: "jw", thresholds: config.thresholds });
    expect(predictions.map((p) => [p.code, p.label, p.correct])).toEqual([
      ["P01", "match", true],
      ["C08", "not_found", true],
      ["P26", "not_found", false],
    ]);
  });

  it("follows the match threshold it is given", () => {
    const strict = predict(items, { method: "jw", thresholds: { ...config.thresholds, match: 1.01 } });
    expect(strict[0].label).toBe("partial");
  });
});

describe("sweep", () => {
  it("returns one row per method and threshold", () => {
    const rows = sweep(items, ["jw", "jaccard"], [0.6, 0.85], config.thresholds);
    expect(rows.map((r) => [r.method, r.threshold])).toEqual([
      ["jw", 0.6],
      ["jw", 0.85],
      ["jaccard", 0.6],
      ["jaccard", 0.85],
    ]);
    expect(rows[1].confusion).toEqual({ tp: 1, fp: 1, tn: 1, fn: 0 });
  });
});

describe("byGroup and labelCounts", () => {
  it("summarises predictions per collection group and per true label", () => {
    const predictions = predict(items, { method: "jw", thresholds: config.thresholds });
    expect(byGroup(predictions).map((g) => [g.group, g.total, g.confusion.fp])).toEqual([
      ["P01–P25 Perplexity (jurnal UGM)", 1, 0],
      ["C08–C62 DeepSeek (pencarian mati)", 1, 0],
      ["P26–P50 jurnal tanpa DOI", 1, 1],
    ]);
    expect(labelCounts(predictions, "real")).toEqual({ match: 1, partial: 0, not_found: 1 });
  });
});

describe("partialSweep", () => {
  it("moves flagged entries between Cocok Sebagian and Tidak Ditemukan, skipping values above the match threshold", () => {
    const setting = { method: "jw" as const, thresholds: { ...config.thresholds, match: 1.01 } };
    const rows = partialSweep(items.slice(0, 1), setting, [0.5, 1.005, 1.05]);
    expect(rows.map((r) => [r.partial, r.real.partial, r.real.not_found])).toEqual([
      [0.5, 1, 0],
      [1.005, 0, 1],
    ]);
  });
});

describe("isUnavailable", () => {
  it("marks entries Crossref could not be asked about", () => {
    const offline: LookupResult = { candidates: [], context: { lookup: "none", doiNotFound: false, unavailable: "demo" }, fromCache: false };
    expect(isUnavailable(item("C09 · x", FAKE, "problematic", offline))).toBe(true);
    expect(isUnavailable(items[0])).toBe(false);
  });
});
