import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { formatDate } from "@/content/site";
import { log } from "@/content/log";
import { pageMetadata } from "@/lib/metadata";
import styles from "./log.module.css";

export const metadata = pageMetadata({
  title: "Log",
  description: "Training rounds, results and lab news from Ymir Labs, newest first.",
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
      <PageHeader title="Log" lede={<p>Training rounds, results and lab news, newest first.</p>}>
        <a href="/log/feed.xml">Atom feed</a>
      </PageHeader>

      <section className="section" aria-label="Log entries">
        <div className="container">
          <ol className={styles.entries}>
            {log.map((e) => (
              <li key={e.slug} id={e.slug} className={styles.entry}>
                <time dateTime={e.date} className={styles.date}>
                  {formatDate(e.date)}
                </time>
                <article className={styles.article} aria-labelledby={`${e.slug}-title`}>
                  <h2 id={`${e.slug}-title`} className={styles.title}>
                    {e.title}
                  </h2>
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
