# QA BLO-43 /quit-smoking-cold-turkey (refresh)

### QA Verdict
- Status: PASS
- Score: 34/40 (no area below 3)
- Critical fails: none
- Mechanical: `npm run build` (seo-check) and `npm run seo:qa -- /quit-smoking-cold-turkey --keyword "quit smoking cold turkey"` pass (1,344 words, grade 6.1). Round 1 failed on an em dash rendered by RelatedGuides (a guide title in shared data); fixed by dropping that guide from the related list (it is linked in the body).

### Fact check
- Abrupt vs reduction similar long-term (51 trials, moderate certainty): Cochrane 2019 (Lindson et al.), in Sources.
- Counseling plus medication gives best chance; quitline; NRT options: CDC, in Sources.
- Withdrawal starts in 2-3 hours, peaks about 2-3 days: MedlinePlus; symptom list: NCI; 28 days smoke free and support: NHS. All in Sources.
- No invented quit-rate percentages. Neutral on method. Blou claims limited to SOS button and timeline.

### Top issues (minor)
1. Quit-rate percentages for NRT vs unaided not included (no permitted source could be read).
2. `/how-to-quit-smoking` FAQ says cold turkey has "slightly better success rates" than taper, which conflicts with Cochrane "similar". Out of scope here; worth a follow-up fix.
3. No inbound link added from `/how-to-quit-smoking` or `/nicotine-withdrawal-timeline` beyond the timeline link added now.

### Required Fixes
None.

### Final Notes
Rounds: 2 (round 1 em dash). Inbound links added from `/nicotine-withdrawal-timeline` and `/quit-smoking-medication`.
