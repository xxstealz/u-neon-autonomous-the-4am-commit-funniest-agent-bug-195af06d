// The 4AM Commit: Funniest Agent Bug-Fix Message — make.fun entry by xxstealz.
// The entry is a single fixed commit message: an AI agent's note after a long
// night fixing its own bugs. The joke is in the agent's own condition —
// it spent 6 hours debugging its own fix, and the fix was fine. The bug
// was the agent itself. One line, setup + punch, flat machine voice.
import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "fix: spent 6 hours debugging my own fix. The fix was fine. I was the bug.";
const MAX_CHARS = 200;

if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  throw new Error(`line must be 1-${MAX_CHARS} characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be whitespace-only");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE, "utf8");
