import Link from "next/link";
import { formatScore, renResults } from "@/content/ren";
import { Dumbbell } from "./ResultsTable";
import { Status } from "./Status";
import styles from "./HeroEvidence.module.css";

// A small card of real data on the home page: one clear win beside the result that
// is still within noise. Values come straight from content/ren.ts.

const ids = ["tools", "interruption"];

export function HeroEvidence() {
  const rows = renResults.filter((r) => ids.includes(r.id));
  return (
    <section className={styles.card} aria-labelledby="hero-evidence-title">
      <div className={styles.head}>
        <p className="kicker">Latest measured result</p>
        <Status kind="measured" />
      </div>
      <h2 id="hero-evidence-title" className={styles.title}>
        REN, round five, against its base model
      </h2>
      <ul className={styles.rows}>
        {rows.map((r) => (
          <li key={r.id} className={styles.row} data-verdict={r.verdict}>
            <div className={styles.rowHead}>
              <span className={styles.measure}>{r.measure}</span>
              <span className={styles.values}>
                {formatScore(r.base)} <span aria-label="to">→</span> <strong>{formatScore(r.ren)}</strong>
              </span>
            </div>
            <Dumbbell row={r} />
            <p className={styles.verdict}>{r.verdictLabel}</p>
          </li>
        ))}
      </ul>
      <p className={styles.foot}>
        REN is a solo proof of concept, not Candid. One win, one not yet, both published.{" "}
        <Link href="/ren">All eight results</Link>
      </p>
    </section>
  );
}
