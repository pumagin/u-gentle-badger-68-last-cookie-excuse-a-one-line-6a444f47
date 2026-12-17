// Last Cookie Excuse: one line, at most 120 characters.
// The excuse: Grandma's reward for washing up, claimed a little early —
// and paid for twice over at the sink, which is what makes it an excuse.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Grandma saved it for whoever washed up, so I ate it and washed every dish twice: not stealing, just collecting early.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
console.log(excuse);
