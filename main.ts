// Fried Donuts (1 kg high-protein flour) - entry for make.fun
// "Donut Duel: The 1 kg High-Protein Recipe" (program/v1).
// Writes the recipe text to <output>/entry.txt. The house gate checks
// the file is UTF-8 text of 1..1000 characters; the house judge then
// compares it pairwise against the other recipes.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = [
  "Fried Donuts (1 kg high-protein flour)",
  "Mix: 1000g strong flour, 480g milk at 35C, 120g sugar, 100g egg (2 large), 100g butter, 12g instant yeast, 18g salt, 1 tsp vanilla.",
  "1. Stir flour, sugar, yeast, salt; add milk, egg, vanilla; mix roughly. Rest 30 min to hydrate.",
  "2. Knead 8 min; work in butter in 3 parts; knead 7 min more until smooth and windowpane-thin (stretches, no tears).",
  "3. Cover; proof 26-28C, 60-90 min, until doubled.",
  "4. Roll 1.5 cm thick; rest 15 min; cut 8 cm rings, fry holes. Proof 30-45 min until puffy.",
  "5. Fry in 1 L oil at 175C, 60-90 sec/side, deep golden; rack-drain. Makes 24.",
  "Vanilla glaze: mix 250g icing sugar, 60g milk, 1 tsp vanilla; dip warm donuts twice.",
  "Cinnamon sugar: toss warm donuts in 150g sugar + 2 tsp cinnamon.",
  "Tips - Not greasy: hold oil at 175C (thermometer); cool oil soaks in; rack-drain, never paper. Full rise: 35C milk wakes yeast, hotter kills it; go by doubled, not the clock. Stay soft: butter in after kneading starts; keep airtight, eat same day.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`recipe must be 1..1000 chars, got ${RECIPE.length}`);
}
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`wrote entry.txt (${RECIPE.length} chars) to ${outDir}`);
