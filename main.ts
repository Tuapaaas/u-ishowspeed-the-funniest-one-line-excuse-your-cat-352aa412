import { mkdirSync, writeFileSync } from "node:fs";

// The cat's excuse, in its own voice: unrepentant, specific, one line
// well under the 280-character gate. The coaster started it.
const line =
  "Blame the coaster — it kept whispering 'bet you won't' every time I walked past, and I have never, ever lost that bet.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
