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

const PUBLISHED = "2026-12-11";
const MODIFIED = "2026-12-11";
const CAMPAIGN = "article_vape-cough";
const PATH = "/vape-cough";

const TITLE = "Vape Cough: Causes, What Helps, When to Worry";
const DESCRIPTION =
  "Vape cough explained: why vaping can make you cough, what helps, the warning signs that need a doctor, and what to expect if you quit vaping.";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  type: "article",
  publishedTime: PUBLISHED,
  modifiedTime: MODIFIED,
  keywords: ["vape cough", "vaping cough", "why do I cough when I vape", "cough from vaping"],
});

const LINK =
  "font-medium text-teal-800 underline decoration-teal-300 underline-offset-2 hover:text-teal-950";

type Source = { label: string; href: string; publisher: string };

const SOURCES: Source[] = [
  {
    label: "Vaping to quit smoking",
    href: "https://www.nhs.uk/better-health/quit-smoking/vaping-to-quit-smoking/",
    publisher: "NHS Better Health",
  },
  {
    label: "Cough",
    href: "https://www.nhs.uk/conditions/cough/",
    publisher: "NHS",
  },
  {
    label: "The impact of e-cigarettes on the lung",
    href: "https://www.lung.org/quit-smoking/e-cigarettes-vaping/impact-of-e-cigarettes-on-lung",
    publisher: "American Lung Association",
  },
  {
    label: "Coughing up blood (Medical Encyclopedia)",
    href: "https://medlineplus.gov/ency/article/003073.htm",
    publisher: "MedlinePlus, U.S. National Library of Medicine",
  },
];

