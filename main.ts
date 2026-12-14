import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final line (130 chars, gate 1-200): two concrete tricks — dry-toast spices
// first, yoghurt off the heat — tied to a specific home memory (Sunday).
const entry: string =
  "Toast the spices in the dry pan before the oil, stir in a spoon of yoghurt off the heat, and Mum's curry tastes like Sunday again.";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
