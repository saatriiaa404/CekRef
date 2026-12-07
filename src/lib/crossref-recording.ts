// Recorded Crossref responses: the JSON files used by the integration tests
// (tests/fixtures/crossref/cache.json) and by the demo (demo/crossref-cache.json).
// A recording maps cache keys ("doi:..." / "query:...") to the responses the Crossref client stores.
import type { CacheStore, CachedResponse } from "./crossref";

export type Recording = Record<string, CachedResponse>;

/** Crossref fields the engine reads; everything else is dropped to keep recordings small. */
const KEEP = ["DOI", "title", "author", "issued", "published-print", "published-online", "published", "container-title"];

function trimWork(work: unknown): unknown {
  if (typeof work !== "object" || work === null) return work;
  const source = work as Record<string, unknown>;
  const trimmed: Record<string, unknown> = {};
  for (const key of KEEP) if (key in source) trimmed[key] = source[key];
  if (Array.isArray(trimmed.author)) {
    trimmed.author = (trimmed.author as Array<Record<string, unknown>>).map(({ given, family, name }) => ({ given, family, name }));
  }
  return trimmed;
}

function trimEntry(key: string, entry: CachedResponse): CachedResponse {
  if (entry.status !== 200 || entry.body === null) return entry;
  if (key.startsWith("query:")) {
    const items = (entry.body as { items?: unknown[] }).items ?? [];
    return { status: 200, body: { items: items.map(trimWork) } };
  }
  return { status: 200, body: trimWork(entry.body) };
}

/** Sorts entries by key and keeps only the fields the engine reads, so recordings diff cleanly. */
export function trimRecording(entries: Recording): Recording {
  return Object.fromEntries(
    Object.entries(entries)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, entry]) => [key, trimEntry(key, entry)]),
  );
}

/** Parses a recording file, rejecting anything that is not { key: { status: number, body } }. */
export function parseRecording(json: string): Recording {
  const data: unknown = JSON.parse(json);
  if (typeof data !== "object" || data === null || Array.isArray(data)) {
    throw new Error("Rekaman Crossref harus berupa objek JSON.");
  }
  for (const [key, entry] of Object.entries(data)) {
    const valid =
      (key.startsWith("doi:") || key.startsWith("query:")) &&
      typeof entry === "object" &&
      entry !== null &&
      typeof (entry as CachedResponse).status === "number" &&
      "body" in entry;
    if (!valid) throw new Error(`Entri rekaman tidak valid: ${key}`);
  }
  return data as Recording;
}

/** Copies every recorded response into a cache (e.g. the SQLite cache). Returns how many were written. */
export async function loadRecording(recording: Recording, cache: CacheStore): Promise<number> {
  const entries = Object.entries(recording);
  for (const [key, entry] of entries) await cache.set(key, entry);
  return entries.length;
}
