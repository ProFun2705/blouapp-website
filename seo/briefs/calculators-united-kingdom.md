# Brief: BLO-59 Push /calculators/united-kingdom to page 1

- **Issue:** BLO-59 (page-2-push, source:audit), priority Medium
- **Job type:** Refresh of an existing page. Keep URL, calculator and title policy below.
- **Target URL:** `/calculators/united-kingdom`. Files: `src/components/blou/CountryMoneyCalculatorPage.tsx` (shared by all 5 country pages, so every new block must be optional/data-driven and the other countries must still build and read correctly), `src/lib/countryData.ts` (UK entry), `src/app/calculators/[country]/page.tsx` (metadata).
- **Primary keyword:** `quit smoking calculator uk` (cluster). Make the UK page the one that targets the generic "quit smoking calculator" wording.
- **Secondary:** quit smoking calculator, smoking calculator, cigarette cost calculator uk, how much does smoking cost uk, how much does a pack of cigarettes cost uk, money saved quitting smoking uk.
- **QA command:** `npm run seo:qa -- /calculators/united-kingdom --keyword "quit smoking calculator uk"`

## Evidence and business reason

GSC October 13 to November 9: 90 impressions, 0 clicks, position 25.8 (prev window 20 impressions at 38.7). "quit smoking calculator": UK page at 35.3 and /calculators/australia at 39.1 split the query. "smoking calculator" is split with /tools/pack-year-calculator. Inventory: 637 words, 4 FAQs, no answer box, no dates, 3 pages link in. Done when: position under 15 and 150+ impressions per 28 days, or 1 click.

Diagnosis: no answer-first text with a pounds-per-year figure, no worked table, thin UK-specific sources and FAQ, few links in, no dates, Australia competing on the generic wording.

Reader: a UK adult who smokes, checking what it costs or what quitting would save. Informational/tool, mixed. Conversion: money number motivates; Blou continues with milestones, photo timeline, lung checks.

## Intent

Tool + quick answer. First screen: plain answer with the pounds-per-year figure, then the calculator. Do not turn it into a health article; one pointer to NHS help. Do not make it a generic "benefits of quitting" page.

## Title / meta policy

Page is at position 25, so a title change is low risk (risk note: no top-10 ranking to lose). Because the shared metadata is generated, make the title UK-aware only through data, e.g. an optional `seoTitle`/`seoDescription`/`seoKeywords` on `CountryCalculator`; other countries keep current output.

- UK title (≤ 60 chars before " | Blou"): `Quit Smoking Calculator UK: Money Saved` (39 chars) or similar containing "quit smoking calculator".
- Meta (120-160 chars): include answer hook, e.g. "A pack a day at £16 costs about £5,840 a year in the UK. Use this free quit smoking calculator to see what you save from 1 day to 10 years." Verify length and arithmetic.
- H1 keep: `Quit smoking money saved calculator (United Kingdom)`. Keywords meta: primary first, then secondary list.
- Add `publishedTime`/`modifiedTime` only if `buildMetadata` supports it (modified December 9, 2026). Other countries: no change required.

## Top of page

1. Breadcrumbs, header (keep), intro sentence contains "quit smoking calculator" within the first 100 words.
2. `QuickAnswerBox` (UK only via optional data field) above the calculator, 2-4 short sentences: pack price £16 is the calculator's default (ONS, 2025; do not call it the national average), 20 a day = £16 a day = about £5,840 a year; 10 a day about £2,920. "Enter your own numbers below."
3. Calculator (unchanged), then `InlineAppCta` (unchanged text).

## Outline (H2s), UK additions

