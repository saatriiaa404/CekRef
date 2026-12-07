// CLI: npm run crossref:record (test fixtures) and npm run demo:record (demo scenario).
// Usage: tsx scripts/record-crossref.ts <references.txt> <recording.json>
// Runs the real pipeline against the live Crossref API and saves the (trimmed) responses, so the
// integration tests and the demo run offline. Sends no contact email: recordings are made anonymously.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { checkReferences } from "../src/engine/check";
import { createCrossrefClient } from "../src/lib/crossref";
import { trimRecording } from "../src/lib/crossref-recording";
import { createMemoryCache } from "../src/lib/memory-cache";

async function main(): Promise<void> {
  const [input, output] = process.argv.slice(2);
  if (!input || !output) {
    console.error("Cara pakai: tsx scripts/record-crossref.ts <referensi.txt> <rekaman.json>");
    process.exit(1);
  }
  if (!existsSync(input)) {
    console.error(`File tidak ditemukan: ${input}`);
    process.exit(1);
  }

  const cache = createMemoryCache();
  const crossref = createCrossrefClient({ cache, mailto: "" });
  const results = await checkReferences(readFileSync(input, "utf8"), {
    crossref,
    onProgress: (done, total) => process.stderr.write(`\rMerekam ${done}/${total}...`),
  });
  process.stderr.write("\n");

  if (results.some((r) => r.reasons.some((reason) => reason.startsWith("Crossref tidak dapat dihubungi")))) {
    console.error("Sebagian permintaan gagal; file tidak ditulis. Coba lagi.");
    process.exit(1);
  }

  const recording = trimRecording(cache.toJSON());
  mkdirSync(dirname(output), { recursive: true });
  writeFileSync(output, `${JSON.stringify(recording, null, 2)}\n`);
  console.log(`Tersimpan ${Object.keys(recording).length} respons ke ${output}`);
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
