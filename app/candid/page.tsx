import { ButtonLink } from "@/components/ButtonLink";
import { OutcomeList } from "@/components/OutcomeList";
import { PageHeader } from "@/components/PageHeader";
import { Roadmap } from "@/components/Roadmap";
import { Section } from "@/components/Section";
import { audiences } from "@/content/candid";
import { mailto } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Candid",
  description:
    "Candid is an AI agent designed to get cheaper on work it has done before, take corrections partway through a long task, and run on ordinary hardware, including offline.",
  path: "/candid",
  og: "candid",
});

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
        title="Candid"
        lede={
          <p>
            An AI agent designed to get cheaper on work it has done before, take corrections partway through a long task, and
            run on ordinary hardware, including offline. It is in research and design and will be built once the lab is
            funded.
          </p>
        }
      >
        <ButtonLink href={mailto("Candid: design partner")} variant="primary">
          Email us about Candid
        </ButtonLink>
      </PageHeader>

      <Section id="outcomes" title="What it is designed to do">
        <OutcomeList />
      </Section>

      <Section id="for" title="Who it is for">
        <ul className="ruled">
          {audiences.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </Section>

      <Section id="roadmap" title="Roadmap">
        <Roadmap />
      </Section>

      <Section id="model" title="Business model">
        <ul className="ruled">
          {businessModel.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
        <p className="prose muted">Candid has no customers or revenue today. This is the intended model, not a description of current business.</p>
      </Section>

      <Section id="design-partners" title="Design partners">
        <p className="prose">
          We would like to talk to a small number of teams while Candid is designed: teams running long software projects,
          engineering groups and universities that run experiments, and organisations whose data has to stay on their own
          servers.
        </p>
        <div className="links">
          <ButtonLink href={mailto("Candid: design partner")}>Email us about Candid</ButtonLink>
        </div>
      </Section>
    </>
  );
}
