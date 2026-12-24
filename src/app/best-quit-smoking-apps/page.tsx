import type { Metadata } from "next";
import Link from "next/link";
import { ArticleHeader } from "@/components/marketing/ArticleHeader";
import { EndAppCta, InlineAppCta } from "@/components/marketing/AppCta";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { TableOfContents } from "@/components/site/TableOfContents";
import { FaqSection } from "@/components/blou/FaqSection";
import { QuickAnswerBox } from "@/components/marketing/QuickAnswerBox";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { buildArticleJsonLd, buildMetadata } from "@/lib/seo";
import { slugifyForSection } from "@/lib/slugify";
import { AUTHOR, MEDICAL_REVIEWER } from "@/lib/site";

const CHECKED = "December 3, 2026";
const LINK =
  "font-medium text-teal-800 underline decoration-teal-300 underline-offset-2 hover:text-teal-950";

const PUBLISHED = "2026-03-10";
const MODIFIED = "2026-12-24";
const CAMPAIGN = "article_best-quit-smoking-apps";

export const metadata: Metadata = buildMetadata({
  title: "Best quit smoking apps in 2026: honest comparison",
  description:
    "Honest comparison of the best quit smoking apps in 2026: Blou, Smoke Free, QuitNow, Quit Genius and Flamy. Price models and trade-offs, checked Dec 2026.",
  path: "/best-quit-smoking-apps",
  type: "article",
  publishedTime: PUBLISHED,
  modifiedTime: MODIFIED,
  keywords: [
    "best quit smoking apps",
    "quit smoking app",
    "smoke free app",
    "quit tracker app",
  ],
});

type App = {
  name: string;
  tagline: string;
  platforms: string;
  price: string;
  method: string;
  bestFor: string;
  strengths: string[];
  tradeOffs: string[];
  listing?: { href: string; label: string };
};

const apps: App[] = [
  {
    name: "Blou",
    tagline: "Photo timeline, lung checks and SOS craving help",
    platforms: "iPhone only (iOS 17 or later)",
    price: "Free trial, then a subscription. Cancel anytime in the App Store.",
    method: "Visual recovery tracking",
    bestFor: "iPhone users who want to see their own recovery, not an average",
    strengths: [
      "Photo timeline that shows how your face changes over time",
      "Lung (breath) checks you can repeat as you recover",
      "SOS craving help the moment a craving hits",
      "Every milestone and smoke-free day on one visual timeline",
    ],
    tradeOffs: [
      "iPhone only. There is no Android app, only a waitlist.",
      "Subscription after the free trial",
      "No community chat, no human coach and no taper plan",
    ],
  },
  {
    name: "Smoke Free",
    tagline: "Tracker with many quit techniques and daily missions",
    platforms: "iPhone and Apple Watch",
    price: "Free to download with in-app purchases. The listing says core features have no ads.",
    method: "Techniques, missions and craving notes",
    bestFor: "People who like short daily tasks and a lot of techniques to try",
    strengths: [
      "Over 40 quit techniques, per the listing",
      "Tracks time quit, money saved and cigarettes not smoked",
      "Craving notes and a map of where cravings happen",
      "Optional expert advisor and chat with other quitters (Blitz your Quit add-on)",
    ],
    tradeOffs: [
      "Missions and the AI coach sit in the paid Pro tier",
      "The listing shows many purchase options, from $0.99 to $209.99, so check what you are buying",
      "The listing does not mention nicotine replacement tracking",
    ],
    listing: {
      href: "https://apps.apple.com/us/app/smoke-free-quit-smoking-now/id577767592",
      label: "Smoke Free, App Store listing",
    },
  },
  {
    name: "QuitNow",
    tagline: "Quit course, milestones and an ex-smokers chat",
    platforms: "iPhone, iPad and Apple Watch",
    price: "Free to download with in-app purchases. QuitNow PRO is listed at $5.49 as a subscription.",
    method: "Step-by-step course plus community",
    bestFor: "People who are motivated by talking with other quitters",
    strengths: [
      "Step-by-step quit course and 80 milestones",
      "Health indicators based on World Health Organization data",
      "Ex-smokers chat and 28 languages",
    ],
    tradeOffs: [
      "The listing shows advertising and tracking data in its privacy details",
      "Some PRO options are priced up to $34.99",
    ],
    listing: {
      href: "https://apps.apple.com/us/app/quitnow/id483994930",
      label: "QuitNow, App Store listing",
    },
  },
  {
    name: "Quit Genius",
    tagline: "Care team, medication support and an AI helper",
    platforms: "iPhone and iPad",
    price: "Free to download with in-app purchases ($8.99 to $149.99 listed). The listing does not say how often each is billed.",
    method: "Clinician-supported program",
    bestFor: "People who want a care specialist, or help with medication",
    strengths: [
      "One-on-one video calls with a care specialist",
      "A prescriber joins when medication is part of your plan",
      "Medication and nicotine replacement management with your care team",
    ],
    tradeOffs: [
      "Costs are hard to predict from the listing",
      "The developer says it may be no cost through an employer or health plan, so access depends on your coverage",
    ],
    listing: {
      href: "https://apps.apple.com/us/app/quit-genius-quit-smoking/id1234288038",
      label: "Quit Genius, App Store listing",
    },
  },
  {
    name: "Flamy",
    tagline: "Quit on a date or taper slowly, with nicotine replacement tracking",
    platforms: "iPhone and Apple Watch",
    price: "Free to download. Flamy Plus is listed from $6.99 for 1 month and from $17.99 for 12 months.",
    method: "Set date or gradual reduction plan",
    bestFor: "People who want to cut down slowly, or who use patches or gum",
    strengths: [
      "Quit on a set date or follow a personal taper plan",
      "Tracks nicotine replacement products",
      "Craving and slip logging, with SOS breathing and coping tools",
      "Games and challenges with friends",
    ],
    tradeOffs: [
      "Some advanced features need Flamy Plus",
      "No coach and no clinical care",
    ],
    listing: {
      href: "https://apps.apple.com/us/app/quit-smoking-smoke-free-flamy/id1462887052",
      label: "Flamy, App Store listing",
    },
  },
];

