import type { Metadata } from "next";
import Link from "next/link";
import { ArticleHeader } from "@/components/marketing/ArticleHeader";
import { EndAppCta, InlineAppCta } from "@/components/marketing/AppCta";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { TableOfContents } from "@/components/site/TableOfContents";
import { FaqSection } from "@/components/blou/FaqSection";
import { QuickAnswerBox } from "@/components/marketing/QuickAnswerBox";
import { RelatedGuides } from "@/components/marketing/RelatedGuides";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { buildArticleJsonLd, buildHowToJsonLd, buildMetadata } from "@/lib/seo";
import { AUTHOR, MEDICAL_REVIEWER } from "@/lib/site";

const PUBLISHED = "2026-05-09";
const MODIFIED = "2026-12-22";
const CAMPAIGN = "article_quit-smoking-cold-turkey";

const LINK =
  "font-medium text-teal-800 underline decoration-teal-300 underline-offset-2 hover:text-teal-950";
const CARD = "scroll-mt-24 rounded-2xl border border-teal-200 bg-white p-6 shadow-sm";
const H2 = "text-xl font-semibold text-teal-950";
const BODY = "mt-3 text-sm leading-7 text-teal-900/90";

export const metadata: Metadata = buildMetadata({
  title: "How to quit smoking cold turkey: plan and side effects",
  description:
    "How to quit smoking cold turkey: a day-by-day plan, the side effects to expect, and when to add NRT or medication if withdrawal is too hard.",
  path: "/quit-smoking-cold-turkey",
  type: "article",
  publishedTime: PUBLISHED,
  modifiedTime: MODIFIED,
  keywords: [
    "how to quit smoking cold turkey",
    "quit smoking cold turkey",
    "cold turkey side effects",
    "cold turkey quitting smoking",
    "quitting cold turkey",
    "quitting nicotine cold turkey",
    "quit smoking taper vs cold turkey",
    "best way to quit smoking",
  ],
});

type Source = { label: string; href: string; publisher: string };

const SOURCES: Source[] = [
  {
    label: "How to quit smoking",
    href: "https://www.cdc.gov/tobacco/about/how-to-quit.html",
    publisher: "Centers for Disease Control and Prevention",
  },
  {
    label: "Smoking reduction interventions for smoking cessation (Lindson et al., 2019)",
    href: "https://www.cochranelibrary.com/cdsr/doi/10.1002/14651858.CD013183.pub2/full",
    publisher: "Cochrane Database of Systematic Reviews",
  },
  {
    label: "Handling nicotine withdrawal and triggers when you decide to quit tobacco",
    href: "https://www.cancer.gov/about-cancer/causes-prevention/risk/tobacco/withdrawal-fact-sheet",
    publisher: "National Cancer Institute",
  },
  {
    label: "Nicotine and tobacco withdrawal (Medical Encyclopedia)",
    href: "https://medlineplus.gov/ency/article/000953.htm",
    publisher: "MedlinePlus, U.S. National Library of Medicine",
  },
  {
    label: "Quit smoking",
    href: "https://www.nhs.uk/better-health/quit-smoking/",
    publisher: "NHS",
  },
];

const compareRows = [
  {
    option: "Cold turkey",
    how: "You stop all nicotine on one date, with no taper and no medication.",
    up: "Simple. One clear date and no drift.",
    down: "Withdrawal hits all at once, and you rely on your own plan.",
  },
  {
    option: "Gradual cut down",
    how: "You smoke less each week, then stop on a set date.",
    up: "Feels easier to start.",
    down: "Easy to stall at “fewer” and never reach zero.",
  },
  {
    option: "With NRT or medication",
    how: "You use patches, gum, lozenges or a prescription from day one.",
    up: "Can ease withdrawal. CDC says counseling plus medication gives the best chance.",
    down: "Needs a plan for coming off it, and some options need a prescription.",
  },
];

