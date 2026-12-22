import { mkdirSync, writeFileSync } from "node:fs";

// The cat's excuse, in its own voice: unrepentant, specific, one line
// well under the 280-character gate. The coaster started it.
const line =
  "Blame the coaster — it kept whispering 'bet you won't' every time I walked past, and I have never, ever lost that bet.";

// Guard the gate: one line, at most 280 characters, never blank.
if (line.length === 0 || line.length > 280 || line.includes("\n")) {
  throw new Error("entry line must be a single line of 1-280 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
