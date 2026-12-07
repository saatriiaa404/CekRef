// POST /api/check — runs the full check for a pasted reference list and streams progress.
// Response: newline-delimited JSON events (see src/lib/check-stream.ts).
import { checkReferences } from "@/engine/check";
import { encodeEvent, type CheckStreamEvent } from "@/lib/check-stream";
import { getCrossref } from "@/lib/crossref-server";
import { db } from "@/lib/db";
import { saveCheckHistory } from "@/lib/history";
import { hasCompletedPreTest } from "@/lib/pretest";
import { MAX_CHECK_BODY_BYTES, readBodyWithLimit } from "@/lib/request-body";
import { getCurrentUser } from "@/lib/session";
import { validateReferenceInput } from "@/lib/validation";

const jsonError = (message: string, status: number) => Response.json({ error: message }, { status });

export async function POST(request: Request): Promise<Response> {
  const user = await getCurrentUser();
  if (!user) return jsonError("Silakan masuk terlebih dahulu.", 401);
  if (!(await hasCompletedPreTest(db, user.id))) {
    return jsonError("Kerjakan pre-test terlebih dahulu sebelum memeriksa daftar pustaka.", 403);
  }

  const body = await readBodyWithLimit(request, MAX_CHECK_BODY_BYTES);
  if (!body.ok) return jsonError("Maksimal 50 referensi / 20.000 karakter per pemeriksaan.", 413);

  let text: unknown;
  try {
    ({ text } = JSON.parse(body.text) as { text?: unknown });
  } catch {
    return jsonError("Permintaan tidak valid.", 400);
  }
  if (typeof text !== "string") return jsonError("Permintaan tidak valid.", 400);

  const validation = validateReferenceInput(text);
  if (!validation.ok) return jsonError(validation.error, 400);

  const crossref = await getCrossref();
  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (event: CheckStreamEvent) => controller.enqueue(encoder.encode(encodeEvent(event)));
      try {
        send({ type: "progress", done: 0, total: validation.entryCount });
        const results = await checkReferences(text, {
          crossref,
          onProgress: (done, total) => send({ type: "progress", done, total }),
        });
        const historyId = await saveCheckHistory(db, user.id, results);
        send({ type: "done", results, historyId });
      } catch (error) {
        console.error("Check failed:", error);
        send({ type: "error", message: "Terjadi kesalahan saat memeriksa. Coba lagi beberapa saat lagi." });
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: { "Content-Type": "application/x-ndjson; charset=utf-8", "Cache-Control": "no-store" },
  });
}
