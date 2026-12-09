// Entry for make.fun's "Best AI Shorts Formula — Lock Hook, Caption
// & Retention" bounty
// (u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703),
// Node 22, standard library only.
//
// The task: one text, 1 to 280 characters, that is a formula for
// making AI Shorts of 60 seconds or under, with a hook template, a
// caption system, a retention beat map and a tool chain, applied beat
// by beat to the example Short "I Let My AI Farm a Testnet While I
// Slept". The judge weighs, in order: it must be such a formula at
// all; the hook lock must give an exact first-two-seconds template
// (opening frame, first line, open loop) precise enough to copy; the
// caption system must give concrete style rules; the retention map
// must lay out second-by-second beats with named re-hook points and
// an ending that pays off the loop; and the tool chain and settings
// must be specific enough to rerun tomorrow.
//
// The line below compresses all four locks into one dense formula
// line, applied to the example Short beat by beat: the hook is the
// 06:00 alarm over a balance that moved overnight, with the first
// line planting the open loop ("then it broke"); captions are
// word-by-word, white, bottom-third, highlighting times and amounts
// — the numbers the viewer tracks; the beats map the 30 seconds
// (alarm, the three overnight moves, the failure, the balance now
// plus the question tomorrow answers, looping back to the start);
// and the tool chain names CapCut auto-captions in 9:16.
//
// The program writes the line to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 280 characters, not only
// whitespace). Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the line.
const LINE = "HOOK 0-2s: 06:00 alarm, balance moved, 'My AI earned while I slept — then it broke'; CAPS word-by-word white bottom-third, highlight times/amounts; BEATS 0-5 alarm, 5-15 02:00/03:30/05:00 moves, 15-22 failure, 22-30 balance now + 'did it recover?'; TOOLS CapCut auto-caps 9:16.";

const MAX_CHARS = 280;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the line is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the line is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the line contains a newline');
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, LINE + '\n', 'utf8');
if (readFileSync(target, 'utf8') !== LINE + '\n') {
  console.error(`mismatch: ${target} is not the line`);
  process.exit(1);
}
console.log(`wrote ${target} (${LINE.length} chars)`);
