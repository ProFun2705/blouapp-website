import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { TableOfContents } from "@/components/site/TableOfContents";
import { FaqSection } from "@/components/blou/FaqSection";
import { QuickAnswerBox } from "@/components/marketing/QuickAnswerBox";
import { buildArticleJsonLd, buildMetadata } from "@/lib/seo";
import { AUTHOR, MEDICAL_REVIEWER } from "@/lib/site";
import { ArticleHeader } from "@/components/marketing/ArticleHeader";
import { EndAppCta, InlineAppCta } from "@/components/marketing/AppCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { RelatedGuides } from "@/components/marketing/RelatedGuides";

const PUBLISHED = "2026-05-14";
const MODIFIED = "2026-12-01";
const CAMPAIGN = "article_how-to-help-someone-quit-smoking";

const LINK =
  "font-medium text-teal-800 underline decoration-teal-300 underline-offset-2 hover:text-teal-950";
const CARD = "scroll-mt-24 rounded-2xl border border-teal-200 bg-white p-6 shadow-sm";
const H2 = "text-xl font-semibold text-teal-950";
const BODY = "mt-3 text-sm leading-7 text-teal-900/90";
const LIST = "mt-4 space-y-2 text-sm leading-7 text-teal-900/90";

export const metadata: Metadata = buildMetadata({
  title: "How to help someone quit smoking (without nagging)",
  description:
    "Practical support for partners and friends: what helps, what backfires, scripts for cravings, and how a quit app can be part of the system—not a lecture.",
  path: "/how-to-help-someone-quit-smoking",
  type: "article",
  publishedTime: PUBLISHED,
  modifiedTime: MODIFIED,
  keywords: [
    "how to help someone quit smoking",
    "support partner quit smoking",
    "help friend stop smoking",
    "quit smoking accountability",
  ],
});

type Source = { label: string; href: string; publisher: string };

const SOURCES: Source[] = [
  {
    label: "How to support someone who is quitting",
    href: "https://smokefree.gov/help-others-quit/how-to-support-someone-quitting",
    publisher: "Smokefree.gov",
  },
  {
    label: "How to quit smoking",
    href: "https://www.cdc.gov/tobacco/about/how-to-quit.html",
    publisher: "Centers for Disease Control and Prevention",
  },
  {
    label: "Quit smoking",
    href: "https://www.nhs.uk/better-health/quit-smoking/",
    publisher: "NHS",
  },
];

const faqItems = [
  {
    question: "How can I help someone quit smoking without nagging?",
    answer:
      "Ask what they want from you, then do that. Smokefree.gov says to avoid lecturing, scolding, and counting cigarettes. Listen, offer practical help, and notice small wins like a first full day.",
  },
  {
    question: "What should I say to someone who is trying to quit?",
    answer:
      "Keep it short and warm. Try, “I'm proud of you for trying. What would help most this week?” Open questions about their cravings and stress work better than advice.",
  },
  {
    question: "What should I do if they slip and smoke?",
    answer:
      "Stay calm. Smokefree.gov says anger will not help, since they probably feel guilty already. Remind them of their progress, help them spot what set it off, and plan for the next craving.",
  },
  {
    question: "Should I hide their cigarettes?",
    answer:
      "Ask first. Some people want help clearing out cigarettes and ashtrays on quit day. Others feel controlled. Agree on it together before the quit date.",
  },
  {
    question: "Is gifting a quit app helpful?",
    answer:
      "Only if they want one. Send the link with no pressure and let them set it up. Blou is iPhone-only and a subscription with a free trial, so check that suits them first.",
  },
  {
    question: "Where can they get free help?",
    answer:
      "The CDC lists a free, confidential quitline (1-800-QUIT-NOW) where a coach can help them pick a treatment. The CDC also says counseling plus medication gives the best chance of quitting for good.",
  },
];

