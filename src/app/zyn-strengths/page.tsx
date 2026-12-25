import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArticleHeader } from "@/components/marketing/ArticleHeader";
import { EndAppCta, InlineAppCta } from "@/components/marketing/AppCta";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { TableOfContents } from "@/components/site/TableOfContents";
import { FaqSection } from "@/components/blou/FaqSection";
import { QuickAnswerBox } from "@/components/marketing/QuickAnswerBox";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { buildArticleJsonLd, buildFaqJsonLd, buildMetadata } from "@/lib/seo";
import { AUTHOR, MEDICAL_REVIEWER } from "@/lib/site";

const PUBLISHED = "2026-12-25";
const MODIFIED = "2026-12-25";
const CAMPAIGN = "article_zyn-strengths";
const PATH = "/zyn-strengths";

const TITLE = "Zyn Strengths: 3 mg vs 6 mg and What They Mean";
const DESCRIPTION =
  "Zyn comes in 3 mg and 6 mg in the US. See what the numbers mean, how other brands compare, and what to know before you pick a strength or cut down.";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  type: "article",
  publishedTime: PUBLISHED,
  modifiedTime: MODIFIED,
  keywords: [
    "zyn strengths",
    "zyn mg",
    "zyn 3mg vs 6mg",
    "zyn strength levels",
    "how strong is zyn",
    "what strength does zyn come in",
  ],
});

const LINK =
  "font-medium text-teal-800 underline decoration-teal-300 underline-offset-2 hover:text-teal-950";

type Source = { label: string; href: string; publisher: string };

const SOURCES: Source[] = [
  {
    label:
      "FDA authorizes marketing of 20 ZYN nicotine pouch products after extensive scientific review (January 16, 2025)",
    href: "https://www.fda.gov/news-events/press-announcements/fda-authorizes-marketing-20-zyn-nicotine-pouch-products-after-extensive-scientific-review",
    publisher: "U.S. Food and Drug Administration",
  },
  {
    label: "Nicotine pouches",
    href: "https://www.cdc.gov/tobacco/nicotine-pouches/index.html",
    publisher: "Centers for Disease Control and Prevention",
  },
  {
    label: "What is Zyn and what are oral nicotine pouches? (August 2026)",
    href: "https://truthinitiative.org/research-resources/emerging-tobacco-products/what-zyn-and-what-are-oral-nicotine-pouches",
    publisher: "Truth Initiative",
  },
  {
    label: "How does tobacco deliver its effects? (Tobacco, nicotine, and e-cigarettes research report)",
    href: "https://nida.nih.gov/publications/research-reports/tobacco-nicotine-e-cigarettes/how-does-tobacco-deliver-its-effects",
    publisher: "National Institute on Drug Abuse",
  },
  {
    label:
      "A randomised study to investigate the nicotine pharmacokinetics of oral nicotine pouches and a combustible cigarette. European Journal of Drug Metabolism and Pharmacokinetics, 2022",
    href: "https://pubmed.ncbi.nlm.nih.gov/34923602/",
    publisher: "PubMed",
  },
  {
    label:
      "Small pouches, but high nicotine doses: nicotine delivery and acute effects after use of tobacco-free nicotine pouches. Frontiers in Pharmacology, 2024",
    href: "https://www.frontiersin.org/journals/pharmacology/articles/10.3389/fphar.2024.1392027/full",
    publisher: "Frontiers in Pharmacology",
  },
];

const faqItems = [
  {
    question: "What strengths does Zyn come in?",
    answer:
      "In the US, Zyn comes in two strengths: 3 mg and 6 mg of nicotine per pouch. The FDA authorized 20 Zyn products on January 16, 2025, covering 10 flavors, each in both strengths.",
  },
  {
    question: "Is 6 mg Zyn strong?",
    answer:
      "It is the stronger of the two Zyn options, with twice the nicotine of a 3 mg pouch. Other brands go higher, up to 12 mg in one product line (Truth Initiative). Even so, no pouch strength is safe, and the CDC says nicotine pouches can contain high levels of nicotine.",
  },
  {
    question: "Is 3 mg the weakest Zyn?",
    answer:
      "Yes, 3 mg is the lowest Zyn strength sold in the US. Some other brands sell lower, such as 1.5 mg and 2 mg (Truth Initiative). A lower number does not make a pouch safe, and it is still addictive.",
  },
  {
    question: "Does Zyn come in 9 mg or 12 mg?",
    answer:
      "Not in the US products the FDA authorized, which are 3 mg and 6 mg. Truth Initiative lists 9 mg and 12 mg strengths for a different brand, On! Plus.",
  },
  {
    question: "Is a 6 mg Zyn the same as a cigarette?",
    answer:
      "No. There is no one-to-one match. In one 2022 study, blood nicotine from pouches was not linked to the nicotine content printed on the pouch, and pouches peaked about an hour after use while a cigarette peaked in 7 minutes. See Zyn vs cigarettes for the full comparison.",
  },
  {
    question: "Can I go from 6 mg to 3 mg to quit?",
    answer:
      "Stepping down in strength is one common approach, and the Quit Zyn guide covers it. Pouches are not an approved quit aid: the CDC says the FDA has not approved any nicotine pouch to help people quit smoking. A doctor or pharmacist can help you pick a plan.",
  },
];

