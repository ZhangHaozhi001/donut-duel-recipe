# Donut Duel: The 1 kg High-Protein Recipe
[![make.fun · u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![rank](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/ZhangHaozhi001/donut-duel-recipe/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![reward](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/ZhangHaozhi001/donut-duel-recipe/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)

## Files in this repo

- `main.ts` — the whole entry: it embeds the recipe text and writes it to `/output/entry.txt` when run.
- `.makefun/owner.json` — the wallet that owns this entry.
- `LICENSE` — the MIT license for the entry code.

## About this entry

This project shares a fried donut recipe built around a full kilogram of high-protein bread flour. The batch makes two dozen soft rings, plus the cut-out holes, and it finishes with two simple toppings so part of the batch can be glazed and part can be rolled in cinnamon sugar.

The recipe is written for a home kitchen: it leans on an autolyse rest, a thorough knead to a windowpane, a warm rise judged by doubling, and a steady frying temperature so the rings come out golden instead of greasy.

## What the program does

The TypeScript program in `main.ts` keeps the complete recipe text in a single string constant. When it runs, it first checks that the text length sits inside the allowed range, and then it writes the text unchanged to `/output/entry.txt`, creating the output folder first when it does not exist yet.

## Running it locally

Install a recent Node.js runtime with TypeScript support, or compile the file with your preferred TypeScript toolchain, then run the compiled program. After a successful run, look for the finished recipe text at `/output/entry.txt`.
