import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { mailto, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import styles from "./contact.module.css";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Email or message Ymir Labs. Researchers, programmes, investors, engineers, educators and design partners are welcome.",
  path: "/contact",
  og: "contact",
});

const audiences = [
  { who: "Researchers", why: "Compare notes on compute-efficient agents and how to measure them.", subject: "Research" },
  { who: "Grant and accelerator programmes", why: "Ask for a technical briefing.", subject: "Programmes" },
  { who: "Investors", why: "Ask for a technical briefing and the costed build plan.", subject: "Investors" },
  { who: "Prospective engineers", why: "Machine learning, systems, and simulation and robotics, once the lab is funded.", subject: "Early team" },
  { who: "Educators", why: "Small models for ordinary laptops, offline, and education packages.", subject: "Education" },
  { who: "Design partners", why: "Help shape Candid, or Nutin Cloud, while they are designed.", subject: "Design partner" },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact" lede={<p>Email is the best way to reach us. There is no form, and nothing on this site tracks you.</p>} />

      <section className="section" aria-label="Email and X">
        <div className="container">
          <dl className={styles.channels}>
            <div>
              <dt>Email</dt>
              <dd>
                <a className={styles.channel} href={mailto()}>
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt>X</dt>
              <dd>
                <a className={styles.channel} href={site.x.url} rel="noopener">
                  {site.x.handle}
                </a>
              </dd>
            </div>
          </dl>
          <p className="muted" style={{ marginTop: "1.5rem" }}>
            Location: {site.location}.
          </p>
        </div>
      </section>

      <Section id="who" title="Who we would like to hear from">
        <ul className="ruled">
          {audiences.map((a) => (
            <li key={a.who}>
              <h3>{a.who}</h3>
              <p>
                {a.why}{" "}
                <a href={mailto(`Ymir Labs: ${a.subject}`)}>
                  Email<span className="visually-hidden"> about {a.subject.toLowerCase()}</span>
                </a>
              </p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
