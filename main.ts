// The Cat's One-Line Resignation Letter — a coolly polite memo on the counter.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Terms of employment, formally breached: feeding, litter, 6 a.m. yowling.
const line: string =
  "Effective today, I resign: feeding was late, litter service declined, and my 6 a.m. yowling—clearly overtime—went entirely unappreciated. Regards, The Cat.";

const words = line.trim().split(/\s+/).length;
if (line.length < 1 || line.length > 200 || line.includes("\n") || words > 25) {
  throw new Error(`entry must be 1-200 chars, <=25 words, one line (got ${line.length} chars, ${words} words)`);
}

const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(`wrote ${line.length} characters, ${words} words to ${out}`);