const situations = [
  { need: "You have an iPhone and want to see your own recovery", pick: "Blou" },
  { need: "You want to taper slowly or log patches and gum", pick: "Flamy" },
  { need: "You want other quitters to talk to", pick: "QuitNow, or Smoke Free with its Blitz add-on" },
  { need: "You want a care specialist or help with medication", pick: "Quit Genius" },
  { need: "You like daily tasks and many techniques", pick: "Smoke Free" },
];

const SOURCES = [
  { label: "Smoke Free: Quit Smoking Now, App Store listing", href: "https://apps.apple.com/us/app/smoke-free-quit-smoking-now/id577767592", publisher: `23 Ltd, checked ${CHECKED}` },
  { label: "QuitNow, App Store listing", href: "https://apps.apple.com/us/app/quitnow/id483994930", publisher: `Fewlaps SL, checked ${CHECKED}` },
  { label: "Quit Genius, App Store listing", href: "https://apps.apple.com/us/app/quit-genius-quit-smoking/id1234288038", publisher: `Pelago Health, checked ${CHECKED}` },
  { label: "Flamy, App Store listing", href: "https://apps.apple.com/us/app/quit-smoking-smoke-free-flamy/id1462887052", publisher: `Offlinefirst LTD, checked ${CHECKED}` },
  { label: "Can programmes delivered on mobile phones help people stop smoking?", href: "https://www.cochrane.org/evidence/CD006611_can-programmes-delivered-mobile-phones-help-people-stop-smoking", publisher: "Cochrane" },
  { label: "Effectiveness of smartphone app-based interventions for smoking cessation: systematic review and meta-analysis", href: "https://www.jmir.org/2023/1/e43242/XML", publisher: "Journal of Medical Internet Research, 2023" },
];

