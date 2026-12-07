// Renders the evaluation report (reports/eval-<date>.md). Pure function: all numbers come in, Markdown goes out.
import type { TitleMethod } from "../config";
import { LABEL_TEXT } from "../engine/classifier";
import type { MatchLabel } from "../engine/types";
import { byGroup, labelCounts, type PartialRow, type Prediction } from "./evaluate";
import type { Confusion, SweepRow } from "./metrics";

export interface ReportInput {
  date: string;
  demoMode: boolean;
  totals: { all: number; real: number; problematic: number };
  /** Codes of entries Crossref could not be asked about; left out of every metric. */
  unavailable: string[];
  /** Entries whose Crossref answers all came from the cache. */
  cacheHits: number;
  /** Wall-clock time of the Crossref step divided by the number of entries. */
  lookupMsPerEntry: number;
  /** Average scoring + labeling time per entry, per title method. */
  judgeMsPerEntry: Record<TitleMethod, number>;
  current: { method: TitleMethod; threshold: number; partial: number };
  rows: SweepRow[];
  /** Effect of the partial threshold at the current setting (does not change the metrics). */
  partialRows: PartialRow[];
  recommended: SweepRow | null;
  currentPredictions: Prediction[];
  recommendedPredictions: Prediction[] | null;
}

const METHOD_NAME: Record<TitleMethod, string> = { jw: "Jaro-Winkler", jaccard: "Jaccard" };
const n3 = (v: number) => v.toFixed(3);
const ms = (v: number) => (v >= 100 ? `${Math.round(v)} ms` : `${v.toFixed(2)} ms`);
const same = (row: SweepRow, method: TitleMethod, threshold: number) =>
  row.method === method && Math.abs(row.threshold - threshold) < 1e-9;

function confusionTable(c: Confusion): string[] {
  return [
    "| | CekRef: ditandai (selain Cocok) | CekRef: Cocok |",
    "|---|---|---|",
    `| **Label tim: problematic** | TP = ${c.tp} | FN = ${c.fn} |`,
    `| **Label tim: real** | FP = ${c.fp} | TN = ${c.tn} |`,
  ];
}

function labelTable(predictions: Prediction[]): string[] {
  const labels: MatchLabel[] = ["match", "partial", "not_found"];
  const real = labelCounts(predictions, "real");
  const problematic = labelCounts(predictions, "problematic");
  return [
    `| Label tim | ${labels.map((l) => LABEL_TEXT[l]).join(" | ")} |`,
    "|---|---|---|---|",
    `| real | ${labels.map((l) => real[l]).join(" | ")} |`,
    `| problematic | ${labels.map((l) => problematic[l]).join(" | ")} |`,
  ];
}

function groupTable(predictions: Prediction[]): string[] {
  return [
    "| Kelompok | Entri | Benar | Salah tuduh (FP) | Lolos (FN) |",
    "|---|---|---|---|---|",
    ...byGroup(predictions).map(
      (g) =>
        `| ${g.group} | ${g.total} | ${g.confusion.tp + g.confusion.tn} | ${g.confusion.fp} | ${g.confusion.fn} |`,
    ),
  ];
}

const escapeCell = (text: string) => text.replace(/\|/g, "\\|").replace(/\s+/g, " ");

function mistakesTable(predictions: Prediction[]): string[] {
  const wrong = predictions.filter((p) => !p.correct);
  if (wrong.length === 0) return ["Tidak ada entri yang salah diprediksi."];
  return [
    "| Kode | Label tim | Hasil CekRef | Skor | Alasan utama |",
    "|---|---|---|---|---|",
    ...wrong.map(
      (p) =>
        `| ${p.code} | ${p.truth} | ${LABEL_TEXT[p.label]} | ${Math.round(p.score * 100)}% | ${escapeCell(p.reasons[0] ?? "-")} |`,
    ),
  ];
}

