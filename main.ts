// phone-battery-01 — one line in the voice of a phone battery at 3%.
// Deterministic: same line every run. Node stdlib only, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I'm at 3% because you watched a stranger pressure-wash a driveway in Ohio for forty minutes; I hope he's driving you home.";

function main(): void {
  // Gate: UTF-8 text, 1-200 characters, not only whitespace.
  // Brief: twenty-five words or fewer, one sentence, battery's voice.
  const chars = [...LINE].length;
  if (chars < 1 || chars > 200 || LINE.trim().length === 0) {
    throw new Error(`line fails gate: ${chars} chars`);
  }
  const words = LINE.split(/\s+/).filter(Boolean).length;
  if (words > 25) {
    throw new Error(`line fails brief: ${words} words`);
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (LINE !== LINE.trim()) {
    throw new Error("line must not carry leading or trailing space");
  }
  // One sentence only: the brief asks for a single-sentence message,
  // so the turn rides a semicolon and the only full stop ends it.
  const stops = [...LINE].filter((c) => c === "." || c === "!" || c === "?");
  if (stops.length !== 1 || !LINE.endsWith(".")) {
    throw new Error("line must be exactly one sentence");
  }
  // The beats, guarded so a careless edit cannot drop one: the
  // battery at 3%, the one specific everyday detail (forty minutes
  // of a stranger pressure-washing a driveway in Ohio), and the
  // deadpan final-clause turn (he can drive you home, then).
  for (const beat of [
    "I'm at 3% because",
    "pressure-wash a driveway in Ohio for forty minutes",
    "I hope he's driving you home",
  ]) {
    if (!LINE.includes(beat)) {
      throw new Error(`line is missing its beat: ${beat}`);
    }
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
}

main();