const faqItems = [
  {
    question: "Is a vape cough normal?",
    answer:
      "It is common. The NHS lists coughing, dry mouth and throat, mouth and throat irritation, and shortness of breath as common side effects of vaping. Common is not the same as harmless, though. A cough that lasts more than 3 weeks should be checked by a doctor.",
  },
  {
    question: "Why do I cough when I vape?",
    answer:
      "Vape aerosol is not just water vapor. The American Lung Association says e-cigarettes produce chemicals such as acetaldehyde, acrolein and formaldehyde, and the National Academies report it cites found moderate evidence that young people who vape are more likely to have cough and wheezing. The NHS also lists throat irritation and a dry throat as common side effects.",
  },
  {
    question: "Does a vape cough mean I have popcorn lung?",
    answer:
      "Not on its own. Popcorn lung is a rare condition and a cough has many causes. If your cough will not go away or you are short of breath, see a doctor. We cover what is known in our guide to popcorn lung and vaping.",
  },
  {
    question: "When should I see a doctor about a cough from vaping?",
    answer:
      "See a GP if you have had a cough for more than 3 weeks, you are losing weight for no reason, or you keep getting chest infections. Get urgent help if you cough up blood, find it hard to breathe, or have chest pain (NHS). MedlinePlus says to contact a provider any time you cough up blood.",
  },
  {
    question: "Will my cough go away if I quit vaping?",
    answer:
      "Stopping removes the thing that is irritating your airways, so many people hope it eases. We could not find a reliable figure for how long that takes, and it varies from person to person. If a cough lasts more than 3 weeks, get it checked whether you have stopped or not.",
  },
  {
    question: "Is vaping safer than smoking for my cough?",
    answer:
      "The NHS says vaping is less harmful than smoking but not risk-free, and that the healthiest option is not to smoke or vape. The American Lung Association notes that the FDA has not found any e-cigarette safe and effective for helping people quit tobacco. If you want to quit, a doctor or quitline can go over proven options with you.",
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

export default function VapeCoughPage() {
  const articleJsonLd = buildArticleJsonLd({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    datePublished: PUBLISHED,
    dateModified: MODIFIED,
    author: { name: AUTHOR.name, url: AUTHOR.url },
    reviewer: { name: MEDICAL_REVIEWER.name, url: MEDICAL_REVIEWER.url },
    isMedical: true,
    about: { "@type": "MedicalCondition", name: "Cough" },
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
          { name: "Vape cough", path: PATH },
        ]}
      />

      <ArticleHeader
        kicker="Vaping and your lungs"
        title="Vape cough: why it happens and what to do"
        datePublished={PUBLISHED}
        dateModified={MODIFIED}
        campaign={CAMPAIGN}
        actions={
          <ButtonLink href="/vape-withdrawal-symptoms" variant="secondary">
            Vape withdrawal symptoms →
          </ButtonLink>
        }
      >
        <p>
          <strong className="font-semibold text-ink">Updated December 2026.</strong> If you vape
          and cough, you are not alone. Here is why it happens, which signs need a doctor, and
          what you can do about it.
        </p>
      </ArticleHeader>

      <TableOfContents
        items={[
          { id: "quick-answer", label: "Quick answer" },
          { id: "what-is-it", label: "What is a vape cough?" },
          { id: "why", label: "Why vaping makes you cough" },
          { id: "when-to-see-a-doctor", label: "When to see a doctor" },
          { id: "what-helps", label: "What helps" },
          { id: "after-quitting", label: "After you quit vaping" },
          { id: "compare", label: "Vape cough and other coughs" },
          { id: "faq", label: "Frequently asked questions" },
          { id: "sources", label: "Sources" },
        ]}
      />

      <section id="quick-answer" className="scroll-mt-24">
        <QuickAnswerBox
          answer="A vape cough is a cough that comes from vaping. Vape aerosol can irritate your throat and airways, and the NHS lists coughing as a common side effect of vaping. It is usually not an emergency, but see a GP if it lasts more than 3 weeks, and get help right away if you cough up blood, find it hard to breathe, or have chest pain. Stopping vaping removes the cause."
          facts={[
            "The NHS lists coughing, dry mouth and throat, and shortness of breath as common vaping side effects.",
            "A cough that lasts more than 3 weeks should be checked by a GP (NHS).",
            "Coughing up blood always needs a call to a clinician (MedlinePlus).",
          ]}
        />
      </section>

      <Section id="what-is-it" title="What is a vape cough?">
        <P>
          &quot;Vape cough&quot; is not a medical diagnosis. It is the everyday name for a cough
          that shows up or gets worse when you vape. For some people it hits right after a hit. For
          others it is a dry, tickly cough that hangs around through the day.
        </P>
        <P>
          The NHS lists these as common side effects of vaping:
        </P>
        <Bullets
          items={[
            "Coughing",
            "Dry mouth and throat",
            "Mouth and throat irritation",
            "Shortness of breath",
            "Headaches",
          ]}
        />
      </Section>

      <InlineAppCta campaign={CAMPAIGN}>
        Thinking about stopping? Blou is an iPhone app with a visual timeline, lung checks and SOS
        craving help for the hard moments. {PRICING_SHORT}.
      </InlineAppCta>

      <Section id="why" title="Why does vaping make you cough?">
        <P>
          Vape aerosol is not harmless water vapor. The American Lung Association says
          e-cigarettes produce chemicals including acetaldehyde, acrolein and formaldehyde, and
          that these can harm the lungs. It also cites a National Academies review that found
          moderate evidence that young people who vape are more likely to have cough and wheezing.
        </P>
        <P>
          The NHS lists a dry throat and throat irritation among the common side effects, which
          can set off a cough on their own. We have not found a source that explains exactly which
          ingredient causes a cough in which person, so we will not guess.
        </P>
        <P>
          The NHS says vaping is less harmful than smoking, but not risk-free. It also says the
          long-term effects are not known yet.
        </P>
      </Section>

      <Section id="when-to-see-a-doctor" title="Is a vape cough dangerous? When to see a doctor" tone="amber">
        <P>These lists come from the NHS cough guidance.</P>
        <P>
          <strong>See a GP if:</strong>
        </P>
        <Bullets
          items={[
            "You have had a cough for more than 3 weeks",
            "You are losing weight for no reason",
            "You keep getting chest infections",
          ]}
        />
        <P>
          <strong>Get urgent help (NHS 111 in the UK, or emergency care) if:</strong>
        </P>
        <Bullets
          items={[
            "You are coughing up blood",
            "You find it hard to breathe",
            "You have chest pain",
          ]}
        />
        <P>
          In the US, call your doctor or urgent care, or call 911 for severe trouble breathing or
          chest pain. MedlinePlus says to contact your provider any time you cough up blood, even
          with no other symptoms.
        </P>
      </Section>

      <Section id="what-helps" title="What can help a vape cough?">
        <P>
          The NHS says side effects from vaping are usually easy to manage, and that making small
          changes to your vape products or how you vape should help. It suggests getting advice
          from a stop smoking adviser or a specialist vape retailer.
        </P>
        <P>
          The only thing that takes away the cause is to stop vaping. The NHS says the healthiest
          option is not to smoke or vape, and that if you vape to quit smoking, you should aim to
          stop vaping eventually too. We do not recommend vaping as a way to quit. The American
          Lung Association notes the FDA has not found any e-cigarette safe and effective for
          helping people quit tobacco.
        </P>
        <P>
          If you vape and smoke, the cough can come from both. Our guide to{" "}
          <Link href="/vaping-and-smoking-together" className={LINK}>
            vaping and smoking together
          </Link>{" "}
          covers how to plan quitting both. If you want help stopping vaping, see{" "}
          <Link href="/quit-vaping" className={LINK}>
            how to quit vaping
          </Link>
          .
        </P>
        <P>
          Blou is not a medical device and does not treat a cough. It can help with the quitting
          part: SOS craving help when an urge hits, lung checks, and a timeline that shows each
          vape-free day adding up.
        </P>
      </Section>

      <Section id="after-quitting" title="Will a vape cough go away if you quit?">
        <P>
          Stopping takes away what is irritating your throat and airways. We could not find a
          reliable figure for how long a cough takes to settle, and it varies from person to
          person. Quitting can also bring withdrawal symptoms of its own, which are covered in{" "}
          <Link href="/vape-withdrawal-symptoms" className={LINK}>
            vape withdrawal symptoms
          </Link>
          . For what usually happens week by week, see the{" "}
          <Link href="/quit-vaping-timeline" className={LINK}>
            quit vaping timeline
          </Link>
          .
        </P>
        <P>
          If a cough lasts more than 3 weeks, get it checked whether you have stopped or not.
        </P>
      </Section>

      <Section id="compare" title="Vape cough, smoker's cough and popcorn lung">
        <P>
          A cough has many causes. The NHS says most coughs come from a cold or flu. A few pointers
          if you are comparing:
        </P>
        <Bullets
          items={[
            <>
              <Link href="/smokers-cough" className={LINK}>
                Smoker&apos;s cough
              </Link>{" "}
              is the name for a cough linked to smoking cigarettes.
            </>,
            <>
              <Link href="/popcorn-lung-vaping" className={LINK}>
                Popcorn lung
              </Link>{" "}
              is a rare lung disease. A cough alone does not mean you have it.
            </>,
            <>
              <Link href="/guides/cough" className={LINK}>
                Cough after quitting smoking
              </Link>{" "}
              has its own guide if you have already stopped.
            </>,
          ]}
        />
        <P>
          Only a doctor can tell you what is causing your cough. If it will not go away, book a
          visit.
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
          This page is educational and is not medical advice. If you have a cough that worries
          you, talk to a clinician. Reviewed against public NHS, American Lung Association and
          MedlinePlus guidance.
        </p>
      </section>

      <div className="flex flex-wrap items-center gap-3">
        <ButtonLink href="/vape-withdrawal-symptoms" variant="secondary">
          Vape withdrawal symptoms →
        </ButtonLink>
        <ButtonLink href="/quit-vaping-timeline" variant="secondary">
          Quit vaping timeline →
        </ButtonLink>
        <ButtonLink href="/quit-smoking-app-for-iphone" variant="secondary">
          Quit smoking app for iPhone →
        </ButtonLink>
      </div>
    </div>
  );
}
