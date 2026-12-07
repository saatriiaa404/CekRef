// Evaluation metrics, written by hand (docs/SPESIFIKASI.md section 6).
// Positive class = "problematic": any CekRef label other than "match" (Cocok) counts as a positive prediction.
import type { TitleMethod } from "../config";
import type { MatchLabel } from "../engine/types";
import type { TestsetLabel } from "../lib/testset-sheet";

export interface Confusion {
  /** problematic, flagged (label other than Cocok) */
  tp: number;
  /** real, flagged: a genuine reference CekRef did not confirm */
  fp: number;
  /** real, labeled Cocok */
  tn: number;
  /** problematic, labeled Cocok: slipped through */
  fn: number;
}

export interface Scores {
  precision: number;
  recall: number;
  f1: number;
  accuracy: number;
}

export interface Outcome {
  truth: TestsetLabel;
  label: MatchLabel;
}

export const isFlagged = (label: MatchLabel): boolean => label !== "match";

export function confusion(outcomes: Outcome[]): Confusion {
  const counts: Confusion = { tp: 0, fp: 0, tn: 0, fn: 0 };
  for (const { truth, label } of outcomes) {
    const flagged = isFlagged(label);
    if (truth === "problematic") counts[flagged ? "tp" : "fn"]++;
    else counts[flagged ? "fp" : "tn"]++;
  }
  return counts;
}

const ratio = (part: number, whole: number) => (whole === 0 ? 0 : part / whole);

/** Precision, recall and F1 of the positive class; 0 when a denominator is 0. */
export function scores({ tp, fp, tn, fn }: Confusion): Scores {
  const precision = ratio(tp, tp + fp);
  const recall = ratio(tp, tp + fn);
  return {
    precision,
    recall,
    f1: ratio(2 * precision * recall, precision + recall),
    accuracy: ratio(tp + tn, tp + fp + tn + fn),
  };
}

/** Evenly spaced thresholds, computed in integer hundredths to avoid 0.6000000001-style values. */
export function thresholdRange(from: number, to: number, step: number): number[] {
  const [start, end, inc] = [from, to, step].map((v) => Math.round(v * 100));
  const values: number[] = [];
  for (let v = start; v <= end; v += inc) values.push(v / 100);
  return values;
}

export interface SweepRow extends Scores {
  method: TitleMethod;
  threshold: number;
  confusion: Confusion;
}

/**
 * Best row by F1. Ties go to fewer false positives (real references not confirmed,
 * docs/SPESIFIKASI.md principle 1), then to the threshold closest to the current one, then to the current method.
 */
export function recommend(rows: SweepRow[], current: { method: TitleMethod; threshold: number }): SweepRow | null {
  const EPSILON = 1e-9;
  let best: SweepRow | null = null;
  const better = (a: SweepRow, b: SweepRow): boolean => {
    if (Math.abs(a.f1 - b.f1) > EPSILON) return a.f1 > b.f1;
    if (a.confusion.fp !== b.confusion.fp) return a.confusion.fp < b.confusion.fp;
    const distance = (r: SweepRow) => Math.abs(r.threshold - current.threshold);
    if (Math.abs(distance(a) - distance(b)) > EPSILON) return distance(a) < distance(b);
    return a.method === current.method && b.method !== current.method;
  };
  for (const row of rows) if (best === null || better(row, best)) best = row;
  return best;
}
