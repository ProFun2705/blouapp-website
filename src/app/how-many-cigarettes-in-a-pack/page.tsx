import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArticleHeader } from "@/components/marketing/ArticleHeader";
import { EndAppCta, InlineAppCta } from "@/components/marketing/AppCta";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { FaqSection } from "@/components/blou/FaqSection";
import { QuickAnswerBox } from "@/components/marketing/QuickAnswerBox";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { buildArticleJsonLd, buildFaqJsonLd, buildMetadata } from "@/lib/seo";
import { AUTHOR, MEDICAL_REVIEWER } from "@/lib/site";

const PUBLISHED = "2027-01-01";
const MODIFIED = "2027-01-01";
const CAMPAIGN = "article_how-many-cigarettes-in-a-pack";
const PATH = "/how-many-cigarettes-in-a-pack";

const TITLE = "How many cigarettes in a pack? Packs and cartons";
const DESCRIPTION =
  "A standard US pack has 20 cigarettes and a carton has 10 packs (200). See how cigarettes per day convert to packs per week, month and year.";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  type: "article",
  publishedTime: PUBLISHED,
  modifiedTime: MODIFIED,
  keywords: [
    "how many cigarettes in a pack",
    "how many cigs in a pack",
    "how many cigarettes in a carton",
    "how many packs in a carton",
    "how many cigarettes per pack",
  ],
});

const LINK =
  "font-medium text-teal-800 underline decoration-teal-300 underline-offset-2 hover:text-teal-950";

type Source = { label: string; href: string; publisher: string };

const SOURCES: Source[] = [
  {
    label: "Definition of pack year (NCI Dictionary of Cancer Terms)",
    href: "https://www.cancer.gov/publications/dictionaries/cancer-terms/def/pack-year",
    publisher: "National Cancer Institute",
  },
  {
    label: "How to quit smoking",
    href: "https://www.cdc.gov/tobacco/about/how-to-quit.html",
    publisher: "Centers for Disease Control and Prevention",
  },
  {
    label: "Benefits of quitting",
    href: "https://www.cdc.gov/tobacco/about/benefits-of-quitting.html",
    publisher: "Centers for Disease Control and Prevention",
  },
];

const perDay = [20, 10, 5, 15, 30, 40].sort((a, b) => a - b);

const rows = perDay.map((n) => {
  const perYear = n * 365;
  return {
    perDay: n,
    packsPerDay: n / 20,
    perWeek: (n * 7) / 20,
    perMonth: (n * 30) / 20,
    perYear: Math.round(perYear / 20),
    cartonsPerYear: Math.round(perYear / 200),
  };
});

const fmt = (x: number) => (Number.isInteger(x) ? String(x) : x.toFixed(2).replace(/0$/, ""));

const faqItems = [
  {
    question: "How many cigarettes are in a pack?",
    answer:
      "A standard US pack holds 20 cigarettes. Some brands and countries sell other pack sizes, so check the label on your pack.",
  },
  {
    question: "How many packs are in a carton of cigarettes?",
    answer:
      "A carton is 10 packs. With 20 cigarettes in each pack, that makes 200 cigarettes in a carton.",
  },
  {
    question: "How many cigarettes is 2 packs a day?",
    answer:
      "Two packs a day is 40 cigarettes a day. Over a year that adds up to about 730 packs, or 73 cartons.",
  },
  {
    question: "How many cigarettes is half a pack?",
    answer:
      "Half a pack is 10 cigarettes. Smoking half a pack a day for a year is half a pack year, which is the unit doctors use to describe smoking history.",
  },
  {
    question: "How many cigarettes are in a pack year?",
    answer:
      "One pack year means smoking one pack a day for one year, as defined by the National Cancer Institute. At 20 cigarettes a pack, that is about 7,300 cigarettes.",
  },
  {
    question: "How do I count how much I smoke if I roll my own or smoke loose cigarettes?",
    answer:
      "Count the cigarettes you smoke in a typical day, then divide by 20 to get packs a day. The table on this page does the math for common amounts.",
  },
];

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 rounded-2xl border border-teal-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-teal-950">{title}</h2>
      {children}
    </section>
  );
}

function P({ children }: { children: ReactNode }) {
  return <p className="mt-3 text-sm leading-7 text-teal-900/90">{children}</p>;
}

