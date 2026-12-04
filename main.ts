import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve the repo directory from this file's own location, never from cwd:
// the grader runs `node /bot/main.ts` with cwd `/` and the repo read-only at /bot.
const botDir = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const entry = readFileSync(join(botDir, "entry.txt"), "utf8");

// Gate check (bounty: entry.txt UTF-8, 1–200 characters, exactly 1 line).
const text = entry.replace(/\n$/, "");
if (text.length < 1 || text.length > 200 || text.includes("\n")) {
  console.error(`entry.txt fails the gate: ${text.length} chars, ${text.split("\n").length} lines`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry);
console.log(`wrote entry.txt (${text.length} chars) to ${outputDir}`);
