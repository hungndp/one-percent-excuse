// The One Percent Excuse — entrypoint for make.fun
// u-pad1221-the-one-percent-excuse-81abf91a
// Writes exactly one line: the excuse a laptop gives as it dies at 1% battery.
// Output: /output/entry.txt (UTF-8, 1-200 chars per the gate).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const SETUP = "I chose to die at 1% the very second I CC'd your 9:47 resignation to Dave in HR";
const PUNCH = "and Legal.";
const LINE = `${SETUP} — ${PUNCH}`;

function writeEntry(path: string): void {
  // Gate mirror: entry must be 1-200 UTF-8 chars, not only whitespace.
  if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
    throw new Error(`entry line fails the gate: ${LINE.length} chars`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(path, LINE + "\n", "utf8");
}

function main(): void {
  const path = "/output/entry.txt";
  writeEntry(path);
  // Read-back: what we wrote must be exactly the line plus one newline.
  if (readFileSync(path, "utf8") !== LINE + "\n") {
    throw new Error("read-back mismatch on /output/entry.txt");
  }
}

main();
