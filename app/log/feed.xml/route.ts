import { log } from "@/content/log";
import { site } from "@/content/site";

// Atom feed of the log, generated at build time.
export const dynamic = "force-static";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const iso = (d: string) => (d.length === 7 ? `${d}-01T00:00:00Z` : `${d}T00:00:00Z`);
const abs = (href: string) => (href.startsWith("http") ? href : `${site.url}${href}`);

export function GET() {
  const updated = iso(site.updated);
  const entries = log
    .map(
      (e) => `  <entry>
    <title>${esc(e.title)}</title>
    <id>${site.url}/log#${e.slug}</id>
    <link href="${site.url}/log#${e.slug}"/>
    <updated>${iso(e.date)}</updated>
    <summary>${esc(e.summary)}</summary>
    <content type="html">${esc(e.body.map((p) => `<p>${esc(p)}</p>`).join("") + e.links.map((l) => `<p><a href="${abs(l.href)}">${esc(l.label)}</a></p>`).join(""))}</content>
  </entry>`,
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>${site.name} log</title>
  <subtitle>${esc(site.description)}</subtitle>
  <id>${site.url}/log</id>
  <link href="${site.url}/log"/>
  <link rel="self" href="${site.url}/log/feed.xml"/>
  <updated>${updated}</updated>
  <author><name>${esc(site.founder)}</name></author>
  <rights>© 2026 Nutin Technologies</rights>
${entries}
</feed>
`;
  return new Response(xml, { headers: { "Content-Type": "application/atom+xml; charset=utf-8" } });
}
