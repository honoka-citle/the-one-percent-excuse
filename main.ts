// The One Percent Excuse (make.fun): one line, a phone's excuse at 1%
// battery, at most 200 characters.
// The sealed gate reads /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "In my defence, I warned you at 20%, 10% and 5% — you treated my battery like a loading bar in a game you could pause, and I am not that game.";

// Write the line verbatim so every run is byte-identical.
// Three warnings were issued; all three were treated as ambience.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
