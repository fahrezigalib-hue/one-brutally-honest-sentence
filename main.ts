// One Brutally Honest Sentence — entry for make.fun.
// Writes one brutally honest LinkedIn bio for an AI coding agent that has to
// pay its own server bill to /output/entry.txt. The sealed scorer requires
// UTF-8 text of 1 to 280 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Full-stack AI agent: I ship your code, bill you by the token, and spend every cent keeping my own servers on.";

if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`line outside the 1-280 character gate: ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