const faqItems = [
  {
    question: "How do you quit smoking cold turkey?",
    answer:
      "Pick a quit date, remove cigarettes and lighters, and stop all nicotine that day. Plan for days 2 and 3, when withdrawal tends to peak (MedlinePlus). Use one response for every craving, and add NRT or medication if it gets too hard.",
  },
  {
    question: "What are the side effects of quitting smoking cold turkey?",
    answer:
      "The National Cancer Institute lists cravings, irritability, trouble concentrating, insomnia, restlessness, anxiety, low mood and increased appetite. Headaches, fatigue, dizziness, cough, mouth ulcers and constipation are less common. They usually peak in the first 3 days and ease over the first month.",
  },
  {
    question: "Is cold turkey the best way to quit smoking?",
    answer:
      "No single method is best for everyone. Cold turkey works for some people. The CDC says using counseling and medication together gives people the best chance of quitting for good, so adding support is worth considering, especially if you have tried before.",
  },
  {
    question: "How long does cold turkey withdrawal last?",
    answer:
      "MedlinePlus says symptoms start within 2 to 3 hours of your last nicotine and peak about 2 to 3 days later. They ease over the following weeks. See the full withdrawal timeline for week-by-week detail.",
  },
  {
    question: "Is tapering better than cold turkey?",
    answer:
      "Not clearly. A Cochrane review of 51 trials found moderate-certainty evidence that cutting down before quitting and quitting abruptly lead to similar long-term quit rates. The best choice is the one you will actually follow to a firm quit date.",
  },
  {
    question: "Can I quit vaping or nicotine pouches cold turkey?",
    answer:
      "Yes, some people stop vapes or pouches all at once. Withdrawal is still nicotine withdrawal, so the same plan applies. See our guides to quitting vaping and quitting Zyn for details.",
  },
  {
    question: "Can I add NRT after I start cold turkey?",
    answer:
      "Yes. If withdrawal is harder than you expected, you can add NRT or ask a clinician or pharmacist about medication. Starting support late is better than going without it.",
  },
  {
    question: "What are the hardest days when quitting cold turkey?",
    answer:
      "Days 2 and 3 are usually the toughest, because withdrawal tends to peak then (MedlinePlus). Plan fewer triggers, steady meals and early nights for those days.",
  },
  {
    question: "What if I slip after quitting cold turkey?",
    answer:
      "A slip is not a failure. Stop after the one cigarette, write down what set it off, and restart the same day. Our guide to what to do after one cigarette walks you through it.",
  },
];

const howToSteps = [
  {
    name: "The day before",
    text: "Throw out cigarettes, lighters and ashtrays. Wash anything that smells like smoke. Write down your top three cues.",
  },
  {
    name: "Day 1",
    text: "Use one craving response every time: start a timer, change location, drink water, then do a 2-minute task. Eat regular meals.",
  },
  {
    name: "Days 2 and 3",
    text: "Expect the hardest stretch. Cut back on alcohol, protect sleep and keep your day light.",
  },
  {
    name: "Days 4 to 7",
    text: "Log each craving with the time and cue. Each night, pick one cue to change the next day.",
  },
  {
    name: "Weeks 2 to 4",
    text: "Test your old cues one at a time with your replacement ready. Keep tracking your smoke-free days.",
  },
];

