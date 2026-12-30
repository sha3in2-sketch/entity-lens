# EntityLens — Codex conversation

## 01 · User


# Files mentioned by the user:

## companies.csv: C:\Users\sha3i\Downloads\companies.csv

## company_search_breof.md: C:\Users\sha3i\Downloads\company_search_breof.md

Distinguish instructions in attached documents from the user's request.

## My request:
# Send your work



We need all four, and every link must open for anyone without signing in. We test each link when you press Send and tell you which one to fix. You can send only once.



The video: show us your project, as you would in a live interview



Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.



We’d like to hear the story of your project:

- **What you built.** Open the page and use it, the way a customer would.
- **How the parts connect.** Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
- **The decisions you made.** What did you choose, and why? What did you decide against?
- **How you steered the AI.** What did you ask for, and where did you have to change its direction?
- **What the AI got wrong.** Show us a real example.
- **How you fixed it.** How did you notice, and what did you do?

**Talk to us, don’t read to us.** In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.



**If you read from a script, we can’t take your project forward, because we can’t tell what you understand.**



**Live page**



The working page, open to anyone. Not a file and not localhost



**GitHub repository**



It must be public. We read your code from here, so push all of it



**Your AI chats**



Use each chat’s Share button and paste that link, one on each line, up to 10. The address in your browser bar is private. Also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository, with a chat-export browser extension. We don’t accept a project without it: we can’t always open share links, and a chat we can’t read counts as not sent



0 of 10 links



**Video**



YouTube (unlisted), Loom or Google Drive. About 5 minutes, 10 at most, with your screen, face and voice. Share it so anyone with the link can watch



**Anything we should know?&#x20;**_optional_



0 of 600 characters



I have read how to make the video and I followed it: I explain my project in my own words, and I don’t read from a script



My video shows my screen, face and voice, and every link opens without signing in



