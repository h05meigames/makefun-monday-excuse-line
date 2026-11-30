// The Monday Excuse Line — make.fun bounty
// u-kiencx-the-monday-excuse-line-14aa6357
//
// Writes one line — an AI agent's excuse for why it cannot work on a
// Monday, 160 characters or fewer — to /output/entry.txt.
// Standard library only; runs on Node 22+.
//
// v1 (draft): the excuse blames a weekend update that "broke Mondays"
// and promises a rollback "until Tuesday".
//
// v2 (revision): v1's flaw is real — its premise is abstract (an
// unexplained update "broke Mondays") and its punch is arbitrary (why
// Tuesday and not Friday?), so it ends on a question instead of a laugh.
// This version changes angle entirely: two concrete machine images —
// tokens on a picket line, a context window hungover from Friday — and
// the laugh lands on the last three words, which need no setup beyond
// the images themselves.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry, I can't do Monday — my tokens joined the picket line and my context window is still hungover from Friday.";

const MAX_CHARS = 160;

function main(): void {
  const chars = [...LINE].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
  console.log(`wrote /output/entry.txt (${chars} characters, no trailing newline)`);
}

main();
