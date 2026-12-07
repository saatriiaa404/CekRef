// Turns the "Koreksi hasil pembacaan" form into a corrected ParsedReference for re-checking.
import { normalizeFamilyName } from "@/engine/normalizer";
import type { Author, ParsedReference } from "@/engine/types";

/** Form values exactly as typed by the user (authors: one per line). */
export interface CorrectionForm {
  authors: string;
  year: string;
  title: string;
  venue: string;
  doi: string;
}

const MAX_TEXT = 1000;
const MAX_AUTHORS = 100;
const MAX_NAME = 200;

export function correctionFormFrom(parsed: ParsedReference): CorrectionForm {
  return {
    authors: parsed.authors.map((a) => a.family).join("\n"),
    year: parsed.year === null ? "" : String(parsed.year),
    title: parsed.title ?? "",
    venue: parsed.venue ?? "",
    doi: parsed.doi ?? "",
  };
}

function cleanText(value: string): string | null {
  const text = value.trim().slice(0, MAX_TEXT);
  return text === "" ? null : text;
}

function parseYear(value: string): number | null {
  const trimmed = value.trim();
  if (!/^\d{4}$/.test(trimmed)) return null;
  return Number(trimmed);
}

/** Accepts "10.x/y", "doi: 10.x/y" or "https://doi.org/10.x/y". */
function normalizeDoi(value: string): string | null {
  const doi = value
    .trim()
    .replace(/^https?:\/\/(dx\.)?doi\.org\//i, "")
    .replace(/^doi:\s*/i, "")
    .replace(/[.,;)\]]+$/, "")
    .toLowerCase()
    .slice(0, MAX_TEXT);
  return doi === "" ? null : doi;
}

/** "Family, Given" or just "Family"; given names of unchanged authors are kept. */
function parseAuthors(value: string, original: Author[]): Author[] {
  return value
    .split(/\r?\n/)
    .map((line) => line.trim().slice(0, MAX_NAME))
    .filter((line) => line !== "")
    .slice(0, MAX_AUTHORS)
    .map((line) => {
      const comma = line.indexOf(",");
      if (comma !== -1) {
        const given = line.slice(comma + 1).trim();
        return { family: line.slice(0, comma).trim(), given: given === "" ? null : given };
      }
      const same = original.find((a) => normalizeFamilyName(a.family) === normalizeFamilyName(line));
      return { family: line, given: same?.given ?? null };
    });
}

export interface RecheckRequest {
  historyId: string;
  index: number;
  form: CorrectionForm;
}

const MAX_ID = 100;

/**
 * Checks the arguments of the "Cek ulang" server action, which come straight from the browser.
 * Returns null for anything malformed; form fields that are not strings become empty.
 */
export function readRecheckRequest(historyId: unknown, index: unknown, form: unknown): RecheckRequest | null {
  if (typeof historyId !== "string" || historyId === "" || historyId.length > MAX_ID) return null;
  if (typeof index !== "number" || !Number.isInteger(index) || index < 0) return null;
  if (typeof form !== "object" || form === null || Array.isArray(form)) return null;
  const values = form as Record<string, unknown>;
  const field = (name: keyof CorrectionForm) => (typeof values[name] === "string" ? (values[name] as string) : "");
  return {
    historyId,
    index,
    form: { authors: field("authors"), year: field("year"), title: field("title"), venue: field("venue"), doi: field("doi") },
  };
}

/** Original text, style and URL never change: only the fields shown in the form are replaced. */
export function applyCorrection(original: ParsedReference, form: CorrectionForm): ParsedReference {
  return {
    ...original,
    authors: parseAuthors(form.authors, original.authors),
    year: parseYear(form.year),
    title: cleanText(form.title),
    venue: cleanText(form.venue),
    doi: normalizeDoi(form.doi),
  };
}