function partialTable(input: ReportInput): string[] {
  if (input.partialRows.length === 0) return [];
  const { current } = input;
  return [
    `### Ambang Cocok Sebagian (metode dan ambang Cocok seperti config sekarang)`,
    "",
    "Angka precision/recall tidak berubah. Yang berubah adalah label yang dilihat pengguna: entri di bawah ambang ini tampil sebagai Tidak Ditemukan di Database, di atasnya sebagai Cocok Sebagian.",
    "",
    "| Ambang Cocok Sebagian | real → Cocok Sebagian | real → Tidak Ditemukan | problematic → Cocok Sebagian | problematic → Tidak Ditemukan | Keterangan |",
    "|---|---|---|---|---|---|",
    ...input.partialRows.map(
      (r) =>
        `| ${r.partial.toFixed(2)} | ${r.real.partial} | ${r.real.not_found} | ${r.problematic.partial} | ${r.problematic.not_found} | ` +
        `${Math.abs(r.partial - current.partial) < 1e-9 ? "config sekarang" : ""} |`,
    ),
    "",
  ];
}

function recommendation(input: ReportInput): string[] {
  const { recommended, current, rows } = input;
  if (!recommended) return ["Tidak ada entri yang bisa dinilai, jadi belum ada rekomendasi."];
  const now = rows.find((r) => same(r, current.method, current.threshold));
  const lines = [
    `**${METHOD_NAME[recommended.method]} (\`titleMethod: "${recommended.method}"\`), ambang Cocok ${recommended.threshold.toFixed(2)}**: ` +
      `F1 ${n3(recommended.f1)}, precision ${n3(recommended.precision)}, recall ${n3(recommended.recall)}, ` +
      `${recommended.confusion.fp} referensi asli tidak terkonfirmasi (FP), ${recommended.confusion.fn} referensi bermasalah lolos (FN).`,
    "",
  ];
  if (now && same(recommended, now.method, now.threshold)) {
    lines.push("Config sekarang sudah merupakan kombinasi terbaik, jadi tidak ada yang perlu diubah.");
  } else if (now) {
    lines.push(
      `Dibandingkan config sekarang (${METHOD_NAME[now.method]}, ${now.threshold.toFixed(2)}): ` +
        `F1 ${n3(now.f1)} → ${n3(recommended.f1)}, FP ${now.confusion.fp} → ${recommended.confusion.fp}, ` +
        `FN ${now.confusion.fn} → ${recommended.confusion.fn}.`,
    );
  }
  lines.push(
    "",
    "Aturan pemilihan: F1 tertinggi; bila sama, dipilih yang FP-nya paling sedikit (referensi asli yang tidak terkonfirmasi, docs/SPESIFIKASI.md prinsip 1), lalu ambang yang paling dekat dengan config sekarang.",
    "",
    "**Config tidak diubah oleh skrip ini.** Keputusan ada di tim; bila disetujui, ubah `src/config.ts` dan catat di `docs/DECISIONS.md`.",
    "",
    `Catatan kehati-hatian: ambang dipilih dari data yang sama dengan data pengujiannya (${input.totals.all} entri), ` +
      "sehingga angka untuk kombinasi terbaik cenderung optimistis. Perbedaan F1 yang kecil antar-kombinasi sebaiknya tidak dianggap berarti.",
  );
  return lines;
}

