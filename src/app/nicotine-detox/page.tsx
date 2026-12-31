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

const PUBLISHED = "2026-12-31";
const MODIFIED = "2026-12-31";
const CAMPAIGN = "article_nicotine-detox";
const PATH = "/nicotine-detox";

const TITLE = "Nicotine Detox: What It Is and What Really Helps";
const DESCRIPTION =
  "A nicotine detox means stopping nicotine. See how long it takes, a day-by-day plan, what helps, and why detox drinks and cleanses are not the answer.";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  type: "article",
  publishedTime: PUBLISHED,
  modifiedTime: MODIFIED,
  keywords: [
    "nicotine detox",
    "smoking detox",
    "nicotine cleanse",
    "detoxing from cigarettes",
    "nicotine flush",
    "quick nicotine detox",
  ],
});

const LINK =
  "font-medium text-teal-800 underline decoration-teal-300 underline-offset-2 hover:text-teal-950";

type Source = { label: string; href: string; publisher: string };

const SOURCES: Source[] = [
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
    label: "Managing nicotine withdrawal",
    href: "https://smokefree.gov/challenges-when-quitting/withdrawal/understanding-withdrawal",
    publisher: "Smokefree.gov (National Cancer Institute)",
  },
  {
    label: "Quit smoking",
    href: "https://www.nhs.uk/better-health/quit-smoking/",
    publisher: "NHS Better Health",
  },
  {
    label: "How to quit smoking",
    href: "https://www.cdc.gov/tobacco/about/how-to-quit.html",
    publisher: "Centers for Disease Control and Prevention",
  },
];

const faqItems = [
  {
    question: "What is a nicotine detox?",
    answer:
      "A nicotine detox is the time after you stop using nicotine while your body adjusts to having none. It is not a product or a cleanse. The hard part is nicotine withdrawal, which includes cravings, irritability, poor sleep and trouble concentrating (National Cancer Institute).",
  },
  {
    question: "How long does a nicotine detox take?",
    answer:
      "Symptoms start within hours, peak in the first 3 days, and usually ease over the first month (National Cancer Institute, MedlinePlus). Smokefree.gov says the worst symptoms usually last less than two weeks. Occasional cravings can still show up later.",
  },
  {
    question: "How do I detox from nicotine fast?",
    answer:
      "There is no way to make withdrawal vanish, but you can make it easier. Stop completely, use nicotine replacement or a prescription medicine if you want one, sleep well, stay active, avoid your triggers, and get support. The NHS and CDC both point to medicine and support as what improves your odds.",
  },
  {
    question: "Do nicotine detox drinks work?",
    answer:
      "None of the health sources used for this page lists a drink, cleanse or supplement as a way to clear nicotine or ease withdrawal. The options they do list are nicotine replacement, prescription medicines, coaching and practical coping steps. Ask a pharmacist or doctor before taking any supplement.",
  },
  {
    question: "What are nicotine detox symptoms?",
    answer:
      "The most common are cravings, irritability or anger, trouble concentrating, poor sleep, restlessness, anxiety, low mood and a bigger appetite. Less common ones include headaches, tiredness, dizziness and constipation (National Cancer Institute).",
  },
  {
    question: "How do I detox from cigarettes at home?",
    answer:
      "Pick a quit date, remove cigarettes and lighters, tell someone, and plan for the first 3 days, which are usually the hardest. Use short bursts of activity and slow breathing for cravings. For free coaching in the US, call 1-800-QUIT-NOW (CDC).",
  },
];

