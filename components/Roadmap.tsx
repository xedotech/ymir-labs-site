import { roadmap } from "@/content/roadmap";
import { cx } from "@/lib/cx";
import { Status } from "./Status";
import styles from "./Roadmap.module.css";

export function Roadmap({ className }: { className?: string }) {
  return (
    <div className={cx(styles.wrap, className)}>
      <p className={styles.note}>
        <Status kind="planned" /> <span>Timing depends on funding. These are plans, not results.</span>
      </p>
      <ol className={styles.list}>
        {roadmap.map((m) => (
          <li key={m.when} className={styles.item}>
            <span className={styles.node} aria-hidden="true" />
            <p className={styles.when}>{m.when}</p>
            <ul className={styles.items}>
              {m.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
