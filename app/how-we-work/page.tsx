import Link from "next/link";
import { ButtonLink } from "@/components/ButtonLink";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { StatusLegend } from "@/components/Status";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "How we work",
  description: "The rules Ymir Labs follows when it runs experiments and when it writes about them, including on this site.",
  path: "/how-we-work",
  og: "how-we-work",
});

const rules: { title: string; body: React.ReactNode }[] = [
  {
    title: "We show evidence before we announce anything.",
    body: "Tests, sources and reproducible experiments come first. If we cannot show it, we do not say it.",
  },
  {
    title: "We plan for the long term.",
    body: "Each step has to work before the next one starts.",
  },
  {
    title: "We use hardware anyone can get.",
    body: (
      <>
        We learn real workloads on hardware anyone can get before taking on the cost and risk of anything bespoke. REN was
        trained entirely on free GPUs.
      </>
    ),
  },
  {
    title: "Every expansion has a stop condition.",
    body: "Before we grow, the next step has to pass technical, safety, legal and funding checks, each with a condition under which we stop.",
  },
  {
    title: "We only publish what exists.",
    body: "Anything not built or measured is labelled as research or a plan.",
  },
  {
    title: "We write the hypothesis first.",
    body: "We write down what we expect before running an experiment, and compare against a cheap, simple baseline. Otherwise almost any result can be made to look like a win.",
  },
  {
    title: "We keep failed and inconclusive results.",
    body: "They are published with the rest, and a result within noise is reported as within noise.",
  },
  {
    title: "Training data has to be traceable.",
    body: "Training data should be licensed and traceable, and test sets checked for overlap with training data. REN’s data came from openly licensed sets and programmatic generators, with no outputs from OpenAI or Anthropic models.",
  },
  {
    title: "People can correct the system partway through.",
    body: "Systems should be easy to correct mid-task and easy to undo.",
  },
  {
    title: "People should stay because it works.",
    body: "We want people to rely on what we build because it is reliable and documented, not because leaving is hard.",
  },
];

export default function HowWeWorkPage() {
  return (
    <>
      <PageHeader
        title="How we work"
        lede={<p>The rules the lab follows when it runs experiments and when it writes about them, including on this site.</p>}
      />

      <Section id="rules" title="Rules">
        <ol className="numbered">
          {rules.map((r) => (
            <li key={r.title}>
              <h3>{r.title}</h3>
              <p>{r.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="labels" title="Labels on this site">
        <p className="prose">
          Where a claim describes work that is not finished, it carries one of three labels. The labels change as the work
          does, and each change is dated in the <Link href="/log">log</Link>.
        </p>
        <StatusLegend />
        <div className="links">
          <ButtonLink href="/ren">REN results</ButtonLink>
        </div>
      </Section>
    </>
  );
}
