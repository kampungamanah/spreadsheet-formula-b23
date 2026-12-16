# One Spreadsheet Formula That Saves an Hour

[![make.fun](https://make.fun/badge/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684.svg)](https://make.fun/bounty/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684)
[![rank](https://make.fun/badge/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684/kampungamanah/spreadsheet-formula-b23/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684)
[![reward](https://make.fun/badge/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684/kampungamanah/spreadsheet-formula-b23/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684)

Stop rebuilding the same category summary by hand every month. One formula in
one cell reads your raw Category/Amount list and spills a finished, ranked
totals table that keeps itself up to date.

## Paste this in D2

Setup: column A holds the Category, column B the Amount, rows 2–500 hold data.
Put the formula in `D2` and leave the cells below and to its right empty:

```
=LET(cats,SORT(UNIQUE(FILTER(A2:A500,A2:A500<>""))),totals,MAP(cats,LAMBDA(c,SUMIF(A2:A500,c,B2:B500))),SORT(HSTACK(cats,totals),2,-1))
```

## What each piece does

| Piece | Job |
|---|---|
| `FILTER(A2:A500,A2:A500<>"")` | Drops rows with no category, so blanks never pollute the summary |
| `UNIQUE(...)` | One row per distinct category name |
| `SORT(...)` | Alphabetises that list for a stable starting order |
| `LET(cats, ..., totals, ...)` | Gives the two intermediate lists names, keeping the formula short |
| `MAP(cats,LAMBDA(c,SUMIF(A2:A500,c,B2:B500)))` | For every category, adds up all its Amounts |
| `HSTACK(cats,totals)` | Lays categories and totals side by side as a table |
| `SORT(...,2,-1)` | Ranks the table by the totals column, largest first |

## See it work

Six input rows in `A2:B7` — including a trap row whose Amount (99) has no
category:

| A | B |
|---|---|
| Food | 12 |
| Travel | 40 |
| Food | 8 |
| (blank) | 99 |
| Travel | 10 |
| Books | 25 |

Output spilled into `D2:E4`:

| D | E |
|---|---|
| Travel | 50 |
| Books | 25 |
| Food | 20 |

Arithmetic audit: Travel 40+10=50 · Books 25 · Food 12+8=20. The orphan 99 is
excluded because nothing can own it — exactly the behaviour you want from a
rollup, and the checklist below tells you how to rescue such rows.

## Counting the saved hour

Take a typical month: 500 data rows, 12 categories. Doing this by hand means
filtering to a category, summing its visible amounts, typing the result into a
summary, and un-filtering — call it 4 minutes per category with a sanity
glance, so 48 minutes for twelve. Ranking the summary largest-first costs
another ~5 minutes of sorting and re-checking, and tying the summary total
back to `SUM(B2:B500)` takes ~7 minutes more. That is ~60 minutes — and it is
owed again in full every time a late receipt changes a number.

With the formula the same job is a single paste (~20 seconds). New rows,
edited amounts, and brand-new categories flow into the ranking on their own.
The only maintenance is widening the `A2:A500`/`B2:B500` ranges when the list
outgrows row 500.

Reach for it whenever a growing two-column list (expenses, sales by product,
hours by project) needs a ranked per-category summary that must never go
stale — the exact chore that eats the hour.

## When it breaks, fix it like this

- **`#SPILL!`** — the output area is occupied. Empty everything below and
  right of `D2` (check `D3:E500` for stray values or merged cells).
- **`#CALC!`** — no non-blank category exists in range. Confirm data really
  starts at `A2` and the range covers it.
- **A total reads 0 or comes up short** — imported Amounts are often text in
  disguise. Probe with `=ISNUMBER(B2)`; convert offenders back to numbers
  (retype, or multiply by 1 via Paste Special).
- **Money vanishes from the summary** — its Category cell is empty, and
  empty-category rows are ignored by design. Label the row and it joins its
  total immediately.
- **One category, two rows in the output** — invisible trailing spaces split
  "Food" from "Food ". Run column A through `TRIM` to merge them.
- **`#NAME?` on paste** — dynamic arrays (`LET`, `FILTER`, `MAP`, `HSTACK`)
  require Microsoft 365; older Excel cannot run this. If your locale expects
  semicolons between arguments, replace the commas with `;`.

## The entry program

`node main.ts` (Node 22+) writes the 930-character guide — formula, example
table, when-to-use line, error checklist — to `/output/entry.txt`.