const zynRows: Array<{ strength: string; meaning: string }> = [
  {
    strength: "Zyn 3 mg",
    meaning: "The lower Zyn strength. Available in all 10 authorized flavors.",
  },
  {
    strength: "Zyn 6 mg",
    meaning: "The higher Zyn strength, with twice the nicotine of 3 mg. Also in all 10 flavors.",
  },
];

const brandRows: Array<{ brand: string; strengths: string }> = [
  { brand: "Zyn", strengths: "3 mg, 6 mg" },
  { brand: "Velo", strengths: "2 mg, 4 mg, 7 mg" },
  { brand: "On!", strengths: "1.5 mg, 2 mg, 3.5 mg, 4 mg, 8 mg" },
  { brand: "On! Plus", strengths: "6 mg, 9 mg, 12 mg" },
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

function DataTable({
  caption,
  headers,
  rows,
}: {
  caption: string;
  headers: [string, string];
  rows: Array<[string, string]>;
}) {
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full min-w-[28rem] text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-line text-ink">
            <th scope="col" className="py-2 pr-4 font-semibold">
              {headers[0]}
            </th>
            <th scope="col" className="py-2 font-semibold">
              {headers[1]}
            </th>
          </tr>
        </thead>
        <tbody className="align-top text-ink-muted">
          {rows.map(([a, b]) => (
            <tr key={a} className="border-b border-line last:border-0">
              <th scope="row" className="py-3 pr-4 font-medium text-ink">
                {a}
              </th>
              <td className="py-3 leading-6">{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ZynStrengthsPage() {
  const articleJsonLd = buildArticleJsonLd({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    datePublished: PUBLISHED,
    dateModified: MODIFIED,
    author: { name: AUTHOR.name, url: AUTHOR.url },
    reviewer: { name: MEDICAL_REVIEWER.name, url: MEDICAL_REVIEWER.url },
    isMedical: true,
    about: { "@type": "MedicalCondition", name: "Nicotine dependence" },
    citation: SOURCES.map((s) => ({ name: s.label, url: s.href, publisher: s.publisher })),
  });
  const faqJsonLd = buildFaqJsonLd(faqItems);

  return (
    <div className="flex flex-col gap-10">
      <JsonLd data={articleJsonLd} />
      <JsonLd data={faqJsonLd} />
      <Breadcrumbs
        items={[
          { name: "Quit Zyn", path: "/quit-zyn" },
          { name: "Zyn strengths", path: PATH },
        ]}
      />

      <ArticleHeader
        kicker="Nicotine pouches"
        title="Zyn strengths: 3 mg vs 6 mg and what they mean"
        datePublished={PUBLISHED}
        dateModified={MODIFIED}
        campaign={CAMPAIGN}
        actions={
          <ButtonLink href="/tools/nicotine-pouch-calculator" variant="secondary">
            Nicotine pouch calculator →
          </ButtonLink>
        }
      >
        <p>
          <strong className="font-semibold text-ink">Updated December 2026.</strong> Zyn strengths
          are easy to list and harder to compare. Here are the numbers, what they do and do not
          tell you, and how to think about strength if you want to cut down.
        </p>
      </ArticleHeader>

      <TableOfContents
        items={[
          { id: "quick-answer", label: "Quick answer" },
          { id: "strengths", label: "What strengths Zyn comes in" },
          { id: "difference", label: "3 mg vs 6 mg" },
          { id: "brands", label: "Other brands" },
          { id: "higher", label: "Is a higher strength worse?" },
          { id: "cigarettes", label: "Strength vs cigarettes" },
          { id: "lower", label: "Switching to a lower strength" },
          { id: "faq", label: "Frequently asked questions" },
          { id: "sources", label: "Sources" },
        ]}
      />

      <section id="quick-answer" className="scroll-mt-24">
        <QuickAnswerBox
          answer="In the US, Zyn comes in two strengths: 3 mg and 6 mg of nicotine per pouch. Those are the only two the FDA authorized, on January 16, 2025. The number is the nicotine inside the pouch, not the amount your body takes in. Other brands sell stronger pouches, and no strength is safe."
          facts={[
            "Zyn in the US: 3 mg and 6 mg, in 10 flavors (FDA).",
            "Other brands run from 1.5 mg up to 12 mg (Truth Initiative).",
            "The FDA says authorization does not mean a product is safe.",
          ]}
        />
      </section>

      <Section id="strengths" title="What strengths does Zyn come in?">
        <P>
          The FDA authorized 20 Zyn products on January 16, 2025. They cover 10 flavors, and each
          flavor comes in 3 mg and 6 mg (FDA).
        </P>
        <DataTable
          caption="Zyn strengths sold in the US"
          headers={["Strength", "What it is"]}
          rows={zynRows.map((r) => [r.strength, r.meaning])}
        />
        <P>
          The FDA also says its authorization does not mean these products are safe, and that they
          are not FDA approved.
        </P>
      </Section>

      <Section id="difference" title="3 mg vs 6 mg: what is the difference?">
        <P>
          A 6 mg pouch holds twice the nicotine of a 3 mg pouch. That is the label difference, and
          it is the only one we can state from the sources.
        </P>
        <P>
          What you actually absorb is less clear. Nicotine is absorbed through the lining of the
          mouth, more slowly than from smoke (NIDA). In a 2024 study, a 6 mg pouch released about
          38% of its nicotine during 20 minutes of use. In a 2022 study of five pouch brands,
          blood nicotine was not linked to the nicotine content printed on the pouch. How long you
          keep the pouch in, and the brand, change the dose.
        </P>
        <P>
          So the number on the can is a starting point. It does not tell you how strong a pouch
          will feel to you.
        </P>
      </Section>

      <Section id="brands" title="How do other brands compare?">
        <P>
          Strengths differ a lot between brands. This table is from Truth Initiative, which lists
          them according to each brand&apos;s website (page dated August 2026, checked December 25,
          2026).
        </P>
        <DataTable
          caption="Nicotine pouch strengths by brand"
          headers={["Brand", "Strengths per pouch"]}
          rows={brandRows.map((r) => [r.brand, r.strengths])}
        />
        <P>
          The CDC reports that from 2019 to 2022, pouches with 6 mg or less were the most common
          sold, but 8 mg pouches grew faster in sales. If you switch brands, check the mg on the
          can. A &ldquo;6&rdquo; on one brand is not the same pouch as a &ldquo;6&rdquo; on another.
        </P>
      </Section>

      <Section id="higher" title="Is a higher strength worse?">
        <P>
          More nicotine in a pouch generally means more of the thing that makes pouches addictive.
          The CDC calls nicotine a highly addictive chemical and says pouches can contain high
          levels of it.
        </P>
        <P>
          That does not make a lower strength safe. The CDC says there are no safe tobacco
          products, including nicotine pouches. We found no source that ranks 3 mg as safe or
          sets a healthy amount, so this page does not either.
        </P>
      </Section>

      <Section id="cigarettes" title="Does the mg on the can equal cigarettes?">
        <P>
          No. Pouches and cigarettes deliver nicotine very differently. In the 2022 study, pouches
          took about an hour to reach their peak. A cigarette took 7 minutes. Several pouches
          raised blood nicotine as much as a cigarette or more, and the pouch strength did not
          predict that.
        </P>
        <P>
          To see your own intake, add up your milligrams per day with the{" "}
          <Link className={LINK} href="/tools/nicotine-pouch-calculator">
            nicotine pouch calculator
          </Link>
          . For the full comparison, read{" "}
          <Link className={LINK} href="/zyn-vs-cigarettes">
            Zyn vs cigarettes
          </Link>
          .
        </P>
      </Section>

      <InlineAppCta campaign={CAMPAIGN}>
        Blou supports quitting Zyn and other nicotine pouches. SOS craving help is ready when an
        urge hits, and your timeline shows how far you have come.
      </InlineAppCta>

      <Section id="lower" title="Should I switch to a lower strength to quit?">
        <P>
          Many people step down from 6 mg to 3 mg, then cut the number of pouches a day. Our{" "}
          <Link className={LINK} href="/quit-zyn">
            how to quit Zyn
          </Link>{" "}
          guide walks through that and the cold turkey option. Neither is the one right way.
        </P>
        <P>
          Know that pouches are not a quit aid. The CDC says the FDA has not approved any nicotine
          pouch to help people quit. It also says seven FDA-approved medications exist, and that
          medication plus counseling can more than double your chance of quitting. Ask a doctor or
          pharmacist what fits you.
        </P>
        <P>
          If you cut down and feel rough, that is withdrawal, not failure. See{" "}
          <Link className={LINK} href="/zyn-withdrawal">
            Zyn withdrawal
          </Link>{" "}
          for what to expect, and{" "}
          <Link className={LINK} href="/are-zyns-bad-for-you">
            are Zyns bad for you
          </Link>{" "}
          for the health picture.
        </P>
      </Section>

      <section id="faq" className="scroll-mt-24">
        <FaqSection items={faqItems} />
      </section>

      <EndAppCta
        campaign={CAMPAIGN}
        title="Step down with support"
        description="Blou supports quitting nicotine pouches and cigarettes. SOS help is there for cravings, and every pouch-free day adds to your visual timeline."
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
          Strength facts checked December 25, 2026. This page is educational and is not medical
          advice.
        </p>
      </section>

      <div className="flex flex-wrap items-center gap-3">
        <ButtonLink href="/quit-zyn" variant="secondary">
          ← How to quit Zyn
        </ButtonLink>
        <ButtonLink href="/zyn-withdrawal" variant="secondary">
          Zyn withdrawal →
        </ButtonLink>
        <ButtonLink href="/zyn-vs-cigarettes" variant="secondary">
          Zyn vs cigarettes →
        </ButtonLink>
      </div>
    </div>
  );
}
