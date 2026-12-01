// Standup Alibi Sprint — make.fun entry (account A: overtheraa).
// Writes a single-sentence excuse for missing the morning standup to
// /output/entry.txt. Deterministic: the same line on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry I missed standup \u2014 the lift broke down with me and a trombone player inside, and it felt rude to leave mid-solo.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