const faqItems = [
  {
    question: "What are the best smoking cessation apps?",
    answer:
      "It depends on how you want to quit. This page compares Blou, Smoke Free, QuitNow, Quit Genius and Flamy by platform, price model and method. Blou fits iPhone users who want to see their recovery, Flamy fits tapering, QuitNow fits community, and Quit Genius fits clinician support.",
  },
  {
    question: "Can I quit smoking without paying for an app?",
    answer:
      "Yes. Smoke Free, QuitNow, Quit Genius and Flamy cost nothing to download, and each sells upgrades through in-app purchases. Blou has a free trial, then a subscription, and you can cancel anytime in the App Store. You do not need a paid app to quit.",
  },
  {
    question: "Do quit smoking apps actually work?",
    answer:
      "The evidence is mixed. A Cochrane review found no clear proof that apps alone raise quit rates, though it had low confidence in that result. A 2023 meta-analysis found apps did better when paired with quit medication. Treat an app as support for your plan, and talk to a doctor or pharmacist about medication.",
  },
  {
    question: "Which quit smoking app is best for iPhone?",
    answer:
      "It depends on what you need. Blou fits people who want to see their own recovery. Flamy fits slow tapering and nicotine replacement tracking. QuitNow fits community. Quit Genius fits clinician support. All five apps here have App Store listings.",
  },
  {
    question: "Is there a quit smoking app for Android?",
    answer:
      "Blou is iPhone only, and there is no Android app yet. We checked App Store listings for this page, not Google Play, so check each app's Google Play page before you count on it. Our Android guide covers the options.",
  },
  {
    question: "Which quit app helps with vaping?",
    answer:
      "Blou supports quitting vaping as well as cigarettes. Flamy's release notes mention vaping support. We did not confirm vaping support for the other apps, so check each listing for the features you need.",
  },
  {
    question: "How much do quit smoking apps cost?",
    answer:
      "Prices vary a lot. On their App Store listings, QuitNow PRO is listed at $5.49 as a subscription, and Flamy Plus starts at $6.99 for 1 month. Smoke Free lists purchases from $0.99 to $209.99. Quit Genius lists $8.99 to $149.99 and may be covered by your employer or health plan. Blou has a free trial, then a subscription. Prices change, so confirm in the App Store.",
  },
] as const;

