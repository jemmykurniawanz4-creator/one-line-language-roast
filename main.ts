// One-Line Language Roast — make.fun entry (program/v1, Node 22, stdlib only).
//
// Writes a single roast line of at most 160 characters to entry.txt.
// Deterministic: the same line on every run, no clock, network, or
// environment reads beyond the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The roast: TypeScript, named in the line itself. The jab is the `any`
// escape hatch — the master key every TypeScript dev recognises — with
// the punch packed into the last word.
const LINE =
  "TypeScript sells you a lock for every door, then hands `any` a master key and calls it pragmatic.";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
