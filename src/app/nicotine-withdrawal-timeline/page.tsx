import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ArticleHeader } from "@/components/marketing/ArticleHeader";
import { EndAppCta, InlineAppCta } from "@/components/marketing/AppCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import Link from "next/link";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { TableOfContents } from "@/components/site/TableOfContents";
import { FaqSection } from "@/components/blou/FaqSection";
import { QuickAnswerBox } from "@/components/marketing/QuickAnswerBox";
import { RelatedGuides } from "@/components/marketing/RelatedGuides";
import { buildArticleJsonLd, buildMetadata } from "@/lib/seo";
import { AUTHOR, MEDICAL_REVIEWER } from "@/lib/site";

const PUBLISHED = "2026-05-09";
const MODIFIED = "2026-12-31";
const CAMPAIGN = "article_nicotine-withdrawal-timeline";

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

export const metadata: Metadata = buildMetadata({
  title: "Nicotine withdrawal timeline: days 1–30 explained",
  description:
    "A simple nicotine withdrawal timeline from day 1 to day 30: cravings, sleep, mood, and what helps, with links to day-by-day milestones and symptom guides.",
  path: "/nicotine-withdrawal-timeline",
  type: "article",
  publishedTime: PUBLISHED,
  modifiedTime: MODIFIED,
  keywords: [
    "nicotine withdrawal timeline",
    "nicotine withdrawal symptoms timeline",
    "how long does nicotine withdrawal last",
    "quit smoking withdrawal timeline",
  ],
});

const faqItems = [
  {
    question: "How long does nicotine withdrawal last?",
    answer:
      "Smokefree.gov says the worst symptoms usually last less than two weeks. The NHS says withdrawal can last about 3 to 4 weeks, and the National Cancer Institute says symptoms generally ease over the first month. Some people notice symptoms for several months, and mild cravings can show up later.",
  },
  {
    question: "When is nicotine withdrawal the worst?",
    answer:
      "Usually around days 2 and 3. MedlinePlus says symptoms begin within 2 to 3 hours of your last nicotine and peak about 2 to 3 days later. The first week as a whole tends to be the hardest.",
  },
  {
    question: "What is the nicotine withdrawal timeline day by day?",
    answer:
      "Day 1: cravings and irritability start. Days 2 and 3: symptoms peak. Days 4 to 7: still tough, but easing. Weeks 2 to 4: symptoms fade and cravings get tied to specific cues. After a month, most people feel more settled. The table at the top of this page shows each stage.",
  },
  {
    question: "When do nicotine withdrawal symptoms start?",
    answer:
      "Within 2 to 3 hours of your last nicotine, according to MedlinePlus. Cravings can start even sooner.",
  },
  {
    question: "Why do I feel worse on day 3?",
    answer:
      "Day 3 is close to the usual peak. Symptoms tend to be strongest about 2 to 3 days after you stop (MedlinePlus, National Cancer Institute). It is a sign that your body is adjusting, and it usually gets easier from here.",
  },
  {
    question: "Does vaping or nicotine pouch withdrawal take as long?",
    answer:
      "It is the same nicotine withdrawal, so the general timeline is similar. How strong it feels depends more on how much nicotine you used each day than on the product. See our guides to Zyn withdrawal and vape withdrawal for product-specific tips.",
  },
  {
    question: "Does nicotine replacement (patch or gum) prevent withdrawal?",
    answer:
      "Nicotine replacement can reduce withdrawal symptoms by giving you a controlled dose of nicotine without the smoke. It does not remove every urge. The NHS and CDC both list it as something that improves your odds of quitting. Ask a pharmacist or doctor which option fits you.",
  },
  {
    question: "Why do cravings come back weeks later?",
    answer:
      "Late cravings are often tied to cues like coffee, driving, stress, alcohol or social situations. The National Cancer Institute says cravings can happen months or even years later. It does not mean you are back at day one.",
  },
];

type Stage = {
  range: string;
  feel: string;
  helps: string;
  links: ReadonlyArray<{ href: string; label: string }>;
};

