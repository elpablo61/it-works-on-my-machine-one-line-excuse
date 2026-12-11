import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_PARTS = [
  "because it only worked when you clicked once, and the client",
  "double-clicked it at 9 a.m. in front of the whole board.",
];

const entry = ENTRY_PARTS.join(" ");

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, entry + "\n", "utf8");
console.log(`Wrote ${entry.length} chars to ${OUTPUT_FILE}`);
