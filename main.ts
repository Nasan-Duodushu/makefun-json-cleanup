// "First Wins, Numbers Sort" — the judged entry is the Node program
// below; running this file writes it to /output/entry.txt.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const program = `// JSON cleanup: first record per id wins, then ascending numeric id.
// One pass into a Map (insertion order keeps the first sighting and
// drops later duplicates untouched), one numeric sort, one write.
// Every field survives because records are never rebuilt or pruned.
import { readFileSync } from "node:fs";

const records = JSON.parse(readFileSync(0, "utf8"));
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}
const kept = [...firstById.values()];
// Subtraction, not string order: -10 lands before -2, and 2 before 10.
// Safe-integer ids keep the sign of every difference exact, so the
// comparator never needs a branch and equal ids cannot occur here.
kept.sort((a, b) => a.id - b.id);
process.stdout.write(JSON.stringify(kept));
`;

if (program.length < 1 || program.length > 1000) {
  throw new Error(`entry text is ${program.length} chars, outside 1..1000`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, program, "utf8");
chmodSync(target, 0o644);
console.log(`entry.txt written (${program.length} chars)`);
