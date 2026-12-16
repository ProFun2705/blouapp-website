# Brief: BLO-72 /guides/cravings ("how to stop nicotine cravings", "how long do nicotine cravings last")

**Job type:** Refresh (existing page). `/guides/cravings` is the right URL (inventory 2026-11-30); a new page would cannibalize it. Related but distinct: `/nicotine-withdrawal-timeline` (whole timeline), `/guides/sugar-cravings`, `/i-smoked-one-cigarette`, vaping pages.
**Target file:** the `cravings` entry in `src/lib/blouGuides.ts` (rendered by `src/app/guides/[slug]/page.tsx`). Edit the entry, add `references`, bump `dateModified`, bump `lastModified` in `staticRoutes.ts` if it carries one.
**Primary keyword:** how long do nicotine cravings last / how to stop nicotine cravings. Secondary: how long does it take nicotine cravings to go away (1,000), how long does it take to stop craving nicotine (720). Keyword Planner US 2026-11-30: 1,300 / 1,000 / 880 / 720.
**CTA campaign:** `guide_cravings` (set by the template). Inline CTA already after the midpoint section, EndAppCta at end.

## Reader and intent
Informational/troubleshooting. Someone mid-craving or in the first weeks, on a phone, wants (1) how long this lasts, (2) what to do right now. First answer must give duration (NHS: cravings hardest in the first 28 days, then often easier; withdrawal symptoms usually strongest in week 1, first 3 days, average 3-4 weeks, some feel them for months) and the fact that they pass and the thing to do is not smoke and use a strategy. Not a medication guide, not a vaping page.

## Title/meta policy
Title and meta may change: the page has no ranking to protect (no GSC visibility in the window), risk low. Keep the question wording and "quitting smoking". Title (<=60 chars incl. " | Blou" unless overridden): "Nicotine cravings: how long they last and how to stop them" (add a `SEO_TITLE_OVERRIDES` entry if needed). Summary (meta) 120-160 chars, primary keyword first.

## Top of page
`quickAnswer` (2-4 short sentences): how long (sourced NHS numbers), they pass, what to do now (4 steps). `quickFacts`: 3 sourced facts only.

## Outline (articleSections, H2s in query language)
1. How long do nicotine cravings last? (NHS: hardest first 28 days, then easier; withdrawal strongest first week, first 3 days; average 3-4 weeks, some months; triggers can still cause urges later, Smokefree.gov). Drop unsourced "3-5 minutes" and "peak at 90 seconds" claims, or keep only as "a craving rises and passes", no minutes.
2. How to stop a nicotine craving right now (Smokefree.gov craving list: change what you are doing, keep mouth busy with gum/hard candy, water, walk or stairs, 10 slow breaths in through the nose out through the mouth, call or text someone, remind yourself why, do not smoke; the 4Ds style steps from existing page: delay, deep breathe, do something else, drink water, only if cited to Quit/Smokefree). InlineAppCta follows the midpoint (template).
3. Triggers: why cravings come back (NHS routine, emotional, situation triggers; alcohol weakens self-control, avoid in first 28 days; Smokefree.gov).
4. Products that help cravings (NHS: NRT, nicotine-free medicines, combining products works better; Smokefree.gov: short-acting plus long-acting NRT for a hard craving; ask a GP or pharmacist; do not say Blou replaces this).
5. Vaping and nicotine pouch cravings (Smokefree.gov: vape cravings are common, temporary, fade the longer you stay quit; same coping steps; FDA has not approved NRT/varenicline/bupropion for quitting vaping, talk to a clinician). Do not recommend e-cigarettes or pouches as quit methods. No pouch-specific timelines.
6. When cravings are not normal (keep existing escalate-to-clinician text, mood changes on varenicline/bupropion).
Remove "Cochrane roughly doubles" unless cited; use NHS wording instead.

FAQ (6-7, from cluster): How long do nicotine cravings last? How long does it take for nicotine cravings to go away? How to stop nicotine cravings fast? Do cravings ever fully stop? Do vape and pouch cravings last as long? Why do cravings come back weeks later? What if I slip? (link /i-smoked-one-cigarette).
Keep at-a-glance fields (typicalDuration, commonTriggers, whenToSeekCare) consistent with the sourced numbers.

## Product/factual constraints (seo/blou-profile.md)
- Blou: iPhone only, iOS 17+. Features only: photo timeline, lung checks, SOS craving help, milestone timeline. Pricing only via constants; never "free app". Do not claim Blou removes or treats cravings. Not a medical device.
- No ratings, user counts, success rates, testimonials. No Android app.
- Every number needs a source in `references`. No em dashes (the existing entry has some; remove them in any text you touch). 7th-grade level, US spelling, warm tone.
- Do not fetch smokefree.gov nicotine-patch page, PubMed, ZipRecruiter.

## Sources (verified reachable 2026-12-16)
- NHS Better Health, Understand your smoking triggers and cravings: https://www.nhs.uk/better-health/quit-smoking/staying-smoke-free/understand-your-smoking-triggers-and-cravings/
- NHS Better Health, Managing nicotine withdrawal symptoms: https://www.nhs.uk/better-health/quit-smoking/staying-smoke-free/managing-nicotine-withdrawal-symptoms/
- Smokefree.gov, How to Manage Cravings: https://smokefree.gov/challenges-when-quitting/cravings-triggers/how-manage-cravings
- Smokefree.gov, Cravings & Triggers: https://smokefree.gov/challenges-when-quitting/cravings-triggers
- Smokefree.gov, Dealing with vape cravings: https://smokefree.gov/quit-vaping-resources/dealing-with-vape-cravings

## Links
- In: already linked from ~19 pages; add links from `/nicotine-withdrawal-timeline`, `/zyn-withdrawal` or `/quit-zyn`, and `/vape-withdrawal-symptoms` if not present (3+ total new or confirmed).
- Out (in article text or relatedSlugs): `/nicotine-withdrawal-timeline`, `/i-smoked-one-cigarette`, `/guides/what-happens-after-3-days`, `/guides/anxiety`, `/guides/irritability`, `/quit-smoking-app-for-iphone` via CTAs.

## Schema
Template already emits Article/MedicalWebPage, FAQ JSON-LD, speakable.

## QA acceptance
`npm run build` passes; `npm run seo:qa -- /guides/cravings --keyword "how long do nicotine cravings last"` PASS (40-point rubric, no critical fails); answer-first box; all numbers sourced; no prohibited claims; no em dashes; links in from 3+ pages; FAQ matches cluster.

## Risks
Page has other stale unsourced claims ("3-5 minutes", Cochrane doubling); fix them rather than leave. Dates: bump `dateModified` to 2026-12-16.
