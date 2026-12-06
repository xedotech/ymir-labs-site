import { PageHeader } from "./PageHeader";
import { formatDate, site } from "@/content/site";

export function LegalPage({ title, lede, children }: { title: string; lede: string; children: React.ReactNode }) {
  return (
    <>
      <PageHeader
        title={title}
        lede={
          <>
            <p>{lede}</p>
            <p className="muted">
              Last updated <time dateTime={site.updated}>{formatDate(site.updated)}</time>
            </p>
          </>
        }
      />
      <section className="section">
        <div className="container">
          <div className="prose legal">{children}</div>
        </div>
      </section>
    </>
  );
}
