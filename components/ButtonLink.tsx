import Link from "next/link";
import { cx } from "@/lib/cx";
import styles from "./ButtonLink.module.css";

interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  /** "primary" is a filled button: use at most one per page. Everything else is a text link. */
  variant?: "primary" | "text";
  className?: string;
}

/** A link styled as a button or a text link. Only external links get an arrow. */
export function ButtonLink({ href, children, variant = "text", className }: ButtonLinkProps) {
  const cls = cx(styles[variant], className);
  const external = href.startsWith("http");
  if (external || href.startsWith("mailto:")) {
    return (
      <a className={cls} href={href} {...(external ? { rel: "noopener" } : {})}>
        {children}
        {external ? (
          <span className={styles.arrow} aria-hidden="true">
            {" "}
            ↗
          </span>
        ) : null}
      </a>
    );
  }
  return (
    <Link className={cls} href={href}>
      {children}
    </Link>
  );
}
