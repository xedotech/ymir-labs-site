import { cx } from "@/lib/cx";
import { Eyebrow } from "./Eyebrow";

type Tone = "default" | "tint" | "inverse";

interface SectionProps {
  id: string;
  eyebrow?: string;
  number?: string;
  title?: React.ReactNode;
  intro?: React.ReactNode;
  tone?: Tone;
  /** "rail" puts the eyebrow in a left rail, like margin notes; "stacked" puts the heading above full-width content. */
  layout?: "rail" | "stacked";
  tight?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export function Section({ id, eyebrow, number, title, intro, tone = "default", layout = "rail", tight, className, children }: SectionProps) {
  const titleId = title ? `${id}-title` : undefined;
  const head = (
    <>
      {title ? <h2 id={titleId}>{title}</h2> : null}
      {intro ? <div className="lede">{intro}</div> : null}
    </>
  );
  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={cx("section", tone === "tint" && "section--tint", tone === "inverse" && "section--inverse", tight && "section--tight", className)}
    >
      <div className="container">
        {layout === "rail" ? (
          <div className="rail-grid">
            <div className="rail">{eyebrow ? <Eyebrow number={number}>{eyebrow}</Eyebrow> : null}</div>
            <div className="stack" style={{ "--stack": "1.5rem" } as React.CSSProperties}>
              {title || intro ? <div className="section-head">{head}</div> : null}
              {children}
            </div>
          </div>
        ) : (
          <div className="stack" style={{ "--stack": "2.5rem" } as React.CSSProperties}>
            {eyebrow || title || intro ? (
              <div className="section-head">
                {eyebrow ? <Eyebrow number={number}>{eyebrow}</Eyebrow> : null}
                {head}
              </div>
            ) : null}
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
