# Brief: BLO-43 Refresh /quit-smoking-cold-turkey for "quit smoking cold turkey"

- **Issue:** BLO-43 (refresh, source:research)
- **Job type:** Refresh in place. Keep URL `/quit-smoking-cold-turkey`. Keep the title and meta (page is crawled-not-indexed with 0 impressions, so no snippet is at risk; the title already carries the keyword).
- **Target file:** `src/app/quit-smoking-cold-turkey/page.tsx` (plus `lastModified` in `src/lib/staticRoutes.ts`, and inbound links)
- **Primary keyword (QA):** "quit smoking cold turkey". Secondary: quitting cold turkey, quitting nicotine cold turkey, quitting vaping cold turkey, cold turkey nicotine withdrawal timeline, cold turkey vs NRT.
- **Intent:** informational method guide. Reader is deciding whether to stop abruptly or use support, or has already decided and wants a plan for the first days.

## Why
948 raw words in the file (about 687 of body text), flagged thin, 4 internal links in, "Crawled, currently not indexed" since 2026-05-10. BLO-37: the fix is a longer, more useful page that does not overlap stronger pages. No sourced facts on the page today and no Sources section. The FAQ contains a bare path ("Use /i-smoked-one-cigarette") that must become a real link.

## Intent split (do not cannibalize)
- This page: the method (what cold turkey is, evidence, day-by-day survival plan, when to add NRT).
- `/nicotine-withdrawal-timeline`: full symptom timeline. Link, do not copy.
- `/quit-smoking-without-nrt`: the no-medication angle. Link for "without NRT" detail; do not duplicate.
- `/quit-smoking-medication`, `/nrt-and-quit-smoking-app`: medication detail. Link.
- `/quit-vaping`, `/quit-zyn`: vape and pouch detail. One short section here only.
- `/how-to-quit-smoking`, `/prepare-to-quit-smoking`: general plan and prep.

## Required top of page
- Header intro and `QuickAnswerBox` answer in 2-4 sentences: cold turkey means stopping all nicotine at once with no taper and no medication; evidence says it can work and that abrupt and gradual quitting give similar long-term results; support (counseling plus medication) gives the best chance per CDC; withdrawal is worst in the first days. Neutral: do not call cold turkey best or worst.
- Keep `TableOfContents` and update ids to match new sections.

## Outline (target about 1,400 words of body text)
1. H2 "What quitting cold turkey means" (3 short paragraphs, definition, who it fits, link `/prepare-to-quit-smoking`).
2. H2 "Cold turkey vs gradual vs NRT or medication" with a table (columns: approach, how it works, upside, downside). Facts allowed: Cochrane 2019 review (Lindson et al., 51 trials) found moderate-certainty evidence that reducing before quitting and quitting abruptly give similar long-term quit rates; CDC says counseling plus medication together give the best chance of quitting for good. No invented percentages. Use a quit-rate number only if you can read it on a permitted source page and cite it.
3. H2 "What the first 72 hours and first weeks feel like" (short, sourced from NCI/MedlinePlus/CDC; link `/nicotine-withdrawal-timeline`, `/what-happens-after-3-days`, `/guides/cravings`). Keep the existing "protect days 2-3" content, expanded and sourced.
4. `InlineAppCta` (campaign `article_quit-smoking-cold-turkey`) after the section 3.
5. H2 "A day-by-day cold turkey plan" (numbered: the day before, day 1, days 2-3, days 4-7, week 2, week 3-4). Concrete actions (clear ashtrays, timer plus move plus water, plan around top cues, sleep, alcohol, track cravings). No medical numbers without a source. Keep the existing links to alcohol and insomnia.
6. H2 "When to add NRT or medication" (signs: past failed attempts, strong withdrawal, smoking within 30 minutes of waking is NOT a stated approved fact so do not use it; keep it to CDC wording; talk to a clinician or pharmacist; link `/quit-smoking-medication`, `/nrt-and-quit-smoking-app`, `/quit-smoking-with-nicotine-patch`). Never tell anyone to stop prescribed medication.
7. H2 "Cold turkey from vapes and nicotine pouches" (3-5 sentences; link `/quit-vaping`, `/quit-zyn`, `/zyn-withdrawal`). No claim that vaping is a quit method.
8. H2 "If you slip" (not a failure, restart same day; real link to `/i-smoked-one-cigarette`).
9. FAQ (6-7): is cold turkey the best way; how long does cold turkey withdrawal last; is tapering better; does cold turkey work for vaping; can I use NRT after starting cold turkey; hardest days; what if I slip. Keep answers short and sourced; replace the bare path.
10. Sources section, `RelatedGuides`, `EndAppCta`.

