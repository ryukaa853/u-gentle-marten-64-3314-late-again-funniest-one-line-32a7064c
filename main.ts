// Late Again: Funniest One-Line Excuse — entry program.
// Writes the entry text (at most 159 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My sat-nav rerouted me through a parade, a marathon, and a flash mob that had a permit and a brass section.";

// The sealed scorer only accepts 1–159 characters of non-whitespace
// text. Validate before writing so a bad entry fails loudly here instead
// of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 159) {
    throw new Error(
      `entry text must be 1-159 characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry text must not be whitespace only");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be exactly one line (no newline)");
  }
}

validateLine(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