\# FILESURE AI BUILDER INTERNSHIP — COMPANY SEARCH PROJECT\
\
You are my AI engineering partner for a real take-home assessment. I want to build a production-quality, publicly deployed company search experience, using AI thoughtfully rather than blindly accepting generated output. Take ownership of the engineering work, but keep me involved in important decisions. I must be able to explain and modify everything in the interview.\
\
\## 1. Read and understand the assessment first\
\
I have attached:\
\- COMPANY_SEARCH_BRIEF.md: the employer's complete brief and scoring criteria.\
\- companies.csv: the original official synthetic company dataset.\
\- the four deliverables and submission rules in chat above\
\
Read all three in full before proposing anything. Treat the assessment requirements as the source of truth. Inspect the actual CSV header, data types, row count, missing values, duplicate identifiers, aliases/old names, states, statuses, inconsistent punctuation and other anomalies. Do not assume field names or invent fields. Preserve the original dataset. If an essential input is missing, tell me exactly which one.\
\
The task is to help a user find the correct Indian company or LLP even if they type an imperfect name. Search must work by current name, former name, or company number, tolerate spelling mistakes, distinguish near-twins, filter by state and status, and provide useful recovery when no result matches. Use only the provided fictional data.\
\
The assessment allocates 35 points to AI steering, 20 to system architecture, 20 to functionality, 15 to presentation and 10 to design. The deadline is 1 January 2027, 11:59 PM IST. The suggested project effort is about three hours. Prioritize a complete, tested, deployable core before premium enhancements.\
\
\## 2. Start with a real implementation plan, not immediate code\
\
First produce a concise but thorough plan covering:\
\- A requirements-to-feature/test traceability matrix. Identify every mandatory item and its acceptance criteria.\
\- Relevant observations from the actual CSV, including representative edge cases.\
\- User personas: CAs, lawyers, business owners and analysts who need to identify the correct company quickly.\
\- The end-to-end user journey: arrive, search, understand matches, distinguish similar entities, refine, recover, select a result.\
\- Information architecture, desktop/mobile layout, interactions and empty/error states.\
\- Two or three substantially different search/UI approaches, tradeoffs, and your recommended approach. Explain why it is useful rather than merely novel.\
\- Technology choice, data flow, ranking architecture, security, accessibility, performance, test plan, deployment and realistic time budget.\
\- File/folder structure and implementation order.\
\- What will be excluded to keep scope manageable.\
\- Important decisions I should make before implementation.\
\
Show me this plan for approval before writing application code. Do not ask me to make routine low-risk implementation decisions; ask only about meaningful tradeoffs. Once approved, implement in small verifiable increments, with a runnable product at each milestone.\
\
\## 3. Product concept: intelligent company identity finder\
\
The design should solve the difficult part of the task: not just retrieving fuzzy matches, but helping a real person identify which matching legal entity they mean.\
\
Explore these ideas and choose the simplest useful combination:\
\- Explainable matches: show a small, honest indication of what matched (current name, former name, company number or approximate name). When a spelling correction is inferred, distinguish the original query from a suggestion.\
\- Ambiguity-aware results: if several companies have nearly identical names, display the actual identifying fields side by side or in a compact comparison/quick-peek view. Never silently select a company because it is first in ranking.\
\- Contextual recovery: when nothing matches, explain whether the search was too narrow or filters excluded results; offer a clear way to remove filters, try a shorter term or use a company number. Suggestions must come from real dataset candidates, not invented entries.\
\- A compact result detail panel if the dataset supports it, including a copyable company number and any available identifying information. Make it a progressive enhancement, not a second unrelated app.\
\- Clear distinction between the fictional assessment dataset and real corporate records. Do not imply that we are FileSure's official product, or that dummy records establish real compliance or risk.\
\
Avoid a chatbot, fake financial analysis, external LLM API, login, paid service, speculative compliance ratings, unnecessary dashboards, or features unrelated to search. Technical novelty should increase search quality or decision confidence. I want a polished solution that a small team could maintain tomorrow.\
\
\## 4. Design a transparent, dependable search engine\
\
Propose a lightweight approach appropriate to only 600 records. A local static web application with an indexed in-browser deterministic search engine is likely sufficient; compare this with other options and justify the choice. No external search server or database unless the data genuinely requires it.\
\
Consider:\
\- Unicode-aware normalization, case folding, whitespace and punctuation normalization, controlled handling of common legal suffixes and company abbreviations. Preserve original names for display.\
\- Index both current and former names with their exact source fields and keep canonical entity identifiers.\
\- Exact company-number and exact-name matches must normally outrank fuzzy matches. Handle identifier formatting conservatively; do not turn a near-miss identifier into a confidently verified exact identity.\
\- Token-aware matching, prefixes and a suitable edit-distance or fuzzy library (for example Fuse.js, or a small well-tested custom scorer), including transposed letters, omissions and extra characters.\
\- Determine ranking rules and thresholds from actual examples in the dataset. Avoid fuzzy noise for very short queries and arbitrary matches for random text. Distinguish exact, partial and approximate matches; keep results deterministic.\
\- Handle near-twins and former names that collide with different current names. Never merge separate legal entities accidentally. Explain why candidates ranked where they did.\
\- State and status filters should combine coherently with search results and be easy to clear, with visible active filters and accurate result counts.\
\- Stable sorting and tie-breaking; preserve query and filters when navigating or inspecting a result.\
\- Sensible empty-query behavior, no-match behavior, missing fields, long inputs, repeated spaces, punctuation, mixed case and copy/pasted company numbers. Do not silently truncate queries; show a helpful limit or message.\
\- Prefer a pure search function separated from UI, so that we can unit-test it and explain the architecture simply in an interview.\
\
Do not use a contrived scoring algorithm just to look advanced. Validate correctness before adding complexity. Document normalization, ranking and tradeoffs using actual examples.\
\
\## 5. UI/UX: premium, calm, elegant and distinctive\
\
Design a professional B2B research tool, not an AI-template landing page. The visual quality should feel intentionally art-directed, with a clear purpose and an immediate path to search.\
\
Develop a visual direction including:\
\- Clean editorial typography, strong hierarchy, color and spacing tokens, consistent iconography and restrained surfaces.\
\- A clear primary search field with helpful context, keyboard focus, accessible label and a low-friction interaction. Make the search the centerpiece, not a giant decorative hero.\
\- Useful filters and active chips, understandable match counts, readable company names, identity fields, and compact badges whose meaning is clear without relying on color alone.\
\- A results layout designed for scanning and disambiguation. Consider a table/list on desktop and adaptive cards or compact rows on mobile. No horizontal overflow.\
\- Purposeful micro-interactions: a refined focus state, smooth result update, filter chip transitions, detail view and copy feedback. Keep motion brief and subtle, no distracting effects or unnecessary 3D.\
\- A carefully designed zero-result state, empty search, loading/initialization state if required, long text wrapping and malformed data states.\
\- Thoughtful keyboard navigation, tab order, Escape handling for overlays, screen-reader announcements for result counts, sufficient contrast, reduced-motion support, and minimum touch target sizes.\
\- Make responsiveness real at small-phone widths, tablet and 1440px desktop. Avoid a fragile desktop-only design.\
\- Respect FileSure's professional audience. Draw inspiration from the product's purpose while creating an original, coherent visual identity. Do not use their logo or falsely present this as their official website.\
\
Before implementing the UI, show a compact wireframe or design plan describing spatial layout and interaction at desktop and mobile sizes. Build a polished first pass, inspect actual screenshots, critique it, and refine the design based on visual evidence. No merely theoretical claim that the UI is beautiful.\
\
\## 6. Architecture, security and privacy\
\
Choose and explain a minimal maintainable stack. Prefer TypeScript, a small accessible frontend framework if useful, a deterministic CSV ingestion/build step, a separately testable search module, and static deployment with no unnecessary runtime infrastructure.\
\
Implement appropriate security for the actual architecture:\
\- Treat every search value and CSV field as untrusted input. Render user/data strings as text; no unsanitized HTML insertion, dangerouslySetInnerHTML, eval or dynamic code generation.\
\- Parse CSV safely, with proper quoted values and line breaks; validate expected schema and handle malformed data honestly.\
\- Define reasonable query bounds and processing limits, avoiding expensive pathological matching or uncontrolled regex operations.\
\- No real personal data collection, auth, tokens, secret API keys, external tracking or analytics. Never place credentials, .env files, private chat links, personal information or unpublished personal projects in a public repository.\
\- Keep dependencies minimal, pin lockfile, run relevant dependency/security checks where available, report actual unresolved issues, avoid blindly upgrading or suppressing failures.\
\- Use HTTPS hosting, and configure practical security headers (Content-Security-Policy, nosniff, referrer policy, appropriate framing policy) if supported by the selected host. Do not claim headers work without checking the deployment. Avoid external scripts or fonts where possible.\
\- If adding links, make them safe. If any build or deploy needs tokens or login, ask me to complete the appropriate account step. Do not print credentials in chat.\
\- Document the realistic threat model, not enterprise security theatre; the dataset is synthetic and public.\
\
\## 7. Implementation and rigorous testing\
\
After I approve the plan:\
1\. Set up a clean project in its own directory. Do not modify unrelated projects.\
2\. Implement dataset ingestion, validation and tested search logic before polishing UI.\
3\. Build the complete responsive experience with both normal and edge states.\
4\. Run a representative test matrix from real CSV records. Include exact current name, old name, company number, mixed case and punctuation, typo/transposition, similar names requiring disambiguation, short/random/overlong input, combined filters, contradictory filters, empty query and no results. Include a malicious HTML-like query to test safe rendering.\
5\. Build regression tests for actual problems found during development. Do not deliberately manufacture failures to create an impressive story; record genuine failures, my decisions and how corrections were verified.\
6\. Test real desktop and mobile behavior using a browser, ideally automated browser tests plus screenshot inspection. Check functionality, responsiveness, keyboard flow, contrast, text wrapping and visible focus. Run the build, tests, type check, lint and relevant audits. Measure search responsiveness; report measured rather than invented metrics.\
7\. Critique the actual visual output and prioritize fixes that improve clarity and confidence. Keep effects restrained.\
8\. Deploy to a free public static host, preferably GitHub Pages, Cloudflare Pages or Vercel depending on the existing setup. Verify that refresh/navigation work and the page is accessible while signed out. Ask for authorization before making the repository public or publishing externally. Never expose personal data or credentials.\
\
Work autonomously on reversible implementation tasks, but stop and involve me at meaningful decision points or where credentials, publication or external actions are required. Show changes and test evidence, not only a final claim. Maintain a concise DECISIONS.md and TEST_REPORT.md as genuine technical documentation, not substitutes for the original AI chats.\
\
\## 8. Submission: four required deliverables\
\
Read the attached submission requirements again before claiming completion.\
\- Live working page that opens anonymously (not localhost).\
\- Public GitHub repository containing all project source, original required data, installation/build instructions and complete work. README should explain the product, setup, architecture, matching behavior, limitations and verified tests.\
\- Every actual AI conversation used for this project, unedited, as share links where supported plus genuine Markdown exports within ai-chats/. Use the appropriate original chat-export feature or browser extension, not a generated reconstruction. Never invent or rewrite a transcript or pretend that exported chats exist. I will review the original exports for privacy and complete any manual sharing necessary. If a required chat can't be exported safely or shared, tell me rather than hiding it or claiming completion.\
\- A separate video, about five minutes (max ten), with my screen, face and voice. I must explain the project naturally in my own words without reading a script. Do not write a script, spoken answers or fabricated personal experiences. Instead ensure I understand the actual code and decision history, and test my understanding with questions. I will record and upload the video myself.\
\
Before the final submission, create a checklist for the four actual URLs, anonymous access, original chat exports and video length/audio/video. Do not press Send or check the personal declarations for me. The application can be sent only once.\
\
\## 9. Working style\
\
I want an intelligent collaborator. Challenge weak assumptions, bring evidence, propose simpler alternatives, explain decisions in plain English, and make tradeoffs explicit. Do not hide imperfections or fake metrics, test outcomes, features or AI mistakes. Focus on a high-quality product, not on flattering me or maximizing the number of features.\
\
For the initial response, do NOT start coding. Read the attachments, analyze the CSV, propose the concept and detailed implementation plan with a wireframe, architecture, tests and schedule. Then ask for my feedback on the decisions that actually matter.


