# Brief: BLO-73 New page /nicotine-lozenge-side-effects

- **Issue:** BLO-73 (new-content, source:research, priority 3)
- **Job type:** Create. No page targets this intent (`/quit-smoking-with-nicotine-lozenge` is how-to-use). Sister pages: `/nicotine-patch-side-effects` (pattern), BLO-62 gum.
- **Target file:** `src/app/nicotine-lozenge-side-effects/page.tsx`, modeled on `src/app/nicotine-patch-side-effects/page.tsx`. Add entry to `src/lib/staticRoutes.ts` (group "Methods and medication").
- **Primary keyword:** "nicotine lozenge side effects". Secondary: "nicotine mints side effects", "nicotine lozenges side effects long term use", "nicotine lozenge hiccups", "nicotine lozenge sore mouth".
- **Campaign:** `article_nicotine-lozenge-side-effects`

## Why
Keyword Planner US 2026-12-07: "nicotine lozenge side effects" 1,000/mo (LOW), "nicotine mints side effects" 1,000 (LOW), "nicotine lozenges side effects long term use" 260 (LOW). Medical risk +2: NHS, CDC, Smokefree.gov, label sources only.

## Reader and intent
Adult using or about to use lozenges/mints, noticing hiccups, sore mouth, nausea, heartburn, or wondering about long-term use. Informational, troubleshooting. First answer: most side effects are mild and come from using the lozenge wrong (chewing, swallowing, too fast, too many); fix technique first, lower the dose or ask a pharmacist if they continue; stop and get medical help for serious signs.
Must not become: a how-to-use page (link out), a dosing guide beyond label/CDC/NHS wording, a patch or gum page, or a retail page.

## Title/meta policy
New page. Title <= 60 chars, e.g. "Nicotine lozenge side effects and how to ease them". Meta 120-160 chars. PUBLISHED/MODIFIED = today (December 17, 2026).

## Top of page
Short intro (2 sentences), `QuickAnswerBox` with the answer above. `TableOfContents` if > ~1,000 words.

## Outline
1. Common side effects at a glance (table: effect, why, what to try)
2. Hiccups, throat irritation and sore mouth (swallowing/chewing, move it around, dissolve slowly)
3. Nausea, heartburn and upset stomach
4. Trouble sleeping, headache, racing heart: too much nicotine signs vs withdrawal (ties to nicotine-withdrawal-symptoms)
5. InlineAppCta
6. Nicotine mints: same medicine, same side effects (short; label wording)
7. How to cut side effects (technique, schedule, don't eat or drink 15 min before, don't smoke while using; ask pharmacist about strength)
8. Long-term use: how long to use, stepping down, is it safer than smoking (NHS/CDC wording only)
9. When to stop and call a doctor or pharmacist (label warnings; allergic reaction, chest pain, mouth sores that persist)
10. Who should check with a doctor first (pregnancy, heart conditions; label/CDC)
11. FAQ 6-8 from the cluster, Sources, EndAppCta

## Product/factual constraints (from seo/blou-profile.md)
iPhone only, iOS 17+; features only photo timeline, lung checks, SOS craving help, milestone timeline; pricing wording only through CTA components; never "free app"; no ratings, counts, success rates; Blou does not treat or replace medical advice; every number sourced; no dosing advice beyond label/CDC/NHS; don't tell anyone to stop prescribed medicine; no em dashes; grade <= 8; US spelling; warm tone; brand names only as mentions.

## Sources (3-8; writer verifies each page)
1. CDC, How to Use the Nicotine Lozenge
2. NHS, Nicotine lozenges / nicotine replacement therapy side effects
3. DailyMed store-brand nicotine polacrilex lozenge Drug Facts label
4. Smokefree.gov NRT page (not the nicotine-patch page, which 404s)
5. MedlinePlus nicotine lozenge (optional)
Do not fetch PubMed, ZipRecruiter, or smokefree.gov nicotine-patch.

## Links
In (edit these pages): `/quit-smoking-with-nicotine-lozenge`, `/quit-smoking-medication`, plus `/nicotine-patch-side-effects`. Out: `/quit-smoking-with-nicotine-lozenge`, `/quit-smoking-with-nicotine-gum`, `/nicotine-patch-side-effects`, `/combination-nrt-quit-smoking`, `/nicotine-withdrawal-symptoms`, `/guides/cravings`, `/quit-smoking-medication`. `InlineAppCta` after section 4, `EndAppCta` at end, `RelatedGuides`.

## Schema
`buildArticleJsonLd` (isMedical), `buildFaqJsonLd` via FaqSection. Breadcrumbs.

## QA acceptance
`npm run build` passes; `npm run seo:qa -- /nicotine-lozenge-side-effects --keyword "nicotine lozenge side effects"` passes; 40-point rubric >= 34; every number sourced; no prohibited claims.

## Risks
Cannibalization with how-to lozenge page and BLO-62 gum: keep dosing minimal, link out. Medical risk: stick to label wording.
