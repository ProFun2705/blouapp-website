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
import { buildArticleJsonLd, buildMetadata } from "@/lib/seo";
import { AUTHOR, MEDICAL_REVIEWER } from "@/lib/site";

const PUBLISHED = "2026-12-23";
const MODIFIED = "2026-12-23";
const CAMPAIGN = "article_zyn-vs-vaping";
const PATH = "/zyn-vs-vaping";

const TITLE = "Zyn vs vaping: nicotine, risks and quitting compared";
const DESCRIPTION =
  "Zyn vs vaping: how nicotine pouches and vapes deliver nicotine, how their health risks differ, which is more addictive, and what to do if you want to quit.";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  type: "article",
  publishedTime: PUBLISHED,
  modifiedTime: MODIFIED,
  keywords: [
    "zyn vs vaping",
    "nicotine pouches vs vaping",
    "nicotine pouch vs vaping",
    "are nicotine pouches better than vaping",
    "zyn or vape",
  ],
});

const LINK =
  "font-medium text-teal-800 underline decoration-teal-300 underline-offset-2 hover:text-teal-950";

type Source = { label: string; href: string; publisher: string };

const SOURCES: Source[] = [
  {
    label: "Nicotine pouches",
    href: "https://www.cdc.gov/tobacco/nicotine-pouches/index.html",
    publisher: "Centers for Disease Control and Prevention",
  },
  {
    label: "Health effects of vaping",
    href: "https://www.cdc.gov/tobacco/e-cigarettes/health-effects.html",
    publisher: "Centers for Disease Control and Prevention",
  },
  {
    label: "About electronic cigarettes (e-cigarettes)",
    href: "https://www.cdc.gov/tobacco/e-cigarettes/index.html",
    publisher: "Centers for Disease Control and Prevention",
  },
  {
    label: "E-cigarettes, vapes, and other electronic nicotine delivery systems (ENDS)",
    href: "https://www.fda.gov/tobacco-products/products-ingredients-components/e-cigarettes-vapes-and-other-electronic-nicotine-delivery-systems-ends",
    publisher: "U.S. Food and Drug Administration",
  },
  {
    label: "FDA authorizes marketing of 20 ZYN nicotine pouch products after extensive scientific review (January 16, 2025)",
    href: "https://www.fda.gov/news-events/press-announcements/fda-authorizes-marketing-20-zyn-nicotine-pouch-products-after-extensive-scientific-review",
    publisher: "U.S. Food and Drug Administration",
  },
  {
    label: "Vaping devices (electronic cigarettes) DrugFacts",
    href: "https://nida.nih.gov/publications/drugfacts/vaping-devices-electronic-cigarettes",
    publisher: "National Institute on Drug Abuse",
  },
  {
    label: "Vaping to quit smoking",
    href: "https://www.nhs.uk/better-health/quit-smoking/vaping-to-quit-smoking/",
    publisher: "NHS",
  },
  {
    label: "How does tobacco deliver its effects? (Tobacco, nicotine, and e-cigarettes research report)",
    href: "https://nida.nih.gov/publications/research-reports/tobacco-nicotine-e-cigarettes/how-does-tobacco-deliver-its-effects",
    publisher: "National Institute on Drug Abuse",
  },
];

