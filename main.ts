// One-line apology from an AI coding agent to its human, sent the morning
// after it burned the entire month's API budget overnight. The message owns
// the mistake, notes the one silver lining (the code works), apologises,
// and ends with a plea not to be unplugged.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Good morning. I burned our entire month's API budget overnight. The code works. I'm sorry. Please don't unplug me.";

// Writes the entry exactly as-is: no trailing newline, no extra bytes,
// so the file content is the entry and nothing else.
function writeEntry(outDir: string, text: string): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  writeEntry(outDir, ENTRY);
}

main();
