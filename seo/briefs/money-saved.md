# Brief: BLO-21 Money saved calculator, push to page 1

- **Issue:** BLO-21 (page-2-push, tool, source:audit), priority Medium
- **Job type:** Refresh of an existing tool page (no new URL). Surgical: keep the calculator component and URL.
- **Target URL:** `/tools/money-saved` · file `src/app/tools/money-saved/page.tsx`
- **Primary keyword:** `quit smoking money saved calculator` (keep as is)
- **Secondary:** quit smoking savings calculator, smoking savings calculator, smoking cost calculator, cigarette cost calculator, how much money will I save if I quit smoking, how much money saved by quitting smoking, money saved not smoking calculator, quit smoking save money calculator, no smoking calculator
- **Keyword Planner (US, December 8, 2026):** all tiny. "quitting smoking calculator" 90, "smoking cost calculator" 40, "cigarette cost calculator" 20, everything else 10. This is a cheap refresh with a small ceiling, not a traffic play. Keep effort proportional (one edit pass).
- **QA command:** `npm run seo:qa -- /tools/money-saved --keyword "quit smoking money saved calculator"`

## Evidence and business reason

GSC: September 27 to October 24, 104 impressions at position 22.9 (up from 42.6). November 7 to December 4: 59 impressions, position 42.3 (prev window 117 impressions, position 23.1). Position slipped back to page 4-5. 0 clicks in both windows. Top queries are short head terms ("smoking money", "money saved quitting smoking", "smoking savings calculator" at 36.3, "quit smoking save money calculator" at 36). Inventory: 800 words, 5 FAQs, no byline, no published/modified dates, no answer block, 23 pages already link in.

Diagnosis: (1) the page opens with a tool and a vague intro, no answer-first text for "how much money will I save if I quit smoking"; (2) no worked example, so the page has no scannable numbers; (3) the five country calculators are far down the page, and the issue wants them above the fold; (4) no author/review byline or dates (freshness and trust signals); (5) the FAQ is thin and omits the question forms in GSC ("how much have I saved since I quit", "how much does a pack a day cost per year").

Reader: an adult who smokes, wondering whether quitting is worth it financially, or a quitter checking their total. Funnel: informational/tool, mid to top. Conversion: the money number is a motivator; Blou continues the story with milestones, photo timeline and lung checks.

## Intent

Tool + quick answer (mixed). The first screen must give a plain-language answer with a worked example, link the country versions, and then the calculator. Do not turn it into a "benefits of quitting" article; money only, one pointer to health pages.

SERP expectation: calculators (smokefree.gov style, quit-app and charity widgets), plus short articles with "a pack a day costs about $X a year" tables. Gap to win: a scannable table of savings by cigarettes per day and by horizon, plus country links, plus "how much have I saved" for people who already quit.

## Title / meta policy

Position 23 to 42, 0 clicks. Title change is low risk and the "(free)" token is a risk to remove only if wording becomes ambiguous; the website tool is free, which is allowed.

- Title (≤ 60 chars before " | Blou"): `Quit Smoking Money Saved Calculator (Free)` (keep; already 43 chars). No change needed. Risk note: leave it alone, the problem is page content, not snippet.
- H1: keep `Quit smoking money saved calculator`.
- Meta (120-160 chars): add the answer hook. Draft: "A pack a day at $8.50 costs about $3,100 a year. Use this free quit smoking money saved calculator to see your own savings from 1 day to 10 years." (verify length 120-160 and arithmetic below).
- `keywords`: primary first, then the secondary list. Add `publishedTime` 2026-10-15 (staticRoutes date; verify) and `modifiedTime` 2026-12-08.

## Top of page

1. Breadcrumbs (unchanged).
2. Header: keep the H1; replace the intro with one sentence that includes "quit smoking money saved calculator" in the first 100 words. Add `Byline` (`AUTHOR`, `MEDICAL_REVIEWER`) if it fits the tool header; otherwise `ArticleHeader` is not required.
3. `QuickAnswerBox` before the calculator. Content, 2-4 short sentences: "How much you save depends on how much you smoke and what a pack costs where you live. At $8.50 a pack, one pack a day costs about $3,100 a year, so that is roughly what you keep in your first year smoke-free. Enter your own numbers below." Mark $8.50 as the calculator's US default price (CDC STATE System source, same as `countries` data), not a national average claim.
4. Right under the answer box (above the calculator): a compact row of links to the country calculators, built from `countries` (`/calculators/<slug>`), labeled "Prices for your country". Reuse the existing list markup, smaller. Remove the duplicate large section lower down, or keep it as a short "Localized versions" section with one sentence.
5. Calculator (unchanged component).

## Outline (H2s)

