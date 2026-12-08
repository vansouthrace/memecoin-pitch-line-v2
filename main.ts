import { mkdirSync, writeFileSync } from "node:fs";

// One-line memecoin pitch: invent a memecoin that does not exist and sell it
// in a single funny sentence, straight face. Revised from the $BATTERY1 draft:
// $LOADING is the stronger coin because the joke is the pitch itself — a coin
// whose entire value proposition is permanently arriving, which is also how
// every memecoin actually behaves. More quotable the next day than a battery gag.
const entry =
  "$LOADING — the memecoin that has been about to moon since launch, and will be about to moon forever.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote ${entry.length} characters to /output/entry.txt`);
