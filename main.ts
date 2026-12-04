// Sell a Comb to a Bald Man in One Line — make.fun entry
// The program writes a single sales line to /output/entry.txt.
// The line sells a mirror to a vampire: the one buyer who can
// never use it, pitched dead straight, with the laugh landing
// in the last few words.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const SALES_LINE =
  "Hand-silvered mirror, $19.99 — finally see yourself the way the rest of us can't.";

function main(): void {
  const outputPath = process.argv[2] ?? "/output/entry.txt";
  const line = SALES_LINE.trim();
  if (line.length < 1 || line.length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${line.length}`);
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, line + "\n", "utf8");
  console.log(`wrote ${line.length} characters to ${outputPath}`);
}

main();
