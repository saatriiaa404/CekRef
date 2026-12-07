import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { loadRecording, parseRecording, trimRecording } from "@/lib/crossref-recording";
import { createMemoryCache } from "@/lib/memory-cache";

const work = {
  DOI: "10.1/x",
  title: ["A title"],
  author: [{ given: "Ada", family: "Lovelace", ORCID: "https://orcid.org/0000", sequence: "first" }],
  issued: { "date-parts": [[2020]] },
  "container-title": ["Journal"],
  reference: [{ key: "r1" }],
  abstract: "<p>long</p>",
};

describe("trimRecording", () => {
  it("keeps only the fields the engine reads and sorts keys", () => {
    const trimmed = trimRecording({
      "query:b": { status: 200, body: { items: [work], "total-results": 99 } },
      "doi:10.1/x": { status: 200, body: work },
      "doi:10.1/missing": { status: 404, body: null },
    });
    expect(Object.keys(trimmed)).toEqual(["doi:10.1/missing", "doi:10.1/x", "query:b"]);
    expect(trimmed["doi:10.1/missing"]).toEqual({ status: 404, body: null });
    const expected = {
      DOI: "10.1/x",
      title: ["A title"],
      author: [{ given: "Ada", family: "Lovelace", name: undefined }],
      issued: { "date-parts": [[2020]] },
      "container-title": ["Journal"],
    };
    expect(trimmed["doi:10.1/x"].body).toEqual(expected);
    expect(trimmed["query:b"].body).toEqual({ items: [expected] });
  });
});

describe("parseRecording", () => {
  it("accepts the committed fixture recording", () => {
    const json = readFileSync(join(__dirname, "../fixtures/crossref/cache.json"), "utf8");
    expect(Object.keys(parseRecording(json)).length).toBeGreaterThan(0);
  });

  it.each([
    ["[]", "objek JSON"],
    ["null", "objek JSON"],
    ['{"doi:1": {"body": null}}', "doi:1"],
    ['{"other:1": {"status": 200, "body": {}}}', "other:1"],
    ['{"query:1": {"status": 200}}', "query:1"],
  ])("rejects %s", (json, message) => {
    expect(() => parseRecording(json)).toThrow(message);
  });
});

describe("loadRecording", () => {
  it("writes every recorded response into the cache", async () => {
    const cache = createMemoryCache();
    const recording = { "doi:10.1/x": { status: 200, body: work }, "doi:10.1/y": { status: 404, body: null } };
    expect(await loadRecording(recording, cache)).toBe(2);
    expect(await cache.get("doi:10.1/y")).toEqual({ status: 404, body: null });
    expect(cache.toJSON()).toEqual(recording);
  });
});