export default function BestQuitSmokingAppsPage() {
  const appReviewToc = apps.map((app) => ({
    id: `app-${slugifyForSection(app.name)}`,
    label: app.name,
  }));

  const articleJsonLd = buildArticleJsonLd({
    title: "Best quit smoking apps in 2026: honest comparison",
    description:
      "Editor-reviewed comparison of the best quit smoking apps in 2026.",
    path: "/best-quit-smoking-apps",
    datePublished: PUBLISHED,
    dateModified: MODIFIED,
    author: { name: AUTHOR.name, url: AUTHOR.url },
    reviewer: { name: MEDICAL_REVIEWER.name, url: MEDICAL_REVIEWER.url },
    citation: SOURCES.map((s) => ({ name: s.label, url: s.href, publisher: s.publisher })),
  });

  return (
    <div className="flex flex-col gap-10">
      <JsonLd data={articleJsonLd} />

      <Breadcrumbs
        items={[{ name: "Best quit smoking apps", path: "/best-quit-smoking-apps" }]}
      />

      <ArticleHeader
        kicker="Comparison pillar"
        title="Best quit smoking apps in 2026"
        datePublished={PUBLISHED}
        dateModified={MODIFIED}
        campaign={CAMPAIGN}
      >
        <p>
          The best quit smoking app is the one that matches how you want to
          quit. Here are five apps people use, compared by platform, price
          model and method. Blou is our app. We judged it by the same criteria
          as the others, and we say when another app fits you better.
        </p>
        <p className="mt-2 text-sm">
          Updated December 2026. App Store facts checked {CHECKED}.
        </p>
      </ArticleHeader>

      <nav
        aria-label="Deep dives"
        className="flex flex-wrap gap-2 rounded-card border border-line bg-surface p-4 text-sm"
      >
        <span className="w-full text-xs font-semibold uppercase tracking-wide text-teal-700">
          Deep dives
        </span>
        {[
          ["/blou-vs-flamy", "Blou vs Flamy"],
          ["/blou-vs-quit-genius", "Blou vs Quit Genius"],
          ["/blou-vs-smoke-free", "Blou vs Smoke Free"],
          ["/blou-vs-quitnow", "Blou vs QuitNow"],
          ["/quit-smoking-app-for-iphone", "iPhone apps"],
          ["/quit-smoking-app-android", "Android apps"],
          ["/nrt-and-quit-smoking-app", "NRT + app"],
          ["/first-week-quit-smoking", "Week 1 playbook"],
          ["/quit-smoking-on-a-budget", "Quit on a budget"],
        ].map(([href, label]) => (
          <Link
            key={href}
            href={href}
            className="rounded-full border border-teal-200 px-3 py-1.5 text-teal-900 hover:bg-teal-50"
          >
            {label}
          </Link>
        ))}
      </nav>

      <TableOfContents
        items={[
          { id: "quick-answer", label: "Quick answer" },
          { id: "at-a-glance", label: "Compare at a glance" },
          { id: "best-quit-smoking-app", label: "What is the best quit smoking app?" },
          { id: "best-by-situation", label: "Best app by situation" },
          { id: "heavy-smokers", label: "Best app for heavy smokers" },
          { id: "beginners", label: "Best app for beginners" },
          ...appReviewToc,
          { id: "how-we-compared", label: "How we compared them" },
          { id: "do-apps-work", label: "Do quit smoking apps work?" },
          { id: "faq", label: "Frequently asked questions" },
          { id: "sources", label: "Sources" },
        ]}
      />

      <section id="quick-answer" className="scroll-mt-24">
        <QuickAnswerBox
          answer="No single app is best for everyone. Pick Blou to see your own recovery on iPhone, Flamy to taper slowly or track nicotine replacement, QuitNow for an ex-smokers chat, Quit Genius for a care team and medication help, and Smoke Free for daily missions and many techniques."
          facts={[
            "Blou is iPhone only and has no Android app. It has a free trial, then a subscription.",
            "The other four apps are free to download and sell upgrades through in-app purchases.",
            "Apps work best next to a plan and, if you use it, quit medication.",
          ]}
        />
      </section>

      <section
        id="at-a-glance"
        className="scroll-mt-24 rounded-2xl border border-teal-200 bg-white p-6 shadow-sm"
      >
        <h2 className="text-xl font-semibold text-teal-950">
          Compare at a glance
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm text-teal-900/90">
            <thead>
              <tr className="border-b border-teal-200 text-xs uppercase tracking-wide text-teal-700">
                <th className="py-2 pr-3">App</th>
                <th className="py-2 pr-3">On the App Store</th>
                <th className="py-2 pr-3">Price model</th>
                <th className="py-2 pr-3">Method</th>
                <th className="py-2">Best for</th>
              </tr>
            </thead>
            <tbody>
              {apps.map((app) => (
                <tr key={app.name} className="border-b border-teal-100 align-top">
                  <th scope="row" className="py-3 pr-3 font-semibold text-teal-950">
                    <a href={`#app-${slugifyForSection(app.name)}`} className={LINK}>
                      {app.name}
                    </a>
                  </th>
                  <td className="py-3 pr-3">{app.platforms}</td>
                  <td className="py-3 pr-3">{app.price}</td>
                  <td className="py-3 pr-3">{app.method}</td>
                  <td className="py-3">{app.bestFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs leading-5 text-ink-muted">
          Facts come from each app&apos;s US App Store listing, checked{" "}
          {CHECKED}. We did not check Google Play. Prices and features change,
          so confirm on the listing before you buy.
        </p>
      </section>

      <section
        id="best-quit-smoking-app"
        className="scroll-mt-24 rounded-2xl border border-teal-200 bg-white p-6 shadow-sm"
      >
        <h2 className="text-xl font-semibold text-teal-950">
          What is the best quit smoking app?
        </h2>
        <p className="mt-3 text-sm leading-7 text-teal-900/90">
          There is no single best quit smoking app. The best one is the app
          that fits how you want to quit. If you have an iPhone and want to see
          your own recovery, try Blou. If you want to taper, try Flamy. If you
          want people to talk to, try QuitNow. If you want a care team, try
          Quit Genius.
        </p>
        <p className="mt-3 text-sm leading-7 text-teal-900/90">
          The same answer covers the best smoking cessation apps. Pick one,
          give it a week, and switch if it does not help.
        </p>
      </section>

      <section
        id="best-by-situation"
        className="scroll-mt-24 rounded-2xl border border-teal-200 bg-white p-6 shadow-sm"
      >
        <h2 className="text-xl font-semibold text-teal-950">
          Best quit smoking app by situation
        </h2>
        <p className="mt-2 text-sm leading-7 text-teal-900/90">
          Start with what you need. The list is not a ranking.
        </p>
        <ul className="mt-4 space-y-2 text-sm leading-7 text-teal-900/90">
          {situations.map((x) => (
            <li key={x.need} className="flex gap-2">
              <span aria-hidden className="mt-1 text-teal-600">•</span>
              <span>
                <span className="font-medium text-teal-950">{x.need}:</span>{" "}
                {x.pick}.
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section
        id="heavy-smokers"
        className="scroll-mt-24 rounded-2xl border border-teal-200 bg-white p-6 shadow-sm"
      >
        <h2 className="text-xl font-semibold text-teal-950">
          Best quit smoking app for heavy smokers
        </h2>
        <p className="mt-3 text-sm leading-7 text-teal-900/90">
          If you smoke a lot, look for an app with more support than a day
          counter. Quit Genius offers a care specialist and a prescriber when
          medication is part of your plan. Flamy lets you cut down on a taper
          plan and track patches or gum. Blou gives you SOS craving help and a
          visual timeline on iPhone, but it has no coach and no taper plan.
        </p>
        <p className="mt-3 text-sm leading-7 text-teal-900/90">
          Whatever you pick, talk to a doctor or pharmacist about medication.
          Our{" "}
          <Link href="/quit-smoking-medication" className={LINK}>
            quit smoking medication guide
          </Link>{" "}
          explains the options.
        </p>
      </section>

      <section
        id="beginners"
        className="scroll-mt-24 rounded-2xl border border-teal-200 bg-white p-6 shadow-sm"
      >
        <h2 className="text-xl font-semibold text-teal-950">
          Best quit smoking app for beginners
        </h2>
        <p className="mt-3 text-sm leading-7 text-teal-900/90">
          If this is your first try, pick something simple. QuitNow has a
          step-by-step quit course. Smoke Free gives you short daily missions
          and many techniques to try. Blou keeps it to a photo timeline, lung
          checks and SOS craving help on iPhone.
        </p>
        <p className="mt-3 text-sm leading-7 text-teal-900/90">
          Start with our{" "}
          <Link href="/first-week-quit-smoking" className={LINK}>
            first week playbook
          </Link>{" "}
          so you know what to expect.
        </p>
      </section>

      <section className="space-y-6">
        {apps.map((app, i) => (
          <div key={app.name} className="space-y-6">
            <article
              id={`app-${slugifyForSection(app.name)}`}
              className="scroll-mt-24 rounded-2xl border border-teal-200 bg-white p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="text-xl font-semibold text-teal-950">
                    {app.name}
                  </h2>
                  <p className="text-sm text-teal-900/80">{app.tagline}</p>
                </div>
                <div className="max-w-xs text-right text-xs text-ink-muted">
                  <p>{app.platforms}</p>
                  <p>{app.price}</p>
                </div>
              </div>
              <p className="mt-3 text-sm text-teal-900/90">
                <span className="font-medium text-teal-950">Best for:</span>{" "}
                {app.bestFor}
              </p>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">
                    Strengths
                  </p>
                  <ul className="mt-2 space-y-1 text-sm text-teal-900/90">
                    {app.strengths.map((t) => (
                      <li key={t} className="flex gap-2">
                        <span aria-hidden className="mt-1 text-teal-600">+</span>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">
                    Trade-offs
                  </p>
                  <ul className="mt-2 space-y-1 text-sm text-teal-900/90">
                    {app.tradeOffs.map((t) => (
                      <li key={t} className="flex gap-2">
                        <span aria-hidden className="mt-1 text-amber-500">−</span>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {app.listing ? (
                <p className="mt-4 text-xs text-ink-muted">
                  Source:{" "}
                  <a
                    className={LINK}
                    href={app.listing.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {app.listing.label}
                  </a>
                  , checked {CHECKED}.
                </p>
              ) : null}
            </article>
            {i === 0 ? (
              <InlineAppCta campaign={CAMPAIGN}>
                If Blou&apos;s approach fits you, it gives you a photo timeline,
                lung checks and SOS craving help on iPhone, with every milestone
                on one visual timeline.
              </InlineAppCta>
            ) : null}
          </div>
        ))}
      </section>

      <section
        id="how-we-compared"
        className="scroll-mt-24 rounded-2xl border border-teal-200 bg-white p-6 shadow-sm"
      >
        <h2 className="text-xl font-semibold text-teal-950">
          How we compared them
        </h2>
        <ul className="mt-4 space-y-2 text-sm leading-7 text-teal-900/90">
          <li className="flex gap-2"><span aria-hidden className="mt-1 text-teal-600">•</span><span>Platform: the devices each App Store listing shows.</span></li>
          <li className="flex gap-2"><span aria-hidden className="mt-1 text-teal-600">•</span><span>Price model: what the listing says you pay, and what sits behind in-app purchases.</span></li>
          <li className="flex gap-2"><span aria-hidden className="mt-1 text-teal-600">•</span><span>Method: how the app helps you quit, such as a course, a taper plan, a care team or visual tracking.</span></li>
          <li className="flex gap-2"><span aria-hidden className="mt-1 text-teal-600">•</span><span>Trade-offs: one or more real drawbacks for every app, Blou included.</span></li>
        </ul>
        <p className="mt-4 text-sm leading-7 text-teal-900/90">
          We read each listing. We did not run a lab test of every app, and we
          do not quote star ratings or review counts, because they change
          often. This page is reviewed again when apps change. Last review:{" "}
          {CHECKED}.
        </p>
      </section>

      <section
        id="do-apps-work"
        className="scroll-mt-24 rounded-2xl border border-teal-200 bg-white p-6 shadow-sm"
      >
        <h2 className="text-xl font-semibold text-teal-950">
          Do quit smoking apps work?
        </h2>
        <p className="mt-3 text-sm leading-7 text-teal-900/90">
          The research is mixed. A{" "}
          <a
            className={LINK}
            href={SOURCES[4].href}
            target="_blank"
            rel="noopener noreferrer"
          >
            Cochrane review
          </a>{" "}
          found no clear evidence that smartphone apps raise quit rates, and it
          had low confidence in that result. A{" "}
          <a
            className={LINK}
            href={SOURCES[5].href}
            target="_blank"
            rel="noopener noreferrer"
          >
            2023 meta-analysis
          </a>{" "}
          did not support apps used alone, but found better quit rates when an
          app was paired with medication.
        </p>
        <p className="mt-3 text-sm leading-7 text-teal-900/90">
          So use an app to track your plan and ride out cravings. Ask a doctor
          or pharmacist about patches, gum or prescription options too. Our{" "}
          <Link href="/quit-smoking-medication" className={LINK}>
            quit smoking medication guide
          </Link>{" "}
          and{" "}
          <Link href="/nrt-and-quit-smoking-app" className={LINK}>
            NRT and app guide
          </Link>{" "}
          explain how they fit together.
        </p>
      </section>

      <section id="faq" className="scroll-mt-24">
        <FaqSection items={faqItems} />
      </section>

      <section
        id="sources"
        className="scroll-mt-24 rounded-2xl border border-teal-200 bg-white p-6 shadow-sm"
      >
        <h2 className="text-xl font-semibold text-teal-950">Sources</h2>
        <ul className="mt-4 space-y-2 text-sm leading-6 text-teal-900/90">
          {SOURCES.map((s) => (
            <li key={s.href}>
              <a
                className="underline decoration-teal-400 underline-offset-4"
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {s.label}
              </a>{" "}
              <span className="text-ink-muted">· {s.publisher}</span>
            </li>
          ))}
        </ul>
      </section>

      <EndAppCta
        campaign={CAMPAIGN}
        title="Want to see your own recovery?"
        description="Blou is the app we make. If its approach fits how you quit, it shows what is happening to you, from your first smoke-free day."
      />

      <div className="scroll-mt-24 flex flex-wrap gap-3">
        <ButtonLink href="/how-to-quit-smoking" variant="secondary">
          Read the quit plan
        </ButtonLink>
        <ButtonLink href="/tools" variant="secondary">
          Open quit tools
        </ButtonLink>
      </div>
    </div>
  );
}
