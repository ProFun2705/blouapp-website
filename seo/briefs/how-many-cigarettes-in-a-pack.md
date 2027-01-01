# Brief: BLO-90 /how-many-cigarettes-in-a-pack

- Job: create (no page answers this; inventory has only /tools/pack-year-calculator and /tools/money-saved, which mention packs in passing).
- Cluster: how many cigarettes in a pack (KP US: ~40,500 + 40,500 "cigs", 8,100 packs in a carton, 5,400 per pack).
- Target file: src/app/how-many-cigarettes-in-a-pack/page.tsx. Campaign: article_how-many-cigarettes-in-a-pack.
- Intent: informational quick answer. Reader wants the number, then a conversion table. Under ~700 words. Do not become a health essay or a price guide.
- Answer first (QuickAnswerBox): a standard US pack holds 20 cigarettes; a carton is 10 packs (200); sizes differ by country and brand.
- Title/meta: new page. Title <= 60 chars, description 120-160.
- Outline: H1 answer; table cigarettes per day -> packs per week/month/year/cartons per year; how packs convert to pack-years (link pack-year calculator); what a pack a day adds up to; gentle quit CTA (InlineAppCta) + link money-saved; FAQ (cigs in pack, carton, 2 packs a day, pack a day per year, half a pack); Sources; EndAppCta.
- Constraints: no prices, no invented stats. Health facts only with NCI/CDC source. Pricing wording from site.ts. No em dashes, grade <= 8. Blou claims only from APP_FEATURES. No "free app".
- Sources: NCI pack-year definition, CDC how to quit, CDC benefits of quitting.
- Links out: /tools/money-saved, /tools/pack-year-calculator, /how-to-quit-smoking, /quit-smoking-timeline. Links in from: pack-year calculator, money-saved, /guides via staticRoutes.
- Schema: Article + FAQ JSON-LD (not medical).
- QA: passes `npm run seo:qa -- /how-many-cigarettes-in-a-pack --keyword "how many cigarettes in a pack"`, score >= 32/40.
- Risks: SERP likely snippet-dominated; low conversion intent; young domain.
