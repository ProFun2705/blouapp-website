### QA Verdict

- Status: PASS
- Score: 33/40 (intent 4, structure 4, voice 4, SEO 4, product 4, source safety 4, links/schema 4, readiness 5)
- Critical fails: none. `npm run build` and seo-check passed; `npm run seo:qa -- /guides/cravings --keyword "how long do nicotine cravings last"` passed (1,476 words, grade 6.6). Every number (28 days, first week, first 3 days, 3 to 4 weeks) traces to the NHS pages in the Sources list.
- Top 3 issues:
  1. No sourced per-craving duration in minutes, so the old unsourced "3 to 5 minutes" claim was removed. Searchers asking "how long does one craving last" get the weeks-scale answer only.
  2. Product mention comes only through the template's CTAs, with no Blou-specific paragraph. Acceptable for a symptom guide.
  3. Vape and pouch section is framing only, no pouch-specific data (none in approved sources).

### Required Fixes

None.

### Optional Improvements

- Add a craving-timeline diagram.
- Find a sourced minutes-per-craving figure (NHS/NCI) to restore that answer.

### Final Notes

- Title/meta changed deliberately per brief (page had no ranking to protect). Removed unsourced Cochrane and minutes claims and fixed an em dash in the RelatedGuides label. Inbound links: already linked from ~19 pages.
