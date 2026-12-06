import { ButtonLink } from "@/components/ButtonLink";
import { PageHeader } from "@/components/PageHeader";
import { ResultsLegend, ResultsTable } from "@/components/ResultsTable";
import { Section } from "@/components/Section";
import { Status } from "@/components/Status";
import { TrainingFacts } from "@/components/TrainingFacts";
import { dataProvenance, renResults, renRound } from "@/content/ren";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "REN",
  description:
    "REN is a solo proof of concept by the founder of Ymir Labs: a fine-tune of Qwen3.5-9B trained on free GPUs, with every round six result published.",
  path: "/ren",
  og: "ren",
});

const noisy = renResults.filter((r) => r.verdict === "within-noise");

const method = [
  { term: "Test set", detail: "Held out from training, and checked for overlap with the training data." },
  { term: "Baseline", detail: `The untouched base model, ${renRound.baseModel}, evaluated in the same session.` },
  { term: "Uncertainty", detail: "95% bootstrap confidence intervals on every comparison." },
  { term: "Threshold", detail: "A result counts as better only when the interval excludes zero." },
];

export default function RenPage() {
  return (
    <>
      <PageHeader
        title="REN"
        lede={
          <>
            <p>
              REN is a fine-tune of the open {renRound.baseModel} model, trained by the founder alone on Kaggle&rsquo;s free
              tier. It is trained to handle being interrupted mid-answer. It is a solo proof of concept: it is not Candid, and
              Candid is not built on it.
            </p>
            <p>The model weights are private. Every training run and evaluation is on the public training log.</p>
          </>
        }
      >
        <ButtonLink href={site.trainingLog} variant="primary">
          Public training log
        </ButtonLink>
      </PageHeader>

      <Section id="method" title="Method">
        <dl className="kv">
          {method.map((m) => (
            <div key={m.term}>
              <dt>{m.term}</dt>
              <dd>{m.detail}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="results" title="Round six results">
        <p className="prose">
          REN was clearly better than its base model on five of nine measures. General knowledge and code showed no clear
          change, so no loss. Terminal tasks and handling interruptions, the thing REN is trained for, improved but sit within
          noise. Round six is the best REN model so far, and a later round replaces it only if it loses nothing against it.
        </p>
        <ResultsLegend />
        <ResultsTable
          caption={
            <>
              <Status kind="measured" /> REN round six against base {renRound.baseModel}, on a held-out test set, with 95%
              bootstrap confidence intervals. Scores are proportions from 0 to 1, except calibration, where a lower Brier score
              is better.
            </>
          }
        />
        {noisy.length ? (
          <div className="prose">
            <h3>Where the gain is within noise</h3>
            {noisy.map((r) => (
              <p key={r.id} style={{ marginTop: "0.5rem" }}>
                {r.measure}: {r.ren.count?.[0]} of {r.ren.count?.[1]} for REN, against {r.base.count?.[0]} of {r.base.count?.[1]}{" "}
                for the base model.
              </p>
            ))}
            <p style={{ marginTop: "0.5rem" }}>
              In both, the confidence interval includes zero, so by our own threshold the gain is within noise: not a win yet.
            </p>
          </div>
        ) : null}
      </Section>

      <Section id="training" title="Training run">
        <TrainingFacts />
      </Section>

      <Section id="data" title="Data">
        <ul className="ruled">
          {dataProvenance.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
        <p className="prose muted">REN is compared only with its own base model, in the same session, on the same test.</p>
      </Section>
    </>
  );
}
