import { describe, expect, it } from "vitest";
import { MAX_CHECK_BODY_BYTES, readBodyWithLimit } from "@/lib/request-body";

const post = (body: BodyInit, headers: Record<string, string> = {}) =>
  new Request("http://localhost/api/check", { method: "POST", body, headers, duplex: "half" } as RequestInit);

/** A body stream without Content-Length, delivered in several chunks. */
function streamed(parts: Array<string | Uint8Array>): ReadableStream<Uint8Array> {
  const encoder = new TextEncoder();
  return new ReadableStream({
    start(controller) {
      for (const part of parts) controller.enqueue(typeof part === "string" ? encoder.encode(part) : part);
      controller.close();
    },
  });
}

describe("readBodyWithLimit", () => {
  it("returns the body text, including multi-byte characters split across chunks", async () => {
    const text = JSON.stringify({ text: "Đức, N. M. (2024). Ứng dụng — “AR”." });
    const bytes = new TextEncoder().encode(text);
    const split = text.indexOf("Đ") + 1; // byte offset of the 2-byte "Đ" (everything before it is ASCII)
    expect(await readBodyWithLimit(post(text), 1000)).toEqual({ ok: true, text });
    // Chunk boundary in the middle of "Đ": chunks must be joined before decoding.
    const chunks = [bytes.slice(0, split), bytes.slice(split)];
    expect(await readBodyWithLimit(post(streamed(chunks)), 1000)).toEqual({ ok: true, text });
  });

  it("rejects a declared Content-Length above the limit without reading", async () => {
    const request = post("small", { "content-length": "999999" });
    expect(await readBodyWithLimit(request, 100)).toEqual({ ok: false, reason: "too_large" });
  });

  it("rejects a body that grows past the limit even without Content-Length", async () => {
    const request = post(streamed(["a".repeat(60), "b".repeat(60)]));
    expect(await readBodyWithLimit(request, 100)).toEqual({ ok: false, reason: "too_large" });
  });

  it("accepts the largest valid check: 20,000 characters that each need escaping in JSON", async () => {
    const body = JSON.stringify({ text: "\u0001".repeat(20_000) });
    expect(new TextEncoder().encode(body).byteLength).toBeLessThanOrEqual(MAX_CHECK_BODY_BYTES);
    expect((await readBodyWithLimit(post(body), MAX_CHECK_BODY_BYTES)).ok).toBe(true);
  });

  it("treats a missing body as empty text", async () => {
    const request = new Request("http://localhost/api/check", { method: "POST" });
    expect(await readBodyWithLimit(request, 100)).toEqual({ ok: true, text: "" });
  });
});
