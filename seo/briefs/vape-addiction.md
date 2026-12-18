# Brief: BLO-74 New page /vape-addiction

- **Issue:** BLO-74 (new-content, source:research, priority 3)
- **Job type:** Create. Inventory check 2026-12-18: no page targets addiction intent. `/quit-vaping`, `/vape-withdrawal-symptoms`, `/quit-vaping-timeline`, `/nrt-for-vaping`, `/vape-cough` cover quitting, symptoms, timeline, NRT and cough; `/vape-addiction` only gets passing mentions.
- **Target file:** `src/app/vape-addiction/page.tsx`, modeled on `src/app/zyn-withdrawal/page.tsx` (and `src/app/vape-cough/page.tsx` for vaping tone). Add entry to `src/lib/staticRoutes.ts` (group "Situations and health conditions").
- **Primary keyword:** "vape addiction". Secondary: "am I addicted to vaping", "signs of vape addiction", "vaping addiction", "how addictive is vaping", "nicotine addiction vaping". Do not target the head term "nicotine addiction" (3,600).
- **Campaign:** `article_vape-addiction`

## Why
Keyword Planner US 2026-12-07: "vape addiction" 1,000/mo (LOW). Readers asking "am I addicted" are one step from quitting; Blou supports quitting vaping (profile, 2026-10-27). Medical risk +2: CDC, NIDA, Truth Initiative, FDA, NHS sources only.

## Reader and intent
Adult (often young adult) who vapes and wonders if they are hooked, or has tried to cut down and can't. Informational, self-check. First answer: vape addiction is nicotine dependence; signs are cravings, vaping soon after waking, needing to vape more, irritability or anxiety when you can't, and failed attempts to cut back; vapes deliver nicotine fast and some pods carry a lot of it; it is common and treatable; next step is a quit plan.
Must not become: a withdrawal page, a timeline page, a how-to-quit page (link out), a page recommending e-cigarettes as a quit method, or a diagnosis. No "you are addicted" verdicts; a self-check list is not a medical test.

## Title/meta policy
New page. Title <= 60 chars, e.g. "Vape addiction: signs, why it happens, what to do". Meta 120-160 chars. PUBLISHED/MODIFIED = December 18, 2026.

## Top of page
2-sentence intro, then `QuickAnswerBox` with the answer above. `TableOfContents` if > ~1,000 words.

## Outline (H1: "Vape addiction: signs, causes, and what to do next")
1. Signs of vape addiction (checklist table: sign, what it looks like, why it happens)
2. Why vapes are easy to overuse (fast nicotine delivery, flavors, no natural stopping point, always on hand, nicotine salts; keep to sourced wording)
3. Nicotine strength and how much you vape (what mg/mL or percent means; pod and device strength varies; sourced numbers only, otherwise say "check the label")
4. InlineAppCta
5. Vaping addiction vs habit: dependence, triggers, routines (link /guides/cravings)
6. Are you addicted? A quick self-check (non-diagnostic, note it is not a medical test; suggest talking to a clinician)
7. What to do next (5 steps: pick a date, know your triggers, tell someone, consider NRT/medication with a clinician, plan for cravings; link out)
8. If you slip (short, warm)
9. When to get help (clinician, quitlines: 1-800-QUIT-NOW US, This is Quitting text line only if on the Truth Initiative page)
10. FAQ 6-8, Sources, EndAppCta

## Product/factual constraints (from seo/blou-profile.md)
iPhone only, iOS 17+; supports quitting vaping but describe only photo timeline, lung checks, SOS craving help, milestone timeline; no puff counting or device syncing; pricing wording only through CTA components; never "free app"; no ratings, counts, success rates; Blou is not a medical device and does not treat or replace medical advice; every number sourced; do not recommend e-cigarettes as a quit method; do not tell anyone to stop prescribed medicine; no em dashes; reading grade <= 8; US spelling; warm, not scary or preachy; no fake testimonials.

## Sources (3-8; writer verifies each page, no PubMed, no ZipRecruiter)
1. CDC, About E-Cigarettes (Vapes) / Health Effects of Vaping (nicotine is addictive, youth brain)
2. NIDA (nida.nih.gov), Vaping Devices (Electronic Cigarettes) DrugFacts
3. Truth Initiative, Vaping addiction / This is Quitting pages
4. FDA, Vaporizers, E-Cigarettes, and other ENDS
5. Smokefree.gov, Quit vaping or Teen quit vaping
6. NHS, vaping to quit smoking / nicotine dependence (public health position, neutral)

## Links and conversion path
In (edit these pages to link to the new page): `/quit-vaping`, `/vape-withdrawal-symptoms`, `/quit-vaping-timeline` (plus `/nrt-for-vaping` if natural). Out (3+): `/quit-vaping`, `/vape-withdrawal-symptoms`, `/quit-vaping-timeline`, `/nrt-for-vaping`, `/guides/cravings`, `/vape-cough`. `InlineAppCta` after section 3, `EndAppCta` at end, `RelatedGuides`. Link `/quit-smoking-app-for-iphone` where Blou is mentioned.

## Assets
No stock photos. Optional simple SVG/React table or checklist component; reuse existing components. No imagery of medical conditions.

## Schema
`buildArticleJsonLd` (isMedical, MedicalWebPage), `buildFaqJsonLd` via `FaqSection`, `Breadcrumbs`. Optional none for HowTo.

## QA acceptance
`npm run build` passes; passes `npm run seo:qa -- /vape-addiction --keyword "vape addiction"`; 40-point rubric >= 34; every number sourced; no prohibited claims; answer-first box; >= 2 inbound links in place.

## Risks and open questions
Cannibalization with `/vape-withdrawal-symptoms` and `/quit-vaping`: keep to recognizing addiction, link out for symptoms and plan. Medical risk: avoid diagnosis and any claim vaping is "safe"; avoid a nicotine-equivalence claim (pod = X cigarettes) unless a fetched source states it. Youth audience: keep tone adult, no age-targeted claims.
