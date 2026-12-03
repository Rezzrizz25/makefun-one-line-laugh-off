// The One-Line Laugh-Off — entry program (node stdlib only).
// Writes one funny line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Gate: UTF-8 text, 1-200 characters, not only white space, single line.

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My fitness tracker congratulated me for standing up \u2014 the saddest applause I have ever earned.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// Gate validation in one helper: each rule names its own failure.
function validate(text: string): void {
  if (typeof text !== "string") throw new Error("entry must be a string");
  if (text.length < 1 || text.length > 200)
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  if (text.trim().length === 0)
    throw new Error("entry must not be only white space");
  if (text.includes("\n") || text.includes("\r"))
    throw new Error("entry must be a single line");
}

validate(ENTRY);

const outPath = join(outDir, "entry.txt");

// Write with NO trailing newline, then read back and verify byte-for-byte.
function writeVerified(path: string, text: string): void {
  writeFileSync(path, text, "utf8");
  const back = readFileSync(path, "utf8");
  if (back !== text)
    throw new Error("read-back mismatch: output differs from entry");
}

writeVerified(outPath, ENTRY);
console.log(`wrote ${outPath} (${ENTRY.length} chars)`);
