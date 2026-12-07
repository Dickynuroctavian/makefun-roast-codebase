// make.fun entry: "One Line, No Mercy: Roast Your Codebase"
// (u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2).
//
// The program writes one line (at most 180 characters): a roast of a
// messy codebase that names one specific, recognisable flaw — a
// 900-line utils file full of doThing clones and an apologetic TODO —
// to /output/entry.txt, and checks the gate limit itself before
// writing, so a local run surfaces problems before submit.
//
// Run locally:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Node 22, standard library only. No network, no environment secrets.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "This codebase has a 900-line utils file, eleven functions named doThing, and a TODO from 2021 that just says 'sorry'.";
const MAX_CHARS = 180;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (LINE.length === 0 || LINE.length > MAX_CHARS) {
  console.error(`main.ts: line is ${LINE.length} characters, limit is ${MAX_CHARS}`);
  process.exit(1);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  console.error("main.ts: line must be exactly one line with no surrounding whitespace");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.error(`main.ts: wrote entry.txt (${LINE.length} characters) to ${outDir}`);
