# Brief: BLO-79 New page /zyn-vs-vaping

- Job type: create (comparison). Inventory has no page for this intent. /zyn-vs-cigarettes (BLO-50) is a different comparison; /nicotine-pouch-side-effects and /quit-vaping are linked, not duplicated.
- Target file: src/app/zyn-vs-vaping/page.tsx (model: src/app/zyn-vs-cigarettes/page.tsx). Add to src/lib/staticRoutes.ts, group "Nicotine pouches".
- Cluster: zyn vs vaping. Primary keyword "zyn vs vaping". Secondary: "nicotine pouches vs vaping", "nicotine pouch vs vaping", "are nicotine pouches better than vaping".
- Evidence: Keyword Planner US 2026-12-14: 1,000 / 880 / 480 / 480 monthly, LOW competition.

## Reader and intent
Informational/comparison. Adult who vapes or uses pouches, asking which is "better" or "worse". Verdict first: neither is safe; both addictive; public-health bodies do not recommend either as a quit method; the lowest-risk path is quitting nicotine with approved help.

## Title/meta
Title (<=60): "Zyn vs vaping: nicotine, risks and quitting compared". Meta 120-160 chars, keyword first.

## Top of page
QuickAnswerBox with the verdict. Then a short side-by-side table (how nicotine enters the body, smoke/aerosol, lungs, addiction, regulation, quit-aid status, long-term evidence).

## Outline (H2s)
1. Quick answer
2. Zyn vs vaping at a glance (table)
3. How each one delivers nicotine (mouth lining vs lungs; no mg-per-unit comparison, none sourced)
4. Health risks compared (lungs/aerosol, EVALI, oral, heart rate; neutral; no "winner")
5. Which is more addictive (not established; both highly addictive)
6. Can either help you quit smoking? (US: not FDA approved quit aids; NHS UK position stated as UK-specific; FDA approved NRT first)
7. How to quit either (links, Blou CTA)
8. FAQ (5-6, query language)
9. Sources

## Constraints
- Every fact only from CDC, FDA, NHS, NIDA pages (fetched 2026-12-23) or sources already on /zyn-vs-cigarettes. No mg figures for vapes. No numbers not in SOURCES.
- Do not recommend either as a quit method. No "free" claims, ratings or user counts. No em dashes. Grade <= 8.
- Blou supports quitting vaping and pouches; describe only with approved features (SOS craving help, lung checks, photo timeline, milestone timeline). Pricing from site.ts only.

## Links
- In (edit): /zyn-vs-cigarettes, /quit-vaping, /nicotine-pouch-side-effects.
- Out: /zyn-vs-cigarettes, /quit-vaping, /quit-zyn, /vape-addiction, /are-zyns-bad-for-you, /nicotine-pouch-side-effects, /nrt-for-vaping, /how-to-quit-smoking.
- Conversion: InlineAppCta + EndAppCta, campaign `article_zyn-vs-vaping`.

## Schema
buildArticleJsonLd (isMedical) with citations; FAQ via FaqSection.

## QA acceptance
Passes `npm run seo:qa -- /zyn-vs-vaping --keyword "zyn vs vaping"` at 30/40+ with no critical fails; `npm run build` passes; 3 inbound links present.

## Risks
Medical claims: keep neutral and attributed. NHS position differs from US bodies; label by country.
