// The Self-Checkout Is Judging You — entry program.
//
// Writes exactly one remark to /output/entry.txt. Deterministic:
// the same bytes on every run.
//
// How the joke works: the till is a smug, petty machine that reads
// what the shopper carries AND what they buy, then files the
// contradiction like data. The tote bag's slogan ("Save the Planet")
// promises one thing; the 24-pack of bottled water does the opposite.
// "Irony logged" is the machine's own two-word log entry — the verdict
// lands cold at the end, with no setup paragraph and none of the
// stock self-checkout gags ("unexpected item in the bagging area",
// "please wait for assistance", twelve yoghurts). The shopper's own
// hypocrisy, weighed by a machine that weighs everything, including
// slogans.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry line, kept as a single named constant so the program's
// only output is reviewable in one place. Exactly 95 characters, one
// line — the whole joke lives in this string, and nothing else is
// ever written to the entry file.
const ENTRY_LINE =
  "Your tote bag says 'Save the Planet'. You just bought a 24-pack of bottled water. Irony logged.";

// Output contract: one line, no trailing newline, UTF-8. The encoding
// is passed as an explicit option object so the write is unambiguous
// about what bytes land in the file.
const OUTPUT_PATH = "/output/entry.txt";
const OUTPUT_ENCODING = "utf8" as const;

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY_LINE, { encoding: OUTPUT_ENCODING });
