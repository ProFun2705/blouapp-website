# Brief: BLO-67 New page /nicotine-pouch-side-effects

- Job type: create. Inventory has /are-zyns-bad-for-you (safety evidence), /zyn-withdrawal (quitting symptoms), /swallowed-a-zyn (ingestion). None targets side effects while using. Do not duplicate them; link out.
- Target file: src/app/nicotine-pouch-side-effects/page.tsx, modeled on src/app/swallowed-a-zyn/page.tsx. staticRoutes entry (group "Nicotine pouches").
- Primary keyword: "nicotine pouches side effects". Secondary: "zyn side effects", "nicotine pouch side effects". Evidence: Keyword Planner US 2026-11-23, 4,400 and 3,600 monthly, LOW competition.
- Intent: informational/troubleshooting. Reader uses pouches, feels something off, wants to know if normal and what to do. Not a "are pouches safe" essay.
- Title: 60 chars or fewer. Top: QuickAnswerBox answering what the common side effects are and when to get help.
- Outline: at-a-glance table; mouth and gums; nausea, headache, dizziness; racing heart; hiccups/sleep/anxiety (only what sources say, state the gap honestly); what to do; when to get help (Poison Help 1-800-222-1222); FAQ 6; sources; InlineAppCta after body, EndAppCta.
- Constraints: every health fact sourced (America's Poison Centers, Frontiers 2024, BMC Oral Health review, CDC, Truth Initiative, FDA). No hiccup or sleep claims without a source. Blou does not treat side effects. No em dashes, grade 8 or lower, pricing via constants, no "free app".
- Links out: /are-zyns-bad-for-you, /zyn-withdrawal, /quit-zyn, /swallowed-a-zyn. Links in: /are-zyns-bad-for-you, /zyn-withdrawal, /quit-zyn. Campaign article_nicotine-pouch-side-effects.
- Schema: buildArticleJsonLd (medical) + FAQ via FaqSection.
- QA: `npm run seo:qa -- /nicotine-pouch-side-effects --keyword "nicotine pouches side effects"`, 30/40 minimum, build passes.
- Risk: medical (+2). BLO-48 adds hiccups to /are-zyns-bad-for-you; link there once live.