const timeline: ReadonlyArray<Stage> = [
  {
    range: "Day 1 (first 24 hours)",
    feel: "Cravings and irritability can start within hours. MedlinePlus says withdrawal begins within 2 to 3 hours of your last nicotine. Restlessness and trouble focusing are common.",
    helps:
      "Clear out nicotine products. Pick your top three trigger moments (waking up, coffee, breaks) and plan what you will do instead. Keep water and a snack close.",
    links: [
      { href: "/guides/what-happens-after-1-day", label: "After 1 day" },
      { href: "/prepare-to-quit-smoking", label: "7-day prep checklist" },
    ],
  },
  {
    range: "Days 2–3 (usual peak)",
    feel: "Symptoms usually peak about 2 to 3 days after you stop (MedlinePlus, National Cancer Institute). Expect strong cravings, a short temper, poor sleep and low mood. Anxiety tends to build over the first three days.",
    helps:
      "Protect your sleep, eat regular meals and cut back on caffeine and alcohol. Smokefree.gov suggests a short burst of activity when a craving hits. If you want nicotine replacement or a prescription medicine, ask a pharmacist or doctor.",
    links: [
      { href: "/guides/what-happens-after-3-days", label: "After 3 days" },
      { href: "/guides/insomnia", label: "Insomnia guide" },
      { href: "/guides/cravings", label: "Cravings guide" },
    ],
  },
  {
    range: "Days 4–7",
    feel: "Still the hardest week overall, but cravings often feel a bit shorter. Irritability and anger can be at their worst in the first week. This is also when slips are most likely.",
    helps:
      "Keep avoiding your triggers. Walk after meals. Tell a friend, or call a quitline (in the US, 1-800-QUIT-NOW) if you feel shaky. Treat each craving as a few minutes to get through.",
    links: [
      { href: "/guides/what-happens-after-1-week", label: "After 1 week" },
      { href: "/guides/irritability", label: "Irritability guide" },
      { href: "/guides/headaches", label: "Headaches guide" },
    ],
  },
  {
    range: "Weeks 2–4",
    feel: "Smokefree.gov says the worst usually lasts less than two weeks, and the NHS says withdrawal can last about 3 to 4 weeks. Irritability can linger for 2 to 4 weeks. Cravings get less frequent and more tied to cues. Appetite and cough changes can still show up.",
    helps:
      "Treat late cravings as cue practice and keep your replacements ready. If low mood lasts more than two weeks or gets worse, get help from a doctor.",
    links: [
      { href: "/guides/what-happens-after-2-weeks", label: "After 2 weeks" },
      { href: "/guides/what-happens-after-3-weeks", label: "After 3 weeks" },
      { href: "/guides/cough", label: "Cough guide" },
    ],
  },
  {
    range: "After 1 month",
    feel: "Most people feel far more settled. Some still notice symptoms for several months, and mild cravings can appear months or years later (National Cancer Institute).",
    helps:
      "Treat a rare strong craving as normal, not as failure. Keep a plan for high-risk moments like parties, stress and travel.",
    links: [
      { href: "/guides/what-happens-after-1-month", label: "After 1 month" },
      { href: "/quit-smoking-timeline", label: "Body recovery timeline" },
    ],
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

export default function NicotineWithdrawalTimelinePage() {
  const articleJsonLd = buildArticleJsonLd({
    title: "Nicotine withdrawal timeline: days 1–30 explained",
    description:
      "A day-by-day nicotine withdrawal timeline: what you will feel, when it peaks, when it fades, and what helps at each stage.",
    path: "/nicotine-withdrawal-timeline",
    datePublished: PUBLISHED,
    dateModified: MODIFIED,
    author: { name: AUTHOR.name, url: AUTHOR.url },
    reviewer: { name: MEDICAL_REVIEWER.name, url: MEDICAL_REVIEWER.url },
    isMedical: true,
    about: { "@type": "MedicalCondition", name: "Tobacco use disorder" },
    citation: SOURCES.map((s) => ({ name: s.label, url: s.href, publisher: s.publisher })),
  });

  return (
    <div className="flex flex-col gap-10">
      <JsonLd data={articleJsonLd} />

      <Breadcrumbs
        items={[
          { name: "Nicotine withdrawal timeline", path: "/nicotine-withdrawal-timeline" },
        ]}
      />

      <ArticleHeader
        kicker="Timeline guide"
        title="Nicotine withdrawal timeline (days 1–30)"
        datePublished={PUBLISHED}
        dateModified={MODIFIED}
        campaign={CAMPAIGN}
        actions={
          <ButtonLink href="/how-to-quit-smoking" variant="secondary">
            Read the full quit plan →
          </ButtonLink>
        }
      >
        <p>
          Withdrawal is uncomfortable, but it is also predictable. This page shows what you
          will likely feel on each day, and what to do about it. For how your body heals, see
          the{" "}
          <Link className={LINK} href="/quit-smoking-timeline">
            quit smoking recovery timeline
          </Link>
          .
        </p>
      </ArticleHeader>

      <TableOfContents
        items={[
          { id: "quick-answer", label: "Quick answer" },
          { id: "at-a-glance", label: "At a glance" },
          { id: "timeline", label: "Day by day" },
          { id: "why-different", label: "Why your timeline may differ" },
          { id: "what-helps-most", label: "What helps most" },
          { id: "get-help", label: "When to get help" },
          { id: "slip", label: "If you slip" },
          { id: "related", label: "Related guides" },
          { id: "faq", label: "Frequently asked questions" },
          { id: "sources", label: "Sources" },
        ]}
      />

      <section id="quick-answer" className="scroll-mt-24">
        <QuickAnswerBox
          answer="Nicotine withdrawal starts within 2 to 3 hours of your last nicotine and peaks about 2 to 3 days later. Smokefree.gov says the worst usually lasts less than two weeks, and the NHS says it can last about 3 to 4 weeks. Cravings can still come and go after that, but they get shorter and easier."
          facts={[
            "Plan extra rest and fewer triggers for days 2 and 3 (MedlinePlus, NCI).",
            "Late cravings are usually tied to cues like coffee or stress. They do not mean you are back at day one.",
            "Your own pace may be faster or slower, especially if you used a lot of nicotine.",
          ]}
        />
      </section>

      <Section id="at-a-glance" title="Nicotine withdrawal timeline at a glance">
        <P>
          Timings come from the National Cancer Institute, MedlinePlus, Smokefree.gov and the
          NHS. They are averages, so treat them as a guide.
        </P>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-left text-sm text-teal-900/90">
            <thead>
              <tr className="border-b border-teal-200 text-teal-950">
                <th className="py-2 pr-4 font-semibold">When</th>
                <th className="py-2 pr-4 font-semibold">What to expect</th>
                <th className="py-2 font-semibold">One thing to do</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-teal-100 align-top">
                <td className="py-2 pr-4 font-medium">Day 1</td>
                <td className="py-2 pr-4">Cravings and irritability begin</td>
                <td className="py-2">Plan your trigger moments</td>
              </tr>
              <tr className="border-b border-teal-100 align-top">
                <td className="py-2 pr-4 font-medium">Days 2–3</td>
                <td className="py-2 pr-4">Peak: strong cravings, poor sleep, low mood</td>
                <td className="py-2">Protect sleep, move when a craving hits</td>
              </tr>
              <tr className="border-b border-teal-100 align-top">
                <td className="py-2 pr-4 font-medium">Days 4–7</td>
                <td className="py-2 pr-4">Hardest week overall, but easing</td>
                <td className="py-2">Avoid triggers, reach out for support</td>
              </tr>
              <tr className="border-b border-teal-100 align-top">
                <td className="py-2 pr-4 font-medium">Weeks 2–4</td>
                <td className="py-2 pr-4">Symptoms fade, cravings tied to cues</td>
                <td className="py-2">Keep replacements ready</td>
              </tr>
              <tr className="align-top">
                <td className="py-2 pr-4 font-medium">After 1 month</td>
                <td className="py-2 pr-4">Most feel settled, rare cravings</td>
                <td className="py-2">Plan for high-risk moments</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>

      <section
        id="timeline"
        className="scroll-mt-24 rounded-2xl border border-teal-200 bg-white p-6 shadow-sm"
      >
        <h2 className="text-xl font-semibold text-teal-950">
          Day by day: what you will feel and what helps
        </h2>
        <div className="mt-5 space-y-4">
          {timeline.map((t) => (
            <article key={t.range} className="rounded-2xl border border-teal-200 p-5">
              <h3 className="text-base font-semibold text-teal-950">{t.range}</h3>
              <p className="mt-2 text-sm leading-7 text-teal-900/90">
                <span className="font-medium text-teal-950">What you might feel:</span>{" "}
                {t.feel}
              </p>
              <p className="mt-2 text-sm leading-7 text-teal-900/90">
                <span className="font-medium text-teal-950">What helps:</span> {t.helps}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {t.links.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="inline-flex h-9 items-center justify-center rounded-full border border-teal-200 bg-white px-4 text-xs font-medium text-teal-900 transition hover:bg-teal-50"
                  >
                    {l.label} →
                  </Link>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <InlineAppCta campaign={CAMPAIGN}>
        Days 2–3 are usually the peak. Blou&apos;s SOS button is there the second a craving hits,
        and your own timeline shows each milestone you&apos;ve already passed.
      </InlineAppCta>

      <Section id="why-different" title="Why your timeline may differ">
        <P>
          The days above are averages. Yours may be faster or slower. How strong withdrawal
          feels depends more on how much nicotine you used each day than on the product.
        </P>
        <Bullets
          items={[
            <>
              <strong>Vaping or pouches.</strong> It is the same nicotine, so the pattern is
              similar. See{" "}
              <Link className={LINK} href="/zyn-withdrawal">
                Zyn withdrawal
              </Link>{" "}
              and{" "}
              <Link className={LINK} href="/vape-withdrawal-symptoms">
                vape withdrawal symptoms
              </Link>
              .
            </>,
            <>
              <strong>Nicotine replacement or medicine.</strong> These can ease symptoms. The
              NHS and CDC list them as options that improve your odds. See{" "}
              <Link className={LINK} href="/quit-smoking-medication">
                quit smoking medication
              </Link>
              .
            </>,
            <>
              <strong>Cold turkey.</strong> Stopping all at once is a valid plan. Read the{" "}
              <Link className={LINK} href="/quit-smoking-cold-turkey">
                cold turkey guide
              </Link>
              .
            </>,
          ]}
        />
        <P>
          Want the full symptom list? See{" "}
          <Link className={LINK} href="/nicotine-withdrawal-symptoms">
            nicotine withdrawal symptoms
          </Link>
          . Curious how the process is described as a whole?{" "}
          <Link className={LINK} href="/nicotine-detox">
            Read the nicotine detox guide
          </Link>
          .
        </P>
      </Section>

      <Section id="what-helps-most" title="What helps most">
        <Bullets
          items={[
            <>
              A fixed quit date and preparation (use{" "}
              <Link className={LINK} href="/prepare-to-quit-smoking">
                the 7-day checklist
              </Link>
              ).
            </>,
            <>
              A 3-minute craving response you do automatically (see{" "}
              <Link className={LINK} href="/guides/cravings">
                cravings
              </Link>
              ).
            </>,
            <>
              Visible progress: time, milestones and{" "}
              <Link className={LINK} href="/tools/money-saved">
                money saved
              </Link>
              .
            </>,
            <>
              Support. The NHS and CDC both point to medicine and support as what improves your
              odds.
            </>,
          ]}
        />
        <P>
          Curious how long nicotine stays in your body?{" "}
          <Link className={LINK} href="/how-long-does-nicotine-stay-in-your-system">
            See detection times by test type
          </Link>
          .
        </P>
      </Section>

      <Section id="get-help" title="When to get help">
        <P>
          Call a doctor if low mood lasts more than two weeks or gets worse, if symptoms feel
          severe, or if you have a health condition, are pregnant or take medication. In the US,
          the quitline at 1-800-QUIT-NOW offers free support.
        </P>
      </Section>

      <Section id="slip" title="If you slip">
        <P>
          A slip is not the end of your quit. Start again the same day and note what triggered
          it. See{" "}
          <Link className={LINK} href="/how-to-stop-a-relapse">
            how to stop a relapse
          </Link>{" "}
          or{" "}
          <Link className={LINK} href="/i-smoked-one-cigarette">
            what to do after one cigarette
          </Link>
          .
        </P>
      </Section>

      <section id="related" className="scroll-mt-24">
        <RelatedGuides
          slugs={[
            "nicotine-withdrawal-symptoms",
            "how-to-quit-smoking",
            "prepare-to-quit-smoking",
            "cravings",
            "insomnia",
            "what-happens-after-1-day",
            "what-happens-after-3-days",
            "what-happens-after-1-week",
            "weight-gain",
          ]}
        />
      </section>

      <section id="faq" className="scroll-mt-24">
        <FaqSection items={faqItems} />
      </section>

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
          This page is educational and is not medical advice. Timelines are averages and your
          experience may differ.
        </p>
      </section>

      <EndAppCta campaign={CAMPAIGN} />

      <div className="flex flex-wrap gap-3">
        <ButtonLink href="/nicotine-detox" variant="secondary">
          Nicotine detox guide →
        </ButtonLink>
        <ButtonLink href="/quit-smoking-app-for-iphone" variant="secondary">
          Quit smoking app for iPhone →
        </ButtonLink>
        <ButtonLink href="/" variant="secondary">
          How Blou works →
        </ButtonLink>
      </div>
    </div>
  );
}
