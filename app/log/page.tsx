import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { formatDate } from "@/content/site";
import { log } from "@/content/log";
import { pageMetadata } from "@/lib/metadata";
import styles from "./log.module.css";

export const metadata = pageMetadata({
  title: "Log",
  description: "A dated record of what changes at Ymir Labs: REN training rounds, results and lab news.",
  path: "/log",
  og: "log",
});

function EntryLink({ href, label }: { href: string; label: string }) {
  if (href.startsWith("http")) {
    return (
      <a href={href} rel="noopener">
        {label} <span aria-hidden="true">↗</span>
      </a>
    );
  }
  return <Link href={href}>{label}</Link>;
}

export default function LogPage() {
  return (
    <>
      <PageHeader
        eyebrow="Log"
        title="A dated record of what changes."
        lede={
          <p>
            Training rounds, results and lab news, newest first. Entries are short and factual; the detail lives on the page each
            one links to.
          </p>
        }
      >
        <a href="/log/feed.xml" className={styles.feed}>
          Atom feed
        </a>
      </PageHeader>

      <section className="section" aria-label="Log entries">
        <div className="container">
          <ol className={styles.entries}>
            {log.map((e) => (
              <li key={e.slug} id={e.slug} className={styles.entry}>
                <div className={styles.meta}>
                  <time dateTime={e.date}>{formatDate(e.date)}</time>
                  <span className={styles.kind}>{e.kind}</span>
                </div>
                <article className={styles.article} aria-labelledby={`${e.slug}-title`}>
                  <h2 id={`${e.slug}-title`} className={styles.title}>
                    <a href={`#${e.slug}`} className={styles.anchor}>
                      {e.title}
                    </a>
                  </h2>
                  <p className={styles.summary}>{e.summary}</p>
                  <div className={styles.body}>
                    {e.body.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  {e.links.length ? (
                    <ul className={styles.links}>
                      {e.links.map((l) => (
                        <li key={l.href}>
                          <EntryLink {...l} />
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
