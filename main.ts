// Quantum One-Liner Sprint — one funny line, spoken by a quantum computer.
//
// The entry is a program that writes exactly one line of at most 280
// characters to /output/entry.txt. The line is a fixed, hand-written joke:
// the quantum computer answers for itself, in its own voice.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The line. Superposition runs every option at once; measurement
// collapses it — here, onto the worst one. That is the whole joke:
// a machine that holds all possibilities and still picks badly.
const LINE: string =
  "I'm not indecisive — I'm running every option at once and collapsing on the worst one.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 280;

function main(): void {
  // Self-check the gate the sealed scorer enforces: 1 to 280
  // characters of UTF-8 text, not only white space. Fail loudly
  // instead of writing an entry that can never be judged.
  if (LINE.length < 1 || LINE.length > MAX_CHARS) {
    throw new Error(`line must be 1-${MAX_CHARS} characters, got ${LINE.length}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("line must not be only white space");
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");
  console.log(LINE);
}

main();
