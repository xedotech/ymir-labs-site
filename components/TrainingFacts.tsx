import { trainingFacts } from "@/content/ren";
import { cx } from "@/lib/cx";
import styles from "./TrainingFacts.module.css";

/** Round six training facts as label/value rows. */
export function TrainingFacts({ className }: { className?: string }) {
  return (
    <dl className={cx(styles.list, className)}>
      {trainingFacts.map((f) => (
        <div key={f.label} className={styles.row}>
          <dt>{f.label}</dt>
          <dd>
            <span className={styles.value}>{f.value}</span>
            {f.detail ? <span className={styles.detail}>{f.detail}</span> : null}
          </dd>
        </div>
      ))}
    </dl>
  );
}
