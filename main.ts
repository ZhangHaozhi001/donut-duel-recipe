import * as fs from "node:fs";
import * as path from "node:path";

const lines: string[] = [
  "1 kg High-Protein Donuts (about 24)",
  "",
  "Dough: 1000 g bread flour, 480 g milk (35 C), 120 g sugar, 100 g eggs (2 large), 100 g butter, 12 g instant yeast, 18 g salt, 1 tsp vanilla.",
  "",
  "Mix dry ingredients, add milk, eggs, vanilla; rest 30 min to hydrate strong flour. Knead 8 min, add butter in 3 parts, knead 7 min more until smooth and a thin windowpane forms without tearing. Rise 60-90 min at 26-28 C to double. Roll 1.5 cm thick, rest 15 min, cut 8 cm rings (fry holes too). Proof 30-45 min until puffy. Fry at 175 C, 60-90 sec per side, to deep golden; drain on a rack.",
  "",
  "Vanilla glaze: 250 g powdered sugar, 60 g milk, 1 tsp vanilla; dip twice while warm. Cinnamon sugar: 150 g sugar, 2 tsp cinnamon; coat while warm.",
  "",
  "Tips: keep oil at 175 C with a thermometer; cool oil makes greasy donuts, so drain on a rack, not paper. Use 35 C milk to wake the yeast; hotter milk kills it, so judge by doubling, not the clock. Add butter after kneading starts for a soft crumb; store airtight; eat same day.",
];

const text = lines.join("\n");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (text.length < 1 || text.length > 1000) {
  throw new Error(`entry.txt must be 1-1000 chars, got ${text.length}`);
}
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), text, "utf8");
console.log(`Wrote entry.txt: ${text.length} chars`);