export function renderReport(input: ReportInput): string {
  const { totals, current, rows, recommended } = input;
  const evaluated = totals.all - input.unavailable.length;

  const sweepRows = rows.map((r) => {
    const marks = [
      same(r, current.method, current.threshold) ? "config sekarang" : null,
      recommended && same(r, recommended.method, recommended.threshold) ? "**rekomendasi**" : null,
    ].filter(Boolean);
    return (
      `| ${METHOD_NAME[r.method]} | ${r.threshold.toFixed(2)} | ${n3(r.precision)} | ${n3(r.recall)} | ${n3(r.f1)} | ` +
      `${n3(r.accuracy)} | ${r.confusion.tp} | ${r.confusion.fp} | ${r.confusion.tn} | ${r.confusion.fn} | ${marks.join(", ")} |`
    );
  });

  const lines = [
    `# Evaluasi CekRef: ${input.date}`,
    "",
    "Dibuat oleh `npm run eval` dari `data/testset.json`. Label testset ditentukan tim lewat cek manual (`data/verifikasi-testset.md`), bukan oleh CekRef.",
    "",
    "## Data",
    "",
    `- Entri: ${totals.all} (${totals.real} real, ${totals.problematic} problematic); dinilai: ${evaluated}.`,
    input.unavailable.length > 0
      ? `- Tidak bisa dicek ke Crossref dan **tidak dihitung**: ${input.unavailable.join(", ")}.`
      : "- Semua entri berhasil dicek ke Crossref.",
    `- Jawaban Crossref dari cache: ${input.cacheHits} dari ${totals.all} entri${input.demoMode ? " (DEMO_MODE aktif)" : ""}.`,
    "",
    "## Cara membaca",
    "",
    "- **Kelas positif = bermasalah.** CekRef dianggap \"menandai\" sebuah entri bila labelnya bukan Cocok (Cocok Sebagian atau Tidak Ditemukan di Database).",
    "- **TP**: entri bermasalah yang ditandai. **FN**: entri bermasalah yang lolos sebagai Cocok.",
    "- **FP**: referensi asli yang tidak terkonfirmasi. Ini bukan tuduhan palsu (CekRef tidak pernah memakai label itu), tetapi tetap kesalahan yang paling ingin dihindari.",
    "- **TN**: referensi asli yang dinyatakan Cocok.",
    `- Hanya ambang Cocok yang memengaruhi angka di bawah. Ambang Cocok Sebagian (${current.partial.toFixed(2)}) hanya membagi entri yang ditandai menjadi Cocok Sebagian atau Tidak Ditemukan.`,
    "",
    "## Perbandingan metode dan ambang",
    "",
    "| Metode judul | Ambang Cocok | Precision | Recall | F1 | Akurasi | TP | FP | TN | FN | Keterangan |",
    "|---|---|---|---|---|---|---|---|---|---|---|",
    ...sweepRows,
    "",
    `## Config sekarang: ${METHOD_NAME[current.method]}, ambang Cocok ${current.threshold.toFixed(2)}`,
    "",
    ...confusionTable(rows.find((r) => same(r, current.method, current.threshold))?.confusion ?? { tp: 0, fp: 0, tn: 0, fn: 0 }),
    "",
    "Sebaran label CekRef:",
    "",
    ...labelTable(input.currentPredictions),
    "",
    "Per kelompok testset:",
    "",
    ...groupTable(input.currentPredictions),
    "",
    ...partialTable(input),
    "## Rekomendasi",
    "",
    ...recommendation(input),
    "",
  ];

  if (recommended && input.recommendedPredictions) {
    lines.push(
      `### Rincian kombinasi rekomendasi (${METHOD_NAME[recommended.method]}, ${recommended.threshold.toFixed(2)})`,
      "",
      ...confusionTable(recommended.confusion),
      "",
      ...groupTable(input.recommendedPredictions),
      "",
    );
  }

  lines.push(
    "## Waktu",
    "",
    `- Tahap Crossref: rata-rata ${ms(input.lookupMsPerEntry)} per entri (waktu total dibagi jumlah entri; permintaan berjalan paralel, maksimal 3 sekaligus).`,
    ...(Object.keys(input.judgeMsPerEntry) as TitleMethod[]).map(
      (m) => `- Pencocokan dan pelabelan dengan ${METHOD_NAME[m]}: rata-rata ${ms(input.judgeMsPerEntry[m])} per entri.`,
    ),
    "",
    "## Entri yang salah diprediksi (config sekarang)",
    "",
    ...mistakesTable(input.currentPredictions),
    "",
  );
  return lines.join("\n");
}
