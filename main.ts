// Viral AI One-Line Jokes — entry program (Node 22, stdlib only).
//
// Writes one original one-line joke to entry.txt inside the output
// directory (MAKEFUN_OUTPUT_DIR, default /output). Deterministic:
// every run writes the same single line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I asked my AI for dating advice, and it matched me with the only person who talks to it more than I do — itself.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE + "\n", "utf8");
