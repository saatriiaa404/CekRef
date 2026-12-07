// CLI: npm run testset:build
// Converts the manually labeled sheet data/verifikasi-testset.md into data/testset.json.
// Stops without writing if any entry has no label, several labels, or duplicate text.
import { readFileSync, writeFileSync } from "node:fs";
import { convertSheet } from "../src/lib/testset-sheet";

const SHEET = "data/verifikasi-testset.md";
const OUTPUT = "data/testset.json";

const { entries, discarded, problems } = convertSheet(readFileSync(SHEET, "utf8"));

if (problems.length > 0) {
  console.error(`${SHEET} belum siap dikonversi:`);
  for (const problem of problems) console.error(`- ${problem}`);
  process.exit(1);
}

writeFileSync(OUTPUT, `${JSON.stringify(entries, null, 2)}\n`);

const count = (label: string) => entries.filter((entry) => entry.label === label).length;
console.log(`${OUTPUT}: ${entries.length} entri (${count("real")} real, ${count("problematic")} problematic)`);
console.log(`Dibuang: ${discarded.length > 0 ? discarded.join(", ") : "-"}`);