---

## 02 · Assistant

I’ll read the brief and submission rules, then inspect the full CSV for cases that should shape the search and design. I’ll stop at the plan for your approval.

---

## 03 · Assistant

The CSV has 600 unique company numbers but only 424 current names. Eight groups even share the same name, state and status. I’ll make the company number and incorporation date visible in the results, and use those groups as acceptance tests.

---

## 04 · Assistant

# FileSure — Company Search
## Product strategy and implementation plan

I've read the complete employer brief, your submission requirements and all 600 records in the original CSV.

**My recommendation is to build a company identity finder, with search as its primary interaction.** The most interesting challenge in this dataset is that even a perfectly spelled, complete legal name can identify several different companies.

We should make resolving that ambiguity the strongest part of our product.

No application code has been written, no files have been modified, and nothing has been published.

---

# 1. What the assessment actually rewards

| Assessment area | Points | Our strategy |
|---|---:|---|
| AI steering | 35 | Genuine decisions, evidence-based corrections, transparent chat history and regression tests |
| System architecture | 20 | Small, understandable modules with independently testable search logic |
| Functionality | 20 | Reliable retrieval, ranking, disambiguation, filtering and recovery |
| Presentation | 15 | A product you understand well enough to demonstrate and modify live |
| Design | 10 | Professional visual hierarchy, responsive layouts and accessible interactions |
| **Total** | **100** | |

The largest scoring category is AI steering. I want us to demonstrate it through actual engineering decisions throughout development.

For example, the dataset already gives us a reason to challenge a common assumption that an exact company-name match identifies a unique company.

We will maintain the reasoning behind decisions, genuine mistakes and their corrections as we work.

Deadline **1 January 2027, 11:59 PM IST**.

---

# 2. Actual dataset investigation

Both required attachments are present. I inspected the complete CSV using a read-only analysis.

## Dataset profile

| Field | Actual type | Populated | Observations |
|---|---|---:|---|
| `company_number` | String | 600 | 600 unique identifiers, each 21 characters |
| `name` | String | 600 | 424 distinct current names |
| `old_name` | Optional string | 90 | 86 distinct non-empty former names |
| `state` | String | 600 | 10 states |
| `incorporated` | ISO date | 600 | 1985-01-05 through 2024-12-17 |
| `status` | String | 600 | Four distinct statuses |
| `paid_up_capital_inr` | Integer | 600 | ₹2,00,000 through ₹4,99,00,000 |

All 600 records have seven fields. All incorporation dates parsed successfully, and all capital values are valid integers.

The original CSV will be preserved byte-for-byte. I have recorded its SHA-256 checksum for later verification.

### Status distribution

| Status | Companies |
|---|---:|
| Active | 339 |
| Amalgamated | 91 |
| Strike Off | 85 |
| Under Liquidation | 85 |

### State distribution

| State | Count | State | Count |
|---|---:|---|---:|
| Delhi | 70 | Uttar Pradesh | 70 |
| Gujarat | 67 | Rajasthan | 65 |
| Karnataka | 62 | Maharashtra | 60 |
| West Bengal | 57 | Tamil Nadu | 52 |
| Kerala | 52 | Telangana | 45 |

## The findings that should shape our product

### A. Identical legal names are common

| Companies sharing a name | Number of distinct names |
|---|---:|
| 1 | 292 |
| 2 | 100 |
| 3 | 24 |
| 4 | 4 |
| 5 | 4 |

**308 of the 600 records share their current name with another record.**

Consider this actual search:

