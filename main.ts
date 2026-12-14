import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The battery's deadpan witness statement, delivered at its last 3%.
const line =
  "I'm at 3% because you watched a stranger unclog a drain for 40 minutes, then called me unreliable.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
