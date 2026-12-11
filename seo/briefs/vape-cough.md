# Brief: BLO-71 /vape-cough ("vape cough")

**Job type:** New page (create). No page targets the cough itself. `/vape-withdrawal-symptoms` and `/quit-vaping-timeline` cover withdrawal; `/popcorn-lung-vaping` (BLO-61) covers popcorn lung; `/guides/cough` covers cough after quitting smoking. Keep distinct, link out to each.
**Target file:** `src/app/vape-cough/page.tsx`, modeled on `src/app/zyn-withdrawal/page.tsx` and `src/app/smokers-cough/page.tsx`. Add to `src/lib/staticRoutes.ts` (label "Vape cough: causes, what helps, when to see a doctor", same group as other vaping pages).
**Primary keyword:** vape cough (1,000/mo US, LOW competition). Secondary only if natural: vaping cough, why do I cough when I vape.
**CTA campaign:** `article_vape-cough`. One `InlineAppCta` after the first useful section, `EndAppCta` at end.

## Reader and intent
Informational/troubleshooting. A current vaper (or one who just quit) with a cough, worried, on a phone. First answer: vaping can irritate the throat and airways and cough is a listed common side effect (NHS); it is usually not an emergency but a cough lasting 3+ weeks, coughing blood, trouble breathing, chest pain or unexplained weight loss needs a clinician; stopping vaping is the thing that removes the cause. Not a popcorn lung page, not a timeline page, not a medical-advice page.

## SERP expectations
Health-publisher and vape-brand pages. Expect: what is vape cough, causes, is it normal, how to stop it, when to see a doctor. Gap: plain language, red flags up front, neutral public-health stance, honest "how long after stopping" without invented numbers.

## Title/meta (new page)
Title <=60 chars, e.g. "Vape Cough: Causes, What Helps, and When to Worry". Meta 120-160 chars, primary keyword first. H1: "Vape cough: why it happens and what to do".

## Top of page
`QuickAnswerBox` (2-4 sentences, answer + red flags + stopping removes the cause), then `TableOfContents` if over ~1,000 words.

## Outline (H2s in query language)
1. What is a vape cough? (NHS lists coughing, dry mouth/throat, throat irritation, shortness of breath as common vaping side effects)
2. Why does vaping make you cough? (sourced only: aerosol chemicals irritate airways per ALA/NASEM, moderate evidence of cough and wheeze in youth who vape; nicotine and dry throat as NHS side effects; do not invent mechanisms)
3. [InlineAppCta]
4. Is a vape cough dangerous? When to see a doctor (NHS cough red flags; MedlinePlus coughing blood; mention EVALI/serious lung injury only if a reachable source is found, else omit)
5. What can help a vape cough right now (NHS: small changes to products or how you vape can manage side effects, ask a stop smoking adviser; the clean fix is to stop vaping; do not recommend e-cigarettes as a quit method; vapers who also smoke: NHS says vaping less harmful than smoking but not risk-free, healthiest option is neither)
6. Will the cough go away if I quit vaping? (no sourced timeline: say it varies, may linger, see clinician if 3+ weeks; link /quit-vaping-timeline and /vape-withdrawal-symptoms)
7. Vape cough vs smoker's cough vs popcorn lung (short pointer table, link /smokers-cough, /popcorn-lung-vaping; no scare)
8. Quitting vaping with a cough: how Blou can help (approved features only: photo timeline, lung checks, SOS craving help, milestone timeline; PRICING constants; iPhone only; does not treat a cough)
9. FAQ (5-7): Is vape cough normal? Why do I cough when I hit my vape? Why do I cough in the morning after vaping? Does it mean popcorn lung? When should I see a doctor? Will my cough go away if I quit? Can nicotine pouches cause cough? (omit if unsourced)
10. Sources, `EndAppCta`.

## Product/factual constraints (from seo/blou-profile.md)
- No "free app" wording; pricing only from `PRICING_SHORT`/`PRICING_CTA_NOTE`/`PRICING_FAQ`. Website guides are free.
- No ratings, user counts, success rates, testimonials. No Android app (waitlist only).
- Blou does not cure, treat, diagnose or replace medical advice; not a medical device; no "clinically proven". No vaping-specific features (no puff counting, device sync).
- Public-health stance neutral: do not recommend e-cigarettes as a quit method; FDA has not found any e-cigarette safe and effective for quitting (ALA page states this).
- Every number and health claim needs a source in `SOURCES`. No em dashes. 7th-grade level (QA fails above grade 8). US spelling. Warm, non-scary tone.
- Do not fetch the smokefree.gov nicotine-patch page, PubMed, ZipRecruiter.

## Sources (verified reachable 2026-12-11)
- NHS Better Health, Vaping to quit smoking (side effects, less harmful not risk-free): https://www.nhs.uk/better-health/quit-smoking/vaping-to-quit-smoking/
- NHS, Cough (3 weeks, red flags): https://www.nhs.uk/conditions/cough/
- American Lung Association, Impact of e-cigarettes on the lungs: https://www.lung.org/quit-smoking/e-cigarettes-vaping/impact-of-e-cigarettes-on-lung
- MedlinePlus, Coughing up blood: https://medlineplus.gov/ency/article/003073.htm
- Reuse NHS vaping myths page already used on /popcorn-lung-vaping if needed.
- CDC e-cigarette pages return 403 to curl; NCI/FDA e-cig URLs tried returned 404. Skip them unless verified in a browser.

## Links
- Links **in** (edit): `/vape-withdrawal-symptoms`, `/quit-vaping`, `/quit-vaping-timeline` or `/popcorn-lung-vaping`, `/guides/cough` (optional).
- Links **out**: `/vape-withdrawal-symptoms`, `/quit-vaping`, `/quit-vaping-timeline`, `/popcorn-lung-vaping`, `/smokers-cough`, `/guides/cough`, `/` or `/quit-smoking-app-for-iphone`. `RelatedGuides` at end.

## Assets
Reuse existing components; no medical imagery, no stock photos of people.

## Schema
`buildArticleJsonLd` (MedicalWebPage), `buildFaqJsonLd` matching `faqItems`, breadcrumbs.

## QA acceptance
- `npm run build` passes; `npm run seo:qa -- /vape-cough --keyword "vape cough"` reaches PASS (40-point rubric, no critical fails).
- Answer box present; red flags match NHS; no unsourced numbers; no prohibited claims; no e-cigarette-as-quit-method recommendation; links in from 2+ pages; staticRoutes entry; title/meta lengths OK.

## Risks
Medical risk +2. Overlap with BLO-61 and BLO-17: keep to cough only. Avoid over-claiming mechanisms and recovery timing.
