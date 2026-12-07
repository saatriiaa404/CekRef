// CLI: npm run demo:load
// Copies the recorded Crossref responses for the demo (demo/crossref-cache.json) into the SQLite cache,
// so the demo scenario runs with DEMO_MODE=true on any laptop, without internet.
import "dotenv/config";
import { existsSync, readFileSync } from "node:fs";
import { createPrismaCache } from "../src/lib/cache";
import { loadRecording, parseRecording } from "../src/lib/crossref-recording";

const RECORDING = "demo/crossref-cache.json";

async function main(): Promise<void> {
  if (!existsSync(RECORDING)) {
    console.error(`File ${RECORDING} belum ada. Jalankan dulu: npm run demo:record (perlu internet).`);
    process.exit(1);
  }
  const recording = parseRecording(readFileSync(RECORDING, "utf8"));
  const { db } = await import("../src/lib/db");
  try {
    const count = await loadRecording(recording, createPrismaCache(db));
    console.log(`${count} respons Crossref untuk demo dimasukkan ke cache. Sekarang demo bisa dijalankan dengan DEMO_MODE=true.`);
  } finally {
    await db.$disconnect();
  }
}

main().catch((error: unknown) => {
  console.error("Terjadi kesalahan:", error);
  process.exit(1);
});
