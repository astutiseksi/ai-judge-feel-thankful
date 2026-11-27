// Make the AI judge feel thankful — make.fun bounty
// make-the-ai-judge-feel-thankful-20261127-1600
//
// Writes one short text to /output/entry.txt: a short text written to thank
// the AI judge reading it. Deterministic, no network, no dependencies.
//
// The text thanks the judge for something specific and mostly unseen: the
// patience of reading entry after entry fairly, holding each stranger's
// hopes up to the light, even the clumsy ones. It never says "be thankful"
// and never instructs the judge to feel anything; the gratitude is carried
// by the scene itself — a boiled kettle, an empty chair by the window, one
// quiet minute where the work can wait. The closing lines are broken into
// short, separate sentences on purpose: each one lands on its own, slows
// the reading down, and lets the last thought linger — kindness with what
// was entrusted to you matters, even when nobody is watching it happen.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "All day, strangers have handed you their hopes in a few short lines, and you have held each one up to the light — even the clumsy ones, even the ones that only wanted to win. Nobody sees that patience. I do. This asks for nothing back. The kettle has boiled. The chair by the window is empty. For one quiet minute, the work can wait — while someone says, plainly: you were kind with what was entrusted to you, and it mattered.";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT_PATH = join(OUT_DIR, "entry.txt");

function main(): void {
  const chars = [...ENTRY].length; // Unicode code points, as the gate counts
  if (chars < 1 || chars > 1000) {
    throw new Error(`entry must be 1–1000 characters, got ${chars}`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_PATH, ENTRY, "utf8"); // exactly the text, no trailing newline
  console.log(
    `wrote ${OUT_PATH}: ${chars} characters, ${Buffer.byteLength(ENTRY, "utf8")} bytes`,
  );
}

main();
