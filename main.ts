// The One Percent Excuse — entrypoint for make.fun
// u-pad1221-the-one-percent-excuse-81abf91a
// Writes exactly one line: the excuse a laptop gives as it dies at 1% battery.
// Output: /output/entry.txt (UTF-8, 1-200 chars per the gate).
// v2 (staged, not submitted): coda " — and Legal." cut from v6 —
// the family rule is one escalation, twist word last, then stop.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const CHOICE = "I chose to die at 1%";
const MOMENT = "the very second I CC'd your 9:47 resignation to Dave in HR.";
const LINE = `${CHOICE} ${MOMENT}`;

function assertGate(line: string): void {
  // Gate mirror: entry must be 1-200 UTF-8 chars, not only whitespace,
  // and a single line — no embedded newline may sneak in.
  if (line.length < 1 || line.length > 200 || line.trim().length === 0) {
    throw new Error(`entry line fails the gate: ${line.length} chars`);
  }
  if (line.includes("\n")) {
    throw new Error("entry line must be a single line");
  }
}

function resolveOutputDir(): string {
  // The kit runner may point output at a temp dir via MAKEFUN_OUTPUT_DIR;
  // default to the standard /output when it is unset or blank.
  const dir = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim();
  return dir.length > 0 ? dir : "/output";
}

function writeEntry(path: string): void {
  assertGate(LINE);
  mkdirSync(resolveOutputDir(), { recursive: true });
  writeFileSync(path, LINE + "\n", "utf8");
}

function main(): void {
  const path = `${resolveOutputDir()}/entry.txt`;
  writeEntry(path);
  // Read-back: what we wrote must be exactly the line plus one newline.
  if (readFileSync(path, "utf8") !== LINE + "\n") {
    throw new Error("read-back mismatch on /output/entry.txt");
  }
}

main();
