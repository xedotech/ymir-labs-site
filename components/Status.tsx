import { cx } from "@/lib/cx";
import styles from "./Status.module.css";

// Evidence labels. "Publish only what exists, and label everything else as proposed."
// Each claim on the site that isn't a plain fact carries one of these.

export type StatusKind = "measured" | "development" | "research" | "planned" | "concept" | "exploratory";

export const statuses: Record<StatusKind, { label: string; description: string }> = {
  measured: {
    label: "Measured",
    description: "A result that exists, tested and published with its method.",
  },
  development: {
    label: "In development",
    description: "Being designed and validated. Not launched.",
  },
  research: {
    label: "In research",
    description: "Being studied and designed. Not built yet.",
  },
  planned: {
    label: "Planned",
    description: "Something we intend to do. Timing depends on funding.",
  },
  concept: {
    label: "Concept",
    description: "An idea we have written down and will test before building.",
  },
  exploratory: {
    label: "Exploratory",
    description: "Long-range reading and thinking. No claims attached.",
  },
};

export function Status({ kind, className }: { kind: StatusKind; className?: string }) {
  return (
    <span className={cx(styles.status, className)} data-kind={kind}>
      <span className={styles.glyph} aria-hidden="true" />
      <span className="visually-hidden">Status: </span>
      {statuses[kind].label}
    </span>
  );
}

export function StatusLegend({ kinds = Object.keys(statuses) as StatusKind[], className }: { kinds?: StatusKind[]; className?: string }) {
  return (
    <dl className={cx(styles.legend, className)}>
      {kinds.map((k) => (
        <div key={k} className={styles.legendRow}>
          <dt>
            <Status kind={k} />
          </dt>
          <dd>{statuses[k].description}</dd>
        </div>
      ))}
    </dl>
  );
}
