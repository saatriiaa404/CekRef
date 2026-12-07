// CLI: npm run eval
// Evaluates CekRef on data/testset.json (docs/SPESIFIKASI.md section 6) and writes reports/eval-<date>.md.
// Crossref is asked once per entry (answers are cached); every title method x threshold is then scored offline.
// The script never changes src/config.ts; it only recommends.
import "dotenv/config";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { performance } from "node:perf_hooks";
import { config, type TitleMethod } from "../src/config";
import { lookupCandidates } from "../src/engine/check";
import { parseReference } from "../src/engine/parser";
import { codeOf, isUnavailable, partialSweep, predict, sweep, type EvalItem } from "../src/eval/evaluate";
import { recommend, thresholdRange } from "../src/eval/metrics";
import { renderReport } from "../src/eval/report";
import { createCrossrefFromEnv, crossrefOptionsFromEnv } from "../src/lib/crossref-env";
import type { TestsetEntry } from "../src/lib/testset-sheet";

const TESTSET = "data/testset.json";
const METHODS: TitleMethod[] = ["jw", "jaccard"];
const THRESHOLDS = thresholdRange(0.55, 0.9, 0.05);

function localDate(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

async function main(): Promise<void> {
  const entries = JSON.parse(readFileSync(TESTSET, "utf8")) as TestsetEntry[];
  const { demoMode } = crossrefOptionsFromEnv(process.env);
  console.error(
    demoMode ? "DEMO_MODE aktif: hanya membaca cache, tanpa internet." : `Mengecek ${entries.length} entri ke Crossref (hasil disimpan di cache)...`,
  );

  const crossref = await createCrossrefFromEnv();
  let done = 0;
  const lookupStart = performance.now();
  const items: EvalItem[] = await Promise.all(
    entries.map(async (entry) => {
      const parsed = parseReference(entry.raw);
      const start = performance.now();
      const lookup = await lookupCandidates(parsed, crossref);
      const lookupMs = performance.now() - start;
      process.stderr.write(`\rCrossref: ${++done} dari ${entries.length}`);
      return { code: codeOf(entry.source), source: entry.source, truth: entry.label, parsed, lookup, lookupMs };
    }),
  );
  const lookupWallMs = performance.now() - lookupStart;
  process.stderr.write("\n");

  const evaluated = items.filter((item) => !isUnavailable(item));
  const base = { ...config.thresholds };
  const current = { method: config.titleMethod, threshold: base.match };

  const judgeMsPerEntry = {} as Record<TitleMethod, number>;
  for (const method of METHODS) {
    const start = performance.now();
    predict(evaluated, { method, thresholds: base });
    judgeMsPerEntry[method] = (performance.now() - start) / Math.max(evaluated.length, 1);
  }

  const rows = sweep(evaluated, METHODS, THRESHOLDS, base);
  const partialRows = partialSweep(evaluated, { method: current.method, thresholds: base }, THRESHOLDS);
  const recommended = recommend(rows, current);
  const currentPredictions = predict(evaluated, { method: current.method, thresholds: base });
  const isCurrent = recommended && recommended.method === current.method && recommended.threshold === current.threshold;
  const recommendedPredictions =
    recommended && !isCurrent
      ? predict(evaluated, { method: recommended.method, thresholds: { ...base, match: recommended.threshold } })
      : null;

  const date = localDate(new Date());
  const report = renderReport({
    date,
    demoMode,
    totals: {
      all: entries.length,
      real: entries.filter((e) => e.label === "real").length,
      problematic: entries.filter((e) => e.label === "problematic").length,
    },
    unavailable: items.filter(isUnavailable).map((item) => item.code),
    cacheHits: items.filter((item) => item.lookup.fromCache).length,
    lookupMsPerEntry: lookupWallMs / Math.max(items.length, 1),
    judgeMsPerEntry,
    current: { ...current, partial: base.partial },
    rows,
    partialRows,
    recommended,
    currentPredictions,
    recommendedPredictions,
  });

  mkdirSync("reports", { recursive: true });
  const output = `reports/eval-${date}.md`;
  writeFileSync(output, report);

  const now = rows.find((r) => r.method === current.method && r.threshold === current.threshold);
  console.log(`Laporan: ${output}`);
  console.log(`Dinilai ${evaluated.length} dari ${entries.length} entri.`);
  if (now) console.log(`Config sekarang (${current.method}, ${current.threshold}): F1 ${now.f1.toFixed(3)}, FP ${now.confusion.fp}, FN ${now.confusion.fn}`);
  if (recommended) {
    console.log(
      `Rekomendasi (${recommended.method}, ${recommended.threshold}): F1 ${recommended.f1.toFixed(3)}, FP ${recommended.confusion.fp}, FN ${recommended.confusion.fn}`,
    );
  }

  const { db } = await import("../src/lib/db");
  await db.$disconnect();
}

main().catch((error: unknown) => {
  console.error("Terjadi kesalahan:", error);
  process.exit(1);
});
