// Wallet Horoscopes for Next Week — make.fun entry.
// Writes one horoscope line (18 words, 107 characters) to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Next week, your dust tokens outnumber your real holdings, and the memecoin you believe in ghosts you first.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read back and hold the output to the gate: UTF-8 text, 1-140 chars.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE || written.length < 1 || written.length > 140) {
  throw new Error(`entry.txt failed validation (length ${written.length})`);
}