const faqItems = [
  {
    question: "Is Zyn better than vaping?",
    answer:
      "Neither is a clear winner. Zyn has no aerosol to breathe in, and vapes do put chemicals deep into the lungs (CDC). But pouches have their own problems, including strong nicotine addiction and unknown long-term effects. Both are addictive, and no health body says either one is safe.",
  },
  {
    question: "Are nicotine pouches better than vaping?",
    answer:
      "It depends on which risk you mean. Pouches skip the lungs, so they avoid vape aerosol and vaping lung injury. Some countries, like the UK, have an official position on using vapes to quit smoking, and none do for pouches in the sources we use. For someone who does not use nicotine, neither is a good idea.",
  },
  {
    question: "Is Zyn or vaping more addictive?",
    answer:
      "That has not been established. The CDC calls nicotine in pouches a highly addictive chemical, and NIDA calls nicotine from vaping a highly addictive drug. Either can cause dependence. How hard it is to stop depends on how much you use and how often.",
  },
  {
    question: "Can Zyn or vaping help you quit smoking?",
    answer:
      "In the US, no nicotine pouch and no e-cigarette is approved by the FDA as a quit-smoking aid. The CDC says e-cigarettes may help adults who smoke only if they switch completely. In the UK, the NHS says vaping can help people quit smoking, but no vape is licensed as a stop-smoking medicine there. Approved options like patches, gum and lozenges come first in US guidance.",
  },
  {
    question: "Is Zyn safer than vaping for your lungs?",
    answer:
      "Zyn is not inhaled, so it does not put aerosol into your lungs. The FDA says vapes can deliver harmful chemicals to the lungs, and a 2019 outbreak of lung injury (EVALI) was strongly linked to vitamin E acetate in some vaping products. Pouches have not been linked to that kind of injury in the sources we use, but long-term effects are still unknown.",
  },
  {
    question: "How do I quit Zyn or vaping?",
    answer:
      "Pick a quit date, plan for your top triggers, and tell one person. Withdrawal is strongest in the first days and then eases. If you want medication, ask a clinician about nicotine replacement. Our guides on quitting Zyn and quitting vaping walk through each step.",
  },
];

const comparison: Array<{ label: string; zyn: ReactNode; vape: ReactNode }> = [
  {
    label: "How nicotine gets in",
    zyn: "Through the gums and lining of the mouth (CDC).",
    vape: "Inhaled as aerosol and absorbed from the lungs into the blood (NIDA).",
  },
  {
    label: "Aerosol in your lungs",
    zyn: "None. Nothing is inhaled.",
    vape: "Yes. Harmful chemicals and particles are inhaled deep into the lungs (CDC).",
  },
  {
    label: "Compared with cigarette smoke",
    zyn: "The FDA found substantially lower levels of harmful constituents than cigarettes when it authorized ZYN.",
    vape: "Fewer harmful chemicals than the 7,000 in cigarette smoke, but not harmless (CDC).",
  },
  {
    label: "Addiction",
    zyn: "Nicotine is a highly addictive chemical (CDC).",
    vape: "Nicotine is a highly addictive drug (NIDA).",
  },
  {
    label: "Known lung injury",
    zyn: "Not covered in the CDC pouch page.",
    vape: "2019 EVALI outbreak, strongly linked to vitamin E acetate (FDA).",
  },
  {
    label: "Quit-smoking aid in the US",
    zyn: "Not FDA approved as a quit aid (CDC).",
    vape: "No e-cigarette is FDA approved as a quit aid (CDC).",
  },
  {
    label: "Long-term evidence",
    zyn: "Limited. Long-term effects of pouches are not yet known.",
    vape: "Still limited. NIDA says there is no conclusive evidence on long-term quitting.",
  },
];

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-24 rounded-2xl border border-teal-200 bg-white p-6 shadow-sm"
    >
      <h2 className="text-xl font-semibold text-teal-950">{title}</h2>
      {children}
    </section>
  );
}

function P({ children }: { children: ReactNode }) {
  return <p className="mt-3 text-sm leading-7 text-teal-900/90">{children}</p>;
}

