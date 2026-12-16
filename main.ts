// One 3 A.M. text from a cat who has promoted itself to counter owner and collects rent in toast.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines: string[] = [
  "you said no cats on the counter. i've promoted myself. the counter is mine; your toast is rent, due now.",
];

function buildEntry(parts: string[]): string {
  return parts.join("\n");
}

const entry = buildEntry(lines);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
