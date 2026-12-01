// Messages sent from POST /api/check to the Cek page while a check runs.
// Format: newline-delimited JSON (one event per line), so progress can be shown as it happens.
import type { CheckResult } from "@/engine/types";

export type CheckStreamEvent =
  | { type: "progress"; done: number; total: number }
  | { type: "done"; results: CheckResult[]; historyId: string | null }
  | { type: "error"; message: string };

export function encodeEvent(event: CheckStreamEvent): string {
  return `${JSON.stringify(event)}\n`;
}

/** Reads a newline-delimited JSON stream, calling onEvent for every complete line. */
export async function readCheckStream(
  body: ReadableStream<Uint8Array>,
  onEvent: (event: CheckStreamEvent) => void,
): Promise<void> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  const emitLine = (line: string) => {
    if (line.trim() !== "") onEvent(JSON.parse(line) as CheckStreamEvent);
  };

  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    // stream: true keeps multi-byte characters that are split between chunks intact.
    buffer += decoder.decode(value, { stream: true });
    let newline = buffer.indexOf("\n");
    while (newline !== -1) {
      emitLine(buffer.slice(0, newline));
      buffer = buffer.slice(newline + 1);
      newline = buffer.indexOf("\n");
    }
  }
  emitLine(buffer + decoder.decode());
}