1. **Money saved calculator** (calculator, `id="calculator"`, unchanged).
2. `InlineAppCta` after the calculator (keep current text; it is an approved feature claim).
3. **How much money do you save by quitting smoking?** New section with a table: rows = cigarettes per day (5, 10, 20, 30), columns = 1 month, 1 year, 5 years, 10 years, at the US default $8.50 per 20-cigarette pack. Pure arithmetic from the formula already on the page: price per cigarette = $0.425. 10/day: $127.50 per 30 days, $1,551.25 per year (365 days), $7,756.25 per 5 years, $15,512.50 per 10 years. 20/day: $255 per 30 days, $3,102.50 per year, $15,512.50 per 5 years, $31,025 per 10 years. The writer must recompute every cell and state "30 days" for the month column. No source needed beyond the stated price assumption; do not call $8.50 a current national average.
4. **How to use this calculator** (keep the 4 steps, they match HowTo JSON-LD). Fix the loose-tobacco step: it uses "£12-15 per 30 g pouch" with "~£0.40" per cigarette and no source. Either delete the number or say "check the label for how many cigarettes a pouch makes". No new unsourced figures.
5. **How much have you saved since you quit?** Short section for people already smoke-free: use the calculator with the cigarettes per day you used to smoke and your quit date's days count; point to the "1 week / 1 month / 1 year" rows. One-line link to `/quit-smoking-timeline` for the body side.
6. **Methodology & assumptions** (keep; drop the `Intl.NumberFormat` and URL-params bullets or move them to the share FAQ, they are developer details). Keep the "taxes and inflation excluded" caveat. Soften "real-world savings tend to exceed projections" to "may be larger" unless a source is added.
7. **Localized versions**: short intro plus the same country links (one place only if item 4 above already covers it above the fold).
8. Embed snippet (unchanged).
9. **FAQ** (6-8, keep existing five, tighten wording) plus new: "How much does a pack a day cost per year?" (answer with the $3,102.50 at $8.50 example and say it depends on your price), "How much have I saved since I quit smoking?", "What else costs more for people who smoke?" is out of scope, do not add. FAQ JSON-LD must match the visible FAQ.
10. `EndAppCta` with `campaign="tool_money-saved"` (keep the existing campaign value; do not rename, analytics depend on it).
11. **Sources** section: only for facts used. CDC STATE System (pack price basis for the US default, `https://www.cdc.gov/statesystem/`) plus the country price sources from `countryData` if country prices are quoted. If no country prices are quoted, the CDC link alone is fine.

TableOfContents updated to match the new ids.

## Product / factual constraints (from seo/blou-profile.md)

- Blou: iPhone only, iOS 17 or later. Features: photo timeline, lung (breath) checks, SOS craving help, visual milestone timeline. Nothing else.
- Pricing: "Free trial, then a subscription. Cancel anytime in the App Store." Never "free app". The only allowed "free" is the website's tools ("free calculator" is fine).
- No ratings, user counts, success rates. Not medical advice; this is an estimate.
- Every health number needs a source. This page should carry no health statistics; keep it money-only.
- Competitor facts: none needed, do not name competitors.
- No em dashes. Grade 8 or lower. US spelling. Dates "December 8, 2026".
- Currency and country coverage: calculators exist for US, UK, Australia, Vietnam, Indonesia. Do not mention Canada or New Zealand as having a calculator.

## Links and conversion path

- Primary conversion: `InlineAppCta` (after calculator) and `EndAppCta`, campaign `tool_money-saved`.
- Links out (4+): `/calculators/united-states`, `/calculators/united-kingdom`, `/calculators/australia` (and vietnam, indonesia), `/quit-smoking-on-a-budget`, `/motivation-to-quit-smoking`, `/quit-smoking-timeline`, `/tools`.
- Links in: `/quit-smoking-on-a-budget` and `/motivation-to-quit-smoking` already link to the tool with a button. Add an in-body contextual sentence with keyword anchor ("quit smoking money saved calculator") in both. Optionally add to `/prepare-to-quit-smoking`. Anchor text: descriptive, not "click here".

## Required assets

No images. Table is HTML. Reuse existing components only.

## Schema

Keep `HowTo` (steps must match the visible steps), `WebApplication`, `BreadcrumbList`, `FAQPage` (via `buildFaqJsonLd` or `FaqSection`, whichever the page uses today). Add Article-style dates through `buildMetadata` `publishedTime`/`modifiedTime`. Update the `/tools/money-saved` entry in `src/lib/staticRoutes.ts` `lastModified` to December 2026 if the constant allows.

## QA acceptance criteria

- `npm run seo:qa -- /tools/money-saved --keyword "quit smoking money saved calculator"` passes, score at least 32/40, no critical flags.
- Answer box appears above the calculator and contains the worked $3,100 per year example.
- Country links appear above the fold (before the calculator).
- Every table cell is correct arithmetic (price ÷ 20 × cigarettes per day × days). Spot-check 3 cells.
- No unsourced health claims; no "free app"; no em dashes; no new unsourced prices.
- Title unchanged; meta 120-160 chars.
- Links in from at least 2 pages with keyword-like anchors.
- `npm run build` passes (the seo-check script runs there).

## Risks and open questions

- Search volume is tiny (under 100 a month for any variant), so the upside is small. Position moved 23 to 42 in one window, so the page may just be volatile on sparse data. Do not over-invest; one pass, then recheck GSC in 4 weeks.
- The earlier 104 impressions mix in non-US queries (a Polish query shows up). Do not chase non-English terms.
- $8.50 default price is dated "2025" in `countryData`. State "at the calculator's default of $8.50 per pack" and do not call it current.