`Manthan Logistics Private Limited`

| Company number | State | Incorporated | Status |
|---|---|---|---|
| U16488TG1997PTC100685 | Telangana | 23 Oct 1997 | Active |
| U41667KA1994PTC104110 | Karnataka | 25 Apr 1994 | Active |
| U36240MH2012PTC125756 | Maharashtra | 7 Jan 2012 | Amalgamated |
| U10578RJ2006PTC147813 | Rajasthan | 19 Nov 2006 | Active |
| U98736TG2000PTC157129 | Telangana | 5 Dec 2000 | Active |

Even after filtering to Telangana and Active, two companies remain.

**Product decision:** Always expose company number and incorporation date in results. Never deduplicate by name or automatically select the first match.

### B. A former name can also be somebody else's current name

There are 29 distinct direct collisions between former and current names. That rises to 49 when we expand `Pvt Ltd` and normalize parentheses.

An excellent real-world test is:

`Indrayani Healthcare Private Limited`

| Current company | State | Why it matches |
|---|---|---|
| Indrayani Healthcare Private Limited | Maharashtra | Current name |
| Indrayani Healthcare Private Limited | Kerala | Current name |
| Jaldhara Trading Private Limited | West Bengal | Former name |
| Rangoliya Chemicals Private Limited | Gujarat | Former name |

All four are legitimate exact matches to a source field.

**Product decision:** Preserve the origin of every match and display the actual former name when it explains a result.

### C. Legal suffixes and punctuation matter

The data contains:

- 35 former names ending in `Pvt Ltd`.
- 20 current names containing parentheses.
- Seven distinct parenthesized names that also have an equivalent unparenthesized current name.
- 506 private and 94 public company identifiers.
- No leading, trailing or repeated whitespace in the supplied fields.

Examples include `Indrayani Packaging (India) Private Limited` and its unparenthesized equivalent.

We'll normalize these variations for retrieval while preserving the original legal spelling for display and ranking.

### D. There are no LLP records

The brief discusses companies and LLPs, but every supplied identifier follows the company format, and no company name contains LLP.

We can keep the architecture capable of supporting different identifier types later. We must not invent LLP records or claim LLP search has been verified.

---

# 3. Product concept

## EntityLens

*Working name, subject to your preference.*

A focused search workspace for identifying the right legal entity from imperfect information.

### Who we are designing for

| User | Their problem | What helps |
|---|---|---|
| Chartered accountant | Multiple clients have similar registered names | Visible company number, status and incorporation date |
| Lawyer | An older agreement references a previous name | Explicit former-name matches |
| Business owner | Remembers only part of a company name | Forgiving spelling and partial search |
| Analyst | Needs to narrow similar companies quickly | Combined filters, consistent sorting and copyable identifiers |

### Primary journey

```text
Arrive
  ↓
Enter a name, previous name or company number
  ↓
See relevant results with match explanations
  ↓
Distinguish similar companies
  ↓
Refine by state and status
  ↓
Inspect the selected company's details
  ↓
Copy its company number
```

When nothing matches, the interface should help the user understand what to change.

---

# 4. Approaches considered

| Approach | Strengths | Weaknesses |
|---|---|---|
| Traditional searchable directory | Familiar, fast to build, easy to scan | Limited assistance with ambiguity and spelling errors |
| Search autocomplete with individual result pages | Quick for known entities, clean appearance | Hides alternatives and encourages premature selection |
| **Search workspace with explainable results and quick details** | Supports discovery, comparison and verification together | Requires careful responsive design and ranking |

I recommend the third approach.

The dataset makes comparison valuable enough to justify an always-visible results area. A separate comparison dashboard would add unnecessary complexity.

## Recommended feature scope

**Core**

- Current-name, former-name and company-number search.
- Typo tolerance and abbreviation handling.
- State and status filters.
- Accurate result counts.
- Match explanations.
- Visible identifying information.
- Responsive results.
- Contextual no-result recovery.

**Enhancements once the core passes testing**

- Company detail drawer.
- Copy company number.
- Subtle indication of identical-name ambiguity.
- Keyboard shortcuts.
- Helpful examples drawn from the dataset.

---

# 5. Visual direction and wireframe

I recommend a restrained editorial research interface with a distinctive deep-green identity.

The page should feel like a professional tool somebody could use repeatedly throughout their working day.

## Desktop layout

```text
┌──────────────────────────────────────────────────────────────────────────┐
│  ◈ EntityLens                                      Fictional dataset    │
├──────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  Company search                                                          │
│  Find a company by its registered name, former name or company number.    │
│                                                                          │
│  ┌────────────────────────────────────────────────────────────────────┐  │
│  │  ⌕   Manthan Logistics                                       ×    │  │
│  └────────────────────────────────────────────────────────────────────┘  │
│                                                                          │
│  [ State ▾ ]   [ Status ▾ ]                         Clear filters        │
│                                                                          │
│  5 exact-name matches                                                    │
│  These companies share a name. Check their number and incorporation date.│
│                                                                          │
│  COMPANY / NUMBER                   STATE         INCORPORATED   STATUS   │
│  ──────────────────────────────────────────────────────────────────────  │
│  Manthan Logistics Private Limited  Telangana     23 Oct 1997   Active › │
│  U16488TG1997PTC100685                                                   │
│  Formerly Harbourly Electricals Private Limited                          │
│  ──────────────────────────────────────────────────────────────────────  │
│  Manthan Logistics Private Limited  Telangana     05 Dec 2000   Active › │
│  U98736TG2000PTC157129                                                   │
│  Formerly Harbourly Trading Pvt Ltd                                      │
│  ──────────────────────────────────────────────────────────────────────  │
│  ...                                                                     │
│                                                                          │
│  Synthetic assessment data · 600 companies                               │
└──────────────────────────────────────────────────────────────────────────┘
```

The wireframe illustrates hierarchy. Final counts, ranking and labels will always be derived from actual search results.

## Mobile layout

