# Brief: BLO-61 New page /popcorn-lung-vaping

- Job type: create. No existing page targets the intent. Target file: src/app/popcorn-lung-vaping/page.tsx (modeled on zyn-withdrawal).
- Primary keyword: "popcorn lung vaping". Secondary: signs of popcorn lung, will vaping cause popcorn lung, how to know if you have popcorn lung.
- Intent: informational/health worry from vapers. Answer first: what it is, whether vaping causes it, signs, when to see a doctor.
- Must not: recommend e-cigarettes as a quit method, diagnose, promise lungs heal, invent incidence numbers.
- Sources: American Lung Association (2 pages), CDC NIOSH flavorings page, NHS vaping myths page. Present NHS and ALA positions neutrally and side by side.
- Outline: Quick answer, What it is, Signs, Does vaping cause it (table), When to see a doctor, If you want to stop (links), FAQ, Sources.
- Links in: /quit-vaping, /vape-withdrawal-symptoms. Out: /quit-vaping, /vape-withdrawal-symptoms, /quit-vaping-timeline, /nrt-for-vaping, /tools/lung-recovery, /can-lungs-heal-after-smoking.
- CTA campaign: article_popcorn-lung-vaping; InlineAppCta after Signs.
- QA: npm run seo:qa -- /popcorn-lung-vaping --keyword "popcorn lung vaping" passes; build passes.
