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

const PUBLISHED = "2026-12-17";
const MODIFIED = "2026-12-17";
const CAMPAIGN = "article_nicotine-lozenge-side-effects";
const PATH = "/nicotine-lozenge-side-effects";

const TITLE = "Nicotine lozenge side effects and how to ease them";
const DESCRIPTION =
  "Nicotine lozenge side effects: hiccups, heartburn, nausea, sore mouth and sleep. What helps, nicotine mints, long-term use, and when to call a doctor.";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  type: "article",
  publishedTime: PUBLISHED,
  modifiedTime: MODIFIED,
  keywords: [
    "nicotine lozenge side effects",
    "nicotine mints side effects",
    "nicotine lozenges side effects long term use",
    "nicotine lozenge hiccups",
    "nicotine lozenge sore mouth",
    "nicotine lozenge nausea",
  ],
});

const LINK =
  "font-medium text-teal-800 underline decoration-teal-300 underline-offset-2 hover:text-teal-950";

type Source = { label: string; href: string; publisher: string };

const SOURCES: Source[] = [
  {
    label: "How to use the nicotine lozenge",
    href: "https://www.cdc.gov/tobacco/campaign/tips/quit-smoking/quit-smoking-medications/how-to-use-quit-smoking-medicines/how-to-use-the-nicotine-lozenge.html",
    publisher: "Centers for Disease Control and Prevention",
  },
  {
    label: "Nicotine polacrilex lozenge, Drug Facts label (store brand)",
    href: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0f55f79b-a5ab-4e9e-9219-a9b8f401b792",
    publisher: "DailyMed, U.S. National Library of Medicine",
  },
  {
    label: "Stop smoking treatments",
    href: "https://www.nhs.uk/conditions/stop-smoking-treatments/",
    publisher: "NHS",
  },
];

const faqItems = [
  {
    question: "What are the most common nicotine lozenge side effects?",
    answer:
      "The label lists hiccups, heartburn and nausea, especially if you use lozenges one after another or chew or swallow them. It also lists mouth or throat irritation, headache, upset stomach and dizziness (label, CDC).",
  },
  {
    question: "Why does a nicotine lozenge give me hiccups or heartburn?",
    answer:
      "The label links these to using lozenges back to back, or chewing or swallowing them. The CDC says not to chew, suck or swallow the lozenge, and to try a lower dose or wait longer between lozenges.",
  },
  {
    question: "Why does my mouth hurt when I use nicotine lozenges?",
    answer:
      "Mouth or throat irritation is a listed side effect (label). Move the lozenge from one side of your mouth to the other now and then. If you get mouth problems, a bad sore throat or ongoing indigestion, the label says to stop and ask a doctor.",
  },
  {
    question: "Are nicotine mints the same as lozenges?",
    answer:
      "Nicotine mints are sold as a dissolving, lozenge-style product. The sources for this page cover the lozenge, so read the Drug Facts label on your box for the exact directions and warnings. Hiccups, heartburn and nausea from using them too fast are worth watching for. A pharmacist can tell you how your product compares.",
  },
  {
    question: "What are the long-term side effects of nicotine lozenges?",
    answer:
      "The CDC and the label do not list long-term side effects. They describe a course that ends by week 12, with the label asking you to talk to a provider if you feel you need it longer. The NHS says nicotine replacement can be used for at least 12 weeks, or longer if needed.",
  },
  {
    question: "Is it safe to use nicotine lozenges every day?",
    answer:
      "Use them as the label directs: no more than 5 in 6 hours and no more than 20 a day, and only one at a time. The NHS says nicotine replacement gives nicotine in a safer way than cigarettes, because most of the damage comes from the other chemicals in smoke.",
  },
  {
    question: "Can nicotine lozenges keep me awake?",
    answer:
      "The CDC says to avoid using lozenges for several hours before bedtime if you have trouble sleeping. Withdrawal can also disturb sleep, so see our page on nicotine withdrawal symptoms.",
  },
  {
    question: "When should I stop using nicotine lozenges and call a doctor?",
    answer:
      "The label says to stop and ask a doctor if you have mouth problems, ongoing indigestion, a severe sore throat, an irregular heartbeat or palpitations, signs of an allergic reaction such as trouble breathing or a rash, or signs of too much nicotine. If you swallow too many, call Poison Control at 1-800-222-1222.",
  },
];

