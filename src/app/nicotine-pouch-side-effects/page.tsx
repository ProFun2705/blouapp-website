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

const PUBLISHED = "2026-12-07";
const MODIFIED = "2026-12-07";
const CAMPAIGN = "article_nicotine-pouch-side-effects";
const PATH = "/nicotine-pouch-side-effects";

const TITLE = "Nicotine pouches side effects: what to expect";
const DESCRIPTION =
  "Nicotine pouch and Zyn side effects: mouth irritation, nausea, headache, dizziness and a racing heart. See what is common, when to stop, and when to get help.";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  type: "article",
  publishedTime: PUBLISHED,
  modifiedTime: MODIFIED,
  keywords: [
    "nicotine pouches side effects",
    "nicotine pouch side effects",
    "zyn side effects",
    "zyn pouch side effects",
    "nicotine pouch gum irritation",
    "nicotine pouch nausea",
  ],
});

const LINK =
  "font-medium text-teal-800 underline decoration-teal-300 underline-offset-2 hover:text-teal-950";

type Source = { label: string; href: string; publisher: string };

const SOURCES: Source[] = [
  {
    label: "Nicotine pouches: smoke-free but not risk-free",
    href: "https://www.poison.org/articles/nicotine-pouches-smoke-free-but-not-risk-free",
    publisher: "America's Poison Centers",
  },
  {
    label:
      "Small pouches, but high nicotine doses: nicotine delivery and acute effects after use of tobacco-free nicotine pouches. Frontiers in Pharmacology, 2024",
    href: "https://www.frontiersin.org/journals/pharmacology/articles/10.3389/fphar.2024.1392027/full",
    publisher: "Frontiers in Pharmacology",
  },
  {
    label: "What is the impact of nicotine pouches on oral health: a systematic review. BMC Oral Health, 2024",
    href: "https://pubmed.ncbi.nlm.nih.gov/39097712/",
    publisher: "PubMed",
  },
  {
    label: "Nicotine pouches",
    href: "https://www.cdc.gov/tobacco/nicotine-pouches/index.html",
    publisher: "Centers for Disease Control and Prevention",
  },
  {
    label: "What is Zyn and what are oral nicotine pouches?",
    href: "https://truthinitiative.org/research-resources/emerging-tobacco-products/what-zyn-and-what-are-oral-nicotine-pouches",
    publisher: "Truth Initiative",
  },
  {
    label: "FDA authorizes marketing of 20 ZYN nicotine pouch products after extensive scientific review (January 16, 2025)",
    href: "https://www.fda.gov/news-events/press-announcements/fda-authorizes-marketing-20-zyn-nicotine-pouch-products-after-extensive-scientific-review",
    publisher: "U.S. Food and Drug Administration",
  },
];

const faqItems = [
  {
    question: "What are the side effects of nicotine pouches?",
    answer:
      "The most common ones are in the mouth: sore, red or peeling gums and lip where the pouch sits. Nicotine can also cause nausea, headache, dizziness and a faster heartbeat. America's Poison Centers lists nausea, vomiting, abdominal pain, headache and dizziness. Long-term effects are not yet known.",
  },
  {
    question: "What are the side effects of Zyn?",
    answer:
      "Zyn is a nicotine pouch, so it has the same kinds of side effects: mouth and gum irritation, nausea, headache, dizziness and a faster heart rate. In the US, Zyn comes in 3 mg and 6 mg strengths. Stop using it and talk to a clinician if irritation does not clear up or you feel unwell.",
  },
  {
    question: "Why do nicotine pouches make me feel sick?",
    answer:
      "Nausea is a known effect of nicotine. America's Poison Centers lists nausea, vomiting and abdominal pain among the effects of pouch use. Take the pouch out and rinse your mouth. If you feel dizzy or very unwell, stop using pouches and get help.",
  },
  {
    question: "Can nicotine pouches make your heart race?",
    answer:
      "Yes, they can raise your heart rate for a short time. In a 2024 study of 15 people who smoke, a 30 mg pouch raised heart rate by about 25 beats per minute and a 20 mg pouch by about 12. A 6 mg pouch caused only a slight rise. Long-term heart effects are not known. If you have a heart condition, talk to your clinician.",
  },
  {
    question: "How long should I leave a nicotine pouch in?",
    answer:
      "America's Poison Centers says not to leave a pouch in longer than 60 minutes. It says gum irritation and peeling come mostly from leaving a pouch in too long. The BMC Oral Health review found mouth changes seemed linked to how many pouches people used and for how long.",
  },
  {
    question: "When should I see a doctor about nicotine pouch side effects?",
    answer:
      "See a clinician or dentist if mouth soreness does not go away, or if you see a white patch or sore that does not heal. Call Poison Help at 1-800-222-1222 if you feel very unwell after using pouches or swallowed one. Get emergency care for confusion, fainting, a seizure or trouble breathing.",
  },
];

