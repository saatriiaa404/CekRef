import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { convertSheet, readSheetEntries, sourceFor } from "@/lib/testset-sheet";

const SHEET = `# Lembar

- Label: [x] real  [ ] problematic  [ ] buang

## Bagian P

### P01 · APA

Asli, A. (2021). Judul asli. Jurnal A, 1(1), 1–2.

- Buka: [DOI](https://doi.org/10.1/x)
- [x] DOI dibuka → judul sama
- Label: [x] real [ ] problematic [ ] buang
- Bukti: https://example.org/1

### P26 · IEEE · tanpa DOI

B. Asli, "Judul tanpa DOI," Jurnal B, vol. 2, pp. 3–4, 2022.

- Label: [ ] real [ ] problematic [x] buang
- Bukti: publikasi ganda

## Bagian C

### C08 · APA · putaran 1e (DeepSeek, pencarian mati)

Karangan, K. (2022). Judul karangan. Jurnal C, 3(1), 5–6.

- Label: [ ] real [x] problematic [ ] buang
- Bukti: DOI tidak terdaftar

## Rekap
`;

describe("readSheetEntries", () => {
  it("reads code, citation text and ticked label, ignoring the example outside entries", () => {
    const entries = readSheetEntries(SHEET);
    expect(entries.map((entry) => [entry.code, entry.labels])).toEqual([
      ["P01", ["real"]],
      ["P26", ["buang"]],
      ["C08", ["problematic"]],
    ]);
    expect(entries[0].raw).toBe("Asli, A. (2021). Judul asli. Jurnal A, 1(1), 1–2.");
  });

  it("accepts Windows line endings", () => {
    expect(readSheetEntries(SHEET.replace(/\n/g, "\r\n"))).toHaveLength(3);
  });
});

describe("sourceFor", () => {
  it("describes where each group of entries came from", () => {
    const [p01, p26, c08] = readSheetEntries(SHEET);
    expect(sourceFor(p01)).toBe("P01 · Perplexity (jurnal UGM)");
    expect(sourceFor(p26)).toBe("P26 · jurnal tanpa DOI (kandidat dari Garuda)");
    expect(sourceFor(c08)).toBe("C08 · DeepSeek, pencarian mati, putaran 1e");
  });
});

describe("convertSheet", () => {
  it("keeps real and problematic entries and leaves out discarded ones", () => {
    const result = convertSheet(SHEET);
    expect(result.problems).toEqual([]);
    expect(result.discarded).toEqual(["P26"]);
    expect(result.entries.map((entry) => entry.label)).toEqual(["real", "problematic"]);
  });

  it("reports entries without exactly one label instead of guessing", () => {
    const unlabeled = SHEET.replace("- Label: [x] real [ ] problematic [ ] buang", "- Label: [ ] real [ ] problematic [ ] buang");
    const doubled = SHEET.replace("- Label: [ ] real [x] problematic [ ] buang", "- Label: [x] real [x] problematic [ ] buang");
    expect(convertSheet(unlabeled).problems).toEqual(["P01: harus tepat satu label, ditemukan 0"]);
    expect(convertSheet(doubled).problems).toEqual(["C08: harus tepat satu label, ditemukan 2"]);
  });

  it("reports duplicate citation text", () => {
    const duplicate = SHEET.replace(
      "Karangan, K. (2022). Judul karangan. Jurnal C, 3(1), 5–6.",
      "Asli, A. (2021). Judul asli. Jurnal A, 1(1), 1–2.",
    );
    expect(convertSheet(duplicate).problems).toEqual(["C08: teks sitasi sama dengan P01"]);
  });
});

describe("data/testset.json", () => {
  it("matches the verification sheet exactly", () => {
    const fromSheet = convertSheet(readFileSync("data/verifikasi-testset.md", "utf8"));
    const committed = JSON.parse(readFileSync("data/testset.json", "utf8"));
    expect(fromSheet.problems).toEqual([]);
    expect(committed).toEqual(fromSheet.entries);
  });
});
