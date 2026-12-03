# Brief: BLO-55 refresh /best-quit-smoking-apps

- Job: REFRESH of existing page (src/app/best-quit-smoking-apps/page.tsx). Type: comparison. Not a new page, no new slug.
- Cluster: best quit smoking apps (also "quit smoking apps", "the best quit smoking app"). GSC 2026-10-10..11-06: 206 impr, 1 click, pos 42.7.
- Reader: adult who smokes, picking an app. Commercial/comparison intent. Needs a verdict and criteria fast.
- Business reason: closest page to conversion; only page ranking for the cluster. BLO-52 (redirected /best-quit-smoking-app-for-heavy-smokers still indexed) is independent; do not wait on it.

## Title/meta policy
Keep the title keyword ("best quit smoking apps"). Current title "Best quit smoking apps in 2026: honest comparison" (49 chars) is fine: keep. Description may be tightened to mention verified date; 120-160 chars. Risk note: only ranking page, no title change.

## Top of page
- Answer-first QuickAnswerBox: who should pick which app, by criterion (platform, price model, method). Blou NOT ranked first by default; list is by use case, not rank.
- Short "Compare at a glance" table right after: App | Platform on App Store | Price model | Method | Best for.
- "Facts checked December 3, 2026 against each app's App Store listing" line.

## Verified facts (App Store US listings, checked 2026-12-03). Use only these.
- Smoke Free (23 Ltd): iPhone + Apple Watch, iOS 16+. Free to download with in-app purchases; listing says core features free and free of ads. 40+ evidence-based techniques; tracks time quit, money saved, cigarettes not smoked, craving map/notes. Short daily "Missions" and AI Quit Coach are part of Pro. Blitz your Quit add-on: expert advisor plan, chat with other quitters. Many purchase tiers ($0.99 to $209.99). NRT tracking: NOT listed (existing page's "integrated NRT tracking" claim is unsupported: remove).
- QuitNow (Fewlaps SL): iPhone, iPad, Apple Watch (also Mac). Free with in-app purchases; QuitNow PRO subscription listed at $5.49, other PRO options $2.99 to $34.99. Step-by-step quit course, 80 milestones, health indicators based on WHO data, QuitNow AI assistant, ex-smokers chat, 28 languages. Listing lists advertising in privacy label/age rating (ads exist). Drawback: ads and tracking data.
- Quit Genius (Pelago Health / Digital Therapeutics Ltd): iPhone, iPad. Free to download, in-app purchases $8.99 to $149.99 (billing period not stated). Care specialist video calls, messaging, prescriber when medication is in the plan, AI tool Sona 24/7, NRT/medication management with care team. May be available at no cost via employer, benefits provider or health plan. Do NOT say CBT (not in developer description). Drawback: price unclear; access/cost depends on plan.
- Flamy (Offlinefirst LTD): iPhone, Apple Watch. Free with in-app purchases; Flamy Plus 1 month $6.99-$11.99, 12 months $17.99-$34.99. Quit on a date or taper gradually; tracks NRT products; craving/slip logging with SOS; games and challenges with friends; vaping support in release notes. Rated 4.9 from 59 ratings (do NOT quote ratings).
- Blou: iPhone only, iOS 17+, free trial then subscription, cancel anytime in App Store (PRICING_SHORT). Features: photo timeline, lung checks, SOS craving help, visual milestone timeline. Drawbacks: iPhone only, subscription, no community, no coach, no taper plan.
- Android: we did not verify Google Play listings. Do not claim any competitor is on Android. Say "we checked App Store listings; check Google Play yourself" and link /quit-smoking-app-android. Blou: no Android app, waitlist only.
- Do not write "free" for Blou. Competitors: "free to download with in-app purchases" is allowed with source; never "free app" wording that trips the build check for Blou.

## Outline (H2s)
1. Quick answer + at-a-glance table
2. How we compared (criteria: platform, price model, method/what you get, evidence/sources, drawback) incl. "what we did not test"
3. Best by situation: H3s mapping need to app (want to see recovery on iPhone: Blou; gradual taper or NRT logging: Flamy; community and course: QuitNow; clinician/medication support: Quit Genius; missions and many techniques: Smoke Free)
4. Per-app cards (keep existing card layout; rewrite with verified strengths/weaknesses, each with a source link to its App Store page and "checked December 3, 2026")
5. InlineAppCta after first section of cards
6. Do apps work? Short evidence section citing NCI/Smokefree.gov/Cochrane-quality source; apps are not a replacement for medication; link /quit-smoking-medication
7. FAQ (6): truly free app?, do apps work?, best for iPhone?, Android?, best for vaping?, how much do they cost? (answers from verified facts only)
8. Sources (App Store pages with check date + health source), EndAppCta campaign article_best-quit-smoking-apps

## Sources for health claims
NCI/Smokefree.gov (text-message and app support), CDC quit methods, NHS. Writer must open and verify any stat; if unable, make no numeric claim.

## Links
- Out: /blou-vs-flamy, /blou-vs-quit-genius, /quit-smoking-app-for-iphone, /quit-smoking-app-android, /quit-smoking-medication, /nrt-and-quit-smoking-app. Primary conversion: InlineAppCta/EndAppCta.
- In: ensure /quit-smoking-app-for-iphone and /blou-vs-flamy (or other blou-vs pages) and / link to it (check, add if missing).

## Schema
Keep buildArticleJsonLd; add FAQ JSON-LD via buildFaqJsonLd (currently missing); ItemList optional.

## QA acceptance
- `npm run seo:qa -- /best-quit-smoking-apps --keyword "best quit smoking apps"` PASS, rubric >= 34/40 (no critical fails).
- Every competitor fact traceable to the list above. No em dashes, no ratings/review counts, no Blou-first by default, each app has a real drawback, no "CBT" for Quit Genius, no NRT-tracking claim for Smoke Free.
- Update MODIFIED to 2026-12-03 and visible "Updated December 2026".
