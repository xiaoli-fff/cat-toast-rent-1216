// A cat files its 3 A.M. notice: the counter has a new owner, rent is toast.
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const notice =
  "you said no cats on the counter. i've promoted myself. the counter is mine; your toast is rent, due now.";

function publishNotice(text: string): string {
  const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(targetDir, { recursive: true });
  const targetFile = resolve(targetDir, "entry.txt");
  writeFileSync(targetFile, text + "\n", "utf8");
  return targetFile;
}

const writtenTo = publishNotice(notice);
console.log(notice);
console.error(`entry written to ${writtenTo}`);
