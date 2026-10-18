import Link from "next/link";
import { ButtonLink, ButtonRow } from "@/components/ButtonLink";
import { Callout } from "@/components/Callout";
import { PageHeader } from "@/components/PageHeader";
import { ResultsLegend, ResultsTable } from "@/components/ResultsTable";
import { Section } from "@/components/Section";
import { Status } from "@/components/Status";
import { StepBar, TrainingFacts } from "@/components/TrainingFacts";
import { dataProvenance, renResults, renRound } from "@/content/ren";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import styles from "./ren.module.css";

export const metadata = pageMetadata({
  title: "REN: a proof of concept",
  description:
    "REN is a solo proof of concept by the founder of Ymir Labs: a model trained and evaluated rigorously on free GPUs, with every result published, including the one within noise.",
  path: "/ren",
  og: "ren",
});

const words = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
const word = (n: number) => words[n] ?? String(n);
const better = renResults.filter((r) => r.verdict === "better").length;
const noise = renResults.find((r) => r.verdict === "within-noise");

const method = [
  { term: "Test set", detail: "Held out from training, and checked for overlap with the training data." },
  { term: "Baseline", detail: `The untouched base model, ${renRound.baseModel}, evaluated in the same session.` },
  { term: "Uncertainty", detail: "95% bootstrap confidence intervals on every comparison." },
  { term: "The bar", detail: "A result counts as better only when the interval excludes zero." },
];

export default function RenPage() {
  return (
    <>
      <PageHeader
        eyebrow="REN · Proof of concept"
        title="What one person can do on free GPUs."
        lede={
          <p>
            REN shows that one person with zero budget can train, evaluate and publish a model rigorously. It has been trained in{" "}
            {word(renRound.rounds)} rounds so far, all on Kaggle&rsquo;s free tier ({renRound.hardware}), and every run and evaluation
            is logged in public.
          </p>
        }
      >
        <Status kind="measured" />
        <a href={site.trainingLog} rel="noopener" className={styles.logLink}>
          Public training log <span aria-hidden="true">↗</span>
        </a>
      </PageHeader>

      <section className={styles.framing} aria-labelledby="framing-title">
        <div className="container">
          <div className={styles.framingInner}>
            <h2 id="framing-title" className={styles.framingTitle}>
              REN is not Candid.
            </h2>
            <p>
              REN is a solo proof of concept by the founder. It is not Candid, not a prototype of Candid, and Candid is not
              built on it. Candid is a separate architecture, to be built from scratch once the lab is funded. REN is here
              because it shows how we work.
            </p>
          </div>
        </div>
      </section>

      <Section id="what" eyebrow="What it is" number="01" title="A model you can interrupt.">
        <div className="prose">
          <p>
            REN is a LoRA fine-tune of the open {renRound.baseModel} model. It is trained so that it can be interrupted
            mid-answer, told to stop, corrected, or given new information, and keep working sensibly.
          </p>
          <p>
            The model weights are private. The training runs and evaluations are not: they are all on the{" "}
            <a href={site.trainingLog} rel="noopener">
              public training log
            </a>
            .
          </p>
        </div>
      </Section>

      <Section
        id="method"
        tone="tint"
        eyebrow="How we tested it"
        number="02"
        title="Same session, same test, honest intervals."
        intro={<p>The figures below are from round five. Each comparison follows the same rules.</p>}
      >
        <dl className={styles.method}>
          {method.map((m) => (
            <div key={m.term}>
              <dt>{m.term}</dt>
              <dd>{m.detail}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section
        id="results"
        layout="stacked"
        eyebrow="Results"
        number="03"
        title={`Clearly better on ${word(better)} of ${word(renResults.length)}. Not yet on the one that matters most.`}
        intro={
          <p>
            Round five against the untouched base model. General knowledge held steady, which means no loss. Handling the
            interruption, the thing REN is trained for, improved but sits within noise.
          </p>
        }
      >
        <div className="stack">
          <ResultsLegend />
          <ResultsTable
            caption={
              <>
                REN round five against base {renRound.baseModel}, on a held-out test set, with 95% bootstrap confidence
                intervals. Scores are proportions from 0 to 1, except calibration, where a lower Brier score is better.
              </>
            }
          />
        </div>
        {noise ? (
          <div className={styles.noiseNote}>
            <h3>The row we&rsquo;d most like to be better.</h3>
            <div className="prose">
              <p>
                REN handled the interruption in {noise.ren.count?.[0]} of {noise.ren.count?.[1]} test cases, against{" "}
                {noise.base.count?.[0]} of {noise.base.count?.[1]} for the base model. That is a gain of two cases on 42, and
                the confidence interval includes zero. By our own rule, that is within noise: not a win yet.
              </p>
              <p>
                We could have left this row off. We didn&rsquo;t, because it is the measure REN exists to move, and because a
                results table with only good rows tells you very little.
              </p>
            </div>
          </div>
        ) : null}
      </Section>

      <Section id="training" tone="tint" layout="stacked" eyebrow="Training" number="04" title="Round five, in numbers.">
        <TrainingFacts />
        <StepBar />
      </Section>

      <Section id="data" eyebrow="Data" number="05" title="Where the data came from.">
        <ul className={styles.provenance}>
          {dataProvenance.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
        <Callout title="Why only one comparison">
          <p>
            REN is compared with its own untouched base model, in the same session, on the same test. That is the comparison
            that isolates what the training did, so it is the only one we report.
          </p>
        </Callout>
        <ButtonRow>
          <ButtonLink href={site.trainingLog}>Open the training log</ButtonLink>
          <ButtonLink href="/log" variant="secondary">
            REN in the lab log
          </ButtonLink>
        </ButtonRow>
        <p className="muted">
          Want to know how this standard carries into Candid? <Link href="/research">Read the research page</Link>.
        </p>
      </Section>
    </>
  );
}
