// The Self-Checkout Is Judging You — entry program.
//
// Writes exactly one remark to /output/entry.txt. Deterministic:
// the same bytes on every run.
//
// The line: "Your tote bag says 'Save the Planet'. You just bought a
// 24-pack of bottled water. Irony logged."
// The machine speaks as a smug, petty till that reads what the shopper
// carries and buys: the tote bag's slogan, then a 24-pack of bottled
// water — and logs the contradiction like data. "Irony logged" is a
// two-word log entry, the machine's own voice, and the sting lands cold
// at the end with no setup paragraph. No "unexpected item in the
// bagging area", no "please wait for assistance", no twelve yoghurts:
// the joke is the shopper's own hypocrisy, caught by a machine that
// weighs everything, including slogans.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Your tote bag says 'Save the Planet'. You just bought a 24-pack of bottled water. Irony logged.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
