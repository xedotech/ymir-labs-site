import { outcomes, type Outcome } from "@/content/candid";
import { cx } from "@/lib/cx";
import { Status } from "./Status";
import styles from "./OutcomeList.module.css";

export function OutcomeList({ items = outcomes, className, headingLevel = 3 }: { items?: readonly Outcome[]; className?: string; headingLevel?: 3 | 4 }) {
  const H = headingLevel === 3 ? "h3" : "h4";
  return (
    <ol className={cx(styles.list, className)}>
      {items.map((o, i) => (
        <li key={o.id} id={o.id} className={styles.item}>
          <span className={styles.index} aria-hidden="true">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className={styles.head}>
            <H className={styles.title}>{o.title}</H>
            <Status kind={o.status} />
          </div>
          <p className={styles.body}>{o.body}</p>
        </li>
      ))}
    </ol>
  );
}
