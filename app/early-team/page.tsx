import { ButtonLink, ButtonRow } from "@/components/ButtonLink";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { Status } from "@/components/Status";
import { mailto } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Early team",
  description:
    "Ymir Labs is one person today. Subject to funding, the first hires will be engineers in machine learning, systems, and simulation and robotics.",
  path: "/early-team",
  og: "early-team",
});

const roles = [
  {
    title: "Machine learning",
    body: "Training and evaluating models, held to the standard on the REN page: held-out tests, honest baselines, intervals on everything.",
  },
  {
    title: "Systems",
    body: "Making capable models run well on ordinary hardware, from laptops working offline to a company’s own servers.",
  },
  {
    title: "Simulation and robotics",
    body: "Building the virtual lab, and checking its predictions against real measurements on a physical bench and a real robot arm.",
  },
];

const include = [
  "A few lines on what you have built, and what you measured about it.",
  "A link to work you’re proud of: code, a write-up, or a result.",
  "Which of the three areas interests you, or why something else should be a fourth.",
];

export default function EarlyTeamPage() {
  return (
    <>
      <PageHeader
        eyebrow="Early team"
        title="Three roles, planned for when we’re funded."
        lede={
          <p>
            Today the team is one person. Subject to funding, the first hires will be engineers in three areas. If you would like
            to be part of it when it starts, we&rsquo;d like to hear from you now.
          </p>
        }
      >
        <Status kind="planned" />
        <span className="muted">Subject to funding.</span>
      </PageHeader>

      <Section id="roles" layout="stacked" eyebrow="Planned roles" number="01" title="Where we expect to hire first.">
        <ul className="cards cards--3">
          {roles.map((r) => (
            <li key={r.title}>
              <h3>{r.title}</h3>
              <p className="grow">{r.body}</p>
              <ButtonLink href={mailto(`Early team: ${r.title}`)} variant="text">
                Write to us
              </ButtonLink>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="honest" tone="tint" eyebrow="Plainly" number="02" title="What we can and can’t say yet.">
        <div className="prose">
          <p>
            These roles depend on funding, so we can&rsquo;t offer start dates or terms yet, and we won&rsquo;t make promises we
            can&rsquo;t keep. What we can offer now is a real conversation about the work.
          </p>
        </div>
      </Section>

      <Section id="apply" eyebrow="Reaching out" number="03" title="What to send.">
        <ul className="ruled">
          {include.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
        <ButtonRow>
          <ButtonLink href={mailto("Early team")}>Email the founder</ButtonLink>
        </ButtonRow>
      </Section>
    </>
  );
}