export default function HowToHelpSomeoneQuitSmokingPage() {
  const articleJsonLd = buildArticleJsonLd({
    title: "How to help someone quit smoking (without nagging)",
    description:
      "Support strategies for partners and friends helping someone quit smoking.",
    path: "/how-to-help-someone-quit-smoking",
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
          {
            name: "How to help someone quit smoking",
            path: "/how-to-help-someone-quit-smoking",
          },
        ]}
      />

      <ArticleHeader
        kicker="Support guide"
        title="How to help someone quit smoking"
        datePublished={PUBLISHED}
        dateModified={MODIFIED}
        campaign={CAMPAIGN}
        actions={
          <ButtonLink href="/living-with-a-smoker-while-quitting" variant="secondary">
            If you live together →
          </ButtonLink>
        }
      >
        <p>
          To help someone quit smoking, ask what they need, listen, and make bad
          days easier. This guide covers what to say, what backfires, and how to
          support them through cravings, bad moods, and a slip.
        </p>
      </ArticleHeader>

      <TableOfContents
        items={[
          { id: "quick-answer", label: "Quick answer" },
          { id: "what-helps", label: "What helps" },
          { id: "avoid", label: "What backfires" },
          { id: "cravings", label: "Cravings and the first week" },
          { id: "mood", label: "Mood changes" },
          { id: "slip", label: "If they slip" },
          { id: "live-together", label: "If you live together" },
          { id: "free-help", label: "Free help they can use" },
          { id: "faq", label: "Frequently asked questions" },
          { id: "sources", label: "Sources" },
        ]}
      />

      <section id="quick-answer" className="scroll-mt-24">
        <QuickAnswerBox
          answer="Ask what they want from you, listen more than you advise, and skip lectures and cigarette counting. Help with cravings and bad moods in practical ways. If they slip, stay calm and help them restart. Free quitline coaching is available at 1-800-QUIT-NOW."
          facts={[
            "Smokefree.gov says someone who feels supported is more likely to quit for good.",
            "The CDC says counseling plus medication gives the best chance of quitting for good.",
            "This page is written for you, the helper. They can read how to quit smoking for their own plan.",
          ]}
        />
      </section>

      <section id="what-helps" className={CARD}>
        <h2 className={H2}>What helps</h2>
        <p className={BODY}>
          Start with a question, not advice. Smokefree.gov suggests asking what
          triggers their cravings, what has been stressing them, and what you
          could do to make quitting easier. Then listen and let them finish.
        </p>
        <ul className={LIST}>
          <li>Say something simple: “I'm proud of you for trying. I'll help with whatever you need.”</li>
          <li>Ask what they want from you, and do that one thing well.</li>
          <li>Notice small wins out loud: the first full day, the first craving that passed, the first week.</li>
          <li>If you quit yourself, share what worked for you and what was hard.</li>
          <li>Offer rides or company if they are seeing a pharmacist or clinician about nicotine replacement or medication.</li>
        </ul>
        <p className={BODY}>
          If they have not set a plan yet, send them to{" "}
          <Link className={LINK} href="/prepare-to-quit-smoking">
            the prep checklist
          </Link>{" "}
          or{" "}
          <Link className={LINK} href="/how-to-quit-smoking">
            how to quit smoking
          </Link>
          . Let them pick the date and the method.
        </p>
      </section>

      <InlineAppCta campaign={CAMPAIGN}>
        If they want digital support, Blou for iPhone gives them SOS craving
        help on bad days and puts every milestone, like that first full week, on
        one visual timeline.
      </InlineAppCta>

      <section id="avoid" className="scroll-mt-24 rounded-2xl border border-amber-200/80 bg-amber-50/90 p-6 shadow-sm">
        <h2 className={H2}>What backfires</h2>
        <p className={BODY}>
          Smokefree.gov lists several things to avoid. Most of them come down to
          making the person feel watched or judged.
        </p>
        <ul className={LIST}>
          <li>Lecturing, nagging, or scolding about smoking.</li>
          <li>Counting cigarettes or asking, “Did you smoke today?”</li>
          <li>Arguing with them about irritability or a bigger appetite. Both are common in withdrawal.</li>
          <li>Smoking around them, or offering to smoke one together.</li>
          <li>Saying things were easier when they smoked.</li>
          <li>Testing their willpower to see if they are serious.</li>
        </ul>
      </section>

      <section id="cravings" className={CARD}>
        <h2 className={H2}>Help with cravings and the first week</h2>
        <p className={BODY}>
          Cravings come in waves, and you can plan for them. Smokefree.gov
          suggests setting up distractions before the quit date, such as gum,
          a stress ball, water, deep breaths, crunchy snacks, or a walk.
          Put a few in a small quit kit.
        </p>
        <ul className={LIST}>
          <li>Agree on a signal they can send when a craving hits, like a text or a word.</li>
          <li>Offer a walk or a call for the next ten minutes, not a debate about whether they need a cigarette.</li>
          <li>Check in on the days that matter most to them. Ask first which days those are.</li>
          <li>Take over a chore or dinner so they get some quiet time.</li>
        </ul>
        <p className={BODY}>
          Read{" "}
          <Link className={LINK} href="/first-week-quit-smoking">
            the first week without smoking
          </Link>{" "}
          and{" "}
          <Link className={LINK} href="/guides/cravings">
            the cravings guide
          </Link>{" "}
          so you know what they are likely to feel.
        </p>
      </section>

      <section id="mood" className={CARD}>
        <h2 className={H2}>Mood changes: do not take them personally</h2>
        <p className={BODY}>
          Withdrawal can make someone short-tempered, restless, or down.
          Smokefree.gov tells helpers not to take it personally. Skip the
          argument, give them space, and say you are on their side. Celebrate
          progress, whether it is one day, one week, or one year.
        </p>
      </section>

      <section id="slip" className={CARD}>
        <h2 className={H2}>If they slip</h2>
        <p className={BODY}>
          Do not get angry. Smokefree.gov notes they will probably feel guilty
          already. Remind them how far they have come and that they can still
          quit. Then help them work out what set it off, and plan for the next
          one.
        </p>
        <p className={BODY}>
          Avoid “I thought you quit.” Send them to{" "}
          <Link className={LINK} href="/i-smoked-one-cigarette">
            what to do after one cigarette
          </Link>{" "}
          or{" "}
          <Link className={LINK} href="/how-to-stop-a-relapse">
            how to stop a relapse
          </Link>
          . If they are trying again after a longer break, read{" "}
          <Link className={LINK} href="/trying-to-quit-smoking-again">
            trying to quit smoking again
          </Link>
          .
        </p>
      </section>

      <section id="live-together" className={CARD}>
        <h2 className={H2}>If you live together or smoke too</h2>
        <p className={BODY}>
          Quitting is harder when cigarettes are in the house. Talk about where
          you will smoke, or whether you will cut back or quit at the same time.
          Our guide to{" "}
          <Link className={LINK} href="/living-with-a-smoker-while-quitting">
            living with a smoker while quitting
          </Link>{" "}
          covers house rules and what to say when it gets tense.
        </p>
      </section>

      <section id="free-help" className={CARD}>
        <h2 className={H2}>Free help they can use</h2>
        <p className={BODY}>
          The CDC says counseling plus medication together give the best chance
          of quitting for good, and that many of these treatments are free or
          covered by insurance. A free, confidential quitline coach is available
          at 1-800-QUIT-NOW and can help them choose a treatment. Our{" "}
          <Link className={LINK} href="/quit-smoking-help">
            quit smoking help page
          </Link>{" "}
          lists free help by state. Do not tell them to stop any prescribed
          medication. They should ask their clinician.
        </p>
      </section>

      <section id="related" className="scroll-mt-24">
        <RelatedGuides
          slugs={[
            "how-to-quit-smoking",
            "first-week-quit-smoking",
            "living-with-a-smoker-while-quitting",
            "trying-to-quit-smoking-again",
            "cravings",
          ]}
        />
      </section>

      <section id="faq" className="scroll-mt-24">
        <FaqSection items={faqItems} />
      </section>

      <EndAppCta campaign={CAMPAIGN} />

      <section id="sources" className={CARD}>
        <h2 className={H2}>Sources &amp; further reading</h2>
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
          does not replace medical care. If you or the person you are helping has a health
          condition, is pregnant, or takes medication, talk to a clinician before changing how
          nicotine is used.
        </p>
      </section>

      <div className="flex flex-wrap gap-3">
        <ButtonLink href="/prepare-to-quit-smoking" variant="secondary">
          Prep checklist →
        </ButtonLink>
      </div>
    </div>
  );
}
