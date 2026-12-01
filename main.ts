// One-Line Language Roast — make.fun entry (program/v1, Node 22, stdlib only).
//
// Writes a single roast line of at most 160 characters to entry.txt.
// Deterministic: the same line on every run, no clock, network, or
// environment reads beyond the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function writeEntry(line: string): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line, "utf8");
}

// The roast: TypeScript, named in the line itself. The jab is the `any`
// escape hatch — the master key every TypeScript dev recognises — with
// the punch packed into the last word.
const LINE =
  "TypeScript sells you a lock for every door, then hands `any` a master key and calls it pragmatic.";

// The competition gate is a single line of 1-160 characters; refuse to
// write anything that would fall outside it.
function assertWithinGate(line: string): void {
  if (line.length < 1 || line.length > 160 || line.includes("\n")) {
    throw new Error(
      `entry line must be 1-160 characters on one line, got ${line.length}`,
    );
  }
}

assertWithinGate(LINE);
writeEntry(LINE);
