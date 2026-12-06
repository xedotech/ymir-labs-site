import { cx } from "@/lib/cx";

interface SectionProps {
  id: string;
  title: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}

/** A plain section: an h2, then its content, in one column. */
export function Section({ id, title, className, children }: SectionProps) {
  const titleId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={titleId} className={cx("section", className)}>
      <div className="container">
        <div className="section-body">
          <h2 id={titleId}>{title}</h2>
          {children}
        </div>
      </div>
    </section>
  );
}
