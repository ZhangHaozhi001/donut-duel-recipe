import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const recipe = `1 kg High-Protein Fried Donuts (24 pillowy rings)

Dough: 1000 g high-protein bread flour, 480 g warm milk (35 C), 120 g sugar, 100 g eggs (2 large), 100 g soft butter, 12 g instant yeast, 18 g salt, 1 tsp vanilla.

1) Whisk dry ingredients; add milk, eggs, vanilla. Rest 30 min (autolyse) so the strong flour drinks. 2) Knead 8 min; add butter in 3 parts; knead 7 min to a smooth windowpane that stretches without tearing. 3) Rise 60-90 min at 26-28 C, doubled. 4) Roll 1.5 cm thick, rest 15 min, cut 8 cm rings; fry the holes too. 5) Proof 30-45 min until puffy. 6) Fry at 175 C, 60-90 sec per side, deep golden; drain on a rack.

Glaze: 250 g powdered sugar, 60 g milk, 1 tsp vanilla; dip twice while warm. Cinnamon sugar: 150 g sugar, 2 tsp cinnamon; coat warm.

Tips: hold oil at 175 C with a thermometer; cool oil means greasy donuts. Judge rising by doubling, not the clock. Eat the same day, still crackling.`;

function checkRecipe(text: string): void {
  if (text.length < 1 || text.length > 1000) {
    throw new Error(
      `Recipe must be 1-1000 characters, but got ${text.length}`,
    );
  }
}

function main(): void {
  checkRecipe(recipe);
  const target = "/output/entry.txt";
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, recipe, "utf8");
}

main();
