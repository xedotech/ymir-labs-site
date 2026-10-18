import Link from "next/link";
import { ButtonLink, ButtonRow } from "@/components/ButtonLink";
import { Eyebrow } from "@/components/Eyebrow";
import { NutinLogo } from "@/components/Logo";
import { Section } from "@/components/Section";
import { Status, type StatusKind } from "@/components/Status";
import { mailto } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import styles from "./company.module.css";

export const metadata = pageMetadata({
  title: "Nutin Technologies",
  description:
    "Nutin Technologies, the parent company of Ymir Labs, builds technology for the intelligence economy: infrastructure, tools and research that let organisations run AI and computing they control.",
  path: "/company",
  og: "company",
});

const doctrine = [
  { title: "Evidence over spectacle", body: "Tests, provenance and honest labels outrank ambitious language." },
  { title: "Available hardware before custom hardware", body: "Learn real workloads on systems anyone can buy before taking on hardware risk." },
  { title: "Gates before scale", body: "Every expansion passes technical, safety, legal and funding gates, each with a stop condition." },
  { title: "Publish only what exists", body: "Label everything else as proposed." },
];

const programmes: { name: string; body: React.ReactNode; status: StatusKind }[] = [
  {
    name: "Ymir Labs",
    body: (
      <>
        The AI research lab, working on more useful intelligence per unit of compute, and building Candid.{" "}
        <Link href="/">This site</Link>.
      </>
    ),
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
    body: "Small edge-infrastructure units assembled from available hardware and operated through Nutin Cloud.",
    status: "concept",
  },
  {
    name: "Efficient compute and memory hardware",
    body: "Longer-horizon research. Exploratory only.",
    status: "exploratory",
  },
];

export default function CompanyPage() {
  return (
    <>
      <header className={styles.header}>
        <div className="container">
          <div className={styles.headerInner}>
            <NutinLogo className={styles.logo} />
            <Eyebrow>Nutin Technologies · Parent company</Eyebrow>
            <h1 className={styles.title}>Technology for the intelligence economy.</h1>
            <p className="lede">
              Nutin Technologies builds the infrastructure, tools and research that let organisations everywhere run AI and
              computing they control. Ymir Labs is its AI research lab.
            </p>
          </div>
        </div>
      </header>

      <Section id="why" eyebrow="Why it exists" number="01" title="More people should control the technology they rely on.">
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
            We design for hard constraints on purpose: tight budgets, patchy connectivity, ordinary hardware. A system that works
            there works anywhere.
          </p>
        </div>
      </Section>

      <Section id="doctrine" tone="tint" eyebrow="Doctrine" number="02" title="Build for decades.">
        <ul className="cards cards--2">
          {doctrine.map((d) => (
            <li key={d.title}>
              <h3>{d.title}</h3>
              <p>{d.body}</p>
            </li>
          ))}
        </ul>
        <p className="muted">
          How these rules show up in the lab&rsquo;s day-to-day work: <Link href="/how-we-work">How we work</Link>.
        </p>
      </Section>

      <Section id="programmes" layout="stacked" eyebrow="Programmes" number="03" title="Four programmes, all early.">
        <ul className={styles.programmes}>
          {programmes.map((p) => (
            <li key={p.name} className={styles.programme}>
              <div className={styles.programmeHead}>
                <h3>{p.name}</h3>
                <Status kind={p.status} />
              </div>
              <p>{p.body}</p>
            </li>
          ))}
        </ul>
        <div className={styles.longTerm}>
          <p className="kicker">Long-term direction</p>
          <p>
            Over the long term, Nutin intends to work deeper down the stack, from infrastructure toward compute, memory and
            energy, as evidence and resources allow. Each step has to earn the next. <Status kind="exploratory" />
          </p>
        </div>
      </Section>

      <Section id="stage" tone="tint" eyebrow="Stage" number="04" title="Where the company is.">
        <dl className="kv kv--side">
          <div>
            <dt>Incorporation</dt>
            <dd>Not yet incorporated. Nutin Technologies will incorporate on funding.</dd>
          </div>
          <div>
            <dt>Customers and revenue</dt>
            <dd>None to date.</dd>
          </div>
          <div>
            <dt>Partners and funding</dt>
            <dd>None to date.</dd>
          </div>
          <div>
            <dt>Team</dt>
            <dd>
              One person: the founder. <Link href="/about#founder">About the founder</Link>
            </dd>
          </div>
        </dl>
      </Section>

      <section className={styles.closing} aria-label="Nutin Technologies tagline">
        <div className="container">
          <p className={styles.tagline}>Rewriting the Machine.</p>
          <ButtonRow>
            <ButtonLink href="/contact">Get in touch</ButtonLink>
            <ButtonLink href="/" variant="secondary">
              Back to Ymir Labs
            </ButtonLink>
          </ButtonRow>
        </div>
      </section>
    </>
  );
}
