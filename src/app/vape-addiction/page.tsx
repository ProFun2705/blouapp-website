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
import { AUTHOR, MEDICAL_REVIEWER, PRICING_SHORT } from "@/lib/site";

const PUBLISHED = "2026-12-18";
const MODIFIED = "2026-12-18";
const CAMPAIGN = "article_vape-addiction";
const PATH = "/vape-addiction";

const TITLE = "Vape Addiction: Signs, Causes, and What to Do";
const DESCRIPTION =
  "Vape addiction is nicotine dependence. Learn the signs, why vapes are easy to overuse, a quick self-check, and what to do next if you want to stop.";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  type: "article",
  publishedTime: PUBLISHED,
  modifiedTime: MODIFIED,
  keywords: [
    "vape addiction",
    "vaping addiction",
    "signs of vape addiction",
    "am I addicted to vaping",
    "how addictive is vaping",
  ],
});

const LINK =
  "font-medium text-teal-800 underline decoration-teal-300 underline-offset-2 hover:text-teal-950";

type Source = { label: string; href: string; publisher: string };

const SOURCES: Source[] = [
  {
    label: "Health effects of vaping",
    href: "https://www.cdc.gov/tobacco/e-cigarettes/health-effects.html",
    publisher: "CDC",
  },
  {
    label: "About e-cigarettes (vapes)",
    href: "https://www.cdc.gov/tobacco/e-cigarettes/index.html",
    publisher: "CDC",
  },
  {
    label: "Vaping devices (electronic cigarettes) DrugFacts",
    href: "https://nida.nih.gov/publications/drugfacts/vaping-devices-electronic-cigarettes",
    publisher: "National Institute on Drug Abuse (NIDA)",
  },
  {
    label: "Vaping to quit smoking",
    href: "https://www.nhs.uk/better-health/quit-smoking/vaping-to-quit-smoking/",
    publisher: "NHS Better Health",
  },
  {
    label: "E-cigarettes: facts, stats and regulations",
    href: "https://truthinitiative.org/research-resources/emerging-tobacco-products/e-cigarettes-facts-stats-and-regulations",
    publisher: "Truth Initiative",
  },
];

const faqItems = [
  {
    question: "Can you get addicted to vaping?",
    answer:
      "Yes. Most e-cigarettes contain nicotine, and the CDC says nicotine is highly addictive and is the main addictive substance in e-cigarettes. With repeated use, your brain gets used to having nicotine.",
  },
  {
    question: "What are the signs of vape addiction?",
    answer:
      "The CDC lists craving nicotine, being unable to stop using it, and building a tolerance (needing more to feel the same). Irritability, trouble sleeping and trouble concentrating when you go without are common withdrawal signs.",
  },
  {
    question: "How do I know if I am addicted to vaping?",
    answer:
      "Ask yourself if you crave it, if you have tried to cut back and could not, and if you need more than you used to. Yes to any of these points to dependence. This is not a medical test, so talk to a doctor or pharmacist if you are unsure.",
  },
  {
    question: "Is vaping as addictive as smoking?",
    answer:
      "Nicotine is the addictive substance in both. NIDA says nicotine is highly addictive in any form. We could not find a reliable source that ranks vaping against cigarettes for addiction, so we will not claim one is worse.",
  },
  {
    question: "Does vape addiction go away?",
    answer:
      "Dependence can be treated. The CDC says nicotine withdrawal symptoms such as irritability, sleep trouble and cravings fade over time. Many people need a plan and a few tries.",
  },
  {
    question: "Is it hard to quit vaping?",
    answer:
      "It can be, because your brain is used to nicotine. A plan helps. Pick a date, learn your triggers, tell someone, and ask a doctor or pharmacist about proven quit medicines. See our guide to how to quit vaping.",
  },
  {
    question: "Should I use a vape to quit smoking?",
    answer:
      "The NHS says vaping is not risk-free and that the healthiest option is to stop both smoking and vaping. The CDC says no e-cigarette has been approved by the FDA as a smoking cessation aid. Talk to a doctor about proven options.",
  },
];

