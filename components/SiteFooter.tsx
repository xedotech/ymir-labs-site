import Link from "next/link";
import { footerNav } from "@/content/site";
import { Logo, NutinLogo } from "./Logo";
import styles from "./SiteFooter.module.css";

function FooterLink({ href, label }: { href: string; label: string }) {
  if (/^(https?:|mailto:)/.test(href)) {
    return (
      <a href={href} className={styles.link} {...(href.startsWith("http") ? { rel: "noopener" } : {})}>
        {label}
      </a>
    );
  }
  return (
    <Link href={href} className={styles.link}>
      {label}
    </Link>
  );
}

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <Link href="/" className={styles.home} aria-label="Ymir Labs, home">
            <Logo className={styles.logo} />
          </Link>
          <nav className={styles.columns} aria-label="Footer">
            {footerNav.map((col) => (
              <div key={col.heading}>
                <h2 className={styles.heading}>{col.heading}</h2>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <FooterLink href={l.href} label={l.label} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className={styles.parent}>
          <Link href="/company" className={styles.nutinLink} aria-label="Nutin Technologies">
            <NutinLogo className={styles.nutin} />
          </Link>
          <p>Ymir Labs is the AI research lab of Nutin Technologies. Early stage, one person, not yet funded.</p>
        </div>

        <div className={styles.bottom}>
          <p>© 2026 Nutin Technologies</p>
          <ul>
            <li>
              <Link href="/legal/privacy" className={styles.link}>
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/legal/terms" className={styles.link}>
                Terms
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
