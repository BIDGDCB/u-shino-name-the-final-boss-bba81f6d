// Name the Final Boss.
// Writes one original final boss name (1-3 words, <=60 chars) to
// /output/entry.txt. "The Hollow Sovereign" — a ruler defined by absence:
// no crown, no kingdom, no mercy left, just the empty throne at the end of
// the game that still demands to be knelt before. It sounds heavy when said
// aloud, sticks in the head, and hints at a last encounter against something
// that has already devoured everything else.
//
// Run: node main.ts  (writes /output/entry.txt; override with
// MAKEFUN_OUTPUT_DIR for a local run)
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY = 'The Hollow Sovereign';

if ([...ENTRY].length > 60) throw new Error('entry over 60 characters');
if (ENTRY.trim().split(/\s+/).length > 3) throw new Error('entry over 3 words');
if (!ENTRY.trim()) throw new Error('entry is empty');

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'entry.txt'), ENTRY, 'utf8');
console.log(ENTRY);
