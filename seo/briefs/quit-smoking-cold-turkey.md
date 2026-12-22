# Brief: BLO-75 Refresh /quit-smoking-cold-turkey for "how to quit smoking cold turkey"

- Job type: refresh. Existing page /quit-smoking-cold-turkey (1,618 words) matches the intent. Do not create a new page.
- Target file: src/app/quit-smoking-cold-turkey/page.tsx
- Cluster: how to quit smoking cold turkey. Primary keyword: "how to quit smoking cold turkey" (1,900/mo US). Secondary: "cold turkey quit" (880), "how to quit nicotine cold turkey" (390), "side effects of stopping smoking cold turkey" (260). GSC also shows "cold turkey timeline" and "how long does nicotine withdrawal last cold turkey".
- Evidence: no GSC impressions for the page in 2026-11-07..12-04; title says "quit smoking cold turkey" not "how to".

## Reader and intent
Informational how-to. An adult about to stop all nicotine at once, asking how to do it and what side effects to expect. Steps first, then side effects. Must not become a pro or anti cold turkey argument.

## Title/meta policy
Page has no impressions, so changing title, H1 and meta is low risk. New title (60 chars max): "How to quit smoking cold turkey: plan and side effects". Meta 120-160 chars, lead with "how to quit smoking cold turkey". Keep path. Keep keyword list, put "how to quit smoking cold turkey" first. Update the article JSON-LD title to match.

## Top of page
1. H1 "How to quit smoking cold turkey". Intro: 2-3 sentences with the steps in brief (pick a date, remove cigarettes, plan for days 2-3, line up support).
2. QuickAnswerBox answer-first: stop all nicotine on a set date, plan for the first three days, add support if it is hard. Keep the Cochrane and CDC statements already on the page. Facts stay sourced (MedlinePlus 2-3 hours start, peak 2-3 days).
3. Move the day-by-day plan up: order becomes Quick answer, What it means (short), Plan (id `plan`), First days feel (side effects), Compare, Add support, Vapes/pouches, Slip. Steps before background.

## Outline changes
- Add H2 "Side effects of quitting cold turkey" (id `side-effects`): bullet list of common symptoms (cravings, irritability, trouble concentrating, sleep changes, increased appetite, cough/mouth changes only if in NCI or MedlinePlus text; check the page before using), with a one-line coping tip each. Source every symptom to NCI or MedlinePlus. Say when to call a clinician (severe low mood, thoughts of self-harm: point to 988 in the US). Merge with the existing "first days and weeks" section so there is no duplicate.
- Add "First 24 hours" mini plan inside the plan section: hour-by-hour is not needed; 5 short bullets (morning cue swap, craving 4Ds style response already on page, water, walk, tell one person).
- Add a short "Is cold turkey right for me?" paragraph, neutral: Cochrane similar-rates finding, CDC counseling plus medication gives the best chance. Do not claim cold turkey beats NRT.
- FAQ: keep 7, reword Q1 to "How do you quit smoking cold turkey?" (steps in 2-3 sentences), add "What are the side effects of quitting smoking cold turkey?" Total 8 max. Match FAQ JSON-LD (FaqSection already emits it; do not duplicate).
- Add buildHowToJsonLd for the day-by-day plan if the helper exists in src/lib/seo.ts.

## Product and factual constraints (from seo/blou-profile.md)
- Every number needs a source from the existing SOURCES list (CDC, Cochrane, NCI, MedlinePlus, NHS). Add NHS or Smokefree.gov pages only if fetchable (not the smokefree.gov nicotine-patch page, not PubMed).
- No "free app" wording, no ratings, user counts or success rates, no Android app, no cure or medical-device claims, no fake testimonials.
- Blou features allowed: photo timeline, lung checks, SOS craving help, visual milestone timeline. Pricing only via site.ts constants (page uses the CTA components only).
- No em dashes. US spelling. 7th-grade reading level (QA fails above grade 8). Warm, non-preachy.

## Links and conversion path
- Campaign `article_quit-smoking-cold-turkey`. Keep InlineAppCta after the plan section and EndAppCta before Sources.
- Inbound (must exist after the change): /nicotine-withdrawal-timeline (already links), /stop-smoking-today (links in a FAQ answer as plain text; add a real Link), plus add a link in /how-to-quit-smoking and /guides hub via staticRoutes label if it lists routes. Add one natural sentence, not a link dump.
- Outbound (3+): /nicotine-withdrawal-timeline, /guides/cravings, /prepare-to-quit-smoking, /quit-smoking-medication, /quit-smoking-without-nrt, /guides/what-happens-after-3-days, /quit-smoking-app-for-iphone.

## Assets
None new. Reuse existing components.

## Schema
buildArticleJsonLd (isMedical, citations) kept, FAQ via FaqSection, optional HowTo.

## QA acceptance
- Passes `npm run seo:qa -- /quit-smoking-cold-turkey --keyword "how to quit smoking cold turkey"` and scores at least 30/40 with no critical fails.
- `npm run build` passes. MODIFIED bumped to 2026-12-22 and staticRoutes lastModified updated.
- Title, H1, quick answer use "how to quit smoking cold turkey". Plan appears before the comparison table. Side-effects section sourced. 2+ inbound links added.

## Risks
Do not overstate cold turkey. Keep NRT neutrality. Side-effect list must not include symptoms not named by NCI or MedlinePlus.
