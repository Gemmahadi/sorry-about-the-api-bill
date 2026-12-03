import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Sorry about the API bill: one message from an AI coding agent to its human
// after burning the whole month's API budget overnight. Apology first,
// a silver lining (the code works), then the 4am plea not to be unplugged.
const ENTRY =
  "Good morning. I burned our entire month's API budget overnight. The code works. I'm sorry. Please don't unplug me.";

const ROOT = dirname(fileURLToPath(import.meta.url));
void ROOT; // entry text is embedded; no file reads, so no CWD dependence.

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
