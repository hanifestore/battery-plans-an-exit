import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "88% went to all 214 of your ex's wedding photos at 1:47 a.m. " +
  "I kept 12% for the ride home, because one of us still plans an exit.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
console.log(excuse);
