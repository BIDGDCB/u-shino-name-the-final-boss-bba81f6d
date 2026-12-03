// Name the Final Boss — entry writer for make.fun.
// Writes one original final-boss name to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a single original boss name, three words, nothing else.
const BOSS_NAME = "The Hollow Sovereign";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const text = BOSS_NAME.trim();
  if (text.length < 1 || text.length > 60) {
    throw new Error(`entry must be 1-60 characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // The judge weighs a name of one to three words: refuse anything longer
  // so a stray extra word can never slip into the entry.
  const words = text.split(/\s+/).filter((w) => w.length > 0);
  if (words.length < 1 || words.length > 3) {
    throw new Error(`entry must be 1-3 words, got ${words.length}`);
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters (${words.length} words) to ${target}`);
}

main();
