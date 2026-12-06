import styles from "./PageHeader.module.css";

interface PageHeaderProps {
  title: React.ReactNode;
  lede?: React.ReactNode;
  /** Optional row of text links under the lede. */
  children?: React.ReactNode;
}

export function PageHeader({ title, lede, children }: PageHeaderProps) {
  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.inner}>
          <h1>{title}</h1>
          {lede ? <div className={`lede ${styles.lede}`}>{lede}</div> : null}
          {children ? <div className="links">{children}</div> : null}
        </div>
      </div>
    </header>
  );
}
