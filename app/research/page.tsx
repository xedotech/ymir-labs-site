import Link from "next/link";
import { ButtonLink, ButtonRow } from "@/components/ButtonLink";
import { InConfidence } from "@/components/Callout";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { Status } from "@/components/Status";
import { researchQuestions } from "@/content/candid";
import { pageMetadata } from "@/lib/metadata";
import styles from "./research.module.css";

export const metadata = pageMetadata({
  title: "Research",
  description:
    "Three research questions on compute-efficient AI, how we intend to measure progress, and our commitment to publishing results, including the ones that fail.",
  path: "/research",
  og: "research",
});

const publishing = [
  {
    title: "Results with their method",
    body: "Every result is published with what is needed to reproduce it: the test set, the baseline it was compared against, and how uncertainty was measured.",
  },
  {
    title: "Failures included",
    body: "Negative and inconclusive results are recorded and published alongside positive ones. A result that sits within noise is reported as within noise.",
  },
  {
    title: "Clear labels on everything else",
    body: "Anything not yet measured is labelled as research, a plan or a concept. We don’t round intentions up to results.",
  },
];

export default function ResearchPage() {
  return (
    <>
      <PageHeader
        eyebrow="Research"
        title="Three questions, measured in the open."
        lede={
          <p>
            Ymir Labs works on one problem: how to get far more useful intelligence out of every unit of compute. We have broken
            it into three questions, each of which can be checked.
          </p>
        }
      />

      <Section id="questions" eyebrow="The questions" number="01" title="What we’re trying to find out.">
        <ol className={styles.questions}>
          {researchQuestions.map((q, i) => (
            <li key={q} className={styles.question}>
              <span className={styles.qNum} aria-hidden="true">
                Q{i + 1}
              </span>
              <p className={styles.qText}>{q}</p>
              <Status kind="research" />
            </li>
          ))}
        </ol>
        <p className="muted">
          These map directly onto what Candid is designed to do: get cheaper on familiar work, take corrections mid-task, and
          make predictions that are checked against real hardware. <Link href="/candid">See Candid</Link>
        </p>
      </Section>

      <Section
        id="measure"
        tone="tint"
        eyebrow="Keeping score"
        number="02"
        title="How we’ll know if it works."
        intro={<p>Two numbers, reported together. The first is the goal. The second is how you decide whether to believe the first.</p>}
      >
        <div className={styles.scores}>
          <article className={styles.score}>
            <p className={styles.scoreKicker}>Measure one</p>
            <h3>Useful work per unit of compute</h3>
            <p>
              Not benchmark points and not model size. How much real work gets done for the compute it costs, and whether that
              ratio improves as a system gains experience.
            </p>
            <Status kind="planned" />
          </article>
          <article className={styles.score}>
            <p className={styles.scoreKicker}>Measure two</p>
            <h3>Predictions that hold up</h3>
            <p>
              The share of our predictions that hold up when checked for real. For simulated experiments, that means comparing
              against measurements on a physical bench. The first such comparison is planned for November 2026, with timing
              dependent on funding.
            </p>
            <Status kind="planned" />
          </article>
        </div>
      </Section>

      <Section id="publishing" eyebrow="Publishing" number="03" title="What we publish, and how.">
        <ul className={styles.publishing}>
          {publishing.map((p) => (
            <li key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </li>
          ))}
        </ul>
        <div className={styles.example}>
          <p className={styles.exampleKicker}>
            <Status kind="measured" /> A worked example
          </p>
          <p>
            REN, a solo proof of concept by the founder, was evaluated on a held-out test set against its untouched base model,
            with 95% bootstrap confidence intervals. It counts a result as better only when the interval excludes zero. Six of
            eight measures cleared that bar. The one it was trained for did not, and the page says so.
          </p>
          <ButtonRow>
            <ButtonLink href="/ren" variant="secondary">
              Read the REN results
            </ButtonLink>
          </ButtonRow>
        </div>
      </Section>

      <Section id="depth" tone="tint" eyebrow="Method" number="04" title="On technical detail.">
        <div className="prose">
          <p>
            We publish questions, measurements and results. We don&rsquo;t publish how Candid works internally while it is
            being designed. That is a deliberate choice, not an absence: the research specification exists.
          </p>
        </div>
        <InConfidence />
        <p className="muted">
          The principles behind all of this are on one page. <Link href="/how-we-work">How we work</Link>
        </p>
      </Section>
    </>
  );
}
