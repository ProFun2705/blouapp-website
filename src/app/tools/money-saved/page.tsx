import type { Metadata } from "next";
import Link from "next/link";
import { EndAppCta, InlineAppCta } from "@/components/marketing/AppCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { TableOfContents } from "@/components/site/TableOfContents";
import { Byline } from "@/components/marketing/Byline";
import { QuickAnswerBox } from "@/components/marketing/QuickAnswerBox";
import { EmbedCalculatorSnippet } from "@/components/blou/EmbedCalculatorSnippet";
import { buildEmbedCode } from "@/lib/embed";
import { FaqSection } from "@/components/blou/FaqSection";
import { MoneySavedCalculator } from "@/components/blou/MoneySavedCalculator";
import {
  buildHowToJsonLd,
  buildMetadata,
  buildWebApplicationJsonLd,
} from "@/lib/seo";
import { countries } from "@/lib/countryData";
import { SITE_URL } from "@/lib/site";

const PUBLISHED = "2026-10-15";
const MODIFIED = "2026-12-08";
const US_PACK_PRICE = 8.5;

export const metadata: Metadata = buildMetadata({
  title: "Quit smoking money saved calculator (free)",
  description:
    "See exactly how much money you save by quitting smoking. Free calculator with 1-day to 10-year projections and localized pack prices for five countries.",
  path: "/tools/money-saved",
  keywords: [
    "quit smoking money saved calculator",
    "quit smoking savings calculator",
    "smoking savings calculator",
    "smoking cost calculator",
    "cigarette cost calculator",
    "how much money will I save if I quit smoking",
    "how much money do you save quitting smoking",
    "money saved not smoking calculator",
  ],
  publishedTime: PUBLISHED,
  modifiedTime: MODIFIED,
});

const savingsRows = [5, 10, 20, 30].map((perDay) => {
  const perCigarette = US_PACK_PRICE / 20;
  const daily = perCigarette * perDay;
  return {
    perDay,
    month: daily * 30,
    year: daily * 365,
    fiveYears: daily * 365 * 5,
    tenYears: daily * 365 * 10,
  };
});

const usd = (n: number) =>
  n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  });

const faqItems = [
  {
    question: "How is my savings number calculated?",
    answer:
      "Your savings = (pack price ÷ 20 cigarettes) × cigarettes per day × days smoke-free. The calculator runs in your browser and does not apply inflation, tax changes, or bulk-buy adjustments.",
  },
  {
    question: "Why does the calculator use 20 cigarettes per pack?",
    answer:
      "20 is the standard pack size in most English-speaking markets (US, UK, AU). Indonesia and Vietnam have 12s, 16s, and 20s in circulation. If your typical purchase is smaller, divide the price accordingly.",
  },
  {
    question: "How much does a pack a day cost per year?",
    answer:
      "At $8.50 a pack, one pack a day costs about $3,102.50 a year ($8.50 × 365). Your number depends on what a pack costs where you live, so enter your own price in the calculator.",
  },
  {
    question: "How much have I saved since I quit smoking?",
    answer:
      "Enter the cigarettes per day you used to smoke and the price you paid per pack. The 1 week, 1 month and 1 year results show what you have kept so far. Match the row to the number of days you have been smoke-free.",
  },
  {
    question: "Does this account for taxes and inflation?",
    answer:
      "No. It is a steady-state projection at your entered price. Cigarette taxes have often risen faster than general prices, so long-term savings may be larger than the calculator shows.",
  },
  {
    question: "Can I share my result with someone?",
    answer:
      "Yes. Click 'Share result' to copy a URL that pre-fills your inputs. It uses ?cpd= for cigarettes per day and ?pp= for pack price. It is a good way to show a friend or family member the dollar figure.",
  },
  {
    question: "Is there a version for my country?",
    answer:
      "We currently ship localized calculators for the United States, United Kingdom, Australia, Vietnam, and Indonesia. See the list below.",
  },
] as const;

const howToSteps = [
  {
    name: "Enter your cigarettes per day",
    text: "Use the average across a typical week, weekends included.",
  },
  {
    name: "Enter your local pack price",
    text: "Use the price you actually pay, not a national average. If you roll your own, work out what you pay for the amount of tobacco you use in a week and divide by the cigarettes you roll.",
  },
  {
    name: "Read projections across 1 day to 10 years",
    text: "The calculator shows steady-state savings for six time horizons. Use the 1-year number for goal setting, and the 10-year number for long-term motivation.",
  },
  {
    name: "Share or save your result",
    text: "Click 'Share result' to copy a URL that pre-fills your inputs. Send it to yourself, a partner, or paste it into your Blou profile.",
  },
] as const;

const embedCode = buildEmbedCode({
  url: `${SITE_URL}/tools/money-saved?cpd=20&pp=10`,
  title: "Quit smoking money saved calculator",
  height: 720,
});