## Product and factual constraints (copied from seo/blou-profile.md)
- Blou: iPhone only, iOS 17+. Pricing only via `PRICING_SHORT` / `PRICING_CTA_NOTE` / `PRICING_FAQ`; never "free app". Features only: photo timeline, lung checks, SOS craving help, visual milestone timeline. No puff counting, device sync, ratings, user counts, success rates, Android app, cure or treat claims.
- Every health number needs a source in a `SOURCES` array. Do not recommend cold turkey as best or worst. Do not tell anyone to stop prescribed medication. E-cigarettes are not recommended as a quit method.
- No em dashes, no AI filler, US spelling, 7th-grade reading level, short paragraphs, second person.

## Sources (3-8; writer may not cite anything weaker)
- CDC, How to quit (`https://www.cdc.gov/tobacco/about/how-to-quit.html`): counseling and medication together give the best chance; free quitline 1-800-QUIT-NOW; quitSTART.
- Cochrane, Smoking reduction interventions for smoking cessation (Lindson et al., 2019), `https://www.cochranelibrary.com/cdsr/doi/10.1002/14651858.CD013183.pub2/full` (cite for abrupt vs reduction similar long-term). Do not use PubMed.
- NCI, Handling nicotine withdrawal and triggers (`https://www.cancer.gov/about-cancer/causes-prevention/risk/tobacco/withdrawal-fact-sheet`) for withdrawal timing and symptoms.
- MedlinePlus, Nicotine and tobacco withdrawal (`https://medlineplus.gov/ency/article/000953.htm`).
- NHS, Quit smoking (`https://www.nhs.uk/better-health/quit-smoking/`): easier with the right support; 28 days smoke free makes quitting for good much more likely.
- Smokefree.gov home page only (do not fetch the nicotine-patch page, 404).
Do not use ZipRecruiter or PubMed.

## Links and conversion path
- Out (5+): `/nicotine-withdrawal-timeline`, `/what-happens-after-3-days`, `/guides/cravings`, `/prepare-to-quit-smoking`, `/how-to-quit-smoking`, `/quit-smoking-medication`, `/quit-smoking-without-nrt`, `/quit-vaping`, `/quit-zyn`, `/i-smoked-one-cigarette`, `/quit-smoking-app-for-iphone`.
- In: already linked from `/quit-smoking-without-nrt`, `/stop-smoking-today`, `/quit-vaping`, `/quit-zyn`. Add links from `/nicotine-withdrawal-timeline`, `/quit-smoking-medication` and `/how-to-quit-smoking` if missing, to reach 7+.
- Campaign: `article_quit-smoking-cold-turkey`; `InlineAppCta` after section 3; `EndAppCta` at the end.

## Schema
`buildArticleJsonLd` (MedicalWebPage) with `citation` built from `SOURCES`, plus FAQ JSON-LD via `FaqSection`. Bump `MODIFIED` and `staticRoutes` lastModified.

## QA acceptance
- `npm run build` passes.
- `npm run seo:qa -- /quit-smoking-cold-turkey --keyword "quit smoking cold turkey"` passes; rubric 34+/40, no critical fails.
- No bare paths in prose; no unsourced numbers; neutral on method.

## Risks and open questions
- Quit-rate comparison numbers could not be verified from a permitted source; the brief limits the comparison to the Cochrane similarity finding and CDC wording.
- Heavy overlap with `/quit-smoking-without-nrt` and `/nicotine-withdrawal-timeline`: keep this page method-focused and link out.
