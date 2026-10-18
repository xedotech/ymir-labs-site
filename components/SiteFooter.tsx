import Link from "next/link";
import { footerNav, formatDate, site } from "@/content/site";
import { Logo, NutinLogo } from "./Logo";
import { Strata } from "./Strata";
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
      <Strata variant="band" className={styles.strata} />
      <div className={styles.body}>
        <div className="container">
          <div className={styles.top}>
            <div className={styles.brand}>
              <Logo tone="cream" className={styles.logo} />
              <p className={styles.mission}>{site.tagline}</p>
              <p className={styles.stage}>
                <span className={styles.stageLabel}>Stage</span>
                Early-stage, pre-product and pre-revenue. A team of one. Facts checked {formatDate(site.updated)}.
              </p>
            </div>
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
            <Link href="/company" className={styles.parentLink}>
              <span className={styles.parentLabel}>A research lab of</span>
              <NutinLogo tone="cream" className={styles.nutin} />
            </Link>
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
              <li>{site.location}</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
