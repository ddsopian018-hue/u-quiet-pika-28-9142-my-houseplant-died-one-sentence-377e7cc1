import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Technique: wounded-dignity reversal — the drought was survivable, being upstaged by a plastic fern was not. One sentence, 186 chars. */
const line =
  "I was fine all holiday; I died the morning your neighbour watered the plastic fern beside me twice, patted its dust, and told it, not me, 'you're thriving, gorgeous' — a plant has pride.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
