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

const PUBLISHED = "2026-12-10";
const MODIFIED = "2026-12-10";
const CAMPAIGN = "article_smokers-cough";
const PATH = "/smokers-cough";

const TITLE = "Smoker's Cough: Causes, Brown Phlegm, What to Do";
const DESCRIPTION =
  "What a smoker's cough is, why you may cough up brown mucus, the warning signs that need a doctor, and what changes when you quit smoking.";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  type: "article",
  publishedTime: PUBLISHED,
  modifiedTime: MODIFIED,
  keywords: [
    "smoker's cough",
    "coughing up brown mucus smoker",
    "cough caused by smoking",
    "smoker's cough symptoms",
    "smokers cough remedies",
  ],
});

const LINK =
  "font-medium text-teal-800 underline decoration-teal-300 underline-offset-2 hover:text-teal-950";

type Source = { label: string; href: string; publisher: string };

const SOURCES: Source[] = [
  {
    label: "Cough",
    href: "https://www.nhs.uk/conditions/cough/",
    publisher: "NHS",
  },
  {
    label: "Chronic obstructive pulmonary disease (COPD): symptoms",
    href: "https://www.nhs.uk/conditions/chronic-obstructive-pulmonary-disease-copd/symptoms/",
    publisher: "NHS",
  },
  {
    label: "Bronchitis",
    href: "https://www.nhs.uk/conditions/bronchitis/",
    publisher: "NHS",
  },
  {
    label: "Lung cancer: symptoms",
    href: "https://www.nhs.uk/conditions/lung-cancer/symptoms/",
    publisher: "NHS",
  },
  {
    label: "Coughing up blood (Medical Encyclopedia)",
    href: "https://medlineplus.gov/ency/article/003073.htm",
    publisher: "MedlinePlus, U.S. National Library of Medicine",
  },
];

