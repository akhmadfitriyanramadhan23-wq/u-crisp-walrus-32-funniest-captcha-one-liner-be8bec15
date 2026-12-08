import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Please tick this box to prove you are human. We will replay your click frame by frame — the pause, the wobble, the 0.4-second doubt — and decide if a human hesitates quite like that.";

const codePoints = [...line].length;
if (codePoints < 1 || codePoints > 200) {
  throw new Error(`Line must be 1-200 characters, got ${codePoints}`);
}
if (
  line.trim().length === 0 ||
  line !== line.trim() ||
  line.includes("\n") ||
  line.includes("\r")
) {
  throw new Error("Line must be exactly one non-empty line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
