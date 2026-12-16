// Entry program for the "One Spreadsheet Formula That Saves an Hour" bounty.
// It emits one short guide (formula + example + when-to-use + error fixes)
// to /output/entry.txt, staying inside the 1000-character gate.

import { mkdirSync, writeFileSync } from "node:fs";

const guide = `Excel 365 - one formula, live ranked category totals
Paste in D2. A=Category, B=Amount, data A2:B500:
=LET(cats,SORT(UNIQUE(FILTER(A2:A500,A2:A500<>""))),totals,MAP(cats,LAMBDA(c,SUMIF(A2:A500,c,B2:B500))),SORT(HSTACK(cats,totals),2,-1))
Example A2:B7 -> spills D2:E4:
Food|12    | Travel|50
Travel|40  | Books|25
Food|8     | Food|20
(blank)|99 |
Travel|10  |
Books|25   |
When: monthly rollup over hundreds of rows. Manual filter+sum per category, sort, retype ~60 min/month; this recalculates instantly as rows change.
Error checklist:
- #SPILL! -> clear D3:E500; something blocks the spill.
- #CALC! -> column A all blank; add rows or check the range starts at A2.
- Total too low/0 -> B holds text numbers; test with =ISNUMBER(B2), re-enter as numbers.
- Missing amount -> blank-A rows (the 99) are skipped by design; give them a category.
- #NAME? -> needs Microsoft 365 dynamic arrays; some locales use ; as the separator.
`;

function emit(text: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
}

emit(guide);
