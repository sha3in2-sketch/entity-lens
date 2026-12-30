# Decisions and corrections

## Approved scope

The applicant approved a static React and TypeScript workspace, a green visual identity, side-by-side identification fields, conservative identifier suggestions and Cloudflare Pages. The applicant requested a public push followed by a second verification pass. The first live build corresponds to commit b4719f8.

## Data shaped the interface

- 308 records share a name with another company. Eight groups even share name, state and status. Each result exposes number and date. Names never serve as record keys.
- 90 records have a former name. Indrayani Healthcare Private Limited is both a current and historical name. Both sources compete in ranking and the matched alias stays visible.
- Parentheses and legal abbreviations vary. Keep India and sector terms, since deleting them would erase distinctions. Original spelling ranks ahead of normalized equivalence.
- With 600 public rows, a local scan over prepared words avoids a server. A small distance function makes the threshold and transposition behavior inspectable. Revisit this choice if the dataset grows substantially.
- A single uncertain identifier suggestion is useful for recovery. It is labelled and never opened automatically.

## What changed after deployment

1. The first classifier sent every query containing a digit to the identifier path. A live-build check of Chand1ka returned zero. The classifier now looks for a plausible prefix or several digits. A regression test uses Chand1ka Textiles.
2. The first axe run rejected status roles on a heading and a definition description. Native elements now retain their semantics with polite live announcements. The details list also passed on rerun.
3. Screenshot review showed that mobile rows lost the date heading. A compact incorporation label restores the context. Bottom pagination now moves focus to the result summary. A browser test checks the new page is visible.
4. Regenerating compact JSON caused formatting checks to fail after the initial formatter pass. The generator now emits the expected indentation and newline.

These notes document engineering decisions. Original conversations require separate exports.

## One missing or extra space

Both requested variants of Chandika Textiles returned zero before the change. The baseline query returns five distinct numbers, including two India variants. We compare consecutive words with one join on either side and show a spacing-adjusted label. Restricting the repair to a single boundary preserves the distinction between ChandikaTextiles and an incomplete fragment such as ChandikaTex. Tests compare the exact ordered identifiers, check Karnataka plus Active and cover a former name.
