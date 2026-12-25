# Brief: BLO-80 New page /zyn-strengths

- Job type: create. No page explains Zyn strengths. /tools/nicotine-pouch-calculator targets "zyn nicotine calculator"; /zyn-vs-cigarettes compares to smoking and only mentions 3 and 6 mg in passing; /are-zyns-bad-for-you is general risk. None answers "what strengths does Zyn come in and which is right".
- Target file: src/app/zyn-strengths/page.tsx, modeled on src/app/zyn-withdrawal/page.tsx. Add staticRoutes entry (group "Nicotine pouches", label "Zyn strengths: 3 mg vs 6 mg explained").
- Cluster: zyn strengths. Primary keyword: "zyn strengths". Secondary: "zyn mg", "zyn 3mg vs 6mg", "zyn strength levels", "how strong is zyn", "what strength does zyn come in".
- Evidence: Keyword Planner US 2026-12-14, MEDIUM competition, 1,600 monthly for "zyn strengths". No GSC data yet.

## Reader and intent
Informational, comparison-lite. Someone using or considering Zyn (or a partner/parent) who wants to know what 3 mg and 6 mg mean, how strong that is, whether higher strengths exist, and what to do about strength if they want to cut down or quit. Must not become a "which strength is safe" page or dosing advice, and must not become a Zyn-vs-cigarettes page (link out).

## Title/meta policy
New page. Title 60 chars or fewer, e.g. "Zyn Strengths: 3 mg vs 6 mg and What They Mean". Description 120-160 chars, answer-first. H1 matches the query.

## Top of page
QuickAnswerBox (2-4 sentences): In the US, Zyn comes in two strengths, 3 mg and 6 mg of nicotine per pouch, the only two the FDA authorized on January 16, 2025. The number is the nicotine in the pouch, not the amount your body absorbs. Other brands sell stronger pouches. No strength is safe or risk-free, and all are addictive.

## Outline (H2s in query language)
1. What strengths does Zyn come in? Table: strength | what it is | source. Rows: Zyn 3 mg, Zyn 6 mg (FDA, 10 flavors each, 20 products authorized). Note on older or non-US products: say only that availability outside the US varies and cite nothing unsourced.
2. 3 mg vs 6 mg: what is the difference? Twice the nicotine in the pouch; absorption varies by brand, time in mouth and use; link the existing 2024 study figures already on /zyn-vs-cigarettes (reuse its cited numbers: 6 mg pouch released about 38% of nicotine in 20 minutes; blood nicotine not linked to label content). Do not give per-strength effects unless cited.
3. How do other brands compare? Table from Truth Initiative (per each brand's website): Zyn 3, 6; Velo 2, 4, 7; On! 1.5, 2, 3.5, 4, 8; On! Plus 6, 9, 12. CDC: 2019 to 2022 pouches with 6 mg or less were most common sold, 8 mg grew faster. Note "check date December 2026" and that strengths are per the cited pages on their dates.
4. Is a higher strength worse? Plain answer: more nicotine per pouch usually means a stronger hit and stronger dependence pull; CDC says pouches "can contain high levels of nicotine" and no tobacco product is safe. Do not say 3 mg is safe or safer. Do not claim strength-specific health outcomes.
5. Does a number on the can equal cigarettes? Short: no one-to-one equivalence; link /zyn-vs-cigarettes and /tools/nicotine-pouch-calculator. InlineAppCta after this section.
6. Should I switch to a lower strength to quit? What sources support: stepping down is a common approach described on /quit-zyn and the calculator copy (reuse those pages' sourced wording, Truth Initiative "what to know about quitting zyn"). No dosing advice, no schedule. Mention CDC: FDA has not approved any pouch as a cessation aid; seven FDA-approved medications exist and counseling plus medication more than doubles chances of quitting. Talk to a doctor or call 1-800-QUIT-NOW (only if source cited on the page, e.g. CDC how-to-quit page already used on site).
7. If you slip or feel withdrawal: short bridge to /zyn-withdrawal.
8. FAQ (5-7): what strengths does zyn come in; is 6 mg zyn strong; is 3 mg zyn the weakest; does zyn have a 9 or 12 mg; how many mg of nicotine is in a can (only if the pouches-per-can count is sourced; otherwise omit); can you go from 6 mg to 3 mg; is zyn stronger than a cigarette (no equivalence).
9. Sources, EndAppCta.

## Product/factual constraints
- Approved Blou claims only: iPhone app, iOS 17+, photo timeline, lung checks, SOS craving help, milestone timeline, free trial then subscription via PRICING constants. Never "free app". Blou does not treat or cure addiction.
- Every strength or health fact needs a source in the Sources section. Verified in this brief (check date December 25, 2026): FDA press release (Jan 16, 2025): 20 products, 10 flavors, "3 milligram and 6 milligram"; authorization "does not mean these tobacco products are safe, nor are they 'FDA approved.'" CDC nicotine pouches page (shows Jan 31, 2025): "can contain high levels of nicotine", "no safe tobacco products, including nicotine pouches", 6 mg or less most common 2019 to 2022, 8 mg growing faster. Truth Initiative "what is zyn" page: brand strength lists above.
- Manufacturer's own page (www.zyn.com/us/en/zyn-products/all-zyn-products.html) is JS rendered and could not be read; if the writer cannot read it, cite FDA for Zyn strengths and say nothing about cans or pouch counts.
- Don't state absorption, equivalence to cigarettes, or "safe" strength. No testimonials, ratings, counts. No em dashes. 7th-grade level. US spelling. Dates as "January 16, 2025".
- Don't fetch smokefree.gov nicotine-patch page, PubMed, ZipRecruiter.

## Sources (3-8)
FDA Zyn authorization press release; CDC nicotine pouches; Truth Initiative (what is Zyn; what to know about quitting Zyn); NIDA (how tobacco delivers its effects, already used site-wide); CDC how to quit; the cited 2024 study already on /zyn-vs-cigarettes (reuse its citation). Writer re-checks each before citing.

## Links and conversion
- Campaign `article_zyn-strengths`; InlineAppCta after section 5; EndAppCta at end. Link `/` or `/quit-smoking-app-for-iphone` where natural.
- Out (3+): /tools/nicotine-pouch-calculator, /quit-zyn, /zyn-withdrawal, /are-zyns-bad-for-you, /zyn-vs-cigarettes.
- In (2+ existing pages must link to the new page): /tools/nicotine-pouch-calculator (strength FAQ), /are-zyns-bad-for-you, /zyn-vs-cigarettes (and /quit-zyn if natural). Add staticRoutes entry.

## Schema
buildArticleJsonLd (isMedical) with citations + buildFaqJsonLd matching FaqSection. Breadcrumbs, RelatedGuides.

## QA acceptance
- Passes `npm run seo:qa -- /zyn-strengths --keyword "zyn strengths"`, at least 30/40 (project target 35), no critical fails.
- Strength table present with sources and check date; 3 and 6 mg answer in the first screen.
- No "safe strength" or dosing wording; no unsourced numbers.
- `npm run build` passes; page in staticRoutes; 2+ inbound links.

## Risks
Health-adjacent (risk +1): the failure modes are implying a strength is safe, implying equivalence to cigarettes, and stating unsourced absorption or can counts. Brand strength lists change; date the table.