const faqItems = [
  {
    question: "Is a smoker's cough normal?",
    answer:
      "It is common, but it is not something to ignore. The NHS lists smoking as a cause of cough, and says to see a GP if a cough lasts more than 3 weeks. A cough that will not go away and brings up phlegm is also a listed symptom of COPD, a lung condition caused mainly by smoking.",
  },
  {
    question: "What color phlegm is a warning sign?",
    answer:
      "Color alone cannot tell you what is wrong. The signs that matter are blood or blood-stained mucus, a cough that lasts more than 3 weeks, fever, chest pain, trouble breathing, or losing weight for no reason. The NHS and MedlinePlus both say to get medical help for coughing up blood.",
  },
  {
    question: "Does a smoker's cough mean I have COPD?",
    answer:
      "Not necessarily. But the NHS lists a cough that does not go away and has mucus, getting out of breath doing things that used to be easy, and frequent chest infections as COPD symptoms. If that sounds like you, see a GP. A breathing test can check how well your lungs are working.",
  },
  {
    question: "Will my cough go away if I quit smoking?",
    answer:
      "For many people the cough eases after quitting, though it can briefly feel worse first as your airways clear. Our guide to coughing after quitting smoking covers what to expect. If a cough lasts more than 3 weeks, get it checked either way.",
  },
  {
    question: "Why is my smoker's cough worse in the morning?",
    answer:
      "We could not find a reliable source that explains the morning pattern, so we will not guess. What matters is how long the cough lasts and whether it brings up blood or comes with other warning signs. If it has gone on for 3 weeks or more, see a GP.",
  },
  {
    question: "Can vapers get a cough like this too?",
    answer:
      "Vaping can irritate your airways and cause coughing for some people, and a cough that lasts more than 3 weeks should be checked whatever you use. The warning signs in this guide apply to anyone.",
  },
  {
    question: "When should I see a doctor about my cough?",
    answer:
      "See a GP if you have had a cough for more than 3 weeks, you are losing weight for no reason, or you keep getting chest infections. Get urgent help if you cough up blood, find it hard to breathe, or have chest pain (NHS).",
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

export default function SmokersCoughPage() {
  const articleJsonLd = buildArticleJsonLd({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    datePublished: PUBLISHED,
    dateModified: MODIFIED,
    author: { name: AUTHOR.name, url: AUTHOR.url },
    reviewer: { name: MEDICAL_REVIEWER.name, url: MEDICAL_REVIEWER.url },
    isMedical: true,
    about: { "@type": "MedicalCondition", name: "Chronic cough" },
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
          { name: "Smoker's cough", path: PATH },
        ]}
      />

      <ArticleHeader
        kicker="Smoking and your lungs"
        title="Smoker's cough: what it is and when to see a doctor"
        datePublished={PUBLISHED}
        dateModified={MODIFIED}
        campaign={CAMPAIGN}
        actions={
          <ButtonLink href="/guides/cough" variant="secondary">
            Cough after quitting →
          </ButtonLink>
        }
      >
        <p>
          <strong className="font-semibold text-ink">Updated December 2026.</strong> A cough that
          hangs around is one of the most common signs that smoking is affecting your lungs. Here
          is what a smoker&apos;s cough is, which signs need a doctor, and what quitting changes.
        </p>
      </ArticleHeader>

      <TableOfContents
        items={[
          { id: "quick-answer", label: "Quick answer" },
          { id: "symptoms", label: "Smoker's cough symptoms" },
          { id: "brown-phlegm", label: "Brown phlegm" },
          { id: "when-to-see-a-doctor", label: "When to see a doctor" },
          { id: "copd", label: "Could it be COPD?" },
          { id: "what-helps", label: "What helps" },
          { id: "after-quitting", label: "After you quit" },
          { id: "faq", label: "Frequently asked questions" },
          { id: "sources", label: "Sources" },
        ]}
      />

      <section id="quick-answer" className="scroll-mt-24">
        <QuickAnswerBox
          answer="A smoker's cough is a cough that keeps coming back or will not go away in someone who smokes. It is common, but it is not something to wave off. See a GP if it lasts more than 3 weeks, and get help right away if you cough up blood, find it hard to breathe, or have chest pain. Quitting is the main thing that helps."
          facts={[
            "The NHS lists smoking as a cause of cough and says to see a GP if a cough lasts more than 3 weeks.",
            "A cough that does not go away and brings up phlegm is a listed symptom of COPD (NHS).",
            "Coughing up blood always needs a call to a clinician (MedlinePlus).",
          ]}
        />
      </section>

      <Section id="symptoms" title="Smoker's cough symptoms">
        <P>
          There is no single test for a &quot;smoker&apos;s cough&quot;, and doctors do not use it
          as a diagnosis. It is a plain-English name for a cough linked to smoking. These are the
          signs people usually mean:
        </P>
        <Bullets
          items={[
            "A cough that keeps coming back or lasts weeks",
            "Mucus (phlegm) that you cough up",
            "Getting out of breath doing things that used to be easy",
            "Chest infections that come back often",
          ]}
        />
        <P>
          The last three are also listed by the NHS as symptoms of COPD, so they are worth taking
          seriously. Smoke is one of several things that can cause a cough. The NHS says most
          coughs come from a cold or flu, and other causes include heartburn, allergies and
          infections like bronchitis. That is why a cough that will not clear up needs checking.
        </P>
      </Section>

      <InlineAppCta campaign={CAMPAIGN}>
        Thinking about quitting? Blou is an iPhone app with a visual timeline, lung checks and SOS
        craving help for the hard moments. {PRICING_SHORT}.
      </InlineAppCta>

      <Section id="brown-phlegm" title="Why am I coughing up brown mucus?">
        <P>
          Color alone cannot tell you what is going on, and we will not guess a cause from it. What
          matters more is whether there is blood in it. The NHS says to see a GP if you cough up
          blood or blood-stained mucus, and MedlinePlus says to contact your provider any time you
          cough up blood, even with no other symptoms.
        </P>
        <P>
          Blood from the lungs can look bright red or rust-colored, and sometimes it shows up as
          streaks in the mucus (MedlinePlus). If you are not sure whether what you see is blood,
          treat it as if it is and call a clinician.
        </P>
      </Section>

      <Section id="when-to-see-a-doctor" title="When to see a doctor about a smoker's cough" tone="amber">
        <P>These lists come from the NHS.</P>
        <P>
          <strong>See a GP if:</strong>
        </P>
        <Bullets
          items={[
            "You have had a cough for more than 3 weeks",
            "You are losing weight for no reason",
            "You keep getting chest infections",
            "You are getting out of breath doing things that never used to take much effort",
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
            "You feel very unwell",
          ]}
        />
        <P>
          In the US, call your doctor or urgent care, or call 911 for severe trouble breathing or
          chest pain. A cough is rarely a sign of something serious like lung cancer (NHS), but a
          cough that is not going away is on the NHS list of lung cancer symptoms, which is one
          more reason not to wait.
        </P>
      </Section>

      <Section id="copd" title="Could my smoker's cough be COPD?">
        <P>
          It could be. COPD is a group of lung conditions that includes chronic bronchitis and
          emphysema. The NHS says you are more likely to get it if you smoke or used to smoke. The
          symptoms start gradually and get worse over time.
        </P>
        <P>
          If you have a cough with phlegm that will not go away, plus breathlessness or frequent
          chest infections, ask a doctor about a breathing test (spirometry). Only a test can tell
          you. The earlier it is found, the more you can do. The NHS calls quitting smoking the
          main thing you can do to improve COPD.
        </P>
      </Section>

      <Section id="what-helps" title="What helps a smoker's cough?">
        <P>
          The biggest thing is to stop smoking. Nothing else removes the cause. For the cough
          itself, the NHS says decongestants and cough medicines containing codeine will not stop
          a cough, and that a pharmacist can advise on what may help you cough less.
        </P>
        <P>
          Home care will not replace a checkup. If your cough has gone past 3 weeks, book the
          appointment first. If you take any medicine for your lungs, keep taking it as prescribed.
        </P>
        <P>
          Blou is not a medical device and does not treat a cough. It can help with the quitting
          part: SOS craving help when an urge hits, lung checks, and a timeline that shows each
          smoke-free day adding up.
        </P>
      </Section>

      <Section id="after-quitting" title="Does a smoker's cough go away after you quit?">
        <P>
          For many people it eases, though some notice the cough for a while after stopping. That
          is covered in detail in our guide to{" "}
          <Link href="/guides/cough" className={LINK}>
            how long a cough lasts after quitting smoking
          </Link>
          . If a cough lasts more than 3 weeks, get it checked whether you have quit or not.
        </P>
        <P>
          If you slip, that does not erase your progress. Pick the quit date back up. Our{" "}
          <Link href="/quit-smoking-timeline" className={LINK}>
            quit smoking timeline
          </Link>{" "}
          shows what the first weeks and months can look like, and you can read whether your{" "}
          <Link href="/can-lungs-heal-after-smoking" className={LINK}>
            lungs can heal after smoking
          </Link>
          . See how{" "}
          <Link href="/smokers-lungs-vs-healthy-lungs" className={LINK}>
            smokers&apos; lungs compare to healthy lungs
          </Link>
          , or read about{" "}
          <Link href="/guides/shortness-of-breath" className={LINK}>
            shortness of breath
          </Link>
          .
        </P>
      </Section>

      <section id="faq" className="scroll-mt-24">
        <FaqSection items={faqItems} />
      </section>

      <EndAppCta
        campaign={CAMPAIGN}
        title="Ready to stop smoking? Start with a plan"
        description="Blou helps you quit smoking with SOS craving help, lung checks and a visual timeline. Free trial, then a subscription. Cancel anytime in the App Store."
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
          you, talk to a clinician. Reviewed against public NHS and MedlinePlus guidance.
        </p>
      </section>

      <div className="flex flex-wrap items-center gap-3">
        <ButtonLink href="/guides/cough" variant="secondary">
          Cough after quitting →
        </ButtonLink>
        <ButtonLink href="/quit-smoking-timeline" variant="secondary">
          Quit smoking timeline →
        </ButtonLink>
        <ButtonLink href="/quit-smoking-app-for-iphone" variant="secondary">
          Quit smoking app for iPhone →
        </ButtonLink>
      </div>
    </div>
  );
}