export default function HowManyCigarettesInAPackPage() {
  const articleJsonLd = buildArticleJsonLd({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    datePublished: PUBLISHED,
    dateModified: MODIFIED,
    author: { name: AUTHOR.name, url: AUTHOR.url },
    reviewer: { name: MEDICAL_REVIEWER.name, url: MEDICAL_REVIEWER.url },
    citation: SOURCES.map((s) => ({ name: s.label, url: s.href, publisher: s.publisher })),
  });
  const faqJsonLd = buildFaqJsonLd(faqItems);

  return (
    <div className="flex flex-col gap-10">
      <JsonLd data={articleJsonLd} />
      <JsonLd data={faqJsonLd} />

      <Breadcrumbs
        items={[
          { name: "Guides", path: "/guides" },
          { name: "Cigarettes in a pack", path: PATH },
        ]}
      />

      <ArticleHeader
        kicker="Smoking basics"
        title="How many cigarettes in a pack?"
        datePublished={PUBLISHED}
        dateModified={MODIFIED}
        campaign={CAMPAIGN}
        actions={
          <ButtonLink href="/tools/money-saved" variant="secondary">
            Money saved calculator →
          </ButtonLink>
        }
      >
        <p>
          <strong className="font-semibold text-ink">Updated January 2027.</strong> How many
          cigarettes in a pack? A standard US pack has 20, and a carton has 10 packs. Below is a quick table that turns
          cigarettes per day into packs per week, month and year.
        </p>
      </ArticleHeader>

      <section id="quick-answer" className="scroll-mt-24">
        <QuickAnswerBox
          answer="A standard pack of cigarettes in the US has 20 cigarettes. A carton is 10 packs, so it has 200 cigarettes. Some brands and countries sell other pack sizes, so check your label."
          facts={[
            "1 pack = 20 cigarettes",
            "1 carton = 10 packs = 200 cigarettes",
            "A pack a day = 20 cigarettes a day",
          ]}
        />
      </section>

      <Section id="table" title="Cigarettes per day to packs per week, month and year">
        <P>
          Find your daily number in the first column. Months use 30 days and years use 365 days.
          The numbers assume 20 cigarettes in each pack.
        </P>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <caption className="sr-only">Cigarettes per day converted to packs and cartons</caption>
            <thead>
              <tr className="border-b border-line text-ink">
                <th scope="col" className="py-2 pr-4 font-semibold">Cigarettes a day</th>
                <th scope="col" className="py-2 pr-4 font-semibold">Packs a day</th>
                <th scope="col" className="py-2 pr-4 font-semibold">Packs a week</th>
                <th scope="col" className="py-2 pr-4 font-semibold">Packs a month</th>
                <th scope="col" className="py-2 pr-4 font-semibold">Packs a year</th>
                <th scope="col" className="py-2 font-semibold">Cartons a year</th>
              </tr>
            </thead>
            <tbody className="text-ink-muted">
              {rows.map((r) => (
                <tr key={r.perDay} className="border-b border-line last:border-0">
                  <th scope="row" className="py-3 pr-4 font-medium text-ink">{r.perDay}</th>
                  <td className="py-3 pr-4">{fmt(r.packsPerDay)}</td>
                  <td className="py-3 pr-4">{fmt(r.perWeek)}</td>
                  <td className="py-3 pr-4">{fmt(r.perMonth)}</td>
                  <td className="py-3 pr-4">{r.perYear}</td>
                  <td className="py-3">{r.cartonsPerYear}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <P>
          Yearly figures are rounded. To see what that many packs costs you, try the{" "}
          <Link className={LINK} href="/tools/money-saved">
            money saved calculator
          </Link>
          . You enter your own price, so the result matches what you pay.
        </P>
      </Section>

      <Section id="pack-years" title="Why doctors count in packs">
        <P>
          Doctors use packs to measure smoking history. The National Cancer Institute defines one
          pack year as smoking 1 pack per day for 1 year, or 2 packs per day for half a year. If
          you smoked 10 cigarettes a day, that is half a pack a day.
        </P>
        <P>
          Want your own number? The{" "}
          <Link className={LINK} href="/tools/pack-year-calculator">
            pack year calculator
          </Link>{" "}
          does the math for you.
        </P>
      </Section>

      <InlineAppCta campaign={CAMPAIGN}>
        Seeing your packs add up can be a push to stop. Blou gives you SOS craving help, lung
        checks and a photo timeline that shows each day without a cigarette.
      </InlineAppCta>

      <Section id="quit" title="If the number surprised you">
        <P>
          Most people who smoke have never added it up. You do not need to feel bad about it. The
          CDC lists steps that help, including picking a quit date, telling people around you,
          and getting free coaching at 1-800-QUIT-NOW.
        </P>
        <P>
          For a step-by-step plan, read{" "}
          <Link className={LINK} href="/how-to-quit-smoking">
            how to quit smoking
          </Link>
          . To see what changes once you stop, see the{" "}
          <Link className={LINK} href="/quit-smoking-timeline">
            quit smoking timeline
          </Link>
          .
        </P>
      </Section>

      <section id="faq" className="scroll-mt-24">
        <FaqSection items={faqItems} />
      </section>

      <EndAppCta
        campaign={CAMPAIGN}
        title="Turn packs you skip into a visible timeline"
        description="Blou is a quit smoking app for iPhone with SOS craving help, lung checks and a photo timeline."
      />

      <section
        id="sources"
        className="scroll-mt-24 rounded-2xl border border-teal-200 bg-white p-6 shadow-sm"
      >
        <h2 className="text-xl font-semibold text-teal-950">Sources &amp; further reading</h2>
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
          Pack sizes vary by brand and country. This page is educational and is not medical advice.
        </p>
      </section>

      <div className="flex flex-wrap items-center gap-3">
        <ButtonLink href="/tools/pack-year-calculator" variant="secondary">
          Pack year calculator →
        </ButtonLink>
        <ButtonLink href="/how-to-quit-smoking" variant="secondary">
          How to quit smoking →
        </ButtonLink>
      </div>
    </div>
  );
}
