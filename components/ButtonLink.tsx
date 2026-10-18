import Link from "next/link";
import { cx } from "@/lib/cx";
import styles from "./ButtonLink.module.css";

interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "text";
  className?: string;
}

const isExternal = (href: string) => /^(https?:|mailto:)/.test(href);

export function ButtonLink({ href, children, variant = "primary", className }: ButtonLinkProps) {
  const cls = cx(styles.button, styles[variant], className);
  const arrow = (
    <span className={styles.arrow} aria-hidden="true">
      {href.startsWith("http") ? "↗" : "→"}
    </span>
  );
  if (isExternal(href)) {
    return (
      <a className={cls} href={href} {...(href.startsWith("http") ? { rel: "noopener" } : {})}>
        <span>{children}</span>
        {arrow}
      </a>
    );
  }
  return (
    <Link className={cls} href={href}>
      <span>{children}</span>
      {arrow}
    </Link>
  );
}

export function ButtonRow({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cx(styles.row, className)}>{children}</div>;
}
