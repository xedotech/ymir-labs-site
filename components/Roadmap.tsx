import { roadmap } from "@/content/roadmap";
import { cx } from "@/lib/cx";
import styles from "./Roadmap.module.css";

export function Roadmap({ className }: { className?: string }) {
  return (
    <div className={cx(styles.wrap, className)}>
      <p className="muted">These are plans, not results. Timing depends on funding.</p>
      <ol className={styles.list}>
        {roadmap.map((m) => (
          <li key={m.when} className={styles.item}>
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
