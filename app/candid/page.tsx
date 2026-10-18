import { ButtonLink, ButtonRow } from "@/components/ButtonLink";
import { InConfidence } from "@/components/Callout";
import { OutcomeList } from "@/components/OutcomeList";
import { PageHeader } from "@/components/PageHeader";
import { Roadmap } from "@/components/Roadmap";
import { Section } from "@/components/Section";
import { Status } from "@/components/Status";
import { audiences } from "@/content/candid";
import { mailto } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import styles from "./candid.module.css";

export const metadata = pageMetadata({
  title: "Candid",
  description:
    "Candid, the flagship product of Ymir Labs: AI agents designed to get cheaper on work they’ve done before, take corrections mid-task, and run on ordinary hardware, even offline.",
  path: "/candid",
  og: "candid",
});

const placements = [
  { where: "On a laptop, offline", what: "Small versions designed for ordinary laptops. Data can stay on the device and costs stay predictable." },
  { where: "In the cloud", what: "Larger versions for heavier work." },
  { where: "On your own servers", what: "For organisations that need to keep data on their own infrastructure." },
];

const businessModel = [
  "A usage-based API for teams.",
  "Licences for self-hosted versions.",
  "Lab services for engineering teams and universities.",
  "Education packages.",
  "Small models, free and open.",
];

export default function CandidPage() {
  return (
    <>
      <PageHeader
        eyebrow="Candid · Flagship product"
        title="AI agents that get cheaper as they work."
        lede={
          <p>
            Candid is designed to get faster and cheaper on work it has done before, to take a change of mind partway through a
            long task without starting over, and to run as small models on ordinary hardware, even offline.
          </p>
        }
      >
        <Status kind="research" />
        <span className="muted">In research and design. It will be built once the lab is funded.</span>
      </PageHeader>

      <Section id="outcomes" eyebrow="What it will do" number="01" title="Five outcomes.">
        <OutcomeList />
      </Section>

      <Section id="for" tone="tint" eyebrow="Who it’s for" number="02" title="Built for people who pay for compute, or can’t.">
        <ul className={styles.audiences}>
          {audiences.map((a) => (
            <li key={a.title}>
              <h3>{a.title}</h3>
              <p>{a.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="where" eyebrow="Where it runs" number="03" title="Where people already are.">
        <ul className={styles.placements}>
          {placements.map((p) => (
            <li key={p.where}>
              <h3>{p.where}</h3>
              <p>{p.what}</p>
            </li>
          ))}
        </ul>
        <p className={styles.platforms}>
          <span className={styles.platformsLabel}>Designed for</span>
          <span>Windows</span>
          <span>macOS</span>
          <span>Linux</span>
        </p>
      </Section>

      <Section id="roadmap" tone="tint" layout="stacked" eyebrow="Roadmap" number="04" title="What we plan to show, and when.">
        <Roadmap />
      </Section>

      <Section id="model" eyebrow="Business model" number="05" title="How it will pay for itself.">
        <ul className={styles.model}>
          {businessModel.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
        <p className="muted">Candid has no customers or revenue today. This is the intended model, not a description of current business.</p>
      </Section>

      <Section
        id="design-partners"
        tone="inverse"
        eyebrow="Design partners"
        number="06"
        title="Help shape it before it exists."
        intro={
          <p>
            We are looking for a small number of teams to talk to while Candid is designed: teams running long software projects,
            engineering groups and universities that run experiments, and organisations whose data has to stay on their own
            infrastructure.
          </p>
        }
      >
        <ButtonRow>
          <ButtonLink href={mailto("Candid: design partner")}>Talk to us about Candid</ButtonLink>
        </ButtonRow>
      </Section>

      <Section id="depth" eyebrow="How it works" number="07" title="The technical approach.">
        <div className="prose">
          <p>
            This page describes what Candid is designed to do, not how. That is deliberate while the work is unpublished. Candid
            is its own architecture, to be built from scratch once the lab is funded.
          </p>
        </div>
        <InConfidence />
      </Section>
    </>
  );
}
