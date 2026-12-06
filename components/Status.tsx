import { cx } from "@/lib/cx";
import styles from "./Status.module.css";

// Evidence labels, used only in the REN results table, the Candid outcomes
// list and the Nutin programmes. "development" appears on Nutin Cloud only.

export type StatusKind = "measured" | "research" | "planned" | "development";

export const statuses: Record<StatusKind, { label: string; description: string }> = {
  measured: { label: "Measured", description: "A result that exists, tested and published with its method." },
  research: { label: "In research", description: "Being studied and designed. Not built yet." },
  planned: { label: "Planned", description: "Something we intend to do. Timing depends on funding." },
  development: { label: "In development", description: "Being designed and validated. Not launched." },
};

export function Status({ kind, className }: { kind: StatusKind; className?: string }) {
  return (
    <span className={cx(styles.status, className)} data-kind={kind}>
      <span className={styles.dot} aria-hidden="true" />
      <span className="visually-hidden">Status: </span>
      {statuses[kind].label}
    </span>
  );
}

export function StatusLegend({ className }: { className?: string }) {
  const kinds: StatusKind[] = ["measured", "research", "planned"];
  return (
    <dl className={cx("kv", className)}>
      {kinds.map((k) => (
        <div key={k}>
          <dt>
            <Status kind={k} />
          </dt>
          <dd>{statuses[k].description}</dd>
        </div>
      ))}
    </dl>
  );
}
