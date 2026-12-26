import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Technique v2: escalating physical ordeals, then a googly-eyes selfie as the final straw — "saw clearly" / "let go" double turn. One sentence, 176 chars. */
const line =
  "I survived drought, the radiator, and your toddler's safety-scissor haircut, but when you glued googly eyes to my last leaf for a selfie, I saw my situation clearly and let go.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
