import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry: string =
  "I'm human: I clicked every traffic light, missed one bicycle, and now doubt my entire childhood.";

const characterCount: number = [...entry].length;
const wordCount: number = entry.trim().split(/\s+/).filter(Boolean).length;

if (characterCount < 1 || characterCount > 250) {
  throw new Error(
    `Entry must be 1-250 characters; got ${characterCount}.`,
  );
}
if (wordCount > 25) {
  throw new Error(`Entry must be at most 25 words; got ${wordCount}.`);
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be only whitespace.");
}
if (/[\r\n]/.test(entry) || entry !== entry.trim()) {
  throw new Error("Entry must be a single line without surrounding whitespace.");
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");
console.log(
  `entry.txt written: ${characterCount} characters, ${wordCount} words`,
);