const plan: Array<{ stage: string; whatHappens: string; whatToDo: string }> = [
  {
    stage: "Day 1",
    whatHappens:
      "Withdrawal begins within 2–3 hours of your last nicotine (MedlinePlus). Cravings and irritability can start right away.",
    whatToDo:
      "Clear out nicotine products. Plan your trigger moments, like coffee or breaks. Keep water and a snack close.",
  },
  {
    stage: "Days 2–3",
    whatHappens:
      "Symptoms usually peak here (NCI, MedlinePlus). Expect strong cravings, a short temper and poor sleep.",
    whatToDo:
      "Move for a few minutes when a craving hits. Breathe slowly in through your nose and out through your mouth. Keep your evening routine steady.",
  },
  {
    stage: "Days 4–7",
    whatHappens:
      "Still tough, but most people start to feel the edge come off. The first week as a whole is the hardest.",
    whatToDo:
      "Keep avoiding triggers. Walk after meals. Reach out to a friend or a quitline if you feel shaky.",
  },
  {
    stage: "Weeks 2–4",
    whatHappens:
      "Smokefree.gov says the worst symptoms usually last less than two weeks. The NHS says withdrawal can last about 3 to 4 weeks.",
    whatToDo:
      "Keep your plan going. If you slip, start again the same day. Cravings get shorter and less frequent.",
  },
];

