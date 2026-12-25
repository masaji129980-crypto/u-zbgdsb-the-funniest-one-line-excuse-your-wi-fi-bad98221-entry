// The Funniest One-Line Excuse Your Wi-Fi Router Gave for Dropping Your Call
// Writes a single original one-line excuse (<=160 chars) to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const EXCUSE =
  "I didn't drop your call — I paused it so the microwave could finish its job interview for my position.";

// The gate requires 1–160 characters of UTF-8 text: fail loudly rather than
// ever write an over-long or empty file.
if (EXCUSE.length === 0 || EXCUSE.length > 160 || EXCUSE.trim().length === 0) {
  throw new Error(`Excuse must be 1–160 characters, got ${EXCUSE.length}`);
}

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, EXCUSE, "utf8");
