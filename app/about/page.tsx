import Link from "next/link";
import { ButtonLink, ButtonRow } from "@/components/ButtonLink";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { StructureTree } from "@/components/StructureTree";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import styles from "./about.module.css";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Ymir Labs was founded in 2026 by Oviezibe Gift Jack, who works on it full-time. It is the AI research lab of Nutin Technologies, global in outlook and audience.",
  path: "/about",
  og: "about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="A research lab of one, for now."
        lede={
          <p>
            Ymir Labs was founded in 2026 by {site.founder}, who works on it full-time. It is the AI research lab of Nutin
            Technologies, and it is global in outlook and audience: developers, companies, researchers and learners anywhere.
          </p>
        }
      />

      <Section id="lab" eyebrow="The lab" number="01" title="One question, worked on full-time.">
        <div className="prose">
          <p>
            Ymir Labs works on how to get far more useful intelligence out of every unit of compute. Its flagship product,
            Candid, is in research and design and will be built once the lab is funded.
          </p>
          <p>
            The lab is remote and global. The problem it works on is the same wherever compute is expensive, which is to say
            almost everywhere.
          </p>
        </div>
        <div className={styles.name}>
          <h3 id="name-title" className="kicker">
            The name
          </h3>
          <p>
            In Norse myth, Ymir is the primordial giant from whom the world was made. We take only the lightest version of that
            idea: raw material for something larger.
          </p>
        </div>
      </Section>

      <Section id="founder" tone="tint" eyebrow="The founder" number="02" title={site.founder}>
        <div className={styles.founder}>
          <div className="prose">
            <p className={styles.role}>Founder. Solo, full-time.</p>
            <p>
              Oviezibe is a 19-year-old, self-directed builder who ships fast. He wrote Candid&rsquo;s full research
              specification and a costed build plan. Since August 2026 he has built, alone:
            </p>
          </div>
          <ul className={styles.work}>
            <li>
              <h3>Heaven&rsquo;s Gate</h3>
              <p>
                An original open-world action game that runs in the browser: a procedural 3D city, driving, combat, a campaign,
                and all sound synthesised in code. One engine build is about 6,000 lines of dependency-free JavaScript, holding
                60 fps at 7 draw calls per frame on his own benchmark harness.
              </p>
              <a href={site.heavensGate} rel="noopener">
                Play it live <span aria-hidden="true">↗</span>
              </a>
            </li>
            <li>
              <h3>REN</h3>
              <p>A model trained and evaluated on free GPUs, with its own evaluation harness, and every result published.</p>
              <Link href="/ren">See the results</Link>
            </li>
            <li>
              <h3>Shipped web products</h3>
              <p>A launch-readiness scanner for GitHub repositories, and an audit tool for AI subscriptions.</p>
            </li>
            <li>
              <h3>A local-model prototype</h3>
              <p>An early prototype in Rust for running local models within memory limits on ordinary PCs.</p>
            </li>
          </ul>
          <ButtonRow>
            <ButtonLink href={site.github} variant="secondary">
              GitHub
            </ButtonLink>
            <ButtonLink href={site.x.url} variant="secondary">
              X {site.x.handle}
            </ButtonLink>
          </ButtonRow>
        </div>
      </Section>

      <Section id="one" eyebrow="Team" number="03" title="Why a team of one is worth saying out loud.">
        <div className="prose">
          <p>
            Today the team is one person. We say so plainly, because it shapes everything else. A team of one has to take small
            steps that can be checked, and every claim on this site has a single person accountable for it.
          </p>
          <p>
            Subject to funding, the first hires will be engineers in machine learning, systems, and simulation and robotics.{" "}
            <Link href="/early-team">The early team</Link>
          </p>
        </div>
      </Section>

      <Section id="structure" tone="tint" eyebrow="Structure" number="04" title="How the pieces fit.">
        <StructureTree />
        <p className="muted">
          More on the parent company, its doctrine and its programmes: <Link href="/company">Nutin Technologies</Link>.
        </p>
      </Section>
    </>
  );
}
