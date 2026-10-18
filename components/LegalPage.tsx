import { PageHeader } from "./PageHeader";
import { formatDate, site } from "@/content/site";

export function LegalPage({ title, lede, children }: { title: string; lede: string; children: React.ReactNode }) {
  return (
    <>
      <PageHeader eyebrow="Legal" title={title} lede={<p>{lede}</p>} strata={false}>
        <span className="muted">
          Last updated <time dateTime={site.updated}>{formatDate(site.updated)}</time>
        </span>
      </PageHeader>
      <section className="section section--tight" style={{ borderTop: "1px solid var(--line)" }}>
        <div className="container">
          <div className="prose legal">{children}</div>
        </div>
      </section>
    </>
  );
}
