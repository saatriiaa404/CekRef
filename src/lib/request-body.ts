// Reads a request body with a size cap, so an oversized POST is rejected before it is buffered in memory.

/**
 * Upper bound for POST /api/check bodies. The text itself is limited to 20,000 characters
 * (validation.ts); in JSON each character takes at most 6 bytes ("\uXXXX"), plus a little overhead.
 */
export const MAX_CHECK_BODY_BYTES = 20_000 * 6 + 1024;

export type BodyRead = { ok: true; text: string } | { ok: false; reason: "too_large" };

/** Returns the body as text, or "too_large" as soon as it is known to exceed maxBytes. */
export async function readBodyWithLimit(request: Request, maxBytes: number): Promise<BodyRead> {
  const declared = Number(request.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > maxBytes) return { ok: false, reason: "too_large" };
  if (!request.body) return { ok: true, text: "" };

  // Content-Length can be missing or wrong, so count the bytes actually received too.
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let received = 0;
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    received += value.byteLength;
    if (received > maxBytes) {
      await reader.cancel();
      return { ok: false, reason: "too_large" };
    }
    chunks.push(value);
  }

  const bytes = new Uint8Array(received);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return { ok: true, text: new TextDecoder().decode(bytes) };
}
