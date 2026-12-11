// It Works on My Machine: One Line Excuse entry (Node 22, standard library only):
// the entry is the entry.txt beside this file, and this program writes
// it verbatim to /output/entry.txt. The gate takes UTF-8 text of 1 to
// 200 characters; this entry is exactly one line, one sentence,
// 149 characters.
//
// Why this line: it opens with "because", so it reads as the sentence
// that comes straight after "it works on my machine". It names the
// exact thing that differed twice over — Tuesday's cached build and
// the .env nobody documented — and the exact hour and the exact person
// watching: the CEO clicked it live at 9am in front of the client.
// Every developer has lived some version of that morning, which is
// what makes it land in one read instead of needing a second pass.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const entryPath = new URL('./entry.txt', import.meta.url);
// Validate the entry before writing it: the gate takes UTF-8 text of
// 1 to 200 characters, exactly one line with no trailing newline, and
// at least one non-whitespace character. Fail loudly here rather than
// shipping an entry the gate would refuse.
function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry is ${text.length} characters, outside the 1-200 gate`);
  }
  if (text.trim().length === 0) {
    throw new Error('entry must contain at least one non-whitespace character');
  }
  if (text.endsWith('\n') || text.split('\n').length !== 1) {
    throw new Error('entry must be exactly one line with no trailing newline');
  }
}

const entry = readFileSync(entryPath, 'utf8');
validateEntry(entry);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry);
