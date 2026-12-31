# Brief: BLO-38 Refresh /nicotine-withdrawal-timeline

- **Issue:** BLO-38 (refresh, source:audit, priority 3)
- **Job type:** Refresh, keep the URL. Decision on the issue's fork: do NOT redirect. The page owns the "nicotine withdrawal timeline" / "how long does nicotine withdrawal last" intent (symptoms by day), which /quit-smoking-timeline (body recovery, 20 minutes to 20 years) does not. BLO-18 is still Backlog, so make this page clearly the symptom-by-day page and link out to /quit-smoking-timeline for recovery.
- **Target file:** `src/app/nicotine-withdrawal-timeline/page.tsx` (edit in place, keep structure of `src/app/zyn-withdrawal/page.tsx`). No new route.
- **Primary keyword:** "nicotine withdrawal timeline". Secondary: "nicotine withdrawal symptoms timeline", "how long does nicotine withdrawal last", "quit smoking withdrawal timeline", "nicotine withdrawal day by day".
- **Campaign:** `article_nicotine-withdrawal-timeline` (keep existing if already set).

## Why
URL Inspection 2026-10-29: crawled, currently not indexed, 0 impressions; 745 words, 19 internal links. Google treats it as thin or a near-duplicate of /quit-smoking-timeline, the 11 /guides/what-happens-after-* pages, /nicotine-withdrawal-symptoms and /zyn-withdrawal. Fix: more substance and a distinct angle.

## Reader and intent
Someone in the first month after quitting (smoking, vaping or pouches) asking "when will this get easier?" Informational plus troubleshooting. First answer: withdrawal peaks around days 2-3, most physical symptoms fade within about 1-2 weeks, cravings and mood can last several weeks, and it varies (NCI, NHS, Smokefree.gov). Must not become: a body-recovery timeline (/quit-smoking-timeline), a symptom encyclopedia (/nicotine-withdrawal-symptoms) or a medical guide. No dose advice.

## Differentiation rules
- Angle: "what you will feel, when, and what to do that day." Each stage = symptoms + one action.
- Do not restate lung/heart recovery milestones; one sentence linking /quit-smoking-timeline.
- Keep symptom detail short and link each symptom to its guide instead of explaining it.

## Title/meta policy
Page is not indexed and has no impressions, so no ranking risk. Keep the title if <= 60 chars and accurate; otherwise tighten (e.g. "Nicotine Withdrawal Timeline: Day 1 to Week 4"). Meta 120-160 chars, answer first.

## Top of page
- `QuickAnswerBox` (2-4 sentences) with the peak/fade answer above, sourced.
- `TableOfContents` (page will exceed 1,000 words).

## Outline (target 1,400+ words, up from 745)
1. Quick answer + "At a glance" table: stage, typical symptoms, what helps (Day 1, Days 2-3, Days 4-7, Week 2, Weeks 3-4, After a month).
2. Day 1: first 24 hours (first cravings, irritability; hours-level only where sourced).
3. Days 2-3: the peak (NCI/NHS). `InlineAppCta` after this section (SOS craving help).
4. Days 4-7, Week 2, Weeks 3-4: what fades, what lingers (cravings, mood, sleep, appetite, cough), each linked to /guides/what-happens-after-* and symptom guides.
5. Why your timeline may differ (how much and how long you used, vaping and pouches, NRT; keep sourced and general). Link /zyn-withdrawal and /vape-withdrawal-symptoms.
6. What helps at each stage (NHS/Smokefree.gov tips, NRT and prescription options by pointing to /quit-smoking-medication; talk to a pharmacist or doctor; no doses).
7. When to get help (persistent low mood, thoughts of self-harm, severe symptoms: call a doctor; US 988 only if verified in a source on the page).
8. If you slip (warm, link /how-to-stop-a-relapse, /i-smoked-one-cigarette).

## FAQ (6-8, query wording)
How long does nicotine withdrawal last? · When is nicotine withdrawal the worst? · What is the nicotine withdrawal timeline day by day? · How long do nicotine cravings last? · Does vaping or pouch withdrawal take as long? · When do withdrawal symptoms start? · Why do I feel worse on day 3? · Is it normal to feel withdrawal after a month? (keep what exists and sourced; drop anything unsupported)

## Constraints (copied from profile)
Blou is iPhone only (iOS 17+). Features: photo timeline, lung checks, SOS craving help, milestone timeline. Supports quitting vaping too, no invented vaping features. Pricing only via `PRICING_SHORT`/`PRICING_CTA_NOTE`; never "free app". No ratings, counts, success rates, testimonials. No cure/treat/diagnose/medical-device claims. Every number sourced and listed in Sources. No em dashes (en dash in number ranges only), grade <= 8, US spelling, no AI filler. Do not cite the smokefree.gov nicotine-patch page, PubMed or ZipRecruiter. Dates as "October 15, 2026"; set `modifiedTime` to today.

## Sources (writer fetches and verifies before citing)
NCI withdrawal fact sheet (https://www.cancer.gov/about-cancer/causes-prevention/risk/tobacco/withdrawal-fact-sheet); NHS Better Health quit smoking and withdrawal pages (https://www.nhs.uk/better-health/quit-smoking/); Smokefree.gov understanding withdrawal (https://smokefree.gov/challenges-when-quitting/withdrawal/understanding-withdrawal); CDC how to quit (https://www.cdc.gov/tobacco/about/how-to-quit.html); MedlinePlus nicotine withdrawal (https://medlineplus.gov/ency/article/000953.htm).

## Links
Keep all existing links. In: already 19 inbound; add a link from /nicotine-detox and /quit-smoking-timeline if missing (2+ pages must link to it). Out: /quit-smoking-timeline, /nicotine-withdrawal-symptoms, /nicotine-detox, /quit-smoking-medication, /quit-smoking-cold-turkey, /zyn-withdrawal, /vape-withdrawal-symptoms, /how-to-stop-a-relapse, /quit-smoking-app-for-iphone, 3+ /guides/what-happens-after-* pages, `RelatedGuides`. `EndAppCta` campaign as above.

## Schema
`buildArticleJsonLd` (MedicalWebPage) + `buildFaqJsonLd` matching visible FAQ.

## QA acceptance
`npm run build` passes; `npm run seo:qa -- /nicotine-withdrawal-timeline --keyword "nicotine withdrawal timeline"` passes; 40-point rubric >= 34; 1,400+ words; sourced; distinct from /quit-smoking-timeline (no body-recovery table); inventory modified date updated.

## Risks
Near-duplicate persists if the page just gets longer; must add per-stage actions and sourced specifics. Request indexing afterward is a human step (Search Console UI).
