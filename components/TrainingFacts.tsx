import { trainingFacts, trainingRun } from "@/content/ren";
import { cx } from "@/lib/cx";
import styles from "./TrainingFacts.module.css";

export function TrainingFacts({ className }: { className?: string }) {
  return (
    <dl className={cx(styles.grid, className)}>
      {trainingFacts.map((f) => (
        <div key={f.label} className={styles.tile}>
          <dt className={styles.label}>{f.label}</dt>
          <dd className={styles.value}>{f.value}</dd>
          {f.detail ? <dd className={styles.detail}>{f.detail}</dd> : null}
        </div>
      ))}
    </dl>
  );
}

/** One bar for the whole run, split where the free session cap cut it. */
export function StepBar({ className }: { className?: string }) {
  const { totalSteps, sessionCapStep } = trainingRun;
  const split = (sessionCapStep / totalSteps) * 100;
  return (
    <figure className={cx(styles.stepFigure, className)}>
      <figcaption className={styles.stepCaption}>
        The run, step by step. The free session cap cut training at step {sessionCapStep}; it resumed from a checkpoint and
        finished at step {totalSteps}, with no skipped or NaN steps.
      </figcaption>
      <div className={styles.stepChart} style={{ "--split": `${split}%` } as React.CSSProperties} aria-hidden="true">
        <div className={styles.bar}>
          <span className={styles.seg1} />
          <span className={styles.seg2} />
        </div>
        <div className={styles.marker}>
          <span className={styles.markerLine} />
        </div>
        <div className={styles.axis}>
          <span className={styles.tick0}>0</span>
          <span className={styles.tickCap}>{sessionCapStep}</span>
          <span className={styles.tickEnd}>{totalSteps}</span>
        </div>
      </div>
      <ul className={styles.stepLegend}>
        <li>
          <span className={cx(styles.swatch, styles.sw1)} aria-hidden="true" />
          Session one: steps 1 to {sessionCapStep}
        </li>
        <li>
          <span className={cx(styles.swatch, styles.sw2)} aria-hidden="true" />
          Session two, resumed from checkpoint: steps {sessionCapStep + 1} to {totalSteps}
        </li>
      </ul>
    </figure>
  );
}
