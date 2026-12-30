# EntityLens

[Open the company finder](https://entity-lens-2wb.pages.dev/) · [Decisions](DECISIONS.md) · [Test evidence](TEST_REPORT.md)

Find a legal entity among 600 fictional Indian companies. A company number identifies one record. A name can identify five. This independent assessment project has no connection to a live corporate registry.

## Try it

- Search **Manthan Logistics Private Limited**. Five records share this registered name. Choose Telangana and Active, then compare the 1997 and 2000 incorporation dates. Open a record to copy its number. Escape returns to the row.
- Search **Indrayani Healthcare Private Limited**. Two companies use that name now and two used it previously. Another has India in its name. Read the explanation under each identifier.
- Try **Chandkia Textiles** or **Chand1ka Textiles**. The input stays unchanged while approximate matches appear.
- Paste **U63241UP2023PTC100000** and choose Delhi. Clearing filters brings back the Uttar Pradesh record.

## Local setup

Use Node 24 or newer with npm. Development and verification used Node 26.5.0. From the repository root run:

```sh
npm ci
npm run dev
```

For verification:

```sh
npm run build
npm run lint
npm test
npm audit
node scripts/benchmark.mjs
npx playwright install chromium
npm run preview
```

With the preview running on port 4173, run `npm run e2e` in another terminal. Set TARGET to test another origin and CHANNEL to msedge for installed Edge. Browser screenshots go to test-results. Build includes TypeScript checking. The generated JSON is rebuilt by dev, build and test.

## Where a result comes from

1. [CSV ingestion](scripts/parse.mjs) uses csv-parse, validates schema, unique identifiers, dates, required text and capital. [Preparation](scripts/prepare.mjs) checks the original file hash and record count before writing JSON. A bad source stops the build.
2. [Search](src/search.ts) prepares both names once per company. NFKC, lowercasing, punctuation and whitespace handling and expansion of Pvt and Ltd support alternate input. Original display strings stay intact.
3. Number-like queries start with U and two digits or contain at least five digits. Spaces and hyphens are ignored. An exact number or prefix wins. With no prefix hit, one unique full-length candidate within one edit of a 20–22 character alphanumeric query is explicitly tentative.
4. Name ranking uses current exact, former exact, normalized equality, whole tokens, token prefixes, then approximate tokens. Each query token consumes a separate word. Tokens under four characters require exact or prefix matches. Four to seven characters allow one edit, longer tokens two, including adjacent swaps. Fewer edits and current matches break ties, then name and company number. Only the strongest explanation per entity is shown.
5. [React](src/main.tsx) applies both filters through the search function, keeps the unfiltered match count for recovery and displays 12 rows at a time. With no query, the Company heading on desktop reverses alphabetical order. The native dialog keeps focus inside until dismissed.

## Boundaries and privacy

The only data source is [the supplied CSV](data/companies.csv). It contains no LLPs and only one optional former name field. The number rules are specific to these synthetic records. Matching is greedy, with no phonetic search, translation or correction of every possible token split. Short prefixes can be broad. Inputs beyond 120 UTF-16 code units produce guidance. Reloading resets search state.

Search runs in memory. No accounts, cookies set by the app, analytics scripts, search logging or external fonts. The host still receives normal static asset requests. React renders field values as text. Clipboard writing requires an explicit click. The public data is downloadable and must never be replaced with confidential records. [Response headers](public/_headers) restrict resource origins, framing and browser capabilities.

## Deployment

Cloudflare Pages serves the contents of dist over HTTPS. This is a direct upload project. Git pushes alone do not refresh it. With an authorized Cloudflare session, run `npm run build` then `npx wrangler pages deploy dist --project-name entity-lens --branch main`. Verify the live site and response headers after each deployment. Inter is bundled locally under the [SIL Open Font License](public/Inter-LICENSE.txt).

### Spacing recovery

Try **ChandikaTextiles** or **Ch andika Textiles**. The spacing rule allows one missing or extra word boundary for normalized queries of at least six characters. All letters must match a consecutive sequence of whole words in a current or former name. The rule cannot also guess a typo, complete a partial word or skip another word. It ranks alongside whole-token matches, below exact and normalized names. Company numbers retain their own rules.