export default function MoneySavedToolPage() {
  const howToJsonLd = buildHowToJsonLd({
    name: "How to calculate money saved by quitting smoking",
    description:
      "Step-by-step use of the Blou quit smoking money saved calculator to project savings from 1 day to 10 years.",
    path: "/tools/money-saved",
    steps: howToSteps.map((s) => ({ name: s.name, text: s.text })),
  });

  const webAppJsonLd = buildWebApplicationJsonLd({
    name: "Blou quit smoking money saved calculator",
    description:
      "Free web calculator that projects money saved by quitting smoking, based on cigarettes per day and pack price.",
    path: "/tools/money-saved",
  });

  return (
    <div className="flex flex-col gap-10">
      <JsonLd data={howToJsonLd} />
      <JsonLd data={webAppJsonLd} />

      <Breadcrumbs
        items={[
          { name: "Tools", path: "/tools" },
          { name: "Money saved calculator", path: "/tools/money-saved" },
        ]}
      />

      <header className="rounded-3xl border border-teal-200/90 bg-white p-8 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">
          Calculator
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-teal-950">
          Quit smoking money saved calculator
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-teal-900/85">
          Use this free quit smoking money saved calculator to see how much
          you keep at 1 day, 1 week, 1 month, 1 year, 5 years, and 10 years
          smoke-free. Everything runs in your browser, and nothing is sent to
          a server.
        </p>
        <div className="mt-4">
          <Byline datePublished={PUBLISHED} dateModified={MODIFIED} />
        </div>
      </header>

      <section id="quick-answer" className="scroll-mt-24">
        <QuickAnswerBox
          answer="How much you save depends on how much you smoke and what a pack costs where you live. At $8.50 a pack, one pack a day costs about $3,100 a year, so that is roughly what you keep in your first year smoke-free. Enter your own numbers below."
          facts={[
            "Savings = (pack price ÷ 20) × cigarettes per day × days smoke-free.",
            "$8.50 is the calculator's U.S. default price, not a current national average.",
          ]}
        />
        <div className="mt-4 rounded-2xl border border-teal-200 bg-white p-4 shadow-sm">
          <p className="text-sm font-medium text-teal-950">
            Prices for your country
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {countries.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/calculators/${c.slug}`}
                  className="block rounded-full border border-teal-200 px-3 py-1.5 text-sm font-medium text-teal-900 transition hover:bg-teal-50"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <TableOfContents
        items={[
          { id: "quick-answer", label: "Quick answer" },
          { id: "calculator", label: "Money saved calculator" },
          { id: "savings-table", label: "How much you save" },
          { id: "how-to-use", label: "How to use this calculator" },
          { id: "since-quit", label: "Savings since you quit" },
          { id: "methodology", label: "Methodology & assumptions" },
          { id: "country-versions", label: "Localized country calculators" },
          { id: "embed", label: "Embed on your site" },
          { id: "faq", label: "Frequently asked questions" },
          { id: "sources", label: "Sources" },
        ]}
      />

      <section id="calculator" className="scroll-mt-24">
        <MoneySavedCalculator instanceId="global" />
      </section>

      <InlineAppCta campaign="tool_money-saved">
        The money is the part you can calculate. Blou shows the rest of what quitting gives back:
        your photo timeline, your lung checks, and every smoke-free day on one timeline.
      </InlineAppCta>

      <section
        id="savings-table"
        className="scroll-mt-24 rounded-2xl border border-teal-200 bg-white p-6 shadow-sm"
      >
        <h2 className="text-xl font-semibold text-teal-950">
          How much money do you save by quitting smoking?
        </h2>
        <p className="mt-2 text-sm leading-6 text-teal-900/85">
          A pack a day at $8.50 comes to $3,102.50 a year. This table uses the
          same math as the calculator: $8.50 per 20-cigarette pack, 30 days in a
          month, 365 days in a year.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[32rem] text-left text-sm text-teal-900">
            <thead>
              <tr className="border-b border-teal-200 text-teal-950">
                <th className="py-2 pr-4 font-semibold">Cigarettes per day</th>
                <th className="py-2 pr-4 font-semibold">1 month</th>
                <th className="py-2 pr-4 font-semibold">1 year</th>
                <th className="py-2 pr-4 font-semibold">5 years</th>
                <th className="py-2 font-semibold">10 years</th>
              </tr>
            </thead>
            <tbody>
              {savingsRows.map((r) => (
                <tr key={r.perDay} className="border-b border-teal-100">
                  <td className="py-2 pr-4">{r.perDay}</td>
                  <td className="py-2 pr-4">{usd(r.month)}</td>
                  <td className="py-2 pr-4">{usd(r.year)}</td>
                  <td className="py-2 pr-4">{usd(r.fiveYears)}</td>
                  <td className="py-2">{usd(r.tenYears)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs leading-5 text-teal-900/70">
          Your pack price will differ. Use the calculator above for your own
          number, or pick your country in the list at the top of this page.
        </p>
      </section>

      <section
        id="how-to-use"
        className="scroll-mt-24 rounded-2xl border border-teal-200 bg-white p-6 shadow-sm"
      >
        <h2 className="text-xl font-semibold text-teal-950">
          How to use this calculator
        </h2>
        <ol className="mt-4 space-y-3 text-sm leading-6 text-teal-900/90">
          {howToSteps.map((step, index) => (
            <li key={step.name} className="flex gap-3">
              <span
                aria-hidden
                className="mt-0.5 inline-flex h-6 w-6 flex-none items-center justify-center rounded-full border border-teal-300 text-xs font-semibold text-teal-900"
              >
                {index + 1}
              </span>
              <span>
                <span className="font-medium text-teal-950">{step.name}.</span>{" "}
                {step.text}
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section
        id="since-quit"
        className="scroll-mt-24 rounded-2xl border border-teal-200 bg-white p-6 shadow-sm"
      >
        <h2 className="text-xl font-semibold text-teal-950">
          How much have you saved since you quit?
        </h2>
        <p className="mt-2 text-sm leading-6 text-teal-900/85">
          Enter the cigarettes per day you used to smoke and the price you paid.
          Then read the row that matches how long you have been smoke-free: 1
          week, 1 month or 1 year. For what your body is doing in that time, see
          the{" "}
          <Link
            href="/quit-smoking-timeline"
            className="font-medium text-teal-800 underline decoration-teal-300 underline-offset-2 hover:text-teal-950"
          >
            quit smoking timeline
          </Link>
          . If money is tight, the{" "}
          <Link
            href="/quit-smoking-on-a-budget"
            className="font-medium text-teal-800 underline decoration-teal-300 underline-offset-2 hover:text-teal-950"
          >
            quit smoking on a budget guide
          </Link>{" "}
          covers low-cost help.
        </p>
      </section>

      <section
        id="methodology"
        className="scroll-mt-24 rounded-2xl border border-teal-200 bg-white p-6 shadow-sm"
      >
        <h2 className="text-xl font-semibold text-teal-950">
          Methodology & assumptions
        </h2>
        <ul className="mt-4 space-y-2 text-sm leading-6 text-teal-900/90">
          <li className="flex gap-2">
            <span aria-hidden className="mt-1 text-teal-600">•</span>
            <span>
              Pack size is fixed at 20 cigarettes, the standard in the US, UK,
              AU, and most European markets.
            </span>
          </li>
          <li className="flex gap-2">
            <span aria-hidden className="mt-1 text-teal-600">•</span>
            <span>
              Savings are linear: price × usage × days. Taxes and inflation are
              excluded; cigarette excise has often risen faster than general
              prices, so real-world savings may be larger.
            </span>
          </li>
        </ul>
      </section>

      <section
        id="country-versions"
        className="scroll-mt-24 rounded-2xl border border-teal-200 bg-white p-6 shadow-sm"
      >
        <h2 className="text-xl font-semibold text-teal-950">
          Localized versions
        </h2>
        <p className="mt-2 text-sm leading-6 text-teal-900/80">
          Each country calculator starts with a locally sourced pack price and
          local currency. Use these if you live outside the US.
        </p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {countries.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/calculators/${c.slug}`}
                className="block rounded-xl border border-teal-200 px-4 py-3 text-sm font-medium text-teal-900 transition hover:bg-teal-50"
              >
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="embed" className="scroll-mt-24">
        <EmbedCalculatorSnippet code={embedCode} />
      </section>

      <section id="faq" className="scroll-mt-24">
        <FaqSection items={faqItems} />
      </section>

      <section
        id="sources"
        className="scroll-mt-24 rounded-2xl border border-teal-200 bg-white p-6 shadow-sm"
      >
        <h2 className="text-xl font-semibold text-teal-950">Sources</h2>
        <ul className="mt-4 space-y-2 text-sm text-teal-900">
          <li>
            <a
              className="underline decoration-teal-400 underline-offset-4"
              href="https://www.cdc.gov/statesystem/"
              target="_blank"
              rel="noopener noreferrer"
            >
              State Tobacco Activities Tracking and Evaluation (STATE) System
            </a>{" "}
            <span className="text-ink-muted">· CDC, basis for the U.S. default pack price</span>
          </li>
        </ul>
        <p className="mt-4 text-xs leading-5 text-ink-muted">
          This page is an estimate for planning. It is not financial or
          medical advice.
        </p>
      </section>

      <p className="text-sm leading-7 text-teal-900/90">
        Not sure how many packs you smoke? See{" "}
        <Link
          className="font-medium text-teal-800 underline decoration-teal-300 underline-offset-2 hover:text-teal-950"
          href="/how-many-cigarettes-in-a-pack"
        >
          how many cigarettes are in a pack
        </Link>
        .
      </p>

      <EndAppCta campaign="tool_money-saved" />
    </div>
  );
}
