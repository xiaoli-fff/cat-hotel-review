import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning line: a one-line hotel review written in a cat's voice,
// rating the food (trout mousse) and the bed (the human, Gary).
function buildEntry(): string {
  const food = "The trout mousse was flawless";
  const bed = "the mattress \u2014 a man named Gary \u2014 snores and steals the duvet";
  return `${food}; ${bed}.`;
}

function writeEntry(text: string): void {
  // Gate (kit): /output/entry.txt must be UTF-8 text of 1 to 159 characters,
  // not only white space, a single line. Fail loudly otherwise.
  const chars = [...text];
  if (chars.length < 1 || chars.length > 159) {
    throw new Error(`entry length ${chars.length} is outside the gate of 1-159 characters`);
  }
  if (!text.trim()) {
    throw new Error("entry is only whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, text, "utf8");
  console.log(`wrote ${outPath} (${chars.length} chars)`);
}

writeEntry(buildEntry());
