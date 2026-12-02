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

const PUBLISHED = "2026-12-02";
const MODIFIED = "2026-12-02";
const CAMPAIGN = "article_popcorn-lung-vaping";
const PATH = "/popcorn-lung-vaping";

const TITLE = "Popcorn lung vaping: what is known and what is not";
const DESCRIPTION =
  "What popcorn lung is, the signs of popcorn lung, whether vaping causes it, and when to see a doctor. A sourced, plain answer for people who vape.";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  type: "article",
  publishedTime: PUBLISHED,
  modifiedTime: MODIFIED,
  keywords: [
    "popcorn lung vaping",
    "signs of popcorn lung",
    "will vaping cause popcorn lung",
    "how to know if you have popcorn lung",
    "what is popcorn lung from vaping",
  ],
});

const LINK =
  "font-medium text-teal-800 underline decoration-teal-300 underline-offset-2 hover:text-teal-950";

type Source = { label: string; href: string; publisher: string };

const SOURCES: Source[] = [
  {
    label: "Bronchiolitis Obliterans (Popcorn Lung)",
    href: "https://www.lung.org/lung-health-diseases/lung-disease-lookup/popcorn-lung/learn-about-popcorn-lung",
    publisher: "American Lung Association",
  },
  {
    label: "Bronchiolitis Obliterans Symptoms and Diagnosis",
    href: "https://www.lung.org/lung-health-diseases/lung-disease-lookup/popcorn-lung/symptoms-diagnosis",
    publisher: "American Lung Association",
  },
  {
    label: "Flavorings and Lung Disease",
    href: "https://www.cdc.gov/niosh/flavoring-related-lung-disease/about/index.html",
    publisher: "CDC, National Institute for Occupational Safety and Health",
  },
  {
    label: "Vaping myths and the facts",
    href: "https://www.nhs.uk/better-health/quit-smoking/ready-to-quit-smoking/vaping-to-quit-smoking/vaping-myths-and-the-facts/",
    publisher: "NHS Better Health",
  },
];

