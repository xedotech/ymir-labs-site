import { ButtonLink } from "@/components/ButtonLink";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { mailto } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Early team",
  description:
    "Ymir Labs is one person today. Once it is funded, the first hires will be engineers in machine learning, systems, and simulation and robotics.",
  path: "/early-team",
  og: "early-team",
});

const roles = [
  { title: "Machine learning", body: "Training and evaluating models, with held-out tests, honest baselines and intervals on every result." },
  { title: "Systems", body: "Making capable models run well on ordinary hardware, from laptops working offline to an organisation’s own servers." },
  { title: "Simulation and robotics", body: "Building the virtual lab, and checking its predictions against measurements on a physical bench and a real robot arm." },
];

const include = [
  "A few lines on what you have built, and what you measured about it.",
  "A link to work you are proud of: code, a write-up, or a result.",
  "Which of the three areas interests you.",
];

export default function EarlyTeamPage() {
  return (
    <>
      <PageHeader
        title="Early team"
        lede={
          <p>
            Today the lab is one person. Once it is funded, the first hires will be engineers in machine learning, systems, and
            simulation and robotics. We would like to hear from you now.
          </p>
        }
      />

      <Section id="roles" title="Planned roles">
        <ul className="ruled">
          {roles.map((r) => (
            <li key={r.title}>
              <h3>{r.title}</h3>
              <p>{r.body}</p>
            </li>
          ))}
        </ul>
        <p className="prose">We cannot offer start dates or terms until the lab is funded.</p>
      </Section>

      <Section id="apply" title="What to send">
        <ul className="ruled">
          {include.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
        <div className="links">
          <ButtonLink href={mailto("Early team")} variant="primary">
            Email the founder
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
