# Brief: BLO-87 New page /nicotine-detox

- **Issue:** BLO-87 (new-content, source:research, priority 3)
- **Job type:** Create. No page has "detox" intent (/how-long-does-nicotine-stay-in-your-system is test windows; /nicotine-withdrawal-symptoms is symptoms; /nicotine-withdrawal-timeline is the timeline).
- **Target file:** `src/app/nicotine-detox/page.tsx`, modeled on `src/app/zyn-withdrawal/page.tsx`. Add to `src/lib/staticRoutes.ts` (label + group).
- **Primary keyword:** "nicotine detox" (1,600/mo US, HIGH). Secondary: "smoking detox" (880), "nicotine cleanse" (320), "detoxing from cigarettes" (140), "nicotine flush" (110), "quick nicotine detox" (90).
- **Campaign:** `article_nicotine-detox`.

## Why
Largest unserved cluster (about 3,000/mo combined). Readers searching "detox" often want a fast cleanse; we can honestly answer and move them to a real plan, which is where the app fits.

## Reader and intent
Someone who just quit (or wants to) nicotine in any form, asking what a detox is, how long it takes, how to speed it up, and whether detox drinks or supplements work. Informational plus troubleshooting. First answer must say: a nicotine detox is simply stopping nicotine; the body clears it on its own (no drink or cleanse speeds it up); the hard part is withdrawal, which is strongest in the first days and fades over weeks (NCI, NHS).
Must not become: a product page, a test-passing guide (that is /how-long-does-nicotine-stay-in-your-system), or a medical guide. No dose advice.

## SERP note
Google is blocked for automated fetch; the issue warns the SERP is polluted by detox drinks and supplements. The writer decides the angle: honest "what actually works and what does not". Do not name or link supplement brands. Open question: confirm the SERP by hand if possible; if mostly commerce, still ship (page is non-commercial and differentiated).

## Title/meta policy
New page. Title <= 60 chars, e.g. "Nicotine Detox: What It Is and What Really Helps". Meta 120-160 chars, answer first.

## Top of page
- `QuickAnswerBox` (2-4 sentences): detox means stopping nicotine; your body clears it itself; no cleanse or drink speeds it up; withdrawal is worst in the first days and fades over weeks (NCI, NHS); a plan and support help.
- TOC (page over 1,000 words).

## Outline (target 1,300+ words)
1. What a nicotine detox really is (stopping nicotine; liver clears it; link /how-long-does-nicotine-stay-in-your-system for timing, do not restate test windows beyond one sourced line).
2. How long a nicotine detox takes (symptoms peak in first 3 days per NCI, average 3 to 4 weeks per NHS; Smokefree.gov worst usually under two weeks; link /nicotine-withdrawal-timeline). `InlineAppCta` after this section.
3. A realistic day-by-day plan: day 1, days 2-3, days 4-7, weeks 2-4. Short table. Use only sourced timing facts; actions from NHS/Smokefree.gov (activity bursts, slow breathing, avoid triggers, keep hands busy, sleep, water).
4. What helps (sleep, water, movement, NRT and prescription options per NHS/CDC, talk to a pharmacist or GP; no doses). Mention Blou SOS craving help and photo timeline in one short paragraph, no efficacy claims.
5. What does not help: detox drinks, cleanses, supplements, "flush" products. Say there is no evidence-backed product that clears nicotine faster; only say what sources say (FDA/NHS/CDC); if no source supports a statement, phrase it as "no health agency recommends" only if verified, else omit.
6. Table: common withdrawal symptoms and link to the matching /guides pages (headaches, cravings, irritability, etc.).
7. Detox from vaping and pouches (short, same nicotine, no invented specifics).
8. If you slip (warm, one paragraph; link /how-to-stop-a-relapse and /i-smoked-one-cigarette).

## FAQ (6, query wording)
What is a nicotine detox? · How long does a nicotine detox take? · How do I detox from nicotine fast? · Do nicotine detox drinks work? · What are nicotine detox symptoms? · How do I detox from cigarettes at home?

## Constraints (copied from profile)
Blou is iPhone only (iOS 17+). Features: photo timeline, lung checks, SOS craving help, milestone timeline. Pricing only via `PRICING_SHORT`/`PRICING_CTA_NOTE`; never "free app". No ratings, counts, success rates, testimonials. No cure/treat/diagnose/medical-device claims. Every number sourced and listed in Sources. No em dashes, grade <= 8, US spelling, no AI filler. Do not cite smokefree.gov nicotine-patch page, PubMed or ZipRecruiter. Not recommending e-cigarettes as a quit method.

## Sources (writer must fetch and verify before citing)
NCI withdrawal fact sheet (https://www.cancer.gov/about-cancer/causes-prevention/risk/tobacco/withdrawal-fact-sheet); NHS Better Health quit smoking (https://www.nhs.uk/better-health/quit-smoking/); Smokefree.gov understanding withdrawal (https://smokefree.gov/challenges-when-quitting/withdrawal/understanding-withdrawal); CDC how to quit (https://www.cdc.gov/tobacco/about/how-to-quit.html); MedlinePlus nicotine (https://medlineplus.gov/ency/article/000953.htm). Optional: FDA quit-medication page.

## Links
In (edit existing pages): /nicotine-withdrawal-symptoms, /nicotine-withdrawal-timeline, /how-long-does-nicotine-stay-in-your-system (minimum 2, ideally all 3), plus /guides index via staticRoutes.
Out: /how-long-does-nicotine-stay-in-your-system, /nicotine-withdrawal-timeline, /nicotine-withdrawal-symptoms, /quit-smoking-medication, /quit-smoking-cold-turkey, /quit-vaping, /how-to-stop-a-relapse, /quit-smoking-app-for-iphone. `RelatedGuides` out. `EndAppCta` campaign `article_nicotine-detox`.

## Schema
`buildArticleJsonLd` (MedicalWebPage) + `buildFaqJsonLd`.

## QA acceptance
`npm run build` passes; `npm run seo:qa -- /nicotine-detox --keyword "nicotine detox"` passes; 40-point rubric >= 34 (PASS threshold per seo-content-qa); 1,300+ words; sourced; in sitemap; linked from 2+ pages.

## Risks
HIGH competition; commerce-polluted SERP; temptation to make detox-product claims (forbidden).