1. **Money saved calculator** (`id="calculator"`).
2. **How much does smoking cost in the UK?** Table from the £16 default, per-cigarette £0.80 (16 ÷ 20). Rows 5, 10, 20, 30 a day; columns 1 week, 1 month (30 days), 1 year (365 days), 5 years, 10 years. Example: 10/day = £8/day, £56/week, £240/30 days, £2,920/year, £14,600/5 years, £29,200/10 years. 20/day = £16/day, £112/week, £480/30 days, £5,840/year, £29,200/5 years, £58,400/10 years. Writer must recompute every cell. State the £16 assumption; do not claim it is current.
3. **Local context** (existing). Soften "Tobacco duty and VAT make up the majority of pack prices" only if a source is listed (gov.uk tobacco duty rates or ONS). Add GOV.UK duty page as a source link if used; do not fetch pages that block bots, and do not invent duty figures.
4. **Free quit help in the UK** (existing): NHS Quit Smoking, Smokefree helpline. Keep. Add one sentence linking `/quit-smoking-help` and `/how-to-quit-smoking`.
5. **How much have you saved since you quit?** Short, UK-flavoured, for people already smoke-free: use cigarettes per day you used to smoke; link `/quit-smoking-timeline`.
6. **FAQ** (6-8): keep 4 existing (tidy wording, fix em dashes in country data/FAQ strings for UK output), add "How much does a pack of cigarettes cost in the UK?" (£16 default, varies by brand/shop, adjust), "How much do you save by quitting smoking for a year in the UK?" (£5,840 at 20 a day, example), "How much have I saved since I quit smoking?". FAQ JSON-LD must match visible FAQ (FaqSection already emits it).
7. **Sources** section (UK): ONS, NHS Quit Smoking, NHS Smokefree helpline page, GOV.UK duty if used. Only sources for facts shown.
8. `EndAppCta` with existing campaign `country_calculator_united-kingdom` (do not rename; analytics depend on it).

TableOfContents ids updated to match.

## Product / factual constraints (from seo/blou-profile.md)

- Blou: iPhone only, iOS 17+. Features: photo timeline, lung (breath) checks, SOS craving help, visual milestone timeline. Nothing else.
- Pricing: "Free trial, then a subscription. Cancel anytime in the App Store." Never "free app". "Free calculator" is fine for the website tool.
- No ratings, counts, success rates. Not medical advice. No health statistics beyond the existing ONS prevalence line (already sourced).
- No competitor facts; do not name the NHS Quit Smoking app as a competitor claim beyond the existing hotline text.
- No em dashes in new text, grade 8 or lower, UK-relevant but US spelling per profile, dates "December 9, 2026".
- Do not change Australia, US, Vietnam, Indonesia page output except incidental shared-component fixes; keep Australia on its country terms (do not add generic "quit smoking calculator" targeting there).

## Links and conversion path

- Conversion: `InlineAppCta` and `EndAppCta`, campaign `country_calculator_united-kingdom`.
- Links out (3+): `/tools/money-saved`, `/calculators`, `/how-to-quit-smoking`, `/quit-smoking-timeline`, `/quit-smoking-on-a-budget`, `/quit-smoking-help`.
- Links in (add at least 2, keyword-like anchor "quit smoking calculator UK" / "UK smoking cost calculator"): `/calculators` (hub), `/tools/money-saved` (country links row), `/quit-smoking-on-a-budget`, optionally `/quit-smoking-help`.

## Assets / schema

No images. Keep BreadcrumbList and FAQPage. WebApplication schema if the page has none is optional; do not break other countries.

## QA acceptance criteria

- `npm run seo:qa -- /calculators/united-kingdom --keyword "quit smoking calculator uk"` passes, score at least 32/40, no critical flags.
- Answer box above calculator with £5,840 a year example; table arithmetic correct (spot-check 3 cells).
- Meta 120-160 chars, title ≤ 60.
- Links in from at least 2 pages; `npm run build` passes (seo-check); other country pages still render.
- No unsourced numbers, no "free app", no em dashes.

## Risks and open questions

- Tiny volume; one edit pass, recheck GSC in 4 weeks.
- £16 default is dated 2025; state "the calculator's default".
- Shared component: guard UK-only blocks behind optional data fields.
