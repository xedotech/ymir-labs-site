import Link from "next/link";
import { ButtonLink } from "@/components/ButtonLink";
import { LivingStrata } from "@/components/LivingStrata";
import { ResultsLegend, ResultsTable } from "@/components/ResultsTable";
import { Section } from "@/components/Section";
import { outcomes } from "@/content/candid";
import { log } from "@/content/log";
import { formatDate, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import styles from "./home.module.css";

export const metadata = pageMetadata({
  title: `${site.name}: ${site.tagline}`,
  description:
    "Ymir Labs is an independent AI research lab. We study how to get more useful work out of the computers that already exist, and we are designing Candid.",
  path: "/",
  og: "home",
  absoluteTitle: true,
});

export default function HomePage() {
  const latest = log.slice(0, 3);
  return (
    <>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className="container">
          <div className={styles.heroInner}>
            <h1 id="hero-title" className={styles.heroTitle}>
              More useful intelligence from every unit of compute.
            </h1>
            <p className={styles.heroLede}>
              Ymir Labs is an independent AI research lab. We study how to get more useful work out of the computers that
              already exist. We are designing Candid, an AI agent meant to get cheaper on work it has done before, take
              corrections in the middle of a long task, and run on an ordinary laptop without a connection.
            </p>
            <div className="links">
              <ButtonLink href="/research" variant="primary">
                Research
              </ButtonLink>
              <ButtonLink href="/ren">REN results</ButtonLink>
            </div>
          </div>
        </div>
        <LivingStrata className={styles.strata} />
      </section>

      <Section id="problem" title="The problem">
        <div className="prose">
          <p>
            Most progress in AI has come from spending more compute on every answer. That works, but it keeps capable AI
            expensive and slow, and keeps it close to whoever has the largest budget.
          </p>
          <p>
            A system that has solved a task a thousand times usually pays full price the next time too. We think much of that
            cost can be avoided. That is the question this lab works on.
          </p>
        </div>
      </Section>

      <Section id="candid" title="Candid">
        <p className="prose">
          Candid is the lab&rsquo;s first product. It is in research and design and will be built once the lab is funded. It
          is designed to:
        </p>
        <ul className="ruled">
          {outcomes.map((o) => (
            <li key={o.id}>{o.title}</li>
          ))}
        </ul>
        <div className="links">
          <ButtonLink href="/candid">More about Candid</ButtonLink>
        </div>
      </Section>

      <Section id="ren" title="REN, a proof of concept">
        <p className="prose">
          REN is a model the founder trained alone on Kaggle&rsquo;s free GPUs, to test how we measure and report results. It
          is not Candid, and Candid is not built on it. In round six it beat its base model clearly on five of nine measures and
          was no worse on the other four. On the one it was trained for, handling interruptions, the gain was within noise.
        </p>
        <ResultsLegend />
        <ResultsTable
          ids={["terminal", "judgements", "calibration", "interruption"]}
          caption={<>Four of the nine round six results, on a held-out test set against the untouched base model.</>}
        />
        <div className="links">
          <ButtonLink href="/ren">All results</ButtonLink>
          <ButtonLink href={site.trainingLog}>Training log</ButtonLink>
        </div>
      </Section>

      <Section id="latest" title="Latest">
        <ul className="ruled">
          {latest.map((e) => (
            <li key={e.slug} className={styles.entry}>
              <time dateTime={e.date} className={styles.date}>
                {formatDate(e.date)}
              </time>
              <Link href={`/log#${e.slug}`}>{e.title}</Link>
            </li>
          ))}
        </ul>
        <div className="links">
          <ButtonLink href="/log">All entries</ButtonLink>
        </div>
      </Section>
    </>
  );
}