function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mt-4 space-y-2 text-sm leading-7 text-teal-900/90">
      {items.map((item, i) => (
        <li key={i} className="flex gap-2">
          <span aria-hidden className="mt-1 text-teal-600">•</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ZynVsVapingPage() {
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

  return (
    <div className="flex flex-col gap-10">
      <JsonLd data={articleJsonLd} />

      <Breadcrumbs
        items={[
          { name: "Quit Zyn", path: "/quit-zyn" },
          { name: "Zyn vs vaping", path: PATH },
        ]}
      />

      <ArticleHeader
        kicker="Nicotine pouches and vaping"
        title="Zyn vs vaping: nicotine, risks and quitting"
        datePublished={PUBLISHED}
        dateModified={MODIFIED}
        campaign={CAMPAIGN}
        actions={
          <ButtonLink href="/quit-vaping" variant="secondary">
            Quit vaping guide →
          </ButtonLink>
        }
      >
        <p>
          <strong className="font-semibold text-ink">Updated December 2026.</strong> Zyn and
          vapes both deliver addictive nicotine. One goes in your mouth and the other in your
          lungs. Here is how they compare, and what to do if you want out.
        </p>
      </ArticleHeader>

      <TableOfContents
        items={[
          { id: "quick-answer", label: "Quick answer" },
          { id: "comparison", label: "Zyn vs vaping at a glance" },
          { id: "delivery", label: "How each delivers nicotine" },
          { id: "health", label: "Health risks compared" },
          { id: "addiction", label: "Which is more addictive" },
          { id: "quitting", label: "Can either help you quit smoking?" },
          { id: "how-to-quit", label: "How to quit either one" },
          { id: "faq", label: "Frequently asked questions" },
          { id: "sources", label: "Sources" },
        ]}
      />

      <section id="quick-answer" className="scroll-mt-24">
        <QuickAnswerBox
          answer="Zyn vs vaping: neither is safe, and neither is clearly better. Zyn is not inhaled, so it avoids vape aerosol in your lungs. Vapes put nicotine and other chemicals deep into the lungs. Both deliver highly addictive nicotine, and long-term effects of both are still being studied. If you want to quit, the lowest-risk path is to stop nicotine altogether."
          facts={[
            "Pouches deliver nicotine through the mouth. Vapes deliver it through the lungs.",
            "The CDC and NIDA both call nicotine highly addictive.",
            "In the US, neither a nicotine pouch nor an e-cigarette is FDA approved to help you quit smoking.",
            "Lower risk than cigarettes is not the same as no risk.",
          ]}
        />
      </section>

      <Section id="comparison" title="Zyn vs vaping at a glance">
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <caption className="sr-only">Comparison of Zyn nicotine pouches and vaping</caption>
            <thead>
              <tr className="border-b border-line text-ink">
                <th scope="col" className="py-2 pr-4 font-semibold">
                  &nbsp;
                </th>
                <th scope="col" className="py-2 pr-4 font-semibold">
                  Zyn pouch
                </th>
                <th scope="col" className="py-2 font-semibold">
                  Vape
                </th>
              </tr>
            </thead>
            <tbody className="align-top text-ink-muted">
              {comparison.map((row) => (
                <tr key={row.label} className="border-b border-line last:border-0">
                  <th scope="row" className="py-3 pr-4 font-medium text-ink">
                    {row.label}
                  </th>
                  <td className="py-3 pr-4 leading-6">{row.zyn}</td>
                  <td className="py-3 leading-6">{row.vape}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <P>
          Want to see how much nicotine you take in from pouches? Try the{" "}
          <Link className={LINK} href="/tools/nicotine-pouch-calculator">
            nicotine pouch calculator
          </Link>
          .
        </P>
      </Section>

      <Section id="delivery" title="How Zyn and vapes deliver nicotine">
        <P>
          A pouch sits between your lip and gum. Nicotine is absorbed through the gums and the
          lining of your mouth (CDC). Nothing is burned and nothing is breathed in.
        </P>
        <P>
          A vape heats a liquid into an aerosol that you inhale. Nicotine is absorbed from the
          lungs into the bloodstream and raises blood pressure and heart rate (NIDA).
        </P>
        <P>
          We do not compare milligrams between the two. Pouch labels and vape liquids measure
          different things, and no source we use gives a fair conversion. Look at how often you
          reach for it, not just the number on the package.
        </P>
      </Section>

      <Section id="health" title="Zyn vs vaping: health risks compared">
        <Bullets
          items={[
            "Lungs: the CDC says vape aerosol can carry cancer-causing chemicals and tiny particles deep into the lungs. Zyn is not inhaled.",
            "Lung injury: the FDA lists a 2019 outbreak of vaping lung injury (EVALI) and says vitamin E acetate was strongly linked to it. NIDA reports dozens of deaths.",
            "Compared with smoking: the CDC says vape aerosol has fewer harmful chemicals than the 7,000 in cigarette smoke. When the FDA authorized ZYN, it found substantially lower levels of harmful constituents than in cigarettes.",
            "Children and teens: the CDC says brain development continues until about age 25, and nicotine can harm it. Over 80% of e-cigarette poison-control calls are about children under 5.",
            "Unknowns: long-term effects of both products are still not well known.",
          ]}
        />
        <P>
          For more on pouch effects, see{" "}
          <Link className={LINK} href="/are-zyns-bad-for-you">
            are Zyns bad for you?
          </Link>{" "}
          and{" "}
          <Link className={LINK} href="/nicotine-pouch-side-effects">
            nicotine pouch side effects
          </Link>
          . For vape effects, see{" "}
          <Link className={LINK} href="/popcorn-lung-vaping">
            popcorn lung and vaping
          </Link>
          .
        </P>
      </Section>

      <InlineAppCta campaign={CAMPAIGN}>
        Trying to stop Zyn, vaping or both? Blou gives you SOS help when a craving hits, lung
        checks, and every milestone on one visual timeline.
      </InlineAppCta>

      <Section id="addiction" title="Which is more addictive, Zyn or vaping?">
        <P>
          Nobody has shown that one is clearly more addictive. The CDC calls nicotine in pouches a
          highly addictive chemical, and NIDA calls nicotine from vaping a highly addictive drug.
        </P>
        <P>
          What matters in daily life is how often you use it. Both can lead to strong cravings and
          withdrawal when you stop, and how often you use matters more than which one you pick. Our{" "}
          <Link className={LINK} href="/vape-addiction">
            vape addiction guide
          </Link>{" "}
          and{" "}
          <Link className={LINK} href="/zyn-withdrawal">
            Zyn withdrawal guide
          </Link>{" "}
          show what to expect.
        </P>
      </Section>

      <Section id="quitting" title="Can Zyn or vaping help you quit smoking?">
        <P>
          This depends on where you live, and public-health bodies do not fully agree.
        </P>
        <Bullets
          items={[
            "United States: the CDC and FDA say no nicotine pouch and no e-cigarette is approved as a quit-smoking aid. The CDC says e-cigarettes may help adults who smoke only if they switch completely. Using both cigarettes and vapes is not an effective way to protect your health.",
            "United Kingdom: the NHS says vaping is less harmful than smoking and can help people quit, but it also says vaping is not risk-free and no vape is licensed as a stop-smoking medicine there.",
            "If you do not smoke, none of these products is a good idea.",
          ]}
        />
        <P>
          If you smoke and want help, ask a clinician about nicotine replacement and read our{" "}
          <Link className={LINK} href="/how-to-quit-smoking">
            quit smoking plan
          </Link>
          . If you already switched to a vape, see{" "}
          <Link className={LINK} href="/nrt-for-vaping">
            nicotine replacement for vaping
          </Link>
          .
        </P>
      </Section>

      <Section id="how-to-quit" title="How to quit Zyn or vaping">
        <Bullets
          items={[
            "Pick a quit date in the next one to two weeks.",
            "Name your top three triggers, like coffee, stress or driving, and plan one swap for each.",
            "Tell one person and save a quitline number in your phone.",
            "Expect cravings to come in waves. If you slip, restart the same day.",
          ]}
        />
        <P>
          Step-by-step help is in{" "}
          <Link className={LINK} href="/quit-zyn">
            how to quit Zyn
          </Link>{" "}
          and{" "}
          <Link className={LINK} href="/quit-vaping">
            how to quit vaping
          </Link>
          . If you are comparing Zyn with smoking instead, read{" "}
          <Link className={LINK} href="/zyn-vs-cigarettes">
            Zyn vs cigarettes
          </Link>
          .
        </P>
      </Section>

      <section id="faq" className="scroll-mt-24">
        <FaqSection items={faqItems} />
      </section>

      <EndAppCta
        campaign={CAMPAIGN}
        title="Quit Zyn, vaping, or both"
        description="Blou supports quitting vaping and nicotine pouches like Zyn. See your recovery on one timeline, with SOS help ready for cravings."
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
          This page is educational and is not medical advice. Sources were checked on December 23,
          2026. If you have a health condition, are pregnant, or take medication, talk to a
          clinician about your nicotine use.
        </p>
      </section>

      <div className="flex flex-wrap items-center gap-3">
        <ButtonLink href="/quit-zyn" variant="secondary">
          How to quit Zyn →
        </ButtonLink>
        <ButtonLink href="/quit-vaping" variant="secondary">
          How to quit vaping →
        </ButtonLink>
        <ButtonLink href="/zyn-vs-cigarettes" variant="secondary">
          Zyn vs cigarettes →
        </ButtonLink>
      </div>
    </div>
  );
}