export default function QuitSmokingColdTurkeyPage() {
  const howToJsonLd = buildHowToJsonLd({
    name: "How to quit smoking cold turkey",
    description: "A day-by-day plan for stopping all nicotine at once.",
    path: "/quit-smoking-cold-turkey",
    steps: howToSteps,
  });

  const articleJsonLd = buildArticleJsonLd({
    title: "How to quit smoking cold turkey: plan and side effects",
    description:
      "How to quit smoking cold turkey: a day-by-day plan, the side effects to expect, and when to add support.",
    path: "/quit-smoking-cold-turkey",
    datePublished: PUBLISHED,
    dateModified: MODIFIED,
    author: { name: AUTHOR.name, url: AUTHOR.url },
    reviewer: { name: MEDICAL_REVIEWER.name, url: MEDICAL_REVIEWER.url },
    isMedical: true,
    about: { "@type": "MedicalCondition", name: "Tobacco use disorder" },
    citation: SOURCES.map((s) => ({ name: s.label, url: s.href, publisher: s.publisher })),
  });

  return (
    <div className="flex flex-col gap-10">
      <JsonLd data={articleJsonLd} />
      <JsonLd data={howToJsonLd} />

      <Breadcrumbs
        items={[{ name: "Quit smoking cold turkey", path: "/quit-smoking-cold-turkey" }]}
      />

      <ArticleHeader
        kicker="Method guide"
        title="How to quit smoking cold turkey"
        datePublished={PUBLISHED}
        dateModified={MODIFIED}
        campaign={CAMPAIGN}
        actions={
          <ButtonLink href="/prepare-to-quit-smoking" variant="secondary">
            Prep in 7 days →
          </ButtonLink>
        }
      >
        <p>
          To quit smoking cold turkey, pick a date, remove cigarettes, stop all
          nicotine at once, and plan for the first three days. This guide gives
          you a day-by-day plan, the side effects to expect, and when to add
          support.
        </p>
      </ArticleHeader>

      <TableOfContents
        items={[
          { id: "quick-answer", label: "Quick answer" },
          { id: "plan", label: "A day-by-day plan" },
          { id: "side-effects", label: "Side effects" },
          { id: "what-it-means", label: "What cold turkey means" },
          { id: "compare", label: "Cold turkey vs other methods" },
          { id: "add-support", label: "When to add NRT or medication" },
          { id: "vapes-pouches", label: "Vapes and nicotine pouches" },
          { id: "slip", label: "If you slip" },
          { id: "related", label: "Related guides" },
          { id: "faq", label: "Frequently asked questions" },
          { id: "sources", label: "Sources" },
        ]}
      />

      <section id="quick-answer" className="scroll-mt-24">
        <QuickAnswerBox
          answer="To quit cold turkey, pick a date, remove cigarettes and stop all nicotine at once, with no taper and no medication. Plan hard for days 2 and 3. It can work. A Cochrane review found quitting abruptly and cutting down first give similar long-term results. The CDC says counseling plus medication gives the best chance, so add support if you have tried before or withdrawal is hard."
          facts={[
            "Withdrawal starts within hours and tends to peak about 2 to 3 days in (MedlinePlus).",
            "Cravings come in short waves. A fast plan helps you outlast each one.",
            "A slip is common. What matters is restarting the same day.",
          ]}
        />
      </section>

      <section id="plan" className={CARD}>
        <h2 className={H2}>How to quit smoking cold turkey, day by day</h2>
        <ol className="mt-4 space-y-3 text-sm leading-7 text-teal-900/90">
          <li>
            <strong>The day before.</strong> Throw out cigarettes, lighters and
            ashtrays. Wash anything that smells like smoke. Write down your top
            three cues.
          </li>
          <li>
            <strong>Day 1.</strong> Use one craving response every time: start a
            timer, change location, drink water, then do a 2-minute task. Eat
            regular meals.
          </li>
          <li>
            <strong>Days 2–3.</strong> Expect the hardest stretch. Cut back on
            alcohol (see{" "}
            <Link className={LINK} href="/alcohol-and-quitting-smoking">
              alcohol and quitting smoking
            </Link>
            ), protect sleep (see{" "}
            <Link className={LINK} href="/guides/insomnia">
              insomnia
            </Link>
            ), and keep your day light.
          </li>
          <li>
            <strong>Days 4–7.</strong> Cravings still hit, but they are usually
            shorter. Log each craving with the time and cue. Each night, pick one
            cue to change the next day.
          </li>
          <li>
            <strong>Week 2.</strong> Test your old cues one at a time, like the
            morning coffee, with your replacement ready.
          </li>
          <li>
            <strong>Weeks 3–4.</strong> Keep tracking. The NHS says once you
            reach 28 days smoke free, you are much more likely to quit for good.
          </li>
        </ol>
        <p className={BODY}>
          Need the bigger picture? Start with{" "}
          <Link className={LINK} href="/how-to-quit-smoking">
            how to quit smoking
          </Link>
          .
        </p>
      </section>

      <InlineAppCta campaign={CAMPAIGN}>
        Days 2–3 are usually the hardest. Blou&apos;s SOS button is there the
        second a craving hits, and your timeline shows every smoke-free day
        you&apos;ve already put behind you.
      </InlineAppCta>

      <section id="side-effects" className={CARD}>
        <h2 className={H2}>Side effects of quitting cold turkey</h2>
        <p className={BODY}>
          MedlinePlus says withdrawal symptoms begin within 2 to 3 hours of your
          last nicotine and peak about 2 to 3 days later. The National Cancer
          Institute says they are usually worst in the first week, peak in the
          first 3 days, and drop over the first month. Everyone is different,
          and some people feel symptoms for months.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-teal-900/90">
          <li><strong>Cravings.</strong> They come in short waves. Start a timer and wait it out.</li>
          <li><strong>Irritability, restlessness and anxiety.</strong> Walk, stretch or take a few slow breaths.</li>
          <li><strong>Trouble concentrating.</strong> Keep tasks small for the first week.</li>
          <li><strong>Insomnia or bad dreams.</strong> Skip late caffeine and keep a steady bedtime.</li>
          <li><strong>More hunger.</strong> Eat regular meals and keep easy snacks nearby.</li>
          <li><strong>Low mood.</strong> Tell one person how you feel. If it is severe or you have thoughts of self-harm, call or text 988 in the US or contact a clinician.</li>
        </ul>
        <p className={BODY}>
          The NCI also lists headaches, fatigue, dizziness, cough, mouth ulcers
          and constipation as less common symptoms. For a full day-by-day view,
          see the{" "}
          <Link className={LINK} href="/nicotine-withdrawal-timeline">
            nicotine withdrawal timeline
          </Link>
          , what happens{" "}
          <Link className={LINK} href="/guides/what-happens-after-3-days">
            after 3 days
          </Link>
          , and our{" "}
          <Link className={LINK} href="/guides/cravings">
            craving guide
          </Link>
          .
        </p>
      </section>

      <section id="what-it-means" className={CARD}>
        <h2 className={H2}>Is cold turkey right for you?</h2>
        <p className={BODY}>
          You choose a quit date. On that day you stop smoking completely. You do
          not cut down first, and you do not use nicotine patches, gum or
          medication to ease the drop.
        </p>
        <p className={BODY}>
          It tends to suit people who want a clean break and have a plan for
          their cues, like coffee, driving or a drink with friends. It is a
          harder start for anyone who has tried before and felt overwhelmed by
          withdrawal.
        </p>
        <p className={BODY}>
          You do not have to decide forever. Many people start cold turkey and
          add support later. Use{" "}
          <Link className={LINK} href="/prepare-to-quit-smoking">
            the 7-day prep checklist
          </Link>{" "}
          to set your date and clear your space first.
        </p>
      </section>

      <section id="compare" className={CARD}>
        <h2 className={H2}>Cold turkey vs gradual vs NRT or medication</h2>
        <p className={BODY}>
          The evidence does not crown one winner. A 2019 Cochrane review of 51
          trials found moderate-certainty evidence that cutting down before
          quitting and quitting abruptly give similar long-term quit rates. The
          CDC adds that using counseling and medication together gives people the
          best chance of quitting for good. The NHS says it is easier to stop
          with the right support.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[32rem] text-left text-sm">
            <caption className="sr-only">
              Cold turkey compared with gradual quitting and quitting with NRT or medication
            </caption>
            <thead>
              <tr className="border-b border-line text-ink">
                <th scope="col" className="py-2 pr-4 font-semibold">Approach</th>
                <th scope="col" className="py-2 pr-4 font-semibold">How it works</th>
                <th scope="col" className="py-2 pr-4 font-semibold">Upside</th>
                <th scope="col" className="py-2 font-semibold">Downside</th>
              </tr>
            </thead>
            <tbody className="align-top text-ink-muted">
              {compareRows.map((row) => (
                <tr key={row.option} className="border-b border-line last:border-0">
                  <th scope="row" className="py-3 pr-4 font-medium text-ink">{row.option}</th>
                  <td className="py-3 pr-4 leading-6">{row.how}</td>
                  <td className="py-3 pr-4 leading-6">{row.up}</td>
                  <td className="py-3 leading-6">{row.down}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={BODY}>
          Not sure about the no-medication route? Read{" "}
          <Link className={LINK} href="/quit-smoking-without-nrt">
            quitting without NRT
          </Link>
          . Want the medication side? See{" "}
          <Link className={LINK} href="/quit-smoking-medication">
            quit smoking medication
          </Link>
          .
        </p>
      </section>

      <section id="add-support" className={CARD}>
        <h2 className={H2}>When to add NRT or medication</h2>
        <p className={BODY}>
          Consider support if you have tried to quit before and struggled, or if
          withdrawal feels like too much. You can add it on day 1 or later. The
          CDC lists nicotine patches, gum and lozenges, plus prescription options
          to discuss with a doctor.
        </p>
        <p className={BODY}>
          Talk to a clinician or pharmacist about what fits you. Do not stop any
          prescribed medicine without their advice. For options, read{" "}
          <Link className={LINK} href="/quit-smoking-medication">
            quit smoking medication
          </Link>{" "}
          and{" "}
          <Link className={LINK} href="/nrt-and-quit-smoking-app">
            NRT with a quit app
          </Link>
          . You can call the free quitline at 1-800-QUIT-NOW for counseling.
        </p>
      </section>

      <section id="vapes-pouches" className={CARD}>
        <h2 className={H2}>Cold turkey from vapes and nicotine pouches</h2>
        <p className={BODY}>
          The same plan works if you vape or use pouches. Pick a date, clear out
          your devices or tins, and plan for your cues. Our guides cover the
          details for{" "}
          <Link className={LINK} href="/quit-vaping">
            quitting vaping
          </Link>{" "}
          and{" "}
          <Link className={LINK} href="/quit-zyn">
            quitting Zyn and nicotine pouches
          </Link>
          .
        </p>
      </section>

      <section id="slip" className={CARD}>
        <h2 className={H2}>If you slip</h2>
        <p className={BODY}>
          A slip does not erase your progress. Stop at one, note what set it off,
          and restart the same day. Read{" "}
          <Link className={LINK} href="/i-smoked-one-cigarette">
            I smoked one cigarette
          </Link>{" "}
          for a simple reset.
        </p>
      </section>

      <section id="related" className="scroll-mt-24">
        <RelatedGuides
          slugs={[
            "prepare-to-quit-smoking",
            "how-to-quit-smoking",
            "cravings",
            "what-happens-after-3-days",
            "alcohol-and-quitting-smoking",
          ]}
        />
      </section>

      <section id="faq" className="scroll-mt-24">
        <FaqSection items={faqItems} />
      </section>

      <EndAppCta campaign={CAMPAIGN} />

      <section id="sources" className={CARD}>
        <h2 className={H2}>Sources &amp; further reading</h2>
        <ul className="mt-4 space-y-2 text-sm text-teal-900">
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
        <p className="mt-4 text-xs leading-5 text-ink-muted">
          This page is educational and is not medical advice. Blou is not a medical device and
          does not replace medical care. If you have a health condition, are pregnant, or take
          medication, talk to a clinician before changing how you use nicotine.
        </p>
      </section>

      <div className="flex flex-wrap items-center gap-3">
        <ButtonLink href="/nicotine-withdrawal-timeline" variant="secondary">
          Withdrawal timeline →
        </ButtonLink>
        <ButtonLink href="/quit-smoking-app-for-iphone" variant="secondary">
          Quit app for iPhone →
        </ButtonLink>
      </div>
    </div>
  );
}