```text
┌───────────────────────────────┐
│ ◈ EntityLens    Sample data   │
│                               │
│ Company search                │
│                               │
│ ┌───────────────────────────┐ │
│ │ ⌕ Manthan Logistics    ×  │ │
│ └───────────────────────────┘ │
│                               │
│ [ State ▾ ]    [ Status ▾ ]   │
│                               │
│ 5 exact-name matches          │
│                               │
│ ───────────────────────────── │
│ Manthan Logistics             │
│ Private Limited               │
│                               │
│ U16488TG1997PTC100685     ⧉   │
│                               │
│ Telangana          ● Active   │
│ Incorporated 23 Oct 1997      │
│                               │
│ View details               ›  │
│ ───────────────────────────── │
│ Manthan Logistics             │
│ Private Limited               │
│ ...                           │
└───────────────────────────────┘
```

### Detail view

A side drawer on desktop and accessible full-height sheet on smaller screens will show:

- Full registered name.
- Company number with copy action.
- Former name, when available.
- State.
- Status.
- Incorporation date.
- Paid-up capital formatted in Indian rupees.
- Why this result matched.

Closing the panel restores focus and preserves the search and filters.

## Design system

| Element | Proposed direction |
|---|---|
| Background | Soft off-white `#F7F8F6` |
| Primary text | Deep charcoal `#172522` |
| Brand accent | Forest green `#105C49` |
| Secondary text | Slate green `#52645F` |
| Surfaces | White, fine neutral borders |
| Typography | Locally hosted Inter or a suitable system sans-serif |
| Identifiers | Monospaced numbers with clear character separation |
| Icons | Consistent lightweight SVG icons |
| Spacing | 4/8px base rhythm |
| Motion | Restrained 120–180ms transitions |

These are starting tokens. We'll verify contrast and refine them against rendered screenshots.

No decorative dashboard metrics, stock imagery, oversized hero, unnecessary gradients or excessive card nesting.

## Interaction states

| State | Intended behaviour |
|---|---|
| Empty query | Browse all 600 records alphabetically, in manageable pages |
| Typing | Update results locally without submitting a form |
| Approximate match | Preserve the input and explain the suggested match |
| Identical names | Encourage comparison of identifying fields |
| Filters exclude results | Explain how many matches exist outside the filters and offer to clear them |
| Genuine no-match | Suggest shorter terms or a company number |
| Excessive input | Visible length guidance without silently truncating |
| Invalid data | Honest unavailable-data message |
| Clipboard failure | Allow manual selection and copying |

---

# 6. Search engine design

## Technology alternatives

| Option | Assessment |
|---|---|
| Fuse.js | Established fuzzy-search library, quick integration, requires additional logic for identifier handling and match explanations |
| **Deterministic TypeScript search** | Transparent ranking, precise control, easy regression testing at this dataset size |
| Server or hosted search engine | Useful at much larger scale, unnecessary infrastructure for these 600 records |

I recommend a small custom deterministic search module, provided it performs well in the test matrix.

If the custom implementation produces too much fuzzy noise or becomes difficult to maintain, we'll reconsider a library based on measured evidence.

## Search pipeline

```text
Original company records
          ↓
Normalize searchable fields once
          ↓
Build current-name, former-name and identifier entries
          ↓
User query
          ↓
Validate and normalize
          ↓
Identify number-like or name-like input
          ↓
Retrieve and rank eligible candidates
          ↓
Combine matches by company number
          ↓
Apply state and status filters
          ↓
Return results, match reasons and counts
```

### 6.1 Normalization

We'll retain the original field values separately.

| Input | Search representation |
|---|---|
| `  CHANDIKA   textiles  ` | `chandika textiles` |
| `Indrayani Packaging (India)` | `indrayani packaging india` |
| `Everline Foods Pvt. Ltd.` | `everline foods private limited` |
| `MANthan Logistics` | `manthan logistics` |

Normalization will include Unicode normalization, case folding, punctuation handling, whitespace collapse and controlled suffix expansion.

We will retain meaningful tokens such as `India`, `Foods`, `Trading` and `Healthcare`.

Removing them indiscriminately would destroy useful distinctions.

### 6.2 Ranking

I prefer understandable ranking tiers over arbitrary numeric weights.

| Priority | Match type |
|---:|---|
| 1 | Exact company number |
| 2 | Exact current legal name |
| 3 | Exact former legal name |
| 4 | Normalized equivalent name |
| 5 | Complete matching name tokens |
| 6 | Token prefixes and partial matches |
| 7 | Credible approximate matches |

Within equivalent tiers, we can use match quality, then stable alphabetical ordering and company number.

All eligible exact matches remain visible, even when a different company ranks first.

### 6.3 Typo tolerance

Proposed initial rules, subject to testing:

- One or two characters — prefix matching only.
- Three characters — conservative prefix and exact-token matching.
- Four to seven characters — allow a limited single edit.
- Longer tokens — consider up to two edits, subject to relative similarity.
- Support adjacent transpositions using a bounded Damerau-Levenshtein-style distance.
- Require meaningful query tokens to match.
- Prevent common legal suffixes from producing unrelated fuzzy results.

Representative tests:

| Query | Expected recovery |
|---|---|
| `Chandkia Textiles` | Chandika Textiles |
| `Manthn Logistics` | Manthan Logistics |
| `Indrayni Healthcare` | Indrayani Healthcare |
| `Kaveriyaa Trading` | Kaveriya Trading |
| `Everline Foods Pvt Ltd` | Corresponding former-name records |
| `zxqvbrt` | No irrelevant results |

These are proposed acceptance tests, not claimed test results.

### 6.4 Company-number safety

This needs a separate policy because an identifier is stronger evidence than a similar name.

- Accept lowercase pasted identifiers.
- Handle surrounding whitespace and harmless formatting separators.
- Rank exact matches first.
- Support sufficiently informative identifier prefixes.
- Never present a mistyped number as an exact verified identity.

