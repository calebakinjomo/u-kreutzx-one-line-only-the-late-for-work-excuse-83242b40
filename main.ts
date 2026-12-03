// One Line Only: The Late-for-Work Excuse Contest
// Entry: a single one-line excuse for being late to work.
// The program writes the entry to /output/entry.txt and prints it to stdout.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry I'm late — my flatmate sold the front door on Facebook Marketplace, so I had to stay and hand it to the buyer.";

if (ENTRY.length === 0 || ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("ENTRY must be exactly one non-empty line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