function Section({
  id,
  title,
  children,
  tone = "default",
}: {
  id: string;
  title: string;
  children: ReactNode;
  tone?: "default" | "amber";
}) {
  const toneClass =
    tone === "amber"
      ? "border-amber-200/80 bg-amber-50/90"
      : "border-teal-200 bg-white";
  return (
    <section id={id} className={`scroll-mt-24 rounded-2xl border p-6 shadow-sm ${toneClass}`}>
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

const SIGNS: { sign: string; looks: string; why: string }[] = [
  {
    sign: "Cravings",
    looks: "You think about vaping and feel pulled to do it.",
    why: "Your brain has learned to expect nicotine (CDC).",
  },
  {
    sign: "Can't stop",
    looks: "You tried to cut back or quit and went back to it.",
    why: "The CDC lists being unable to stop as a sign of addiction.",
  },
  {
    sign: "Tolerance",
    looks: "You need more puffs, or stronger nicotine, to feel the same.",
    why: "The CDC calls this developing a tolerance.",
  },
  {
    sign: "Withdrawal",
    looks: "You feel irritable, restless or foggy, or sleep badly, when you go without.",
    why: "The CDC lists irritability, sleep trouble, trouble concentrating and hunger.",
  },
];

export default function VapeAddictionPage() {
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
          { name: "Guides", path: "/guides" },
          { name: "Vape addiction", path: PATH },
        ]}
      />

      <ArticleHeader
        kicker="Vaping and nicotine"
        title="Vape addiction: signs, causes, and what to do next"
        datePublished={PUBLISHED}
        dateModified={MODIFIED}
        campaign={CAMPAIGN}
        actions={
          <ButtonLink href="/quit-vaping" variant="secondary">
            How to quit vaping →
          </ButtonLink>
        }
      >
        <p>
          <strong className="font-semibold text-ink">Updated December 2026.</strong> If you wonder
          whether you are hooked on vaping, you are asking the right question. Here are the signs,
          why it happens, and what to do next.
        </p>
      </ArticleHeader>

      <TableOfContents
        items={[
          { id: "quick-answer", label: "Quick answer" },
          { id: "signs", label: "Signs of vape addiction" },
          { id: "why", label: "Why vapes are easy to overuse" },
          { id: "strength", label: "Nicotine strength" },
          { id: "self-check", label: "A quick self-check" },
          { id: "next-steps", label: "What to do next" },
          { id: "slip", label: "If you slip" },
          { id: "help", label: "When to get help" },
          { id: "faq", label: "Frequently asked questions" },
          { id: "sources", label: "Sources" },
        ]}
      />

      <section id="quick-answer" className="scroll-mt-24">
        <QuickAnswerBox
          answer="Vape addiction is nicotine dependence. Most vapes contain nicotine, and the CDC says it is highly addictive. Signs include cravings, being unable to cut back, needing more to feel the same, and feeling irritable or restless when you go without. It is common and it is treatable. A plan and some support make it much easier to stop."
          facts={[
            "Nicotine is the main addictive substance in e-cigarettes (CDC).",
            "Signs of nicotine addiction: cravings, being unable to stop, and tolerance (CDC).",
            "Withdrawal symptoms fade over time (CDC).",
          ]}
        />
      </section>

      <Section id="signs" title="What are the signs of vape addiction?">
        <P>
          The CDC says signs of nicotine addiction include craving nicotine, being unable to stop
          using it, and developing a tolerance, which means needing to use more to feel the same.
          Here is what that can look like day to day.
        </P>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm text-teal-900/90">
            <thead>
              <tr className="border-b border-teal-200 text-teal-950">
                <th className="py-2 pr-4 font-semibold">Sign</th>
                <th className="py-2 pr-4 font-semibold">What it looks like</th>
                <th className="py-2 font-semibold">Why it happens</th>
              </tr>
            </thead>
            <tbody>
              {SIGNS.map((row) => (
                <tr key={row.sign} className="border-b border-teal-100 align-top">
                  <td className="py-2 pr-4 font-medium">{row.sign}</td>
                  <td className="py-2 pr-4">{row.looks}</td>
                  <td className="py-2">{row.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <P>
          For what withdrawal feels like once you stop, see{" "}
          <Link href="/vape-withdrawal-symptoms" className={LINK}>
            vape withdrawal symptoms
          </Link>
          .
        </P>
      </Section>

      <Section id="why" title="Why are vapes so easy to overuse?">
        <P>
          NIDA says nicotine is absorbed quickly from the lungs into the bloodstream and raises
          dopamine in the brain&apos;s reward circuits. That good feeling can drive you to use
          again, even when you know the health risks.
        </P>
        <P>
          A vape also has no natural stopping point. A cigarette ends. A vape does not, so it is
          easy to take puff after puff through the day. Flavors play a part too. Truth Initiative
          reports that 87.6% of current youth e-cigarette users in 2024 used a flavored product.
        </P>
        <P>
          Over time, the CDC says, your brain gets used to having nicotine. That is when cravings
          and tolerance start to build.
        </P>
      </Section>

      <Section id="strength" title="Does nicotine strength matter?">
        <P>
          Yes, it can. The NHS says e-liquids come in different nicotine strengths. Strength
          varies a lot between products, and Truth Initiative reports that disposable
          e-cigarettes nearly tripled in nicotine strength from 2017 to 2022.
        </P>
        <P>
          We cannot tell you how many cigarettes a pod equals, because we have not found a
          reliable source for that. Check the nicotine strength on the label of your product, and
          notice how often you reach for it. The NHS says a specialist vape shop or a stop
          smoking service can advise on strength.
        </P>
      </Section>

      <InlineAppCta campaign={CAMPAIGN}>
        Ready to cut down or stop? Blou is an iPhone app with a visual timeline, lung checks and
        SOS craving help for the hard moments. {PRICING_SHORT}.
      </InlineAppCta>

      <Section id="self-check" title="Am I addicted to vaping? A quick self-check">
        <P>
          This is not a medical test. It is a way to notice patterns. Ask yourself:
        </P>
        <Bullets
          items={[
            "Do you feel cravings when you have not vaped for a while?",
            "Have you tried to cut back or quit and could not?",
            "Do you need more puffs, or a stronger product, than you used to?",
            "Do you feel irritable, restless or foggy when you go without?",
            "Do you vape to calm down, or at the same moments each day?",
          ]}
        />
        <P>
          If you said yes to even one or two, nicotine is likely playing a part. That is not a
          failure. It is how nicotine works. A doctor or pharmacist can talk through your options.
        </P>
      </Section>

      <Section id="next-steps" title="What to do next if you want to stop">
        <Bullets
          items={[
            "Pick a quit date, even if it is a few weeks away.",
            "Notice your triggers: stress, coffee, driving, friends who vape.",
            "Tell someone you trust, so you are not doing it alone.",
            <>
              Ask a doctor or pharmacist about proven quit medicines. Our guide to{" "}
              <Link href="/nrt-for-vaping" className={LINK}>
                nicotine replacement therapy for vaping
              </Link>{" "}
              explains the basics.
            </>,
            <>
              Plan for cravings. Our{" "}
              <Link href="/guides/cravings" className={LINK}>
                cravings guide
              </Link>{" "}
              has ideas for the first minutes of an urge.
            </>,
          ]}
        />
        <P>
          The full plan is in{" "}
          <Link href="/quit-vaping" className={LINK}>
            how to quit vaping
          </Link>
          . For what to expect week by week, see the{" "}
          <Link href="/quit-vaping-timeline" className={LINK}>
            quit vaping timeline
          </Link>
          . If you smoke as well, read{" "}
          <Link href="/vaping-and-smoking-together" className={LINK}>
            vaping and smoking together
          </Link>
          .
        </P>
        <P>
          The NHS says the healthiest option is to stop both smoking and vaping. The CDC notes
          that no e-cigarette has been approved by the FDA as a smoking cessation aid, so we do
          not recommend vaping as a way to quit.
        </P>
        <P>
          Blou is not a medical device and does not treat addiction. It can help with the quitting
          part: SOS craving help when an urge hits, lung checks, and a timeline that shows each
          vape-free day adding up. See the{" "}
          <Link href="/quit-smoking-app-for-iphone" className={LINK}>
            quit smoking app for iPhone
          </Link>
          .
        </P>
      </Section>

      <Section id="slip" title="What if you slip?">
        <P>
          A slip does not erase your progress. Many people need more than one try. Think about what
          set it off, adjust your plan, and start again today.
        </P>
      </Section>

      <Section id="help" title="When to get help" tone="amber">
        <P>
          Talk to a doctor or pharmacist if you cannot cut back, if withdrawal is hard, or if you
          take other medicines. Support helps. Truth Initiative runs a free, anonymous text program
          for ages 13 to 24 called This is Quitting. To join, text DITCHVAPE to 88709. A 2021
          randomized trial found it increased the odds of quitting among users aged 18 to 24 by
          nearly 40%.
        </P>
      </Section>

      <section id="faq" className="scroll-mt-24">
        <FaqSection items={faqItems} />
      </section>

      <EndAppCta
        campaign={CAMPAIGN}
        title="Ready to stop vaping? Start with a plan"
        description="Blou helps you quit vaping with SOS craving help, lung checks and a visual timeline. Free trial, then a subscription. Cancel anytime in the App Store."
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
          This page is educational and is not medical advice. Reviewed against public CDC, NIDA,
          NHS and Truth Initiative guidance.
        </p>
      </section>

      <div className="flex flex-wrap items-center gap-3">
        <ButtonLink href="/quit-vaping" variant="secondary">
          How to quit vaping →
        </ButtonLink>
        <ButtonLink href="/vape-withdrawal-symptoms" variant="secondary">
          Vape withdrawal symptoms →
        </ButtonLink>
        <ButtonLink href="/quit-vaping-timeline" variant="secondary">
          Quit vaping timeline →
        </ButtonLink>
      </div>
    </div>
  );
}