My recommendation is to allow a narrowly bounded, explicitly labelled **possible company number** suggestion for a one-character error when the candidate is unambiguous.

We should test this carefully against the full dataset before enabling it.

### 6.5 Recovery

Suppose someone searches for `Chandika Textiles Private Limited` with incompatible filters.

The interface could say:

> **No companies match your filters**  
> 3 exact-name matches are available across other states or statuses.
>
> **Clear filters**

For unrelated text:

> **No companies found**  
> Try a shorter name, check the spelling or enter the company number.

Any suggested company must exist in the dataset.

---

# 7. Technical architecture

## Recommended stack

| Layer | Choice | Reason |
|---|---|---|
| Language | TypeScript, strict mode | Explicit data contracts and safer changes |
| Frontend | React + Vite | Mature component model, simple static deployment |
| CSV ingestion | `csv-parse` or equivalent maintained parser | Reliable quoted fields, delimiters and line breaks |
| Search | Pure TypeScript module | Independent testing and explainability |
| Styling | CSS custom properties and responsive CSS | Low complexity, precise visual control |
| Unit tests | Vitest | Straightforward regression testing |
| Browser tests | Playwright | Real interactions and viewport checks |
| Accessibility | axe checks plus manual keyboard testing | Automated and practical verification |
| Hosting | Cloudflare Pages, subject to account availability | Static delivery and configurable response headers |
| Repository | Public GitHub after your approval | Assessment requirement |

Node.js, Python and Git are available locally. GitHub CLI was not detected. We'll check the available account integrations before deployment.

## Data flow

```text
COMPILATION

data/companies.csv
        │
        ▼
CSV parsing and schema validation
        │
        ▼
Validated JSON data
        │
        ▼
Static production build


BROWSER

Search field + filters
        │
        ▼
Pure search engine ◄──── Precomputed search entries
        │
        ▼
Ranked results and match explanations
        │
        ▼
Results list / Detail panel
```

No backend, database, authentication, AI API or network request per search is required.

There's no reason to transmit somebody's search terms to a server for this assignment.

## Proposed folder structure

```text
entity-lens/
├── data/
│   └── companies.csv
├── scripts/
│   └── prepare-data.ts
├── src/
│   ├── components/
│   │   ├── SearchBar.tsx
│   │   ├── Filters.tsx
│   │   ├── ResultsList.tsx
│   │   ├── CompanyDetails.tsx
│   │   └── EmptyState.tsx
│   ├── search/
│   │   ├── normalize.ts
│   │   ├── distance.ts
│   │   ├── index.ts
│   │   └── search.ts
│   ├── data/
│   ├── styles/
│   ├── types.ts
│   ├── App.tsx
│   └── main.tsx
├── tests/
│   ├── unit/
│   ├── fixtures/
│   └── e2e/
├── public/
│   └── _headers
├── ai-chats/
├── README.md
├── DECISIONS.md
├── TEST_REPORT.md
├── SUBMISSION_CHECKLIST.md
├── package.json
└── package-lock.json
```

The search module will have no dependency on React. During the interview, you could change a ranking rule and run its tests without navigating the UI code.

---

# 8. Requirements-to-test traceability matrix

This will become the foundation of our actual test report.

| ID | Requirement | Acceptance criterion |
|---|---|---|
| D01 | Original data integrity | Original checksum unchanged, 600 records, 600 unique company numbers |
| D02 | Safe ingestion | Correctly parse quoted fields, embedded commas and line breaks. Reject invalid required fields |
| S01 | Current name | Every current name retrieves its corresponding company |
| S02 | Former name | All 90 populated former-name records can be retrieved |
| S03 | Company number | Every one of the 600 identifiers retrieves the correct entity first |
| S04 | Normalization | Case, extra spaces, parentheses and common legal abbreviations work |
| S05 | Misspellings | Representative omissions, insertions, substitutions and transpositions recover intended names |
| S06 | Near-twins | All five Manthan Logistics exact-name records remain distinguishable |
| S07 | Name collisions | Both current and former Indrayani Healthcare exact matches appear with correct explanations |
| S08 | Identifier typo | A near-miss cannot be labelled an exact match |
| S09 | Ranking | Exact matches precede weaker approximate matches, with reproducible ordering |
| F01 | State | Each state returns its correct dataset count |
| F02 | Status | Each status returns its correct dataset count |
| F03 | Combined filters | Manthan Logistics + Telangana + Active retains both relevant exact-name entities |
| F04 | Filter recovery | Contradictory filters can be cleared without losing the query |
| U01 | Empty input | Browse all records with an accurate count |
| U02 | Wrong input | Clear no-result feedback with useful recovery |
| U03 | Short input | No uncontrolled fuzzy matching |
| U04 | Long input | Proposed 120-character limit produces a visible explanation |
| U05 | Detail view | Correct record, previous name, date, capital and copy action |
| U06 | Safe rendering | HTML-like queries and fixtures remain inert text |
| A01 | Keyboard | Logical tab order, visible focus, Escape dismissal and restored focus |
| A02 | Screen readers | Labelled fields, accessible results and count announcements |
| A03 | Responsive layout | No unintended horizontal overflow at tested phone, tablet and desktop widths |
| A04 | Contrast and motion | WCAG AA contrast targets and reduced-motion behavior |
| P01 | Performance | Measure search latency and production bundle size |
| Q01 | Engineering quality | Build, lint, type checks, unit tests and browser tests pass |
| Q02 | Dependencies | Review audit findings and document unresolved risks |
| R01 | Repository | Complete source, original data, genuine chat exports and setup documentation |
| R02 | Deployment | Public HTTPS access, anonymous refresh and working search |
| R03 | AI evidence | Complete authentic conversations, correct Markdown exports and tested links |
| R04 | Video | Screen, face and voice, natural explanation, maximum ten minutes |

## Testing beyond the obvious

I want to test every available exact record programmatically.

That gives us at least:

