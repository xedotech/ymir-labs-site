import Link from "next/link";
import { ButtonLink } from "@/components/ButtonLink";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { StructureTree } from "@/components/StructureTree";
import { formatDate, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Ymir Labs was founded in 2026 by Oviezibe Gift Jack and is the AI research lab of Nutin Technologies. It works remotely, with people anywhere.",
  path: "/about",
  og: "about",
});

const work: { title: string; body: string; href?: string; link?: string }[] = [
  {
    title: "Heaven’s Gate",
    body: "An original open-world action game that runs in the browser: a procedural 3D city, driving, combat, a campaign, and all sound synthesised in code. One engine build is about 6,000 lines of dependency-free JavaScript, holding 60 fps at 7 draw calls per frame on his own benchmark harness.",
    href: site.heavensGate,
    link: "Play it",
  },
  {
    title: "REN",
    body: "A model trained and evaluated on free GPUs, with its own evaluation harness.",
    href: "/ren",
    link: "Results",
  },
  {
    title: "Web products",
    body: "A launch-readiness scanner for GitHub repositories, and an audit tool for AI subscriptions.",
  },
  {
    title: "A local-model prototype",
    body: "An early prototype in Rust for running local models within memory limits on ordinary PCs.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About"
        lede={
          <p>
            Ymir Labs was founded in 2026 by {site.founder} and is the AI research lab of Nutin Technologies. It works
            remotely, with people anywhere.
          </p>
        }
      >
        <ButtonLink href="/contact" variant="primary">
          Get in touch
        </ButtonLink>
      </PageHeader>

      <Section id="lab" title="The lab">
        <div className="prose">
          <p>
            Ymir Labs works on how to get more useful intelligence out of every unit of compute. Its first product, Candid, is
            in research and design and will be built once the lab is funded.
          </p>
          <p>
            The name comes from Norse myth, where Ymir is the primordial giant the world was made from.
          </p>
        </div>
      </Section>

      <Section id="founder" title="Founder">
        <div className="prose">
          <p>
            <strong>{site.founder}</strong>
          </p>
          <p>
            Oviezibe is 19 and works on Ymir Labs full-time. He wrote Candid&rsquo;s research specification and a costed build
            plan. Since August 2026 he has built:
          </p>
        </div>
        <ul className="ruled">
          {work.map((w) => (
            <li key={w.title}>
              <h3>{w.title}</h3>
              <p>
                {w.body}{" "}
                {w.href ? (
                  w.href.startsWith("http") ? (
                    <a href={w.href} rel="noopener">
                      {w.link} <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    <Link href={w.href}>{w.link}</Link>
                  )
                ) : null}
              </p>
            </li>
          ))}
        </ul>
        <div className="links">
          <ButtonLink href={site.github}>GitHub</ButtonLink>
          <ButtonLink href={site.x.url}>X {site.x.handle}</ButtonLink>
        </div>
      </Section>

      <Section id="today" title="Where the lab is today">
        <dl className="kv">
          <div>
            <dt>Stage</dt>
            <dd>Early stage. Pre-product and pre-revenue.</dd>
          </div>
          <div>
            <dt>Team</dt>
            <dd>One person, full-time. Subject to funding, the first hires will be engineers.</dd>
          </div>
          <div>
            <dt>Customers, partners, funding</dt>
            <dd>None yet.</dd>
          </div>
          <div>
            <dt>Company</dt>
            <dd>Nutin Technologies is not yet incorporated and will incorporate on funding.</dd>
          </div>
          <div>
            <dt>Last updated</dt>
            <dd>
              <time dateTime={site.updated}>{formatDate(site.updated)}</time>
            </dd>
          </div>
        </dl>
      </Section>

      <Section id="structure" title="Structure">
        <StructureTree />
      </Section>
    </>
  );
}
