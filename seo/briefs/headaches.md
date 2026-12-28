# Brief: BLO-81 Refresh /guides/headaches

- **Issue:** BLO-81 (refresh, source:research, priority 3)
- **Job type:** Refresh in place. Keep URL and slug. Not a new page.
- **Target file:** `src/lib/blouGuides.ts` (entry `slug: "headaches"`, ~line 1901). Add a per-guide `references` field (as in `tingling-hands-and-feet`). Check whether a `SEO_TITLE_OVERRIDES`-style map exists for guide titles; the `title` field is the H1.
- **Primary keyword:** "nicotine withdrawal headache" (1,300/mo US, LOW). Secondary: "headaches after quitting smoking", "how long do headaches last after quitting smoking", "quit smoking headache", "nicotine withdrawal headache remedies".
- **Campaign:** template default `guide_headaches`; keep.

## Why
Keyword Planner US 2026-12-14: 1,300/mo, LOW competition. Page is 851 words, last modified 2026-04-20, no GSC impressions in 2026-11-14..2026-12-11, zero cited sources, three FAQs, and unsourced claims ("most headache-free by week 2", "water + salt", nicotine/caffeine half-life, blood vessel dilation).

## Reader and intent
Someone in the first days off nicotine (cigarettes, vapes or pouches) with a headache, asking if it is withdrawal, how long it lasts, what helps, and when it is something else. Informational plus troubleshooting. First answer must say: headaches are a recognized but less common withdrawal symptom (NCI); withdrawal symptoms overall are strongest in week 1, peaking in the first 3 days (NCI, NHS), and on average last 3 to 4 weeks (NHS); Smokefree.gov says the worst symptoms usually last under two weeks. Be honest: no source gives a separate duration for headache alone. Sudden severe headache or stroke-like signs need emergency care.
Must not become: a migraine or medication guide, or a diagnosis page. Do not recommend specific drug doses. Link `/nicotine-withdrawal-symptoms` for the full list.

## Title/meta policy (risk accepted)
Page has no impressions, so little ranking risk. Change `title` to lead with the query: "Nicotine withdrawal headache: how long it lasts and what helps" (keep rendered SEO title <= 60 chars; verify in `npm run seo:qa`). Rewrite `summary` (meta) to 120-160 chars, answer first. Set `dateModified` to today, add `dateReviewed`.

## Top of page
- `quickAnswer` (2-4 sentences): headaches are a known, less common withdrawal symptom; symptoms are strongest in week 1 and peak in the first 3 days; most withdrawal symptoms fade over 3 to 4 weeks on average; emergency signs listed in the page mean call 999/911.
- `quickFacts` (3): NCI lists headaches as a less common withdrawal symptom; symptoms peak in the first 3 days (NCI) and average 3 to 4 weeks (NHS); sudden, extremely painful headache, weakness, speech trouble or confusion means call 999/911 (NHS).

## Outline (`articleSections`, target 1,200+ words total)
1. How long a nicotine withdrawal headache lasts (the timing facts above; honest note that headache has no separate timeline; if it lasts beyond a few weeks or keeps getting worse, see a GP).
2. Why quitting can cause a headache (nicotine is a stimulant your body was used to and withdrawal is the cause per NCI; stress, poor sleep, skipped meals can add to it per NHS headache advice). Do not state vessel dilation or caffeine metabolism claims unless sourced; drop them.
3. What helps (NHS headaches: drink plenty of water, try to relax, do not skip meals, limit long screen strain, avoid alcohol; NHS withdrawal: short burst of activity, slow breathing in through nose and out through mouth; caffeine: NHS names coffee as a trigger for wanting to smoke, so keep intake steady and watch for coffee cravings. No unsourced caffeine pharmacology). SOS craving help in Blou for cravings only, no headache claims.
4. Table: "Likely withdrawal" vs "See a GP" vs "Emergency" (NHS lists).
5. When a headache is not just withdrawal (NHS urgent GP list: vision problems, worse with cough/bend/exercise, with vomiting, jaw pain when eating, tender scalp; 999 list: seizure, numbness or weakness, sudden and extremely painful, head injury in last 3 months, trouble speaking or walking, confusion, loss of vision, non-fading rash, stiff neck with fever). Keep prominent.
6. Quitting vaping or pouches (one short section: same nicotine withdrawal, same timeline sources; do not invent vaping-specific facts).
`InlineAppCta` after section 3.

## FAQ (6, exact query wording)
How long does a nicotine withdrawal headache last? · Can quitting smoking cause headaches? · How do I get rid of a withdrawal headache? · Why do I get headaches after quitting vaping? · Can headaches after quitting smoking last for weeks? · When should I worry about a headache after quitting?

## Constraints (profile)
iPhone only app, features: photo timeline, lung checks, SOS craving help, milestones. No free-app wording, ratings, user counts, cure/diagnose claims. Every number sourced. No em dashes, grade <= 8, US spelling. No percentages. Do not cite the smokefree.gov nicotine-patch page or PubMed.

## Sources (use in `references`)
NCI nicotine withdrawal fact sheet (https://www.cancer.gov/about-cancer/causes-prevention/risk/tobacco/withdrawal-fact-sheet); NHS Better Health: Managing nicotine withdrawal symptoms (https://www.nhs.uk/better-health/quit-smoking/staying-smoke-free/managing-nicotine-withdrawal-symptoms); NHS Headaches (https://www.nhs.uk/conditions/headaches/); Smokefree.gov Withdrawal (https://smokefree.gov/challenges-when-quitting/withdrawal).

## Links
In: add `headaches` to relatedSlugs of 2+ related pages (e.g. `dizziness`, `fatigue`, `what-happens-after-3-days` entries in blouGuides.ts) if missing; `/nicotine-withdrawal-symptoms` and `/vape-withdrawal-symptoms` already link to it. Out: `/nicotine-withdrawal-symptoms`, `/guides/dizziness`, `/guides/fatigue`, `/guides/anxiety` (if published, else `/quit-smoking-with-anxiety`), `/guides/cravings`, `/quit-smoking-timeline`, `/guides/what-happens-after-3-days`, `/quit-smoking-app-for-iphone`.

## Schema
MedicalWebPage via the guide template + FAQ JSON-LD (existing template).

## QA acceptance
`npm run build` passes; `npm run seo:qa -- /guides/headaches --keyword "nicotine withdrawal headache"` passes; 40-point rubric >= 34; 1,200+ words; sourced; emergency block present.
