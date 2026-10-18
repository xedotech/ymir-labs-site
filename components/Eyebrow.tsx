import { cx } from "@/lib/cx";
import { StrataGlyph } from "./Strata";
import styles from "./Eyebrow.module.css";

export function Eyebrow({ children, number, className, as: Tag = "p" }: { children: React.ReactNode; number?: string; className?: string; as?: "p" | "span" | "div" }) {
  return (
    <Tag className={cx(styles.eyebrow, className)}>
      <StrataGlyph />
      {number ? <span className={styles.number}>{number}</span> : null}
      <span>{children}</span>
    </Tag>
  );
}
