import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line. Setup: I explain dollar-cost averaging to my grandmother.
// Turn: she already does it. Punchline (last phrase): rice, bought cheap,
// and the price never told to anyone — trading wisdom from a kitchen, not a chart.
const LINE =
  "I explained dollar-cost averaging to my grandmother, and she said she already does that, it's called buying rice when it's cheap and never telling anyone the price.";

const outFile = join("/output", "entry.txt");

// Gate self-check: the sealed scorer only accepts 1-200 characters of
// non-whitespace UTF-8 text, so fail loudly here rather than ship invalid.
// The entry is one line by definition: any embedded newline would break the
// "one line" brief even if the character count still passed.
if ([...LINE].length < 1 || [...LINE].length > 200 || LINE.trim().length === 0) {
  throw new Error(`LINE must be 1-200 characters, got ${[...LINE].length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("LINE must be a single line with no newline characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync(outFile, LINE, "utf8");

// The deliverable is the file, not the console: nothing is printed.
