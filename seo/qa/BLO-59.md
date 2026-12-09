### QA Verdict

- Status: PASS
- Score: 33/40 (intent 5, structure 5, voice 4, SEO hygiene 4, product accuracy 5, source safety 4, links/schema 4, readiness 3... one point lost on tiny volume/sources breadth)
- Critical fails: none
- Top 3 issues:
  1. Search volume is tiny, so the upside is small.
  2. The £16 pack price is the calculator's 2025 default from ONS (generic ONS link); the page states it is a default, not a national average.
  3. Title changed from the generated one (position 25.8, low risk per brief); recheck GSC in 4 weeks.

### Required Fixes

None. `npm run build` and `npm run seo:qa -- /calculators/united-kingdom --keyword "quit smoking calculator uk"` pass (937 words, grade 7.0). Table arithmetic verified against the brief (10/day: £56, £240, £2,920, £14,600, £29,200; 20/day: £112, £480, £5,840, £29,200, £58,400). Meta 140 chars. Other country pages build and render as before (UK-only content is behind optional `seo` data).

### Optional Improvements

- Add a gov.uk tobacco duty source if the duty claim in Local context is to be strengthened.
- Link /quit-smoking-help from the UK help section.

### Final Notes

Ready. Links in added from /calculators and /quit-smoking-on-a-budget (plus existing /tools/money-saved country row). Message of FAQ em dashes removed in shared component.
