// Reads the manual verification sheet (data/verifikasi-testset.md) and turns it into
// testset entries. It only copies what the team wrote: the citation text and the ticked label.
// It never decides a label; entries marked "buang", unlabeled, or ambiguous are reported, not guessed.

export type TestsetLabel = "real" | "problematic";

export interface TestsetEntry {
  raw: string;
  label: TestsetLabel;
  source: string;
}

export interface SheetEntry {
  code: string;
  heading: string;
  raw: string;
  labels: string[];
}

export interface SheetConversion {
  entries: TestsetEntry[];
  discarded: string[];
  problems: string[];
}

const ENTRY_HEADING = /^### ([PC]\d{2,}) · (.*)$/;
const LABELS = ["real", "problematic", "buang"] as const;

export function readSheetEntries(markdown: string): SheetEntry[] {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const entries: SheetEntry[] = [];
  let current: SheetEntry | null = null;

  for (const line of lines) {
    const heading = line.match(ENTRY_HEADING);
    if (heading) {
      current = { code: heading[1], heading: heading[2].trim(), raw: "", labels: [] };
      entries.push(current);
      continue;
    }
    if (!current) continue;
    if (line.startsWith("#")) {
      current = null;
      continue;
    }
    if (!current.raw && line.trim() && !line.startsWith("- ")) {
      current.raw = line.trim();
    } else if (line.startsWith("- Label:")) {
      current.labels = LABELS.filter((label) => new RegExp(`\\[[xX]\\]\\s*${label}\\b`).test(line));
    }
  }
  return entries;
}

export function sourceFor(entry: SheetEntry): string {
  const number = Number(entry.code.slice(1));
  if (entry.code.startsWith("P")) {
    return number <= 25
      ? `${entry.code} · Perplexity (jurnal UGM)`
      : `${entry.code} · jurnal tanpa DOI (kandidat dari Garuda)`;
  }
  const round = entry.heading.match(/putaran (\S+) \(([^)]*)\)/);
  return round ? `${entry.code} · ${round[2]}, putaran ${round[1]}` : entry.code;
}

export function convertSheet(markdown: string): SheetConversion {
  const entries: TestsetEntry[] = [];
  const discarded: string[] = [];
  const problems: string[] = [];
  const seenCodes = new Set<string>();
  const seenRaw = new Map<string, string>();

  for (const entry of readSheetEntries(markdown)) {
    if (seenCodes.has(entry.code)) problems.push(`${entry.code}: kode muncul lebih dari sekali`);
    seenCodes.add(entry.code);

    if (!entry.raw) {
      problems.push(`${entry.code}: teks sitasi kosong`);
      continue;
    }
    if (entry.labels.length !== 1) {
      problems.push(`${entry.code}: harus tepat satu label, ditemukan ${entry.labels.length}`);
      continue;
    }
    const [label] = entry.labels;
    if (label === "buang") {
      discarded.push(entry.code);
      continue;
    }
    const duplicateOf = seenRaw.get(entry.raw);
    if (duplicateOf) problems.push(`${entry.code}: teks sitasi sama dengan ${duplicateOf}`);
    seenRaw.set(entry.raw, entry.code);

    entries.push({ raw: entry.raw, label: label as TestsetLabel, source: sourceFor(entry) });
  }
  return { entries, discarded, problems };
}
