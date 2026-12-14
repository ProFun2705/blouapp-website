# Brief: BLO-78 refresh /how-long-does-nicotine-stay-in-your-system

**Job type:** Refresh (create vs refresh: refresh; the page already matches the intent). Do not create a new page.
**Target file:** `src/app/how-long-does-nicotine-stay-in-your-system/page.tsx`. Bump `MODIFIED` and the `lastModified` in `src/lib/staticRoutes.ts`.
**Primary keyword:** how long does nicotine stay in your system (49,500/mo US). Secondary: cotinine, in blood, in urine, how to get nicotine out of your system faster, from vaping.
**Campaign:** `article_how-long-does-nicotine-stay-in-your-system` (unchanged).

## Reader and intent
Informational. Someone quitting, or facing a nicotine test, who wants a number. First answer: nicotine half-life 0.5-3 hours, cotinine 15-20 hours, same in blood, urine and saliva; test result depends on lab cutoff and how much you used.

## Title/meta policy
Keep current title, H1 and meta. The page ranks 8-9 for related queries (risk: a change could lose them). No title change proposed.

## Source constraint (important)
Sources we could actually read: PhenX Toolkit cotinine protocol (half-lives, 3-10 ng/mL cutpoint, same half-life in serum/urine/saliva), NCI, Smokefree.gov, NHS. Benowitz 2020 is paywalled, NCBI/PubMed/PMC block automated fetches, MedlinePlus and CDC pages were 404. So: no "X days in urine/hair" ranges and no per-user-type day counts may be written. State plainly that we do not give them and why.

## Changes
1. Keep QuickAnswerBox; add one fact line about cotinine as the thing tests measure.
2. Add H2 "What about vaping, pouches and gum?": tests measure cotinine, a breakdown product of nicotine, not the product; we found no source giving different clearance times per product; nicotine replacement also contains nicotine (NCI/Smokefree.gov wording only if verified, else omit); link /quit-vaping-timeline, /zyn-withdrawal.
3. Add FAQs: "What is cotinine?", "How long does nicotine stay in your system from vaping?", "Does nicotine leave faster if you quit cold turkey?" (omit unsourced).
4. Inbound links: add to 2+ existing pages (nicotine-withdrawal-symptoms, quit-vaping-timeline or zyn-withdrawal).
5. Keep honest "no detox claims" language.

## Constraints
No em dashes, grade <= 8, pricing only from site.ts constants, no health numbers outside SOURCES, Blou is not medical advice.

## QA acceptance
`npm run seo:qa -- /how-long-does-nicotine-stay-in-your-system --keyword "how long does nicotine stay in your system"` PASS, 40-point score >= 32, `npm run build` passes.

## Risks
Page cannot reach the head query's full detail (blood/urine/saliva/hair day ranges) without sources; owner may want to supply a readable source.
