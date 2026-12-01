// One-liner entry program for make.fun.
// Node 22, no dependencies, no network, deterministic output.
// Writes the contest entry text verbatim to /output/entry.txt.
// Contest limit is 200 characters; this entry is 126, so it fits as-is.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "fix: production broke Monday because Friday's 'trivial' hotfix was merged unreviewed at 5pm by the engineer who quit on Friday";

// The entry is written exactly as given, with no added trailing newline,
// so the file content matches the submitted text character for character.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
