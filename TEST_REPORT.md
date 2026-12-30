# Verification · 30 December 2026

Environment: Windows, Node 26.5.0, npm 11.17.0, Playwright with Microsoft Edge. The test commands are in the [setup guide](README.md).

| Check | Observed result |
| --- | --- |
| CSV integrity | Source and copy SHA-256 both fad7d590ec092e0fd3c67a2cd499b39f7e7a84906cfc5357fde6277b1a572e09 |
| Clean checkout | npm ci, TypeScript, production build, Biome and 7 Vitest tests passed |
| Dependency audit | npm audit reported zero known vulnerabilities at test time |
| Retrieval | 600 numbers, 600 names and 90 populated former names checked against their respective records |
| Filters | All 40 state/status intersections plus individual and empty filters checked against independent counts |
| Input cases | Quoted multiline CSV, wrong schema, duplicate ID, invalid date, extra column, punctuation, suffixes, adjacent swaps, omissions, insertions, substitutions, short prefixes, random strings and overlong text |
| First public browser run | 6 passed, 1 failed. Invalid accessibility roles were identified and corrected |
| Revised local build | 8 browser tests passed, including axe on browse, detail, filtered and empty states |
| Viewports | 320, 390, 768, 1024 and 1440 CSS pixels. No document overflow in tested states |
| Keyboard and interactions | Tab to search, Enter to open, clipboard comparison, Escape and focus return, pagination, filter recovery, HTML-like input and reload |
| Hosting | Anonymous HTTP 200 on first live page and public repository. CSP, nosniff, no-referrer and DENY observed on Pages |

## Timing and limitations

A local Node run of scripts/benchmark.mjs measured 3.64 ms median and 11.63 ms p95 over 500 searches after warm-up. Ten fixed inputs include blank, prefix, typo, alias, number, near-number and no-match cases. This excludes rendering, initial download and index construction.

The initial build and clean rebuild emitted two module directive warnings from lucide-react for use client. This is an entirely client-rendered Vite application. Icons appeared in the inspected browser screenshots. No warnings were suppressed.

Automated accessibility scans and emulated viewport checks do not establish full accessibility conformance or physical device compatibility. Safari, Firefox, assistive hardware and real corporate data were outside this run.

## Public retest

Cloudflare Pages deployment c59ac2b6 served the corrected bundle index-CJjaukao.js at the production URL. All 8 Playwright tests passed there in 27.3 seconds, including axe checks in four states. An anonymous request to the production page returned HTTP 200 and confirmed all five configured headers including Permissions-Policy. An anonymous request to GitHub returned HTTP 200 and exposed the source commit and test report. This verifies the app and repository only. Original conversation exports, chat links and the applicant video still require review.

## Spacing regression · f0b6bda

The three new unit cases failed before implementation. All 10 tests, lint, type checking and build passed after the change. npm audit reported zero known vulnerabilities. On the first production run, one test timed out at the loading placeholder while the deployment was propagating. All 9 browser tests passed unchanged in 46.6 seconds on rerun against the production URL (Pages deployment ad429c88). Both ChandikaTextiles and Ch andika Textiles retained the same five ordered company numbers as Chandika Textiles. The Karnataka filter narrowed each to U48131KA2018PTC181652. Negative cases cover partial fragments, multiple boundary changes and combined spelling plus spacing errors.
