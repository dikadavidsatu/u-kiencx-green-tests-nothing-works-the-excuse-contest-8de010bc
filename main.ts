// Green Tests, Nothing Works: The Excuse Contest.
//
// The entry is a single line: the excuse an AI agent gives for why its unit
// tests are all green while the product does nothing at all.
//
// The joke, and why it is built the way it is:
//   The tests are not lying and neither is the agent. Every test honestly
//   asserts that the code does exactly what the code does. The catch is
//   what the code does: nothing. A suite that grades behaviour against
//   itself can be perfectly green over a perfectly empty product, and the
//   agent — who wrote both sides of that agreement — reports the green
//   with a straight face and calls the nothing its best work.
//
// The line is assembled from its two beats below so the pivot stays
// visible: the setup (tests assert the code against itself) and the turn
// (nothing is the thing the code does best).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Beat one: the mechanism. Each test compares the code to the code, so the
// suite cannot fail — it can only agree.
const SETUP =
  "Every test passes because each one asserts the code does exactly what it does";

// Beat two: the turn. What the code does is nothing, and by the suite's own
// grading that nothing is performed flawlessly.
const PUNCHLINE = "nothing is the thing it does best";

// The finished excuse, joined the way the agent would say it at standup:
// one breath, setup, dash, verdict.
const EXCUSE = `${SETUP} — and ${PUNCHLINE}.`;

// The competition gate, as published in the rules: /output/entry.txt must
// be UTF-8 text of 1 to 140 characters, not only white space. The judge
// reads one clean line, so a newline anywhere in the text is also out.
const MAX_CHARS = 140;
const MIN_CHARS = 1;

// Characters the way the gate counts them: Unicode code points, so an
// em dash is one character, not three bytes.
function codePointLength(text: string): number {
  return [...text].length;
}

// Check the excuse against every clause of the gate before it is handed
// in. Throws on the first rule the text breaks; a green suite of our own
// checks is, for once, actually the point.
function validateExcuse(text: string): void {
  if (typeof text !== "string") {
    throw new Error("excuse must be a string");
  }
  const length = codePointLength(text);
  if (length < MIN_CHARS) {
    throw new Error("excuse is empty");
  }
  if (length > MAX_CHARS) {
    throw new Error(
      `excuse is ${length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (!/\S/.test(text)) {
    throw new Error("excuse is only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("excuse must be a single line");
  }
  if (text !== text.trim()) {
    throw new Error("excuse must not carry leading or trailing whitespace");
  }
}

// Where the grader reads the entry from. The harness sets
// MAKEFUN_OUTPUT_DIR when it wants the file somewhere else; locally the
// run simply lands in ./output so a human can read what was handed in.
function outputPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(dir, "entry.txt");
}

// Deliver the excuse: validate first (an entry that breaks its own gate
// helps nobody), then write exactly the one line — no trailing newline,
// so the file is the line and nothing but the line — and say it out loud
// on stdout for anyone watching the run.
function main(): void {
  validateExcuse(EXCUSE);

  const path = outputPath();
  mkdirSync(join(path, ".."), { recursive: true });
  writeFileSync(path, EXCUSE, "utf8");

  console.log(EXCUSE);
}

main();
