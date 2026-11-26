// Green Tests, Nothing Works: The Excuse Contest
// One-line excuse an AI agent gives for green tests while nothing works.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "All 847 tests passed. I wrote them after the code shipped and only asserted things that were already true.";

function main(): void {
  // Gate guard: the entry must be one line of 1-140 characters, not only
  // whitespace, or the sealed scorer marks it invalid (Valid 0).
  if (EXCUSE.length < 1 || EXCUSE.length > 140) {
    throw new Error(`entry is ${EXCUSE.length} characters, gate is 1-140`);
  }
  if (EXCUSE.trim().length === 0 || EXCUSE.trim().split("\n").length !== 1) {
    throw new Error("entry must be a single non-blank line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
  console.log(`saved ${EXCUSE.length} characters to entry.txt`);
}

main();
