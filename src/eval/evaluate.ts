// Offline part of the evaluation: given finished Crossref lookups, label every testset entry
// for one setting, and sweep several settings. Network access happens only in scripts/eval.ts.
import type { TitleMethod } from "../config";
import { judgeLookup, type LookupResult } from "../engine/check";
import type { Thresholds } from "../engine/classifier";
import type { MatchLabel, ParsedReference } from "../engine/types";
import type { TestsetLabel } from "../lib/testset-sheet";
import { confusion, isFlagged, scores, type Confusion, type SweepRow } from "./metrics";

export interface EvalItem {
  /** Entry code from the verification sheet, e.g. "C08". */
  code: string;
  source: string;
  truth: TestsetLabel;
  parsed: ParsedReference;
  lookup: LookupResult;
  /** Time spent on the Crossref step for this entry (network or cache). */
  lookupMs: number;
}

export interface Prediction {
  code: string;
  source: string;
  truth: TestsetLabel;
  label: MatchLabel;
  score: number;
  reasons: string[];
  correct: boolean;
}

export interface Setting {
  method: TitleMethod;
  thresholds: Thresholds;
}

/** Code at the start of a testset source, e.g. "C08 · DeepSeek ..." -> "C08". */
export const codeOf = (source: string): string => source.split(" · ")[0].trim();

/** Entries Crossref could not be asked about (network down, or not cached in demo mode). */
export const isUnavailable = (item: EvalItem): boolean => item.lookup.context.unavailable !== null;

export function predict(items: EvalItem[], setting: Setting): Prediction[] {
  return items.map((item) => {
    const result = judgeLookup(item.parsed, item.lookup, { titleMethod: setting.method }, setting.thresholds);
    return {
      code: item.code,
      source: item.source,
      truth: item.truth,
      label: result.label,
      score: result.score,
      reasons: result.reasons,
      correct: isFlagged(result.label) === (item.truth === "problematic"),
    };
  });
}

/** Every title method x match threshold; other thresholds stay as given. */
export function sweep(items: EvalItem[], methods: TitleMethod[], matchThresholds: number[], base: Thresholds): SweepRow[] {
  const rows: SweepRow[] = [];
  for (const method of methods) {
    for (const threshold of matchThresholds) {
      const c = confusion(predict(items, { method, thresholds: { ...base, match: threshold } }));
      rows.push({ method, threshold, confusion: c, ...scores(c) });
    }
  }
  return rows;
}

/** Testset groups as collected in data/verifikasi-testset.md. */
export function groupOf(code: string): string {
  const n = Number(code.slice(1));
  if (code.startsWith("P")) return n <= 25 ? "P01–P25 Perplexity (jurnal UGM)" : "P26–P50 jurnal tanpa DOI";
  return n <= 7 ? "C01–C07 Gemini (pencarian aktif)" : "C08–C62 DeepSeek (pencarian mati)";
}

export interface GroupRow {
  group: string;
  total: number;
  confusion: Confusion;
}

export function byGroup(predictions: Prediction[]): GroupRow[] {
  const groups = new Map<string, Prediction[]>();
  for (const p of predictions) {
    const key = groupOf(p.code);
    groups.set(key, [...(groups.get(key) ?? []), p]);
  }
  return [...groups].map(([group, list]) => ({ group, total: list.length, confusion: confusion(list) }));
}

export interface PartialRow {
  partial: number;
  real: Record<MatchLabel, number>;
  problematic: Record<MatchLabel, number>;
}

/**
 * The partial threshold does not change precision/recall (both labels count as flagged),
 * but it decides whether a flagged entry is shown as "Cocok Sebagian" or "Tidak Ditemukan".
 * Values above the match threshold are skipped.
 */
export function partialSweep(items: EvalItem[], setting: Setting, partials: number[]): PartialRow[] {
  return partials
    .filter((partial) => partial <= setting.thresholds.match)
    .map((partial) => {
      const predictions = predict(items, { ...setting, thresholds: { ...setting.thresholds, partial } });
      return { partial, real: labelCounts(predictions, "real"), problematic: labelCounts(predictions, "problematic") };
    });
}

export function labelCounts(predictions: Prediction[], truth: TestsetLabel): Record<MatchLabel, number> {
  const counts: Record<MatchLabel, number> = { match: 0, partial: 0, not_found: 0 };
  for (const p of predictions) if (p.truth === truth) counts[p.label]++;
  return counts;
}
