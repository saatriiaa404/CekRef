import { describe, expect, it } from "vitest";
import { encodeEvent, readCheckStream, type CheckStreamEvent } from "@/lib/check-stream";

/** Build a byte stream from string chunks (chunks may cut through lines and characters). */
function streamOf(...chunks: Array<string | Uint8Array>): ReadableStream<Uint8Array> {
  const encoder = new TextEncoder();
  return new ReadableStream({
    start(controller) {
      for (const chunk of chunks) controller.enqueue(typeof chunk === "string" ? encoder.encode(chunk) : chunk);
      controller.close();
    },
  });
}

async function collect(stream: ReadableStream<Uint8Array>): Promise<CheckStreamEvent[]> {
  const events: CheckStreamEvent[] = [];
  await readCheckStream(stream, (event) => events.push(event));
  return events;
}

describe("encodeEvent", () => {
  it("writes one JSON object per line", () => {
    expect(encodeEvent({ type: "progress", done: 1, total: 3 })).toBe('{"type":"progress","done":1,"total":3}\n');
  });
});

describe("readCheckStream", () => {
  it("reads several events delivered in one chunk", async () => {
    const text = encodeEvent({ type: "progress", done: 1, total: 2 }) + encodeEvent({ type: "progress", done: 2, total: 2 });
    expect(await collect(streamOf(text))).toEqual([
      { type: "progress", done: 1, total: 2 },
      { type: "progress", done: 2, total: 2 },
    ]);
  });

  it("joins an event split across chunks", async () => {
    const line = encodeEvent({ type: "error", message: "Coba lagi." });
    expect(await collect(streamOf(line.slice(0, 10), line.slice(10)))).toEqual([{ type: "error", message: "Coba lagi." }]);
  });

  it("decodes multi-byte characters split between chunks", async () => {
    const bytes = new TextEncoder().encode(encodeEvent({ type: "error", message: "Đức – Cocok" }));
    const cut = bytes.indexOf(0xc4) + 1; // inside the two-byte "Đ"
    expect(await collect(streamOf(bytes.slice(0, cut), bytes.slice(cut)))).toEqual([
      { type: "error", message: "Đức – Cocok" },
    ]);
  });

  it("accepts a last line without a trailing newline and skips blank lines", async () => {
    expect(await collect(streamOf('\n{"type":"progress","done":0,"total":1}\n\n{"type":"progress","done":1,"total":1}'))).toEqual([
      { type: "progress", done: 0, total: 1 },
      { type: "progress", done: 1, total: 1 },
    ]);
  });

  it("passes the done event with its results through unchanged", async () => {
    const done: CheckStreamEvent = { type: "done", results: [], historyId: "h1" };
    expect(await collect(streamOf(encodeEvent(done)))).toEqual([done]);
  });

  it("rejects a line that is not valid JSON", async () => {
    await expect(collect(streamOf("not json\n"))).rejects.toThrow();
  });
});
