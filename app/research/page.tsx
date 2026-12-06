import { ButtonLink } from "@/components/ButtonLink";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { researchQuestions } from "@/content/candid";
import { mailto, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Research",
  description: "Three open questions on compute-efficient AI, how we will measure answers to them, and what we publish.",
  path: "/research",
  og: "research",
});

const publishing = [
  "Every result is published with its method: the test set, the baseline and how uncertainty was measured.",
  "Negative and inconclusive results are published too.",
  "Anything not yet measured is labelled as research or a plan.",
];

export default function ResearchPage() {
  return (
    <>
      <PageHeader title="Research" lede={<p>Three open questions, and how we will measure answers to them.</p>}>
        <ButtonLink href="/ren" variant="primary">
          See how REN was reported
        </ButtonLink>
      </PageHeader>

      <Section id="questions" title="Questions">
        <ol className="numbered">
          {researchQuestions.map((q) => (
            <li key={q}>
              <p>{q}</p>
            </li>
          ))}
        </ol>
        <p className="prose">All three are in research. None has a published result yet.</p>
      </Section>

      <Section id="measure" title="How we will measure progress">
        <div className="prose">
          <p>
            <strong>Useful work per unit of compute:</strong> how much real work gets done for the compute it costs, and
            whether that improves as a system gains experience.
          </p>
          <p>
            <strong>Predictions that hold up:</strong> the share of our predictions that survive a real check. For simulated
            experiments, that means a measurement on a physical bench. The first comparison is planned for after funding.
          </p>
        </div>
      </Section>

      <Section id="publishing" title="What we publish">
        <ol className="numbered">
          {publishing.map((p) => (
            <li key={p}>
              <p>{p}</p>
            </li>
          ))}
        </ol>
        <p className="prose">
          We publish questions and results. We do not publish how Candid works while it is being designed. Funders and
          researchers can ask for a technical briefing: email <a href={mailto("Technical briefing")}>{site.email}</a>.
        </p>
      </Section>
    </>
  );
}
