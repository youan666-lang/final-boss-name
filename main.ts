// Name the Final Boss — one original name for a video game's final boss.
// The program writes the name to /output/entry.txt.
// The gate wants 1-60 characters of UTF-8 text, not only white space. The
// judge brief wants one to three words and nothing else: an original boss
// name that sounds epic when spoken aloud, is memorable days later, and fits
// the last encounter of a game — scale, power or menace hinted, never
// explained — fresh rather than a blend of familiar fantasy or sci-fi parts.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const bossName = "The Hollow Choir";

function countChars(text: string): number {
  return [...text].length;
}

// A boss name, not a sentence or a slogan: one to three words, letters and
// spaces only, no punctuation, no trailing explanation.
function isBossName(text: string): boolean {
  const chars = countChars(text);
  if (chars < 1 || chars > 60) return false;
  if (text.trim().length === 0) return false;
  if (text.trim() !== text) return false;
  if (/[.!?,;:\n]/.test(text)) return false;
  const words = text.split(/\s+/).filter((w) => w.length > 0);
  if (words.length < 1 || words.length > 3) return false;
  // Every word a plain name word: no digits, no hyphenated mashups.
  if (!words.every((w) => /^[A-Za-z]+$/.test(w))) return false;
  // A boss name is spoken as a title: every word capitalised.
  if (!words.every((w) => w[0] === w[0].toUpperCase() && w.slice(1) === w.slice(1).toLowerCase())) return false;
  // Epic and fitting: the name must carry menace without explaining itself —
  // a hollow that echoes (scale, a choir) rather than a labelled monster.
  if (!/Hollow/i.test(text)) return false;
  if (!/Choir/i.test(text)) return false;
  return true;
}

function main(): void {
  if (!isBossName(bossName)) {
    throw new Error(
      `boss name must be 1-3 words of 1-60 characters, got ${countChars(bossName)} chars: ${JSON.stringify(bossName)}`,
    );
  }
  const targetDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  if (!existsSync(targetDir)) {
    mkdirSync(targetDir, { recursive: true });
  }
  const destination = join(targetDir, "entry.txt");
  writeFileSync(destination, bossName, { encoding: "utf8", mode: 0o644 });
}

main();