const faqItems = [
  {
    question: "What is popcorn lung?",
    answer:
      "Popcorn lung is the common name for bronchiolitis obliterans, a rare, long-term lung disease. Scar tissue narrows or blocks the smallest airways (bronchioles), so air has a harder time reaching the air sacs. The name comes from workers at a microwave popcorn plant who breathed in the flavoring chemical diacetyl (American Lung Association).",
  },
  {
    question: "What are the signs of popcorn lung?",
    answer:
      "The American Lung Association lists shortness of breath, a dry cough, wheezing, and tiredness as the most common signs. They usually build over weeks or months and often get worse with exercise. These signs also fit many other lung problems, so only a doctor can tell what is behind them.",
  },
  {
    question: "Will vaping cause popcorn lung?",
    answer:
      "Sources disagree on how to put it. The NHS says vaping does not cause popcorn lung and notes that diacetyl is banned in UK-regulated nicotine vapes. The American Lung Association says diacetyl is also found in some vaping products. No source we checked gives a number for how often vaping causes it, so the honest answer is that the risk is not well measured.",
  },
  {
    question: "How do I know if I have popcorn lung?",
    answer:
      "You cannot tell from symptoms alone. Doctors use a chest X-ray or CT scan and lung function tests, and sometimes a lung biopsy if the picture is still unclear (American Lung Association). If you vape and have a cough or breathlessness that does not go away, book a visit and tell the doctor that you vape.",
  },
  {
    question: "Is popcorn lung reversible?",
    answer:
      "NIOSH states that obliterative bronchiolitis cannot be cured. The American Lung Association says untreated it can lead to irreversible lung damage and respiratory failure. Treatment aims to manage symptoms and slow the disease, which is why early checks matter.",
  },
  {
    question: "Does stopping vaping help your lungs?",
    answer:
      "Stopping removes the aerosol you are breathing in several times a day, and it ends nicotine dependence. We do not have a sourced timeline for lung recovery after vaping, so we will not promise one. A clinician can check your lungs and help with a quit plan.",
  },
  {
    question: "Is it worth quitting vaping even if popcorn lung is rare?",
    answer:
      "Popcorn lung is only one concern, and you do not need a scare to have a good reason to stop. If you want to be done, a plan with support is easier than willpower alone.",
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

export default function PopcornLungVapingPage() {
  const articleJsonLd = buildArticleJsonLd({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    datePublished: PUBLISHED,
    dateModified: MODIFIED,
    author: { name: AUTHOR.name, url: AUTHOR.url },
    reviewer: { name: MEDICAL_REVIEWER.name, url: MEDICAL_REVIEWER.url },
    isMedical: true,
    about: { "@type": "MedicalCondition", name: "Bronchiolitis obliterans" },
    citation: SOURCES.map((s) => ({ name: s.label, url: s.href, publisher: s.publisher })),
  });
  const faqJsonLd = buildFaqJsonLd(faqItems);

  return (
    <div className="flex flex-col gap-10">
      <JsonLd data={articleJsonLd} />
      <JsonLd data={faqJsonLd} />

      <Breadcrumbs
        items={[
          { name: "Quit vaping", path: "/quit-vaping" },
          { name: "Popcorn lung and vaping", path: PATH },
        ]}
      />

      <ArticleHeader
        kicker="Vaping and your lungs"
        title="Popcorn lung vaping: what is known and what is not"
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
          <strong className="font-semibold text-ink">Updated December 2026.</strong> Popcorn lung vaping
          worries are common, and the disease is real but rare. Here is what it is, the signs of popcorn lung, what the
          NHS and the American Lung Association each say about vaping, and when to see a doctor.
        </p>
      </ArticleHeader>

      <TableOfContents
        items={[
          { id: "quick-answer", label: "Quick answer" },
          { id: "what-is-it", label: "What popcorn lung is" },
          { id: "signs", label: "Signs of popcorn lung" },
          { id: "vaping", label: "Does vaping cause it?" },
          { id: "see-a-doctor", label: "When to see a doctor" },
          { id: "next-steps", label: "If you want to stop vaping" },
          { id: "faq", label: "Frequently asked questions" },
          { id: "sources", label: "Sources" },
        ]}
      />

      <section id="quick-answer" className="scroll-mt-24">
        <QuickAnswerBox
          answer="Popcorn lung (bronchiolitis obliterans) is a rare disease that scars the smallest airways in your lungs. It was first linked to workers who breathed the flavoring chemical diacetyl. The NHS says vaping does not cause it, and notes diacetyl is banned in UK-regulated vapes. The American Lung Association says diacetyl is also found in some vaping products. The real risk from vaping is not well measured."
          facts={[
            "Common signs: shortness of breath, dry cough, wheezing, tiredness (American Lung Association).",
            "It cannot be cured, so a cough that will not go away is worth a doctor visit (NIOSH).",
            "Signs alone cannot confirm it. Doctors use imaging and lung function tests.",
          ]}
        />
      </section>

      <Section id="what-is-it" title="What popcorn lung is">
        <P>
          Popcorn lung is the everyday name for bronchiolitis obliterans. It is rare and it gets
          worse over time. After an injury to the small airways (bronchioles), the body repairs
          them with too much scar tissue. The scar tissue narrows or blocks the airways, so it is
          harder for oxygen to reach the air sacs (American Lung Association).
        </P>
        <P>
          The name comes from workers at a microwave popcorn plant who breathed in diacetyl, a
          butter flavoring. NIOSH, the CDC&apos;s workplace safety institute, links diacetyl and a
          substitute called 2,3-pentanedione to this disease in food and flavoring workers.
        </P>
        <P>
          Diacetyl is not the only cause. The American Lung Association also lists severe
          respiratory infections such as RSV, autoimmune diseases such as rheumatoid arthritis,
          and lung or bone marrow transplants.
        </P>
      </Section>

      <Section id="signs" title="Signs of popcorn lung">
        <P>The American Lung Association lists these as the most common signs:</P>
        <Bullets
          items={[
            "Shortness of breath, often the first sign",
            "A dry cough that does not go away",
            "Wheezing",
            "Tiredness",
          ]}
        />
        <P>
          They usually build over a few weeks or months and often flare up with exercise. Some
          people have no symptoms early on. In a CDC report on flavoring workers, symptoms mostly
          worsened slowly, but a few people became very ill quickly.
        </P>
        <P>
          <strong>Do these signs mean you have it?</strong> No. A cough and breathlessness are
          also common after smoking or vaping for other reasons, including nicotine withdrawal
          and a cold. Doctors use a chest X-ray or CT scan and lung function tests to find out,
          and sometimes a biopsy.
        </P>
      </Section>

      <InlineAppCta campaign={CAMPAIGN}>
        Thinking about stopping? Blou has SOS craving help for the hard moments and a visual
        timeline of every vape-free day.
      </InlineAppCta>

      <Section id="vaping" title="Will vaping cause popcorn lung?">
        <P>
          Two trusted sources describe this differently, and both are worth reading closely.
        </P>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[32rem] text-left text-sm">
            <caption className="sr-only">What each source says about vaping and popcorn lung</caption>
            <thead>
              <tr className="border-b border-line text-ink">
                <th scope="col" className="py-2 pr-4 font-semibold">Source</th>
                <th scope="col" className="py-2 font-semibold">What it says</th>
              </tr>
            </thead>
            <tbody className="align-top text-ink-muted">
              <tr className="border-b border-line">
                <th scope="row" className="py-3 pr-4 font-medium text-ink">NHS</th>
                <td className="py-3 leading-6">
                  Vaping does not cause popcorn lung. Diacetyl is in cigarette smoke, and it is
                  banned as an ingredient in UK-regulated nicotine vapes and e-liquids.
                </td>
              </tr>
              <tr className="border-b border-line">
                <th scope="row" className="py-3 pr-4 font-medium text-ink">American Lung Association</th>
                <td className="py-3 leading-6">
                  Diacetyl is also found in vaping products. Chemicals linked to the disease, such
                  as acetaldehyde and formaldehyde, are found in e-cigarette aerosol.
                </td>
              </tr>
              <tr>
                <th scope="row" className="py-3 pr-4 font-medium text-ink">NIOSH (CDC)</th>
                <td className="py-3 leading-6">
                  Documents the disease in workers who breathed flavoring chemicals. Its page does
                  not cover e-cigarettes.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <P>
          Put together: the disease is proven in people who breathe high levels of diacetyl at
          work. Whether vaping does the same is not settled, and rules differ by country. None of
          the sources we checked says how many vapers get it. That is a gap in the evidence, not
          proof that it is safe.
        </P>
        <P>
          Blou does not recommend e-cigarettes as a way to quit smoking. If you are weighing that
          choice, talk to a clinician or call a quitline.
        </P>
      </Section>

      <Section id="see-a-doctor" title="When to see a doctor" tone="amber">
        <P>Book a visit if you vape and notice any of these:</P>
        <Bullets
          items={[
            "A dry cough that lasts more than a few weeks",
            "Shortness of breath doing things that used to be easy",
            "Wheezing that is new",
            "Tiredness that does not fit your life",
          ]}
        />
        <P>
          Tell the doctor you vape and what you use. If you have severe trouble breathing, chest
          pain, or your lips look blue, get urgent medical care right away.
        </P>
      </Section>

      <Section id="next-steps" title="If you want to stop vaping">
        <P>
          Worrying about your lungs is a common reason people decide to quit. You do not need to
          wait for symptoms. These pages walk through it:
        </P>
        <Bullets
          items={[
            <>
              <Link className={LINK} href="/quit-vaping">How to quit vaping</Link> for a plan you
              can start today.
            </>,
            <>
              <Link className={LINK} href="/vape-withdrawal-symptoms">Vape withdrawal symptoms</Link>,
              so a cough or a bad mood does not catch you off guard.
            </>,
            <>
              <Link className={LINK} href="/quit-vaping-timeline">The quit vaping timeline</Link> for
              what the first weeks look like.
            </>,
            <>
              <Link className={LINK} href="/nrt-for-vaping">Nicotine replacement for vaping</Link> if
              you want to ask a pharmacist about options.
            </>,
            <>
              The <Link className={LINK} href="/tools/lung-recovery">lung recovery tool</Link> and
              the guide on{" "}
              <Link className={LINK} href="/can-lungs-heal-after-smoking">whether lungs can heal</Link>.
            </>,
          ]}
        />
      </Section>

      <section id="faq" className="scroll-mt-24">
        <FaqSection items={faqItems} />
      </section>

      <EndAppCta
        campaign={CAMPAIGN}
        title="Ready to be done with vaping?"
        description="Blou supports quitting vaping and smoking. SOS help is there for cravings, and every vape-free day adds to your timeline."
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
          This page is educational and is not medical advice. Blou is not a medical device and
          cannot diagnose lung disease. If you are worried about your breathing, talk to a
          clinician.
        </p>
      </section>

      <div className="flex flex-wrap items-center gap-3">
        <ButtonLink href="/quit-vaping" variant="secondary">
          ← How to quit vaping
        </ButtonLink>
        <ButtonLink href="/vape-withdrawal-symptoms" variant="secondary">
          Vape withdrawal symptoms →
        </ButtonLink>
      </div>
    </div>
  );
}
