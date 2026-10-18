import { cx } from "@/lib/cx";
import styles from "./Strata.module.css";

// The recurring motif: the logo's amber, orange and rust bands, laid down as strata.
// Purely decorative, so hidden from assistive technology.

type Variant = "hero" | "band" | "rule";

const paths = {
  amber: "M0 44C220 26 470 76 720 70C970 64 1210 20 1440 32V200H0Z",
  orange: "M0 92C250 74 500 120 720 116C940 112 1190 76 1440 84V200H0Z",
  rust: "M0 138C270 126 520 162 720 160C920 158 1170 132 1440 138V200H0Z",
};

export function Strata({ variant = "band", className, animate = false }: { variant?: Variant; className?: string; animate?: boolean }) {
  return (
    <div className={cx(styles.strata, styles[variant], animate && styles.animate, className)} aria-hidden="true">
      <svg viewBox="0 0 1440 200" preserveAspectRatio="none" focusable="false">
        <path className={styles.amber} d={paths.amber} />
        <path className={styles.orange} d={paths.orange} />
        <path className={styles.rust} d={paths.rust} />
      </svg>
    </div>
  );
}

/** Three tiny stacked bars, used as the marker in eyebrows. */
export function StrataGlyph({ className }: { className?: string }) {
  return (
    <svg className={cx(styles.glyph, className)} viewBox="0 0 12 12" aria-hidden="true" focusable="false">
      <rect x="0" y="1" width="12" height="2.6" rx="1" fill="var(--amber)" />
      <rect x="0" y="4.7" width="12" height="2.6" rx="1" fill="var(--orange)" />
      <rect x="0" y="8.4" width="12" height="2.6" rx="1" fill="var(--rust)" />
    </svg>
  );
}
