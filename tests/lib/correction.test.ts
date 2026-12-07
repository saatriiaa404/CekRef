import { describe, expect, it } from "vitest";
import { applyCorrection, correctionFormFrom, readRecheckRequest, type CorrectionForm } from "@/lib/correction";
import type { ParsedReference } from "@/engine/types";

const ORIGINAL: ParsedReference = {
  raw: "A. Vaswani and N. Shazeer, “Attention is all you need,” arXiv preprint arXiv:1706.03762, 2017.",
  style: "ieee",
  authors: [
    { family: "Vaswani", given: "A." },
    { family: "Shazeer", given: "N." },
  ],
  etAl: false,
  year: 2017,
  title: "Attention is all you need",
  venue: "arXiv preprint arXiv:1706.03762",
  doi: null,
  url: null,
};

const form = (overrides: Partial<CorrectionForm> = {}): CorrectionForm => ({
  ...correctionFormFrom(ORIGINAL),
  ...overrides,
});

describe("correctionFormFrom", () => {
  it("prefills the form with family names one per line", () => {
    expect(correctionFormFrom(ORIGINAL)).toEqual({
      authors: "Vaswani\nShazeer",
      year: "2017",
      title: "Attention is all you need",
      venue: "arXiv preprint arXiv:1706.03762",
      doi: "",
    });
  });
});

describe("applyCorrection", () => {
  it("returns the same values when nothing was changed", () => {
    expect(applyCorrection(ORIGINAL, form())).toEqual(ORIGINAL);
  });

  it("keeps given names of authors that were not renamed", () => {
    const result = applyCorrection(ORIGINAL, form({ authors: "Vaswani\nShazeer\nParmar" }));
    expect(result.authors).toEqual([
      { family: "Vaswani", given: "A." },
      { family: "Shazeer", given: "N." },
      { family: "Parmar", given: null },
    ]);
  });

  it("reads 'Family, Given' lines and ignores blank lines", () => {
    const result = applyCorrection(ORIGINAL, form({ authors: " Gomez, A. N. \n\n  Kaiser " }));
    expect(result.authors).toEqual([
      { family: "Gomez", given: "A. N." },
      { family: "Kaiser", given: null },
    ]);
  });

  it("parses the year and treats an empty or invalid year as unknown", () => {
    expect(applyCorrection(ORIGINAL, form({ year: " 2015 " })).year).toBe(2015);
    expect(applyCorrection(ORIGINAL, form({ year: "" })).year).toBeNull();
    expect(applyCorrection(ORIGINAL, form({ year: "dua ribu" })).year).toBeNull();
  });

  it("normalizes a DOI typed as a URL or with a doi: prefix", () => {
    expect(applyCorrection(ORIGINAL, form({ doi: "https://doi.org/10.48550/ARXIV.1706.03762" })).doi).toBe(
      "10.48550/arxiv.1706.03762",
    );
    expect(applyCorrection(ORIGINAL, form({ doi: "doi: 10.1/x." })).doi).toBe("10.1/x");
    expect(applyCorrection(ORIGINAL, form({ doi: "   " })).doi).toBeNull();
  });

  it("trims title and venue and turns empty ones into null", () => {
    const result = applyCorrection(ORIGINAL, form({ title: "  Attention Is All You Need ", venue: "" }));
    expect(result.title).toBe("Attention Is All You Need");
    expect(result.venue).toBeNull();
  });

  it("never changes the original text, style or URL", () => {
    const result = applyCorrection(ORIGINAL, form({ title: "Lain" }));
    expect(result).toMatchObject({ raw: ORIGINAL.raw, style: "ieee", url: null });
  });

  it("limits very long input so a form cannot store huge values", () => {
    const result = applyCorrection(ORIGINAL, form({ title: "x".repeat(5000), authors: "a\n".repeat(500) }));
    expect(result.title?.length).toBeLessThanOrEqual(1000);
    expect(result.authors.length).toBeLessThanOrEqual(100);
  });
});

describe("readRecheckRequest", () => {
  const valid = correctionFormFrom(ORIGINAL);

  it("passes a well-formed request through", () => {
    expect(readRecheckRequest("clx123", 2, valid)).toEqual({ historyId: "clx123", index: 2, form: valid });
  });

  it.each([
    ["non-string id", 42, 0, valid],
    ["empty id", "", 0, valid],
    ["very long id", "x".repeat(101), 0, valid],
    ["fractional index", "clx123", 1.5, valid],
    ["negative index", "clx123", -1, valid],
    ["index given as text", "clx123", "length", valid],
    ["missing form", "clx123", 0, null],
    ["form as array", "clx123", 0, []],
  ])("rejects a %s", (_name, historyId, index, form) => {
    expect(readRecheckRequest(historyId, index, form)).toBeNull();
  });

  it("turns non-string form fields into empty text", () => {
    const request = readRecheckRequest("clx123", 0, { title: "Judul", year: 2017, authors: ["A"] });
    expect(request?.form).toEqual({ authors: "", year: "", title: "Judul", venue: "", doi: "" });
  });
});
