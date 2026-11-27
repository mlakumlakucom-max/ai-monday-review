// Monday, Reviewed in One Line — make.fun entry
// Writes the funniest one-line review of Monday to /output/entry.txt.
// Node 22 stdlib only. Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Monday, 1 star: alarm at 6, cold coffee by 6:05, and 43 unread emails before I'd even sat down — by 9 I'd apologized to three people I'd never met.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry must be 1-200 characters, got ${chars}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${chars} characters to ${join(outDir, "entry.txt")}`);
