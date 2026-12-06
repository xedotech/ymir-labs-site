import { outcomes, type Outcome } from "@/content/candid";
import { cx } from "@/lib/cx";
import { Status } from "./Status";
import styles from "./OutcomeList.module.css";

/** Candid's outcomes as a single-column ruled list, each with its status. */
export function OutcomeList({ items = outcomes, className }: { items?: readonly Outcome[]; className?: string }) {
  return (
    <ul className={cx("ruled", className)}>
      {items.map((o) => (
        <li key={o.id} id={o.id}>
          <div className={styles.head}>
            <h3>{o.title}</h3>
            <Status kind={o.status} />
          </div>
          <p className={styles.body}>{o.body}</p>
        </li>
      ))}
    </ul>
  );
}
