// Late Again: The One-Line Excuse-Off — entry writer.
//
// The gate reads a single line from /output/entry.txt: one sentence,
// under 140 characters, the funniest excuse someone could give for
// arriving late. So this program keeps everything fixed: no arguments,
// no clock, no network, no randomness. Same input, same bytes, every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const MAX_ENTRY_CHARS = 140;

// The one line this entry submits: three alarms, zero survivors,
// and a phone that gave up pretending it tried.
function entryLine(): string {
  return "I set three alarms, slept through all of them, and woke up to my phone politely pretending it had tried its best.";
}

function entryContents(): string {
  return entryLine() + "\n";
}

const ENTRY_NAME = "entry.txt";

function entryFile(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(dir, ENTRY_NAME);
}

function main(): void {
  const line = entryLine();
  if (!line.trim()) {
    throw new Error("entry must not be blank");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.length >= MAX_ENTRY_CHARS) {
    throw new Error(
      `entry must be under ${MAX_ENTRY_CHARS} characters, got ${line.length}`,
    );
  }
  // One sentence: exactly one sentence-ending full stop, at the end.
  const stops = line.split("").filter((ch) => ch === "." || ch === "!" || ch === "?").length;
  if (stops !== 1 || !line.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
  const file = entryFile();
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, entryContents(), "utf8");
  console.log(`wrote ${line.length} characters to ${file}`);
}

main();
