import Link from "next/link";
import { EndAppCta, InlineAppCta } from "@/components/marketing/AppCta";
import { FaqSection } from "@/components/blou/FaqSection";
import { MoneySavedCalculator } from "@/components/blou/MoneySavedCalculator";
import { QuickAnswerBox } from "@/components/marketing/QuickAnswerBox";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { TableOfContents } from "@/components/site/TableOfContents";
import type { CountryCalculator } from "@/lib/countryData";

type CountryMoneyCalculatorPageProps = {
  country: CountryCalculator;
};

export function CountryMoneyCalculatorPage({
  country,
}: CountryMoneyCalculatorPageProps) {
  const seo = country.seo;
  const money = new Intl.NumberFormat(country.locale, {
    style: "currency",
    currency: country.currencyCode,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
  const perCigarette = country.defaultPackPrice / 20;
  const tableRows = [5, 10, 20, 30];
  const tableCols = [
    { label: "1 week", days: 7 },
    { label: "30 days", days: 30 },
    { label: "1 year", days: 365 },
    { label: "5 years", days: 1825 },
    { label: "10 years", days: 3650 },
  ];
  const campaignSlug = `country_calculator_${country.slug}`;

  const faqItems = [
    {
      question: `What's the average cigarette pack price in ${country.name}?`,
      answer: `This page starts with an estimated ${country.defaultPackPrice} ${country.currencyCode} per pack as of ${country.priceAsOf}, based on ${country.priceSource.name}. Prices vary by region, tax policy, and brand, so adjust the calculator to match what you were actually paying.`,
    },
    {
      question: `What is smoking prevalence in ${country.name}?`,
      answer: country.smokingPrevalence,
    },
    {
      question: `Where can I get free cessation help in ${country.name}?`,
      answer: country.hotlines
        .map((h) => `${h.name}: ${h.detail}`)
        .join(" "),
    },
    {
      question: "Can I change cigarettes per day and pack price?",
      answer:
        "Yes. Both fields are editable, and the result updates instantly. Your inputs are not sent anywhere. The calculation happens in your browser.",
    },
    ...(seo?.extraFaqs ?? []),
  ];

  return (
    <article className="flex flex-col gap-8">
      <Breadcrumbs
        items={[
          { name: "Calculators", path: "/calculators" },
          { name: country.name, path: `/calculators/${country.slug}` },
        ]}
      />

      <header className="rounded-3xl border border-teal-200/90 bg-white p-8 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">
          Quit smoking calculator · {country.name}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-teal-950">
          {seo?.h1 ?? `Quit smoking money saved calculator (${country.name})`}
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-teal-900/85">
          {seo?.intro ?? (
            <>
              Estimate how much you would keep by quitting smoking in{" "}
              {country.name}, using a default pack price of{" "}
              <strong>
                {country.defaultPackPrice} {country.currencyCode}
              </strong>
            </>
          )}{" "}
          (
          <a
            href={country.priceSource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-teal-400 underline-offset-4"
          >
            {country.priceSource.name}, {country.priceAsOf}
          </a>
          ). Edit the fields below to match your own smoking history.
        </p>
      </header>

      <TableOfContents
        items={[
          ...(seo ? [{ id: "quick-answer", label: "Quick answer" }] : []),
          { id: "calculator", label: "Money saved calculator" },
          ...(seo?.savingsTable
            ? [{ id: "cost-table", label: `How much does smoking cost in ${country.name}?` }]
            : []),
          { id: "local-context", label: "Local context" },
          { id: "quit-help", label: `Free quit help in ${country.name}` },
          { id: "faq", label: "Frequently asked questions" },
          ...(seo?.sources?.length ? [{ id: "sources", label: "Sources" }] : []),
          { id: "next-steps", label: "More tools & download" },
        ]}
      />

      {seo ? (
        <section id="quick-answer" className="scroll-mt-24">
          <QuickAnswerBox answer={seo.quickAnswer} facts={seo.quickFacts} />
        </section>
      ) : null}

      <section id="calculator" className="scroll-mt-24">
        <MoneySavedCalculator
          defaultPackPrice={country.defaultPackPrice}
          currencyCode={country.currencyCode}
          locale={country.locale}
          instanceId={`country_${country.slug}`}
          title={`${country.name} money saved calculator`}
          description={`Local pricing in ${country.currencyCode}. Adjust inputs to reflect your actual spend.`}
        />
      </section>

      <InlineAppCta campaign={campaignSlug}>
        The money is the part you can calculate. Blou shows the rest of what quitting gives back:
        your photo timeline, your lung checks, and every smoke-free day on one timeline.
      </InlineAppCta>

      {seo?.savingsTable ? (
        <section id="cost-table" className="scroll-mt-24">
          <h2 className="text-xl font-semibold text-teal-950">
            How much does smoking cost in {country.name}?
          </h2>
          <p className="mt-2 text-sm leading-6 text-teal-900/85">
            At the default of {money.format(country.defaultPackPrice)} per pack
            of 20, each cigarette costs {money.format(perCigarette)}. Here is
            what that adds up to. Your own price will change the numbers.
          </p>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-teal-200 bg-white shadow-sm">
            <table className="w-full min-w-[34rem] text-left text-sm">
              <thead className="bg-teal-50 text-teal-950">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Cigarettes per day
                  </th>
                  {tableCols.map((c) => (
                    <th key={c.label} scope="col" className="px-4 py-3 font-semibold">
                      {c.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="text-teal-900/90">
                {tableRows.map((perDay) => (
                  <tr key={perDay} className="border-t border-teal-100">
                    <th scope="row" className="px-4 py-3 font-medium">
                      {perDay}
                    </th>
                    {tableCols.map((c) => (
                      <td key={c.label} className="px-4 py-3">
                        {money.format(perCigarette * perDay * c.days)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm leading-6 text-teal-900/85">
            Already quit? Use the calculator with the cigarettes you used to
            smoke each day, then read the row for how long you have been
            smoke-free. For what is happening in your body, see the{" "}
            <Link
              href="/quit-smoking-timeline"
              className="font-medium text-teal-800 underline decoration-teal-300 underline-offset-2"
            >
              quit smoking timeline
            </Link>
            . Prefer a different currency? Try the{" "}
            <Link
              href="/tools/money-saved"
              className="font-medium text-teal-800 underline decoration-teal-300 underline-offset-2"
            >
              quit smoking money saved calculator
            </Link>
            , or see{" "}
            <Link
              href="/quit-smoking-on-a-budget"
              className="font-medium text-teal-800 underline decoration-teal-300 underline-offset-2"
            >
              how to quit smoking on a budget
            </Link>
            .
          </p>
        </section>
      ) : null}

      <section className="grid gap-4 md:grid-cols-2">
        <article
          id="local-context"
          className="scroll-mt-24 rounded-2xl border border-teal-200 bg-white p-6 shadow-sm"
        >
          <h2 className="text-xl font-semibold text-teal-950">
            Local context
          </h2>
          <dl className="mt-4 space-y-3 text-sm leading-6 text-teal-900/90">
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-teal-700">
                Smoking prevalence
              </dt>
              <dd className="mt-1">{country.smokingPrevalence}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-teal-700">
                Legal purchase age
              </dt>
              <dd className="mt-1">{country.legalAgePurchase}</dd>
            </div>
            {country.popularBrands?.length ? (
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-teal-700">
                  Commonly sold brands
                </dt>
                <dd className="mt-1">{country.popularBrands.join(", ")}</dd>
              </div>
            ) : null}
          </dl>
          <ul className="mt-5 space-y-2 text-sm leading-6 text-teal-900/90">
            {country.localContext.map((line) => (
              <li key={line} className="flex gap-2">
                <span aria-hidden className="mt-1 text-teal-600">•</span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </article>

        <article
          id="quit-help"
          className="scroll-mt-24 rounded-2xl border border-teal-200 bg-white p-6 shadow-sm"
        >
          <h2 className="text-xl font-semibold text-teal-950">
            Free quit help in {country.name}
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-teal-900/90">
            {country.hotlines.map((line) => (
              <li key={line.name}>
                <p className="font-medium text-teal-950">
                  {line.url ? (
                    <a
                      href={line.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline decoration-teal-400 underline-offset-4"
                    >
                      {line.name}
                    </a>
                  ) : (
                    line.name
                  )}
                </p>
                <p>{line.detail}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs leading-5 text-ink-muted">
            This page is educational and not medical advice. If you are in a
            medical emergency, contact your local emergency services.
          </p>
        </article>
      </section>

      <EndAppCta campaign={campaignSlug} />

      <section id="faq" className="scroll-mt-24">
        <FaqSection
          items={faqItems}
          title={`Frequently asked questions – ${country.name}`}
        />
      </section>

      {seo?.sources?.length ? (
        <section id="sources" className="scroll-mt-24">
          <h2 className="text-xl font-semibold text-teal-950">Sources</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6 text-teal-900/85">
            {seo.sources.map((src) => (
              <li key={src.url}>
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-teal-400 underline-offset-4"
                >
                  {src.name}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs leading-5 text-ink-muted">
            Estimates only. Not medical or financial advice. Last updated
            December 9, 2026.
          </p>
        </section>
      ) : null}

      <div id="next-steps" className="scroll-mt-24 flex flex-wrap items-center gap-3">
        <Link
          href="/calculators"
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-line bg-surface px-5 text-sm font-medium text-ink transition-colors hover:bg-surface-muted"
        >
          ← All country calculators
        </Link>
        <Link
          href="/tools/money-saved"
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-line bg-surface px-5 text-sm font-medium text-ink transition-colors hover:bg-surface-muted"
        >
          Global calculator
        </Link>
        <Link
          href="/how-to-quit-smoking"
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-line bg-surface px-5 text-sm font-medium text-ink transition-colors hover:bg-surface-muted"
        >
          Quit plan
        </Link>
      </div>
    </article>
  );
}