const effects: Array<{ effect: string; fix: string }> = [
  {
    effect: "Hiccups, heartburn or nausea",
    fix: "Don't chew, suck or swallow it. Try a lower dose or wait longer between lozenges (CDC, label).",
  },
  {
    effect: "Mouth or throat irritation",
    fix: "Let it dissolve slowly and move it from side to side (label). Stop and ask a doctor if mouth problems continue.",
  },
  {
    effect: "Headache or cough",
    fix: "Try a lower dose or wait longer between lozenges (CDC).",
  },
  {
    effect: "Upset stomach or dizziness",
    fix: "Space lozenges out. One at a time, never back to back (label).",
  },
  {
    effect: "Trouble sleeping",
    fix: "Skip lozenges for several hours before bed (CDC).",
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

export default function NicotineLozengeSideEffectsPage() {
  const articleJsonLd = buildArticleJsonLd({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    datePublished: PUBLISHED,
    dateModified: MODIFIED,
    author: { name: AUTHOR.name, url: AUTHOR.url },
    reviewer: { name: MEDICAL_REVIEWER.name, url: MEDICAL_REVIEWER.url },
    isMedical: true,
    about: { "@type": "Drug", name: "Nicotine polacrilex lozenge" },
    citation: SOURCES.map((s) => ({ name: s.label, url: s.href, publisher: s.publisher })),
  });

  return (
    <div className="flex flex-col gap-10">
      <JsonLd data={articleJsonLd} />
      <Breadcrumbs
        items={[
          { name: "Nicotine lozenge", path: "/quit-smoking-with-nicotine-lozenge" },
          { name: "Nicotine lozenge side effects", path: PATH },
        ]}
      />

      <ArticleHeader
        kicker="Quit-smoking medication"
        title="Nicotine lozenge side effects: what is normal and what helps"
        datePublished={PUBLISHED}
        dateModified={MODIFIED}
        campaign={CAMPAIGN}
      >
        <p>
          <strong className="font-semibold text-ink">Updated December 2026.</strong> Nicotine
          lozenge side effects are usually mild, and most come from how you use the lozenge. This
          page covers what is common, simple fixes, nicotine mints, long-term use, and the signs
          that mean you should call a doctor.
        </p>
      </ArticleHeader>

      <TableOfContents
        items={[
          { id: "quick-answer", label: "Quick answer" },
          { id: "common", label: "Common side effects" },
          { id: "mouth", label: "Hiccups, sore mouth and throat" },
          { id: "stomach", label: "Nausea, heartburn and upset stomach" },
          { id: "sleep", label: "Sleep, headache and too much nicotine" },
          { id: "mints", label: "Nicotine mints" },
          { id: "reduce", label: "How to cut side effects" },
          { id: "long-term", label: "Long-term use" },
          { id: "stop", label: "When to stop and call a doctor" },
          { id: "ask-first", label: "Ask a doctor first if" },
          { id: "faq", label: "Frequently asked questions" },
          { id: "sources", label: "Sources" },
        ]}
      />

      <section id="quick-answer" className="scroll-mt-24">
        <QuickAnswerBox
          answer="The common nicotine lozenge side effects are hiccups, heartburn, nausea, mouth or throat irritation, headache and trouble sleeping. Most happen when you chew or swallow the lozenge, or use them back to back. Let it dissolve slowly, try a lower dose or wait longer between lozenges, and stop and ask a doctor for mouth problems, a racing or irregular heartbeat, or an allergic reaction."
          facts={[
            "Never more than 5 lozenges in 6 hours or 20 a day (label, CDC).",
            "Skip lozenges for several hours before bed if sleep is a problem (CDC).",
            "Treatment is a 12-week course (label). Talk to a provider if you need longer.",
            "Poison Control: 1-800-222-1222 if someone swallows too many.",
          ]}
        />
      </section>

      <Section id="common" title="Common nicotine lozenge side effects at a glance">
        <P>
          The CDC and the Drug Facts label list these. Each one has a simple first thing to try.
        </P>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[30rem] text-left text-sm">
            <caption className="sr-only">Nicotine lozenge side effects and what to try</caption>
            <thead>
              <tr className="border-b border-teal-200 text-teal-950">
                <th scope="col" className="py-2 pr-4 font-semibold">Side effect</th>
                <th scope="col" className="py-2 font-semibold">What to try</th>
              </tr>
            </thead>
            <tbody className="text-teal-900/90">
              {effects.map((row) => (
                <tr key={row.effect} className="border-b border-teal-100 align-top">
                  <th scope="row" className="py-2 pr-4 font-medium text-teal-950">{row.effect}</th>
                  <td className="py-2 leading-6">{row.fix}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <P>
          For steps, strengths and the full schedule, see{" "}
          <Link className={LINK} href="/quit-smoking-with-nicotine-lozenge">
            how to use a nicotine lozenge
          </Link>
          .
        </P>
      </Section>

      <Section id="mouth" title="Nicotine lozenge hiccups, sore mouth and throat">
        <P>
          Hiccups often point to using the lozenge the wrong way. The CDC says not to chew, suck or
          swallow it. Let it dissolve slowly and move it from one side of your mouth to the other
          now and then (label).
        </P>
        <P>
          Mouth or throat irritation is also a listed side effect. If you get mouth problems or a
          severe sore throat, the label says to stop use and ask a doctor.
        </P>
      </Section>

      <Section id="stomach" title="Nicotine lozenge nausea, heartburn and upset stomach">
        <P>
          The label says hiccups, heartburn and nausea happen most when you use lozenges one after
          another, or swallow them. The CDC fix is to try a lower dose or wait longer between
          lozenges.
        </P>
        <P>
          Don&rsquo;t eat or drink for 15 minutes before or while a lozenge is in your mouth, and
          use one at a time (label). Ongoing indigestion is a reason to stop and ask a doctor.
        </P>
      </Section>

      <InlineAppCta campaign={CAMPAIGN}>
        Side effects can make cravings feel louder. Blou&rsquo;s SOS craving help gives you
        something to do while one passes.
      </InlineAppCta>

      <Section id="sleep" title="Trouble sleeping, headache and too much nicotine">
        <P>
          The CDC says to avoid using lozenges for several hours before bedtime if they keep you
          up. Headache or cough: try a lower dose or wait longer between lozenges.
        </P>
        <P>
          Some of these symptoms can also come from nicotine withdrawal, not the lozenge. Our{" "}
          <Link className={LINK} href="/nicotine-withdrawal-symptoms">
            nicotine withdrawal symptoms
          </Link>{" "}
          page can help you tell them apart.
        </P>
        <P>
          Too much nicotine looks like nausea, vomiting, dizziness, diarrhea, weakness or a rapid
          heartbeat (label). If that happens, stop and ask a doctor.
        </P>
      </Section>

      <Section id="mints" title="Nicotine mints: side effects">
        <P>
          Nicotine mints are a dissolving, lozenge-style product, so people search for their side
          effects the same way. The CDC and the label sources used here cover the lozenge. For
          mints, read the Drug Facts label on your box for the exact directions and warnings.
        </P>
        <P>
          The habits that cause trouble are the same ones: using them back to back, or biting and
          swallowing instead of letting them dissolve. A pharmacist can tell you how your product
          compares.
        </P>
      </Section>

      <Section id="reduce" title="How to cut nicotine lozenge side effects">
        <Bullets
          items={[
            "Let it dissolve slowly. Don't chew, suck or swallow it (CDC, label).",
            "Move it from one side of your mouth to the other (label).",
            "Use one at a time, never back to back (label).",
            "Don't eat or drink for 15 minutes before or while it is in your mouth (label).",
            "Try a lower dose or wait longer between lozenges (CDC).",
            "Avoid lozenges for several hours before bed (CDC).",
            "Stay within 5 lozenges in 6 hours and 20 a day (label).",
          ]}
        />
        <P>
          Don&rsquo;t smoke while using lozenges to &ldquo;make up&rdquo; for a craving. If you
          slip, see{" "}
          <Link className={LINK} href="/i-smoked-one-cigarette">
            what to do after one cigarette
          </Link>
          . For a craving that won&rsquo;t pass, try our{" "}
          <Link className={LINK} href="/guides/cravings">
            cravings guide
          </Link>
          .
        </P>
      </Section>

      <Section id="long-term" title="Nicotine lozenge side effects with long-term use">
        <P>
          The CDC and the label don&rsquo;t list long-term side effects. They describe a course that
          lowers over time. Weeks 1 to 6 use one lozenge every 1 to 2 hours, weeks 7 to 9 every 2
          to 4 hours, and weeks 10 to 12 every 4 to 8 hours. The label says treatment is complete
          at the end of week 12 and to talk to your provider if you feel you need it longer.
        </P>
        <P>
          The NHS says nicotine replacement can be used for at least 12 weeks, or longer if needed.
          It also says nicotine replacement gives nicotine in a safer way than cigarettes, because
          the other chemicals in smoke cause most of the damage.
        </P>
        <P>
          Using lozenges with the patch is a common plan. See{" "}
          <Link className={LINK} href="/combination-nrt-quit-smoking">
            combination nicotine replacement
          </Link>
          .
        </P>
      </Section>

      <Section id="stop" title="When to stop and call a doctor" tone="amber">
        <P>The label says stop use and ask a doctor if you have:</P>
        <Bullets
          items={[
            "Mouth problems.",
            "Ongoing indigestion or a severe sore throat.",
            "An irregular heartbeat or palpitations.",
            "Signs of too much nicotine: nausea, vomiting, dizziness, diarrhea, weakness or a rapid heartbeat.",
            "An allergic reaction, such as trouble breathing or a rash.",
          ]}
        />
        <P>
          If a child or pet swallows lozenges, or you swallow too many, call Poison Control at
          1-800-222-1222. Keep lozenges out of reach (label).
        </P>
      </Section>

      <Section id="ask-first" title="Ask a doctor before using lozenges if you">
        <Bullets
          items={[
            "Have heart disease, a recent heart attack or an irregular heartbeat (label). The CDC says to talk to a doctor first after a heart attack in the last two weeks, a serious heart rhythm problem or serious chest pain.",
            "Have high blood pressure not controlled by medicine, stomach ulcers, diabetes or a history of seizures (label).",
            "Are pregnant or breastfeeding. The label says to use only on a provider's advice.",
            "Are under 18 (label, CDC).",
            "Take medicine for depression or asthma, or another quit-smoking drug (label).",
          ]}
        />
        <P>
          Don&rsquo;t stop other medicine on your own. See{" "}
          <Link className={LINK} href="/quit-smoking-medication">
            quit smoking medications
          </Link>{" "}
          to compare options, including{" "}
          <Link className={LINK} href="/quit-smoking-with-nicotine-gum">
            nicotine gum
          </Link>{" "}
          and{" "}
          <Link className={LINK} href="/nicotine-patch-side-effects">
            patch side effects
          </Link>
          .
        </P>
      </Section>

      <section id="faq" className="scroll-mt-24">
        <FaqSection items={faqItems} />
      </section>

      <EndAppCta campaign={CAMPAIGN} />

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
          This page is educational and is not medical advice. Blou does not treat or prevent
          medication side effects. Follow the label that comes with your medicine. If you have a
          health condition, are pregnant, or take other medication, talk to a clinician or
          pharmacist.
        </p>
      </section>

      <div className="flex flex-wrap items-center gap-3">
        <ButtonLink href="/quit-smoking-with-nicotine-lozenge" variant="secondary">
          ← How to use a nicotine lozenge
        </ButtonLink>
        <ButtonLink href="/quit-smoking-medication" variant="secondary">
          Quit smoking medications →
        </ButtonLink>
      </div>
    </div>
  );
}
