# Brief: BLO-17 Fix vaping timeline cannibalization

- Job type: consolidation / internal-link update (refresh of two existing pages). Do not create a new page.
- Target files: src/app/vape-withdrawal-symptoms/page.tsx (main edit), src/app/quit-vaping-timeline/page.tsx (link-back and small timeline-intent additions), src/lib/staticRoutes.ts (lastModified only).
- Cluster: vaping withdrawal timeline. Queries: "vaping withdrawal timeline" (pos 79.5), "how long does it take to quit vaping" (pos 73.2). Both currently surface /vape-withdrawal-symptoms. Timeline intent belongs to /quit-vaping-timeline.
- Intent: symptoms page = informational/troubleshooting ("what will I feel"). Timeline page = informational ("how long, what changes when"). Each keeps its own intent; neither becomes the other.
- Title/meta policy: preserve title, description and keywords on both pages. Risk note: both rank poorly (pos 70+), so there is little to lose, but changing them is not part of this fix. Update only modifiedTime.
- Edits, symptoms page:
  1. Keep the QuickAnswerBox and the symptoms list unchanged (symptoms intent, answer first).
  2. Shrink the "How long does vape withdrawal last?" section (id how-long) from the 5-step list to a short summary: 3-4 sentences (starts within hours, peaks in first days, worst passes in a few days to two weeks, many people are clear after 2–4 weeks), reusing only claims already on the page and their existing sources. Keep the H2 and id (anchors and TOC stay valid).
  3. Add a clear link to /quit-vaping-timeline with timeline anchor text ("quit vaping timeline", "day-by-day vaping timeline"), placed in that section.
  4. Do not delete sourced facts needed elsewhere (the quick-answer facts, the vs-cigarettes section, the FAQ). If an FAQ answer duplicates the long timeline, shorten it and link to the timeline page.
  5. Keep the InlineAppCta (campaign article_vape-withdrawal-symptoms) and EndAppCta.
- Edits, timeline page:
  1. Add a contextual link back to /vape-withdrawal-symptoms with symptom anchor text ("vape withdrawal symptoms") in the first section or near the quick answer, in addition to the existing ones.
  2. Make sure the page leads with timeline language that matches the two queries ("how long does it take to quit vaping", "vaping withdrawal timeline") in an H2 or the lead paragraph, without changing the title. If the existing H2s already cover both, change nothing there.
  3. Keep the Sources and CTAs as is.
- Internal links: to /quit-vaping-timeline from /vape-withdrawal-symptoms (new, prominent) plus existing links from /quit-vaping, /nrt-for-vaping, /popcorn-lung-vaping. To /vape-withdrawal-symptoms from /quit-vaping-timeline. Optional anchor fix: in /quit-vaping and /nrt-for-vaping use "quit vaping timeline" for the timeline link (already the case; verify).
- Product/factual constraints (from seo/blou-profile.md): no "free app" wording, no ratings/counts, no Android app, no medical claims, no new health numbers without an approved source (reuse only numbers already cited on the page: Smokefree.gov, Quit Australia, NHS, the 2020 clinical trial). No em dashes. US spelling. Grade 8 or below. Do not recommend e-cigarettes as a quit method.
- Schema: unchanged (Article + FAQ JSON-LD). If an FAQ question text changes, update the matching JSON-LD (they share the same array).
- QA acceptance: `npm run build` passes; `npm run seo:qa -- /vape-withdrawal-symptoms --keyword "vape withdrawal symptoms"` and `npm run seo:qa -- /quit-vaping-timeline --keyword "quit vaping timeline"` pass; the how-long section on the symptoms page is clearly shorter and links to the timeline page; the timeline page links back; no title/meta change; no sourced claim lost without being kept elsewhere.
- Risks: trimming content can drop long-tail queries the symptoms page ranks for ("how long does vape withdrawal last" stays covered by the summary and the quick answer). Rankings may take weeks to shift; recheck in GSC after about 4 weeks.
