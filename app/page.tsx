import Link from "next/link";
import { ButtonLink, ButtonRow } from "@/components/ButtonLink";
import { Eyebrow } from "@/components/Eyebrow";
import { HeroEvidence } from "@/components/HeroEvidence";
import { OutcomeList } from "@/components/OutcomeList";
import { ResultsLegend, ResultsTable } from "@/components/ResultsTable";
import { Section } from "@/components/Section";
import { Status } from "@/components/Status";
import { Strata } from "@/components/Strata";
import { mailto, formatDate, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import styles from "./home.module.css";

export const metadata = pageMetadata({
  title: `${site.name}: ${site.tagline}`,
  description:
    "Ymir Labs is an AI research lab working on one question: how to get far more useful intelligence out of every unit of compute. We are building Candid.",
  path: "/",
  og: "home",
  absoluteTitle: true,
});

const paths = [
  {
    who: "Researchers",
    what: "Compare notes on compute-efficient agents, and on how to measure them honestly.",
    href: "/research",
    cta: "The research",
  },
  {
    who: "Grant and accelerator programmes, and investors",
    what: "We’ll walk you through our technical approach and costed build plan in confidence.",
    href: mailto("Ymir Labs: programmes and investors"),
    cta: "Email the founder",
  },
  {
    who: "Engineers",
    what: "Three roles are planned, in machine learning, systems, and simulation and robotics, subject to funding.",
    href: "/early-team",
    cta: "The early team",
  },
  {
    who: "Educators",
    what: "Small models that run offline on ordinary laptops, and education packages, are part of the plan.",
    href: mailto("Ymir Labs: education"),
    cta: "Start a conversation",
  },
  {
    who: "Design partners",
    what: "Teams with long software projects, or data that must stay on their own infrastructure.",
    href: "/candid#design-partners",
    cta: "Candid for partners",
  },
  {
    who: "Everyone else",
    what: "Questions, corrections, or a result you think we got wrong. All of it is welcome.",
    href: "/contact",
    cta: "Contact",
  },
] as const;

export default function HomePage() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className="container">
          <div className={styles.heroGrid}>
          <div className={styles.heroInner}>
            <Eyebrow>Ymir Labs · AI research lab</Eyebrow>
            <h1 id="hero-title" className={styles.heroTitle}>
              More useful intelligence from every unit of compute.
            </h1>
            <p className={styles.heroLede}>
              We research how to get far more out of the compute that already exists. We&rsquo;re building Candid: AI agents
              designed to get cheaper on work they&rsquo;ve done before, take corrections partway through a long task, and run
              as small models on ordinary hardware, even offline.
            </p>
            <ButtonRow>
              <ButtonLink href="/research">Our research</ButtonLink>
              <ButtonLink href="/ren" variant="secondary">
                See REN&rsquo;s results
              </ButtonLink>
            </ButtonRow>
          </div>
          <HeroEvidence />
          </div>

          <dl className={styles.ledgerStrip} aria-label="Where the lab is today">
            <div>
              <dt>Stage</dt>
              <dd>Early-stage. Pre-product, pre-revenue.</dd>
            </div>
            <div>
              <dt>Team</dt>
              <dd>One person, full-time.</dd>
            </div>
            <div>
              <dt>Facts checked</dt>
              <dd>
                <time dateTime={site.updated}>{formatDate(site.updated)}</time>
              </dd>
            </div>
          </dl>
        </div>
        <Strata variant="hero" animate className={styles.heroStrata} />
      </section>

      <Section id="thesis" eyebrow="Thesis" number="01" title="Frontier AI has grown by spending more.">
        <div className="prose">
          <p>
            Most of the progress in frontier AI has come from spending more compute. It works. It also makes AI expensive,
            slow and concentrated.
          </p>
        </div>
        <ul className={styles.costs}>
          <li>
            <h3>Expensive</h3>
            <p>Most AI pays full price for every task, even one it has solved a thousand times.</p>
          </li>
          <li>
            <h3>Slow</h3>
            <p>More compute per answer means more waiting per answer, and more waiting between ideas.</p>
          </li>
          <li>
            <h3>Concentrated</h3>
            <p>Capable AI gathers where the biggest compute budgets are, rather than where people need it.</p>
          </li>
        </ul>
        <p className={styles.pullLine}>
          There is a great deal of room to get more out of the compute that already exists. That room is what we study.
        </p>
      </Section>

      <Section id="metric" tone="tint" eyebrow="The metric" number="02" title="The number we care about.">
        <div className={styles.metric}>
          <div className={styles.fraction} role="img" aria-label="Useful work divided by compute">
            <span>useful work</span>
            <span className={styles.bar} aria-hidden="true" />
            <span>compute</span>
          </div>
          <div className="stack">
            <p className="lede">
              Useful work per unit of compute. We intend to report it for what we build, alongside a second number that keeps
              us honest.
            </p>
            <ol className={styles.measures}>
              <li>
                <span className={styles.measureNum}>1</span>
                <div>
                  <h3>Useful work per unit of compute</h3>
                  <p>How much real work gets done for the compute it costs. The thing we&rsquo;re trying to raise.</p>
                  <Status kind="planned" />
                </div>
              </li>
              <li>
                <span className={styles.measureNum}>2</span>
                <div>
                  <h3>Predictions that hold up</h3>
                  <p>The share of our predictions that hold up when checked for real. The thing that tells you whether to believe the first.</p>
                  <Status kind="planned" />
                </div>
              </li>
            </ol>
            <p className="muted">
              Neither number exists for Candid yet, because Candid doesn&rsquo;t exist yet. When they do, they&rsquo;ll be
              published here, whichever way they point.
            </p>
          </div>
        </div>
      </Section>

      <Section
        id="candid"
        eyebrow="What we’re building"
        number="03"
        title="Candid: AI agents that get cheaper as they work."
        intro={
          <p>
            Candid is the lab&rsquo;s flagship product. It is in research and design, and will be built once the lab is funded.
            This is what it is designed to do.
          </p>
        }
      >
        <OutcomeList />
        <ButtonRow>
          <ButtonLink href="/candid" variant="secondary">
            More on Candid
          </ButtonLink>
        </ButtonRow>
      </Section>

      <Section
        id="evidence"
        tone="tint"
        eyebrow="Evidence"
        number="04"
        title="What one person can do on free GPUs."
        intro={
          <p>
            REN is a solo proof of concept by the founder: a model trained, evaluated and published rigorously with zero
            budget. It is not Candid, and Candid is not built on it. It shows how we measure.
          </p>
        }
      >
        <ResultsLegend />
        <ResultsTable
          ids={["terminal", "judgements", "calibration", "interruption"]}
          compact
          caption={
            <>
              Four of eight results from REN&rsquo;s fifth round, on a held-out test set against the untouched base model. The
              last row is the one REN was trained for, and it is not a win yet. <Status kind="measured" />
            </>
          }
        />
        <p className={styles.evidenceNote}>
          We print the row that didn&rsquo;t clear the bar with the same care as the rows that did. A lab that hides its
          noise can&rsquo;t be trusted with its signal.
        </p>
        <ButtonRow>
          <ButtonLink href="/ren">All eight results</ButtonLink>
          <ButtonLink href={site.trainingLog} variant="text">
            Public training log
          </ButtonLink>
        </ButtonRow>
      </Section>

      <Section id="stage" tone="inverse" eyebrow="Stage" number="05" title="Where we are, plainly.">
        <dl className={styles.ledger}>
          <div>
            <dt>Stage</dt>
            <dd>Early-stage. Pre-product and pre-revenue.</dd>
          </div>
          <div>
            <dt>Candid</dt>
            <dd>In research and design. It will be built once the lab is funded.</dd>
          </div>
          <div>
            <dt>Team</dt>
            <dd>
              One person, full-time: the founder, {site.founder}. <Link href="/about">About the lab</Link>
            </dd>
          </div>
          <div>
            <dt>Customers and users</dt>
            <dd>None yet.</dd>
          </div>
          <div>
            <dt>Partners and funding</dt>
            <dd>None to date.</dd>
          </div>
          <div>
            <dt>Company</dt>
            <dd>
              Ymir Labs is the research lab of <Link href="/company">Nutin Technologies</Link>, which will incorporate on
              funding.
            </dd>
          </div>
        </dl>
        <p className={styles.ledgerNote}>
          We would rather you hear this from us than work it out. It is also why every claim on this site carries a label.{" "}
          <Link href="/how-we-work#labels">How to read this site</Link>
        </p>
      </Section>

      <Section id="paths" layout="stacked" eyebrow="Get in touch" number="06" title="Who we’d like to hear from.">
        <ul className={styles.paths}>
          {paths.map((p) => (
            <li key={p.who} className={styles.path}>
              <h3>{p.who}</h3>
              <p>{p.what}</p>
              <ButtonLink href={p.href} variant="text" className={styles.pathCta}>
                {p.cta}
              </ButtonLink>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
