# Brief: BLO-70 /smokers-cough ("smoker's cough")

**Job type:** New page (create). No page targets the current-smoker intent. `/guides/cough` targets "cough after quitting smoking" (refreshed under BLO-64); do not duplicate it, link to it for the after-quitting part.
**Target file:** `src/app/smokers-cough/page.tsx`, modeled on `src/app/zyn-withdrawal/page.tsx`. Add to `src/lib/staticRoutes.ts` (label "Smoker's cough: causes, brown phlegm, when to see a doctor", a health/symptoms group).
**Primary keyword:** smoker's cough. Secondary: coughing up brown mucus smoker (2,900), cough caused by smoking (1,300), smoker's cough symptoms (590), smokers cough remedies (590). Keyword Planner US, monthly. Competition LOW on head term.
**CTA campaign:** `article_smokers-cough`. One `InlineAppCta` after the first useful section, `EndAppCta` at end.

## Reader and intent
Informational/troubleshooting. A current smoker (or very recent quitter) with a morning or phlegmy cough, worried, often on a phone. First answer must say: a smoker's cough is a long-lasting cough caused by smoke irritating and damaging the airways; it is common but is not "normal" to ignore; see a clinician for blood, weight loss, cough of 3+ weeks, breathlessness; quitting is what lets it ease. Not a remedy page, not a medical-advice page, not a duplicate of /guides/cough.

## SERP expectations
Health publishers (clinic and NHS-style pages) dominate. Expect: definition, causes, symptoms, phlegm colors, when to see a doctor, treatment/remedies, does it go away after quitting. Gap to exploit: plain 7th-grade language, red flags up front, honest "what to expect after quitting" with link out.

## Title/meta (new page)
Title (<=60): "Smoker's Cough: Causes, Brown Phlegm, and What to Do" (check length). Meta 120-160 chars, primary keyword first. H1: "Smoker's cough: what it is and when to see a doctor".

## Top of page
`QuickAnswerBox`, 2-4 sentences: what it is, it is common but a cough over 3 weeks should be checked, red flags, quitting is the main thing that helps. Then `TableOfContents` (page will exceed ~1,000 words).

## Outline (H2s in query language)
1. What is a smoker's cough? (smoke irritates airways, damages cilia, extra mucus; sourced)
2. Smoker's cough symptoms (morning cough, phlegm, wheeze, breathless; table of symptom vs what it can mean)
3. [InlineAppCta]
4. Why is my phlegm brown? (only claims backed by a listed source; if no approved source supports the cause, say color alone cannot diagnose and point to a clinician)
5. When to see a doctor (NHS red-flag list: cough over 3 weeks, weight loss, coughing blood, hard to breathe, chest pain; urgent vs non-urgent as NHS words it; cough with smoking history and COPD signs)
6. Can a smoker's cough be a sign of COPD or something serious? (NHS COPD symptoms; neutral, non-scary; a cough is rarely lung cancer per NHS cough page, but don't minimize)
7. What helps a smoker's cough? (stay hydrated/avoid smoke only if in a source; no replacing medical advice; main action is quitting; ask pharmacist/GP)
8. Does a smoker's cough go away after you quit? (short, link to /guides/cough; note cough may briefly increase then ease, cite what /guides/cough already cites; do not invent timelines)
9. Quitting with a cough: how Blou can help (honest, approved features only: photo timeline, lung checks, SOS craving help, milestone timeline; "Free trial, then a subscription" via PRICING constants; iPhone only; Blou does not treat a cough)
10. FAQ (5-7): Is a smoker's cough normal? What color phlegm is bad? Why is it worse in the morning? Does it mean COPD? How long until it goes away after quitting? Can vapers get it? When to see a doctor?
11. Sources, `EndAppCta`.

## Product/factual constraints (from seo/blou-profile.md)
- No "free app" wording; pricing only from `PRICING_SHORT`/`PRICING_CTA_NOTE`/`PRICING_FAQ`. Website guides are free.
- No ratings, user counts, success rates, testimonials. No Android app (waitlist only).
- Blou does not cure, treat, diagnose or replace medical advice; not a medical device; no "clinically proven".
- Every number and health claim needs a source in `SOURCES`. No em dashes. 7th-grade level (seo:qa fails above grade 8). US spelling. Warm, non-scary tone; people who slip are not failures.
- Do not suggest remedies that replace medical care; no OTC cough medicine advice beyond what NHS says. Do not tell anyone to stop prescribed medication.
- Do not fetch smokefree.gov nicotine-patch page, PubMed, ZipRecruiter.

## Sources (verified reachable 2026-12-10)
- NHS, Cough: https://www.nhs.uk/conditions/cough/ (see a GP if cough over 3 weeks, weight loss for no reason; urgent if coughing blood, hard to breathe, chest pain; smoking listed as a cause; cough rarely a sign of something serious like lung cancer)
- NHS, COPD symptoms: https://www.nhs.uk/conditions/chronic-obstructive-pulmonary-disease-copd/symptoms/ (cough 3 weeks or more, out of breath, frequent chest infections; smoking main cause; quitting the main thing to improve it)
- MedlinePlus, Coughing up blood: https://medlineplus.gov/ency/article/003073.htm (contact provider any time you cough up blood)
- NCI, cessation fact sheet: https://www.cancer.gov/about-cancer/causes-prevention/risk/tobacco/cessation-fact-sheet (benefits of quitting)
- Writer must also find one NHS/CDC/NCI/MedlinePlus/American Lung Association-grade source for cilia damage and for phlegm color; if none is reachable, omit those specifics. CDC tobacco pages return 403 to curl; verify in a browser or skip.
- Reuse sources already vetted in `src/lib/blouGuides.ts` for the cough/cilia claims (Cleveland Clinic is used there; keep the same citation if reused).

## Links
- Links **in** (edit these pages): `/guides/cough` (note "Still smoking? See smoker's cough"), `/smokers-lungs-vs-healthy-lungs`, `/can-lungs-heal-after-smoking`, `/guides/shortness-of-breath` or `/guides/chest-tightness`.
- Links **out**: `/guides/cough` (after-quitting, required), `/quit-smoking-timeline`, `/can-lungs-heal-after-smoking`, `/smokers-lungs-vs-healthy-lungs`, `/guides/shortness-of-breath`, `/` or `/quit-smoking-app-for-iphone` (conversion). `RelatedGuides` at end.

## Assets
Reuse existing lung illustrations (`LungsComparisonIllustration`) if suitable; no medical imagery of diseased lungs, no stock photos of people.

## Schema
`buildArticleJsonLd` as MedicalWebPage, `buildFaqJsonLd` matching `faqItems`, breadcrumbs.

## QA acceptance
- `npm run build` passes; `npm run seo:qa -- /smokers-cough --keyword "smoker's cough"` reaches PASS (40-point rubric, no critical fails).
- Answer box present and directly answers; red-flag section present and matches NHS; no unsourced numbers; no prohibited claims; no duplicate of /guides/cough content; links in from 2+ pages; staticRoutes entry; title/meta lengths OK.

## Risks
Medical risk +2: keep to sourced statements. Overlap with /guides/cough (BLO-64): keep after-quitting section to a short pointer. Phlegm color explanations are easy to over-claim.
