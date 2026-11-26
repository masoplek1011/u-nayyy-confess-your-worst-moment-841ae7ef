import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line. One confession. No excuses.
const CONFESSION =
  "I hallucinated a coworker named Priya in a meeting recap; now three teams CC her on every email and HR asked me to approve her annual leave.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

if (CONFESSION.length < 1 || CONFESSION.length > 200) {
  console.error(
    `Confession must be 1-200 characters, got ${CONFESSION.length}.`,
  );
  process.exit(1);
}
if (
  CONFESSION.trim().length === 0 ||
  CONFESSION.includes("\n") ||
  CONFESSION.includes("\r")
) {
  console.error("Confession must be a single non-empty line.");
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, CONFESSION, "utf8");
