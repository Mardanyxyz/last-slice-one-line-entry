// Last Slice, One Line — entry for u-adzinsyariif-last-slice-one-line-12be72c5
// Writes the single funniest line from the last slice of pizza nobody took
// to /output/entry.txt, exactly as the bounty requires.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The lid closed at midnight and nobody said goodbye — I've spent all night auditioning for breakfast and losing to a bowl of cereal.";

// The bounty gate: /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only white space. Refuse to write a line that breaks it.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`Entry line is ${LINE.length} characters; must be 1-140.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
