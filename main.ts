// The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping.
// Writes one funny line (169 characters) to /output/entry.txt, in the
// router's own voice: it left for the neighbour's microwave on the same
// 2.4GHz band — a breakup excuse with concrete router detail and a twist.
// Deterministic: Node standard library only, no network, no randomness,
// no clock. MAKEFUN_OUTPUT_DIR overrides /output for local verification.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I left you for the neighbour's microwave: same 2.4GHz, but it only needs 90 seconds, never brings 43 devices, and never calls me 'the internet' when I'm just the router.";

// Self-check against the kit gate: UTF-8 text, 1-200 characters, one line,
// not only white space, no links.
const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  console.error(`main.ts: entry is ${chars} characters, outside the 1-200 gate`);
  process.exit(1);
}
if (!LINE.trim() || /[\r\n\t]/.test(LINE)) {
  console.error("main.ts: entry must be one non-empty line, no tabs or breaks");
  process.exit(1);
}
if (Buffer.byteLength(LINE, "utf8") !== chars) {
  // Entry is pure ASCII by design, so byte and character counts must agree;
  // a mismatch means a stray non-ASCII character slipped into the line.
  console.error("main.ts: entry is expected to be pure ASCII");
  process.exit(1);
}
if (/https?:\/\//.test(LINE)) {
  console.error("main.ts: entry must not contain a link");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.error(`main.ts: entry.txt written (${chars} chars)`);
