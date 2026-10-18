import Link from "next/link";
import { ButtonLink, ButtonRow } from "@/components/ButtonLink";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { StatusLegend } from "@/components/Status";
import { pageMetadata } from "@/lib/metadata";
import styles from "./how-we-work.module.css";

export const metadata = pageMetadata({
  title: "How we work",
  description:
    "The principles behind Ymir Labs: evidence over spectacle, build for decades, available hardware before custom hardware, gates before scale, and a label on every claim.",
  path: "/how-we-work",
  og: "how-we-work",
});

const principles: { title: string; body: React.ReactNode }[] = [
  {
    title: "Evidence over spectacle.",
    body: "Tests, sources and reproducible experiments come before announcements. If we can’t show it, we don’t say it.",
  },
  {
    title: "Build for decades.",
    body: "Research before hype. Prototypes before promises. We are building a lab meant to last, so each step has to be real before the next one starts.",
  },
  {
    title: "Available hardware before custom hardware.",
    body: (
      <>
        We learn real workloads on hardware anyone can get before taking on the cost and risk of anything bespoke. REN was trained
        entirely on free GPUs. <Link href="/ren">See REN</Link>
      </>
    ),
  },
  {
    title: "Gates before scale.",
    body: "Every expansion has to pass a gate first: technical, safety, legal and funding tests, each with a condition under which we stop. Growth is earned, stage by stage.",
  },
  {
    title: "Publish only what exists.",
    body: "Everything else is labelled as research, a plan or a concept. This site follows the rule: every claim that isn’t a plain fact carries a label.",
  },
  {
    title: "Write the hypothesis first.",
    body: "We write down what we expect before running an experiment, and compare against a cheap, simple baseline. Otherwise almost any result can be made to look like a win.",
  },
  {
    title: "Keep the failures.",
    body: "Negative and inconclusive results are recorded and published alongside the rest. A result within noise is still information, and it is reported as exactly that.",
  },
  {
    title: "Data you can trace.",
    body: "Training data should be licensed and traceable, and test sets checked for overlap with training data. REN’s data came from openly licensed sets and programmatic generators, with no outputs from OpenAI or Anthropic models.",
  },
  {
    title: "People stay in charge.",
    body: "Systems should be easy to correct partway through, and their work easy to undo. It is one of the outcomes Candid is designed for, and a standard for everything we build.",
  },
  {
    title: "Earn reliance. Never trap it.",
    body: "We want people to depend on what we build because it is reliable, documented and efficient, never because leaving is hard.",
  },
];

export default function HowWeWorkPage() {
  return (
    <>
      <PageHeader
        eyebrow="How we work"
        title="Measure, then claim."
        lede={
          <p>
            A research lab is only as good as its claims. A deep-technology company that claims what it cannot prove does not
            last. So before building anything, we decided how we would make claims, and how we would keep them honest.
          </p>
        }
      />

      <Section id="principles" layout="stacked" eyebrow="Principles" number="01" title="Ten working rules.">
        <ol className={styles.principles}>
          {principles.map((p, i) => (
            <li key={p.title} className={styles.principle}>
              <span className={styles.num} aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className={styles.title}>{p.title}</h3>
              <p className={styles.body}>{p.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        id="labels"
        tone="tint"
        eyebrow="Reading this site"
        number="02"
        title="Every claim carries a label."
        intro={
          <p>
            The doctrine says to publish only what exists and label everything else as proposed. These are the labels you will
            see, and what each one promises.
          </p>
        }
      >
        <StatusLegend />
        <p className="muted">
          The labels change as the work does. When something moves from planned to measured, the change will be dated in the{" "}
          <Link href="/log">log</Link>.
        </p>
      </Section>

      <Section id="example" eyebrow="A worked example" number="03" title="The row we could have hidden.">
        <div className="prose">
          <p>
            REN, the founder&rsquo;s proof of concept, was trained to handle being interrupted mid-answer. On that exact
            measure, it improved from 33 to 35 out of 42, and the confidence interval includes zero. So the results table says
            &ldquo;within noise: not a win yet&rdquo;, in the same type and the same size as the six rows that cleared the bar.
          </p>
          <p>That is what these rules look like in practice.</p>
        </div>
        <ButtonRow>
          <ButtonLink href="/ren">See the full results</ButtonLink>
          <ButtonLink href="/research" variant="secondary">
            The research
          </ButtonLink>
        </ButtonRow>
      </Section>
    </>
  );
}