const symptomLinks: Array<{ symptom: string; href: string; label: string }> = [
  { symptom: "Strong cravings", href: "/guides/cravings", label: "Cravings guide" },
  { symptom: "Headaches", href: "/guides/headaches", label: "Withdrawal headaches" },
  { symptom: "Anxiety and low mood", href: "/quit-smoking-with-anxiety", label: "Quitting with anxiety" },
  { symptom: "The full list", href: "/nicotine-withdrawal-symptoms", label: "Nicotine withdrawal symptoms" },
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

export default function NicotineDetoxPage() {
  const articleJsonLd = buildArticleJsonLd({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    datePublished: PUBLISHED,
    dateModified: MODIFIED,
    author: { name: AUTHOR.name, url: AUTHOR.url },
    reviewer: { name: MEDICAL_REVIEWER.name, url: MEDICAL_REVIEWER.url },
    isMedical: true,
    about: { "@type": "MedicalCondition", name: "Nicotine withdrawal" },
    citation: SOURCES.map((s) => ({ name: s.label, url: s.href, publisher: s.publisher })),
  });

  return (
    <div className="flex flex-col gap-10">
      <JsonLd data={articleJsonLd} />

      <Breadcrumbs
        items={[
          { name: "Nicotine withdrawal", path: "/nicotine-withdrawal-symptoms" },
          { name: "Nicotine detox", path: PATH },
        ]}
      />

      <ArticleHeader
        kicker="Withdrawal and recovery"
        title="Nicotine detox: what it is and what really helps"
        datePublished={PUBLISHED}
        dateModified={MODIFIED}
        campaign={CAMPAIGN}
        actions={
          <ButtonLink href="/nicotine-withdrawal-timeline" variant="secondary">
            Withdrawal timeline →
          </ButtonLink>
        }
      >
        <p>
          <strong className="font-semibold text-ink">Updated December 2026.</strong> A nicotine
          detox is just the stretch after you stop nicotine, when withdrawal does its worst. Here
          is how long it lasts, a day-by-day plan, and what to skip.
        </p>
      </ArticleHeader>

      <TableOfContents
        items={[
          { id: "quick-answer", label: "Quick answer" },
          { id: "what-it-is", label: "What a nicotine detox is" },
          { id: "how-long", label: "How long it takes" },
          { id: "plan", label: "A day-by-day plan" },
          { id: "what-helps", label: "What helps" },
          { id: "what-doesnt", label: "Detox drinks and cleanses" },
          { id: "symptoms", label: "Symptoms to expect" },
          { id: "vaping-pouches", label: "Vapes and pouches" },
          { id: "slip", label: "If you slip" },
          { id: "faq", label: "Frequently asked questions" },
          { id: "sources", label: "Sources" },
        ]}
      />

      <section id="quick-answer" className="scroll-mt-24">
        <QuickAnswerBox
          answer="A nicotine detox means stopping nicotine and getting through withdrawal. Your body clears nicotine on its own, and no drink or cleanse speeds that up. Symptoms start within hours, peak in the first 3 days, and usually ease over the first month. What helps is a plan, support, and medicine if you want it."
          facts={[
            "Withdrawal begins within 2–3 hours of your last nicotine (MedlinePlus).",
            "Symptoms peak in the first 3 days (NCI) and often last 3 to 4 weeks (NHS).",
            "Smokefree.gov says the worst symptoms usually last less than two weeks.",
          ]}
        />
      </section>

      <Section id="what-it-is" title="What a nicotine detox really is">
        <P>
          When people search for a nicotine detox, they often hope for a fast fix. There is not
          one. A nicotine detox is the time after your last cigarette, vape or pouch, while your
          body gets used to having no nicotine.
        </P>
        <P>
          Your body clears nicotine without any help. What makes quitting hard is withdrawal,
          because your brain has learned to expect nicotine. For test windows, see{" "}
          <Link className={LINK} href="/how-long-does-nicotine-stay-in-your-system">
            how long nicotine stays in your system
          </Link>
          .
        </P>
      </Section>

      <Section id="how-long" title="How long does a nicotine detox take?">
        <P>
          Most people feel the worst of it in the first week. MedlinePlus says symptoms begin
          within 2 to 3 hours and peak about 2 to 3 days later. The NCI says they usually ease
          over the first month. The NHS says withdrawal can last about 3 to 4 weeks.
        </P>
        <P>
          Smokefree.gov says the worst symptoms usually last less than two weeks. Mild cravings
          can still pop up later, and that is normal. For a longer view, see the{" "}
          <Link className={LINK} href="/nicotine-withdrawal-timeline">
            nicotine withdrawal timeline
          </Link>
          .
        </P>
      </Section>

      <InlineAppCta campaign={CAMPAIGN}>
        Blou gives you SOS craving help for the moments that feel impossible, plus a timeline that
        shows every day you have gone without nicotine.
      </InlineAppCta>

      <Section id="plan" title="A day-by-day nicotine detox plan">
        <P>
          Timings below come from the National Cancer Institute, MedlinePlus, Smokefree.gov and
          the NHS. Yours may be faster or slower, especially if you used a lot of nicotine.
        </P>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <caption className="sr-only">Nicotine detox plan by stage</caption>
            <thead>
              <tr className="border-b border-line text-ink">
                <th scope="col" className="py-2 pr-4 font-semibold">
                  Stage
                </th>
                <th scope="col" className="py-2 pr-4 font-semibold">
                  What usually happens
                </th>
                <th scope="col" className="py-2 font-semibold">
                  What to do
                </th>
              </tr>
            </thead>
            <tbody className="align-top text-ink-muted">
              {plan.map((row) => (
                <tr key={row.stage} className="border-b border-line last:border-0">
                  <th scope="row" className="py-3 pr-4 font-medium text-ink">
                    {row.stage}
                  </th>
                  <td className="py-3 pr-4 leading-6">{row.whatHappens}</td>
                  <td className="py-3 leading-6">{row.whatToDo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="what-helps" title="What actually helps">
        <Bullets
          items={[
            <>
              <strong>Stop completely.</strong> A clean stop makes the withdrawal curve shorter
              than on and off use.
            </>,
            <>
              <strong>Think about medicine.</strong> The NHS and CDC list nicotine replacement
              and prescription medicines as ways to improve your odds. Ask a pharmacist or doctor
              what fits you. See{" "}
              <Link className={LINK} href="/quit-smoking-medication">
                quit smoking medication
              </Link>
              .
            </>,
            <>
              <strong>Move a little.</strong> Smokefree.gov suggests a short burst of activity when
              a craving hits.
            </>,
            <>
              <strong>Breathe slowly.</strong> Breathe in through your nose and out through your
              mouth until the urge fades.
            </>,
            <>
              <strong>Protect your sleep.</strong> Keep a regular bedtime, keep screens out of the
              bedroom, and cut back on caffeine and alcohol late in the day (Smokefree.gov).
            </>,
            <>
              <strong>Get support.</strong> In the US, free coaching is available at 1-800-QUIT-NOW
              (CDC). Going cold turkey? Read the{" "}
              <Link className={LINK} href="/quit-smoking-cold-turkey">
                cold turkey guide
              </Link>
              .
            </>,
          ]}
        />
        <P>
          Blou can sit alongside all of this. It has SOS craving help, lung checks, a photo
          timeline and visual milestones. It is an iPhone app and does not replace medical advice.
        </P>
      </Section>

      <Section id="what-doesnt" title="Do nicotine detox drinks and cleanses work?">
        <P>
          Searches for a nicotine cleanse or flush often lead to drinks, teas and supplements.
          None of the health sources used on this page lists any of them as a way to clear
          nicotine or ease withdrawal.
        </P>
        <P>
          The options those sources do list are nicotine replacement, prescription medicines,
          coaching and coping steps like the ones above. If you are thinking about a supplement,
          ask a pharmacist or doctor first, and do not skip proven help to buy one.
        </P>
      </Section>

      <Section id="symptoms" title="Nicotine detox symptoms to expect">
        <P>
          The NCI lists cravings, irritability, trouble concentrating, poor sleep, restlessness,
          anxiety, low mood and a bigger appetite as common. Less common ones are headaches,
          tiredness, dizziness and constipation.
        </P>
        <ul className="mt-4 space-y-2 text-sm text-teal-900/90">
          {symptomLinks.map((s) => (
            <li key={s.href}>
              {s.symptom}:{" "}
              <Link className={LINK} href={s.href}>
                {s.label}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="vaping-pouches" title="Detoxing from vapes and nicotine pouches">
        <P>
          The plan is the same, because the drug is the same. Vapes and pouches contain nicotine,
          so quitting them brings nicotine withdrawal. The timelines above come from research on
          tobacco in general, and studies on vapes and pouches specifically are limited. See{" "}
          <Link className={LINK} href="/quit-vaping">
            how to quit vaping
          </Link>{" "}
          and{" "}
          <Link className={LINK} href="/zyn-withdrawal">
            Zyn withdrawal
          </Link>
          .
        </P>
      </Section>

      <Section id="slip" title="If you slip during your detox">
        <P>
          A slip is not a failure. It is a signal to learn what triggered it and start again, the
          same day. Read{" "}
          <Link className={LINK} href="/i-smoked-one-cigarette">
            I smoked one cigarette
          </Link>{" "}
          or{" "}
          <Link className={LINK} href="/how-to-stop-a-relapse">
            how to stop a relapse
          </Link>
          .
        </P>
      </Section>

      <Section id="when-to-get-help" title="When to get help" tone="amber">
        <P>
          Withdrawal is uncomfortable but usually not dangerous. See a doctor if symptoms are
          severe, last well past a month, or you feel very low. If you are in distress or having
          thoughts of suicide, call or text 988 in the US.
        </P>
      </Section>

      <section id="faq" className="scroll-mt-24">
        <FaqSection items={faqItems} />
      </section>

      <EndAppCta
        campaign={CAMPAIGN}
        title="Get through your nicotine detox with a plan"
        description="Blou helps you quit smoking and vaping with SOS craving help, lung checks and a visual timeline of every smoke-free day."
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
          This page is educational and is not medical advice. Withdrawal timelines are averages
          and your experience may differ. If you have a health condition, are pregnant, or take
          medication, talk to a clinician before changing how you use nicotine.
        </p>
      </section>

      <div className="flex flex-wrap items-center gap-3">
        <ButtonLink href="/nicotine-withdrawal-symptoms" variant="secondary">
          Withdrawal symptoms →
        </ButtonLink>
        <ButtonLink href="/how-long-does-nicotine-stay-in-your-system" variant="secondary">
          How long nicotine stays in your system →
        </ButtonLink>
        <ButtonLink href="/quit-smoking-app-for-iphone" variant="secondary">
          Quit smoking app for iPhone →
        </ButtonLink>
      </div>
    </div>
  );
}