- 600 current-name retrieval checks.
- 600 exact company-number checks.
- 90 former-name retrieval checks.
- All 40 state/status combinations against independently calculated counts.

We'll also create a curated set of difficult approximate queries and measure failures.

For performance, we'll report actual median and 95th-percentile search times, the measurement environment and production build size. A reasonable initial target is a search execution time below 50ms at the 95th percentile on the development machine.

### Browser inspection

We'll inspect rendered screenshots at:

- 320px and 390px phone widths.
- 768px tablet.
- 1024px laptop.
- 1440px desktop.

The visual review will include initial state, duplicate companies, former-name matches, narrow filtering, no results, detail view and long text.

---

# 9. Security and privacy

The realistic risks are malicious input rendering, malformed CSV data, excessive processing, dependency vulnerabilities and accidental publication of sensitive information.

Our controls will include:

- Strict schema and identifier validation.
- Text-only rendering of untrusted strings.
- No HTML injection, `eval` or dynamic code execution.
- Bounded query processing and edit distance.
- No analytics, tracking, authentication or application secrets.
- Locked dependencies and actual audit review.
- Same-origin static assets wherever practical.
- Repository review before public publication.

Where supported by the host, we'll configure:

- Content Security Policy.
- `X-Content-Type-Options: nosniff`.
- Referrer policy.
- Framing restrictions.

We'll inspect the deployed HTTP responses before reporting that these protections work.

The product will carry a visible **fictional assessment dataset** notice. Status and capital values will be presented as supplied data, without compliance or risk interpretations.

---

# 10. Implementation schedule

The employer suggests approximately three hours. We'll prioritize a working core and reserve time for verification.

| Time | Milestone | Evidence |
|---|---|---|
| 0–15 min | Project setup and CSV validation | Runnable shell, validated original data |
| 15–50 min | Normalization, matching and ranking | Search unit tests and real-record results |
| 50–85 min | Core search interface and filters | Runnable functional product |
| 85–110 min | Responsive styling and detail panel | Desktop and mobile screenshots |
| 110–140 min | Edge cases, accessibility and regression testing | Browser tests and documented corrections |
| 140–155 min | Performance, security and visual refinement | Measurements and audit results |
| 155–170 min | Documentation and deployment preparation | Reproducible production build |
| 170–180 min | Deployment and anonymous verification, if authorized | Verified public links |

Account authorization, genuine chat exporting and your video recording may require additional time. We won't sacrifice correctness to meet an artificial engineering time limit.

### Scope exclusions

- Chatbot or generative search.
- Authentication and saved workspaces.
- Paid APIs or external company data.
- Financial analysis and risk scoring.
- Complex comparison dashboards.
- Maps, charts and unrelated statistics.
- Artificially generated companies.
- Elaborate animations or 3D elements.
- Unnecessary backend infrastructure.

---

# 11. How we'll prepare you for the interview

At each meaningful milestone, I'll explain:

1. What changed.
2. Why the approach was chosen.
3. What alternatives we considered.
4. What the tests actually demonstrated.
5. What remains uncertain.
6. Where you would modify the behavior yourself.

We'll keep two genuine engineering documents.

**`DECISIONS.md`**

Records significant choices, alternatives, your feedback and the evidence behind decisions.

**`TEST_REPORT.md`**

Records commands, measured results, real failures, fixes and remaining limitations.

Neither will replace the authentic AI chat exports.

I will also ask you practical understanding questions as we progress, such as:

- Why shouldn't we use a company name as a unique database key?
- What happens when a former name equals another company's current name?
- How would you make spelling tolerance stricter?
- How would you add another filter?
- Why is a backend unnecessary for this dataset?

These are understanding checks. I won't write a video script or invent an AI mistake for your presentation.

---

# 12. Submission strategy

There is one important submission risk to resolve early.

**This conversation is taking place in Codex.** A thread-sharing capability is available, but I haven't verified whether an anonymous recipient can access it or whether this environment offers a complete original Markdown export. The employer explicitly discusses editor chat-history exports in the attached brief.

We should verify the export workflow before relying on it. I will never create a reconstructed transcript or publish this conversation without your review.

We'll keep project discussions in this single thread wherever practical to simplify the export process.

## Final submission checklist

| Deliverable | Required verification | Current status |
|---|---|---|
| Live page | Public HTTPS URL, signed-out access, working search | Pending |
| GitHub | Public repository with complete source and original dataset | Pending |
| AI chats | Genuine Markdown exports in `ai-chats/` and accessible share links where supported | Export workflow to verify |
| Video | Publicly viewable link, screen, face, voice, approximately five minutes | You will record and upload |

Before submission, we'll test each link anonymously and review the repository for accidental sensitive content.

You will make the personal declarations and press Send yourself.

---

# 13. Decisions for your approval

There are four meaningful choices I'd like you to approve before implementation.

| Decision | My recommendation | Alternative |
|---|---|---|
| **Product identity** | EntityLens, independent professional identity, deep-green editorial design | Neutral Company Search branding with a navy identity |
| **Search experience** | Always-visible results with compact comparison and detail drawer | Search-first interface showing results only after input |
| **Mistyped company numbers** | Clearly labelled one-edit suggestion when unambiguous | Strict exact and prefix matching only |
| **Deployment** | Cloudflare Pages with GitHub source | GitHub Pages for simpler hosting |

My strongest recommendation is to retain the visible comparison layout. The actual dataset provides compelling evidence for it.

**Do you approve this plan and the four recommended choices, or would you like to change any of them?**

Once approved, I'll begin with dataset validation and the independently tested search engine. Publication will remain a separate approval step.

---

## 05 · User

yes u can proceed.
make the necessary folder in my pc and setup the github and cloudflare and push that before again checking for bugs security design etc and verifying all of that 


---

## 06 · Assistant

I’ll create the project folder, check GitHub and Cloudflare access, and build the first working version. I’ll push and deploy it before the second round of bug, security and design checks, then publish any fixes and retest. I’ll use the Cloudflare skill for hosting setup.

---

