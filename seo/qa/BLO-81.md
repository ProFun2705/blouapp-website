# QA: BLO-81 Refresh /guides/headaches

Brief: `seo/briefs/headaches.md` · Branch: `seo/BLO-81-headaches` · Date: December 28, 2026 · Rounds: 1

### QA Verdict

- Status: PASS
- Score: 35/40
- Critical fails: none
- Top 3 issues:
  1. No source gives a headache-specific duration. The page says so and uses the sourced withdrawal time course (NCI, NHS, Smokefree.gov). Honest but less crisp than a single number.
  2. Title/H1 changed on a page with no impressions (approved risk in brief). SEO title override added in `src/app/guides/[slug]/page.tsx`.
  3. Emergency list is long as a bullet block; kept intact from NHS for safety.

Mechanical (`npm run seo:qa -- /guides/headaches --keyword "nicotine withdrawal headache"`): all checks passed, 1,286 words, grade 7.3. `npm run build` + seo-check passed (196 pages).

Fact check (against page Sources): headaches listed as a less common withdrawal symptom, symptoms worst in week 1 and peak in first 3 days (NCI); 3 to 4 weeks on average, a few months for some, breathing and activity tips, coffee as a trigger (NHS Better Health); worst symptoms usually under two weeks (Smokefree.gov); water, relax, don't skip meals, screens, alcohol, paracetamol/ibuprofen, GP/111/999 lists (NHS Headaches). Removed unsourced claims: vessel dilation, caffeine half-life, "water + salt", "headache-free by week 2".

Rubric: 1 Intent 5 · 2 Structure 4 · 3 Voice 4 · 4 SEO hygiene 5 · 5 Product accuracy 5 · 6 Source safety 5 · 7 Links/schema 4 (inbound links already exist from 5 guides; relatedSlugs updated) · 8 Readiness 3
