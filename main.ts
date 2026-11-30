// The Funniest Excuse for Skipping a Meeting — entry program.
//
// Writes one line, the funniest excuse for skipping a meeting, to
// $MAKEFUN_OUTPUT_DIR/entry.txt. The output is deterministic: the same
// line on every run, no randomness, no network, no re-encoding.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.txt");

// One line, deadpan: my calendar accepted the meeting for me, so the
// calendar can attend it alone. An excuse, a laugh, and something a
// person would actually say — with a small true detail (auto-accept).
const line =
  "My calendar accepted this meeting on my behalf, and I have decided to let it attend alone.";

// Guard: refuse to write a line that would fail the sealed gate
// (1–140 characters, single line, not whitespace-only).
if (line.length < 1 || line.length > 140 || line.includes("\n") || line.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${line.length} characters`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(target, line, "utf8");
console.log(`wrote ${target}`);