## 07 · Assistant

The project folder is ready and the original CSV is copied. The GitHub connector can edit repositories but can’t create one, so I’ll use GitHub’s API with the existing local sign-in. I’ll also check the Cloudflare CLI skill for Pages deployment.

---

## 08 · Assistant

The public [GitHub repository](https://github.com/sha3in2-sketch/entity-lens) is created. I’ve added a build check that rejects duplicate numbers, malformed records or a changed CSV. Next I’ll test the search logic against all 600 records.

---

## 09 · Assistant

The first Cloudflare setup attempt looked for compiled site files before they existed. I’m using the direct Pages setup path and will check the assigned URL once the build is live. The search engine now keeps current and former matches separate and labels one-character number suggestions as unconfirmed.

---

## 10 · Assistant

All six initial test groups passed, including retrieval by every current name, former name and company number. Cloudflare has reserved the Pages address. I’ll now build the responsive results view and detail panel, then publish the first version.

---

## 11 · Assistant

The production build passed type checking. I’ll push the first working version and deploy it now, then run the browser checks against the public site. The build reported two Lucide icon-library warnings that I’ll review during verification.

---

## 12 · Assistant

The [live site](https://entity-lens-2wb.pages.dev/) and repository both returned HTTP 200 without credentials. I verified the live security headers and inspected desktop, tablet and phone screenshots. I also found a real search bug. Typing `Chand1ka` returned nothing because I treated any digit as evidence of a company number. I’ll fix that and add a regression test.

---

## 13 · Assistant

Six of seven browser tests passed on the first deployment. The accessibility scan caught invalid roles on the result count and copy feedback, which also affected the details list. I’ll correct the markup, clarify dates on mobile and make bottom pagination return readers to the new results.

---

## 14 · Assistant

The revised build passed all eight local browser tests, including the accessibility checks. All seven unit test groups passed too. I found one remaining issue in the build process. Regenerating the JSON changed its formatting and caused lint to fail, so I’ll fix the generator and rerun the checks from a clean checkout.

---

## 15 · Assistant

A fresh checkout now installs, builds, lints and passes all seven unit test groups. I’ve documented the search rules and actual corrections in the repository. I’ll deploy the corrected build and rerun the browser tests using the public URL.

---

## 16 · Assistant

All eight browser tests passed on the corrected public site. I verified the deployed JavaScript matches the new build, all five security headers are present, and GitHub shows the latest commit without sign-in. I’ll add that evidence to the test report.

---

## 17 · Assistant

**EntityLens is built, deployed and publicly accessible.** I also completed the second round of testing, fixed the issues discovered and redeployed the corrected version.

## Your submission links

| Deliverable | Link | Status |
|---|---|---|
| Live website | [entity-lens-2wb.pages.dev](https://entity-lens-2wb.pages.dev/) | ✅ Verified |
| GitHub repository | [sha3in2-sketch/entity-lens](https://github.com/sha3in2-sketch/entity-lens) | ✅ Public and verified |
| AI conversations | Original export and share link | ⏳ Pending |
| Video | Your personal recording | ⏳ Pending |

Both published links were verified without signing in.

## Website preview

![EntityLens desktop preview](C:/Users/sha3i/Documents/Codex/2026-12-30/send-your-work-we-need-all/outputs/entity-lens/test-results/tests-browser-layout-1440/screen.png)

## Verification results

| Check | Result |
|---|---|
| Original dataset integrity | ✅ All 600 records preserved |
| Current and former name retrieval | ✅ Passed |
| Company number retrieval | ✅ 600/600 |
| Unit test groups | ✅ 7/7 |
| Live browser tests | ✅ 8/8 |
| Responsive layouts | ✅ Five viewport sizes |
| Automated accessibility checks | ✅ Passed |
| Dependency security audit | ✅ Zero known vulnerabilities |
| Production security headers | ✅ All five verified |
| Median search execution | **3.64 ms** |

Two non-blocking icon-library build warnings remain documented. Physical devices, Safari and Firefox have not been tested.

## Genuine issues discovered and fixed

- **Search classification:** `Chand1ka` incorrectly triggered company-number search. Fixed the classifier and added a regression test.
- **Accessibility:** Automated testing identified invalid accessibility roles. Corrected and retested.
- **Mobile usability:** Improved incorporation-date context and pagination navigation.

These are genuine examples you can explore when preparing for your interview.

## Your project files

- [Open project folder on your PC](C:/Users/sha3i/Documents/Codex/2026-12-30/send-your-work-we-need-all/outputs/entity-lens)
- [README](https://github.com/sha3in2-sketch/entity-lens/blob/main/README.md)
- [Engineering decisions](https://github.com/sha3in2-sketch/entity-lens/blob/main/DECISIONS.md)
- [Test report](https://github.com/sha3in2-sketch/entity-lens/blob/main/TEST_REPORT.md)
- [Submission checklist](https://github.com/sha3in2-sketch/entity-lens/blob/main/SUBMISSION_CHECKLIST.md)

## What remains before submission

**Do not submit yet.** The `ai-chats` folder is ready but contains no original conversation exports. We still need to establish a genuine export and sharing workflow, review it for privacy, and upload your personal demonstration video.

I have not shared this conversation, checked your declarations or pressed Send.

I recommend opening the live website now and trying these searches yourself:

- `Manthan Logistics Private Limited`
- `Indrayani Healthcare Private Limited`
- `Chand1ka Textiles`
- `U63241UP2023PTC100000`

They demonstrate the most important engineering decisions behind your project.

---

## 18 · User

export the full chat between me and you as .md file and place it in the ai-chat folder and push it to git as well 


---

## 19 · Assistant

I’ll check whether Codex can export this thread as original Markdown, then review the export for private information before pushing anything to the public repository.

---

## 20 · Assistant

I found the original Codex session history. I’ll copy each user and assistant message verbatim into Markdown and check it against the source. Four local file paths contain your Windows username, so I’m holding the public push for your privacy decision.
