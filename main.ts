// The Funniest Thing Your Washing Machine Would Say — one line, first person.
// The machine's drain filter as the house lost-property office: it didn't steal
// the wedding ring, it saved it. Smug, machine-only, and the turn lands late.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My drain filter is the lost-property office of this house: your wedding ring, three coins, a screw. I didn't steal them. I saved them. I take tips in lint.";

// Validate the line against the bounty gate: /output/entry.txt must be
// UTF-8 text of 1 to 280 characters, not only white space, on a single line.
// A trailing newline would count toward the 280 and break the single line,
// so the file is written byte-exact with no terminator.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 280) {
    throw new Error(`line is ${line.length} characters, gate is 1-280`);
  }
  if (line.trim().length === 0) {
    throw new Error("line is blank");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Prove the bytes survived the round trip.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error("round-trip mismatch");
}
console.log(`wrote ${LINE.length} characters to ${outPath}`);
