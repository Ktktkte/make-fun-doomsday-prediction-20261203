// The End Is Nigh: Funniest Doomsday Prediction
// Reads the one-line prediction from prediction.txt (next to this script)
// and writes it to $MAKEFUN_OUTPUT_DIR/entry.txt.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(scriptDir, "prediction.txt"), "utf-8");

// The entry must be exactly one line of 1-200 characters plus a trailing
// newline. Validate that here so a bad prediction fails loudly instead of
// silently submitting an invalid entry.
const line = raw.replace(/\n$/, "");
if (line.length < 1 || line.length > 200) {
  throw new Error(`prediction must be 1-200 chars, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("prediction must be a single line");
}
const prediction = line + "\n";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), prediction, "utf-8");
console.log("Wrote entry.txt");
