# Brief: BLO-44 Refresh /how-to-help-someone-quit-smoking

- **Issue:** BLO-44 (refresh, source:research)
- **Job type:** Refresh in place. Keep URL, title and meta (0 impressions, 508 words, title already carries the keyword).
- **Target file:** `src/app/how-to-help-someone-quit-smoking/page.tsx`, plus `lastModified` in `src/lib/staticRoutes.ts` and inbound links.
- **Primary keyword (QA):** "how to help someone quit smoking". Secondary: help a friend quit smoking, support a partner who is quitting, what to say to someone quitting.
- **Intent:** informational. Reader is a partner, friend or family member (the helper), not the smoker. Write to "you" = the helper.

## Required top of page
QuickAnswerBox in 2-4 sentences: listen, ask what they want from you, skip lectures and cigarette counting, help with cravings and bad moods, and treat a slip as a reason to restart, not a failure. Point to free quitline help.

## Outline (about 1,300 words)
1. What helps (ask, listen, small wins) with a short "what to say" list.
2. What backfires (nagging, counting cigarettes, arguing about mood, smoking around them, "just one together").
3. InlineAppCta (campaign `article_how-to-help-someone-quit-smoking`).
4. How to help during cravings and the first week (distractions, practical help, link /first-week-quit-smoking, /guides/cravings).
5. Mood changes: do not take irritability personally.
6. If they slip (link /how-to-stop-a-relapse, /i-smoked-one-cigarette).
7. If you live with them or smoke too (link /living-with-a-smoker-while-quitting).
8. Free help they can use: quitline 1-800-QUIT-NOW, link /quit-smoking-help.
9. FAQ (5-6), Sources, RelatedGuides, EndAppCta.

## Constraints (from seo/blou-profile.md)
Blou iPhone only, subscription after free trial, use PRICING helpers, features only photo timeline / lung checks / SOS craving help / milestone timeline. One natural app mention as something the smoker can use. No ratings, success rates, cure claims. No em dashes, 7th-grade level, US spelling.

## Sources
Smokefree.gov, How to Support Someone Who Is Quitting (`https://smokefree.gov/help-others-quit/how-to-support-someone-quitting`): what to say, what to avoid, cravings, mood, slips. CDC How to quit (`https://www.cdc.gov/tobacco/about/how-to-quit.html`): quitline 1-800-QUIT-NOW, counseling plus medication. NHS Quit smoking (`https://www.nhs.uk/better-health/quit-smoking/`). No numbers beyond these sources. Do not fetch the NHS support-a-friend page (404).

## Links
Out: /how-to-quit-smoking, /prepare-to-quit-smoking, /first-week-quit-smoking, /how-to-stop-a-relapse, /i-smoked-one-cigarette, /living-with-a-smoker-while-quitting, /quit-smoking-help, /guides/cravings, /quit-smoking-app-for-iphone. In: living-with-a-smoker (exists), add from /how-to-stop-a-relapse and /prepare-to-quit-smoking.

## QA
`npm run build` passes; `npm run seo:qa -- /how-to-help-someone-quit-smoking --keyword "how to help someone quit smoking"` passes, 34+/40. No bare paths in prose.
