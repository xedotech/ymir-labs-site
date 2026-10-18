import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { mailto, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import styles from "./contact.module.css";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Email or message Ymir Labs. Researchers, programmes, investors, engineers, educators and design partners are all welcome.",
  path: "/contact",
  og: "contact",
});

const audiences = [
  { who: "Researchers", why: "Compare notes on compute-efficient agents and how to measure them.", subject: "Research" },
  { who: "Grant and accelerator programmes", why: "We’ll walk you through the technical approach in confidence.", subject: "Programmes" },
  { who: "Investors", why: "We’ll walk you through the technical approach and costed build plan in confidence.", subject: "Investors" },
  { who: "Prospective engineers", why: "Machine learning, systems, and simulation and robotics, subject to funding.", subject: "Early team" },
  { who: "Educators", why: "Small models for ordinary laptops, offline, and education packages.", subject: "Education" },
  { who: "Design partners", why: "Help shape Candid, or Nutin Cloud, before they exist.", subject: "Design partner" },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Get in touch."
        lede={<p>Email is the best way to reach us. There is no form, and nothing on this site tracks you.</p>}
      />

      <Section id="channels" layout="stacked" eyebrow="Channels" number="01" title="Two ways to reach us.">
        <ul className={styles.channels}>
          <li>
            <p className="kicker">Email</p>
            <a className={styles.channel} href={mailto()}>
              {site.email}
            </a>
          </li>
          <li>
            <p className="kicker">X</p>
            <a className={styles.channel} href={site.x.url} rel="noopener">
              {site.x.handle}
            </a>
          </li>
        </ul>
        <p className="muted">Location: {site.location}.</p>
      </Section>

      <Section id="who" tone="tint" layout="stacked" eyebrow="Who" number="02" title="Who we’d like to hear from.">
        <ul className={styles.audiences}>
          {audiences.map((a) => (
            <li key={a.who}>
              <div>
                <h3>{a.who}</h3>
                <p>{a.why}</p>
              </div>
              <a href={mailto(`Ymir Labs: ${a.subject}`)} className={styles.mail}>
                Email<span className="visually-hidden"> about {a.subject.toLowerCase()}</span>
                <span aria-hidden="true"> →</span>
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
