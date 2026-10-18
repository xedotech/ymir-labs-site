import { Eyebrow } from "./Eyebrow";
import { Strata } from "./Strata";
import styles from "./PageHeader.module.css";

interface PageHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  children?: React.ReactNode;
  strata?: boolean;
}

export function PageHeader({ eyebrow, title, lede, children, strata = true }: PageHeaderProps) {
  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.inner}>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className={styles.title}>{title}</h1>
          {lede ? <div className={`lede ${styles.lede}`}>{lede}</div> : null}
          {children ? <div className={styles.meta}>{children}</div> : null}
        </div>
      </div>
      {strata ? <Strata variant="band" animate className={styles.strata} /> : null}
    </header>
  );
}