const sideEffectRows: Array<{ effect: string; what: string; source: string }> = [
  {
    effect: "Sore, red or peeling gums and lip",
    what: "The most common. Changes where the pouch sits ranged from slight wrinkling to white lesions.",
    source: "BMC Oral Health review; America's Poison Centers",
  },
  {
    effect: "Nausea, vomiting, stomach pain",
    what: "Listed among the effects of nicotine from pouches. Drooling can also happen.",
    source: "America's Poison Centers",
  },
  {
    effect: "Headache and dizziness",
    what: "Reported with pouch use. In a small study these were mild, rated 3 out of 10 or lower.",
    source: "America's Poison Centers; Frontiers in Pharmacology",
  },
  {
    effect: "Faster heartbeat",
    what: "Heart rate and blood pressure rise at first. The rise is bigger with stronger pouches.",
    source: "America's Poison Centers; Frontiers in Pharmacology",
  },
  {
    effect: "Dependence",
    what: "Nicotine is highly addictive, so using pouches can make it harder to stop.",
    source: "CDC",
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

export default function NicotinePouchSideEffectsPage() {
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
          { name: "Nicotine pouch side effects", path: PATH },
        ]}
      />

      <ArticleHeader
        kicker="Nicotine pouches"
        title="Nicotine pouches side effects: what's common and when to get help"
        datePublished={PUBLISHED}
        dateModified={MODIFIED}
        campaign={CAMPAIGN}
        actions={
          <ButtonLink href="/are-zyns-bad-for-you" variant="secondary">
            Are Zyns bad for you? →
          </ButtonLink>
        }
      >
        <p>
          <strong className="font-semibold text-ink">Updated December 2026.</strong> Feeling off
          after a pouch? Here is what the side effects are, what you can do about them, and the
          signs that mean you should get help.
        </p>
      </ArticleHeader>

      <TableOfContents
        items={[
          { id: "quick-answer", label: "Quick answer" },
          { id: "list", label: "Side effects at a glance" },
          { id: "mouth", label: "Mouth and gum irritation" },
          { id: "nausea", label: "Nausea, headache and dizziness" },
          { id: "heart", label: "Racing heart" },
          { id: "not-covered", label: "Hiccups, sleep and anxiety" },
          { id: "what-to-do", label: "What to do about side effects" },
          { id: "get-help", label: "When to get help" },
          { id: "faq", label: "Frequently asked questions" },
          { id: "sources", label: "Sources" },
        ]}
      />

      <section id="quick-answer" className="scroll-mt-24">
        <QuickAnswerBox
          answer="The most common nicotine pouch side effects are sore, red or peeling gums where the pouch sits. Nicotine can also cause nausea, headache, dizziness and a faster heartbeat. Stronger pouches and longer use make these more likely. Take the pouch out if you feel unwell, and get help for confusion, fainting or trouble breathing."
          facts={[
            "Mouth irritation is the most common effect, and it is linked to how many pouches you use and for how long (BMC Oral Health review).",
            "Do not leave a pouch in longer than 60 minutes (America's Poison Centers).",
            "Long-term effects of pouches are still unknown (Truth Initiative).",
          ]}
        />
      </section>

      <Section id="list" title="Nicotine pouch side effects at a glance">
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[34rem] text-left text-sm">
            <caption className="sr-only">Common nicotine pouch side effects and their sources</caption>
            <thead>
              <tr className="border-b border-line text-ink">
                <th scope="col" className="py-2 pr-4 font-semibold">
                  Side effect
                </th>
                <th scope="col" className="py-2 pr-4 font-semibold">
                  What we know
                </th>
                <th scope="col" className="py-2 font-semibold">
                  Source
                </th>
              </tr>
            </thead>
            <tbody className="align-top text-ink-muted">
              {sideEffectRows.map((row) => (
                <tr key={row.effect} className="border-b border-line last:border-0">
                  <th scope="row" className="py-3 pr-4 font-medium text-ink">
                    {row.effect}
                  </th>
                  <td className="py-3 pr-4 leading-6">{row.what}</td>
                  <td className="py-3 leading-6">{row.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <P>
          Zyn and other pouches work the same way. The pouch sits against your gum, and nicotine
          passes through the lining of your mouth into your blood. In the US, Zyn comes in 3 mg
          and 6 mg strengths (FDA). Side effects are more likely with stronger pouches and when
          you use several in a day.
        </P>
      </Section>

      <Section id="mouth" title="Mouth and gum irritation from nicotine pouches">
        <P>
          Sore, red gums are the side effect people notice first. America&apos;s Poison Centers
          says gum irritation and peeling come mostly from leaving a pouch in too long. With heavy,
          long-term use, it says gum recession, bone loss and tooth decay are possible.
        </P>
        <P>
          A 2024 systematic review in <em>BMC Oral Health</em> found that changes to the lining of
          the mouth were common, from slight wrinkling to white lesions. They seemed to depend on
          how many pouches people used and for how long. The review covered only three small
          studies, so the full picture is not clear yet.
        </P>
        <P>
          In a 2024 lab study of 15 people who smoke, strong mouth irritation showed up in the
          first 10 minutes with a 30 mg pouch, and the other pouches caused medium irritation.
          Some mouths showed slight redness after use.
        </P>
        <P>
          See a dentist or clinician if soreness lasts, or if you spot a white patch or a sore that
          does not heal. For more on the evidence, read{" "}
          <Link className={LINK} href="/are-zyns-bad-for-you">
            are Zyns bad for you
          </Link>
          . If you are comparing pouches with vaping, see{" "}
          <Link className={LINK} href="/zyn-vs-vaping">
            Zyn vs vaping
          </Link>
          .
        </P>
      </Section>

      <Section id="nausea" title="Nausea, headache and dizziness">
        <P>
          Nicotine can upset your stomach and your head. America&apos;s Poison Centers lists
          nausea, vomiting, abdominal pain, drooling, headache and dizziness as effects of pouch
          use. It says to stop using the pouch if dizziness develops.
        </P>
        <P>
          In the 2024 study of 15 people who smoke, nausea, the urge to vomit, dizziness, headache
          and lightheadedness were never rated above 3 out of 10 during 20 minutes of use. Those
          were short sessions in a small group who were not experienced pouch users, so your
          experience may differ.
        </P>
        <Bullets
          items={[
            "Take the pouch out and rinse your mouth with water.",
            "Stop using pouches if dizziness develops (America's Poison Centers).",
            "Get help if you feel very unwell, using the steps in the section on when to get help.",
          ]}
        />
      </Section>

      <Section id="heart" title="Racing heart and blood pressure">
        <P>
          Nicotine speeds up your heart. America&apos;s Poison Centers says heart rate and blood
          pressure rise at first, then fall. In the 2024 study, a 30 mg pouch raised heart rate by
          about 25 beats per minute. A 20 mg pouch raised it by about 12, and a 6 mg pouch only
          slightly.
        </P>
        <P>
          This was a short-term test in 15 people. No one knows yet what years of pouch use means
          for the heart. If you have a heart condition or high blood pressure, talk to your
          clinician before you use pouches.
        </P>
      </Section>

      <Section id="not-covered" title="Hiccups, sleep and anxiety" tone="amber">
        <P>
          You may have read that pouches cause hiccups or bad sleep. We could not find an NHS,
          CDC, FDA or poison center page that covers hiccups or sleep problems from pouches, so we
          will not guess at causes or how common they are.
        </P>
        <P>
          On anxiety, Truth Initiative says nicotine addiction can make symptoms of depression and
          anxiety worse. If you feel jittery or low and think pouches play a part, a clinician can
          help you sort it out.
        </P>
      </Section>

      <InlineAppCta campaign={CAMPAIGN}>
        If side effects have you thinking about stopping, Blou supports quitting pouches. SOS
        craving help is ready when an urge hits, and your timeline shows how far you have come.
      </InlineAppCta>

      <Section id="what-to-do" title="What to do about nicotine pouch side effects">
        <Bullets
          items={[
            <>
              <strong>Stop and take the pouch out.</strong> America&apos;s Poison Centers says to
              stop if irritation or dizziness develops.
            </>,
            <>
              <strong>Keep each pouch in under 60 minutes.</strong> That is the limit America&apos;s
              Poison Centers gives.
            </>,
            <>
              <strong>Give your mouth a break.</strong> Mouth changes seemed linked to how many
              pouches people used and for how long (BMC Oral Health review).
            </>,
            <>
              <strong>Cut back or quit.</strong> Dependence is the bigger issue, since the CDC calls
              nicotine highly addictive. Start with{" "}
              <Link className={LINK} href="/quit-zyn">
                how to quit Zyn
              </Link>{" "}
              and read what to expect in{" "}
              <Link className={LINK} href="/zyn-withdrawal">
                Zyn withdrawal
              </Link>
              .
            </>,
          ]}
        />
      </Section>

      <Section id="get-help" title="When to get help for nicotine pouch side effects">
        <P>
          Call Poison Help at <strong>1-800-222-1222</strong> if you feel very unwell after
          pouches, or if you swallowed one. It is free and open 24 hours a day in the US. America&apos;s
          Poison Centers lists confusion, agitation, tremor, muscle weakness, fainting and seizures
          among the signs of too much nicotine. Call 911 for a seizure, trouble breathing or
          fainting.
        </P>
        <P>
          A child or pet that gets into pouches needs help right away. See{" "}
          <Link className={LINK} href="/swallowed-a-zyn">
            what to do if you swallowed a Zyn
          </Link>
          . Blou is not a medical service and cannot treat side effects. Talk to a clinician about
          anything that worries you.
        </P>
      </Section>

      <section id="faq" className="scroll-mt-24">
        <FaqSection items={faqItems} />
      </section>

      <EndAppCta
        campaign={CAMPAIGN}
        title="Ready to cut back on pouches?"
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
          This page is educational and is not medical advice. Poison Help is a US number; outside
          the US, contact your local poison center or emergency services.
        </p>
      </section>

      <div className="flex flex-wrap items-center gap-3">
        <ButtonLink href="/quit-zyn" variant="secondary">
          ← How to quit Zyn
        </ButtonLink>
        <ButtonLink href="/zyn-withdrawal" variant="secondary">
          Zyn withdrawal →
        </ButtonLink>
        <ButtonLink href="/are-zyns-bad-for-you" variant="secondary">
          Are Zyns bad for you? →
        </ButtonLink>
      </div>
    </div>
  );
}
