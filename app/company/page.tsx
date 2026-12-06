import Link from "next/link";
import { NutinLogo } from "@/components/Logo";
import { Section } from "@/components/Section";
import { Status, type StatusKind } from "@/components/Status";
import { mailto } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import styles from "./company.module.css";

export const metadata = pageMetadata({
  title: "Nutin Technologies",
  description:
    "Nutin Technologies is the parent company of Ymir Labs. It works on infrastructure, tools and research that let organisations run AI and computing on hardware and terms they control.",
  path: "/company",
  og: "company",
});

const programmes: { name: string; body: React.ReactNode; status?: StatusKind }[] = [
  {
    name: "Ymir Labs",
    body: "The AI research lab, working on more useful intelligence per unit of compute, and designing Candid.",
    status: "research",
  },
  {
    name: "Nutin Cloud",
    body: (
      <>
        A provider-neutral workflow to help organisations assess, plan, move and operate workloads, with clear evidence about
        where data lives and which controls are in place. Not launched. Seeking design partners:{" "}
        <a href={mailto("Nutin Cloud: design partner")}>get in touch</a>.
      </>
    ),
    status: "development",
  },
  {
    name: "Nutin Constructs",
    body: "Small edge-infrastructure units assembled from available hardware and operated through Nutin Cloud. A concept, not yet in development.",
  },
  {
    name: "Compute and memory hardware",
    body: "Longer-horizon research into efficient compute and memory hardware. Exploratory only.",
  },
];

export default function CompanyPage() {
  return (
    <>
      <header className={styles.header}>
        <div className="container">
          <div className={styles.headerInner}>
            <NutinLogo className={styles.logo} />
            <h1>Nutin Technologies</h1>
            <p className="lede">
              Nutin Technologies is the parent company of Ymir Labs. It works on infrastructure, tools and research that let
              organisations run AI and computing on hardware and terms they control. It is not yet incorporated and will
              incorporate on funding.
            </p>
          </div>
        </div>
      </header>

      <Section id="why" title="Why it exists">
        <div className="prose">
          <p>
            Most organisations rent the compute, models and cloud they depend on, on terms set somewhere else. Nutin starts from
            the belief that more of them should be able to run that technology themselves, and see clearly where their data
            lives and what protects it.
          </p>
          <p>
            The next limits on AI are not only about model quality. They are about the cost of running models, the energy they
            use, how data moves, and whether the place it runs can be trusted. Each Nutin programme works on one of those limits.
          </p>
          <p>
            The rules the company and the lab work by are on <Link href="/how-we-work">How we work</Link>.
          </p>
        </div>
      </Section>

      <Section id="programmes" title="Programmes">
        <ul className="ruled">
          {programmes.map((p) => (
            <li key={p.name}>
              <div className={styles.head}>
                <h3>{p.name}</h3>
                {p.status ? <Status kind={p.status} /> : null}
              </div>
              <p>{p.body}</p>
            </li>
          ))}
        </ul>
        <p className="prose muted">
          Over the long term, Nutin intends to work deeper down the stack, from infrastructure toward compute, memory and
          energy, as evidence and resources allow. This is a direction, not a plan with dates.
        </p>
      </Section>
    </>
  );
}
