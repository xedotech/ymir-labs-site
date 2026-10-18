import Link from "next/link";
import { cx } from "@/lib/cx";
import styles from "./Callout.module.css";

export function Callout({ title, children, className, tone = "default" }: { title?: string; children: React.ReactNode; className?: string; tone?: "default" | "strong" }) {
  return (
    <div role="note" className={cx(styles.callout, tone === "strong" && styles.strong, className)} aria-label={title}>
      {title ? <p className={styles.title}>{title}</p> : null}
      <div className={styles.body}>{children}</div>
    </div>
  );
}

/** BRIEF §12.1: the standard line wherever a section would need technical depth. */
export function InConfidence({ className }: { className?: string }) {
  return (
    <Callout title="Technical depth" className={className}>
      <p>
        We&rsquo;re happy to walk researchers, programmes and investors through our technical approach in confidence.{" "}
        <Link href="/contact">Get in touch.</Link>
      </p>
    </Callout>
  );
}
