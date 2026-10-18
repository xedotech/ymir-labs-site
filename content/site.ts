// Site-wide constants. Every fact here comes from BRIEF.md.

export const site = {
  name: "Ymir Labs",
  url: "https://ymirlabs.tech",
  tagline: "More useful intelligence from every unit of compute.",
  description: "AI research that makes capable models cheaper to run and easier to trust.",
  parent: "Nutin Technologies",
  founder: "Oviezibe Gift Jack",
  email: "oviezibe.official@gmail.com",
  x: { handle: "@kel_ruael", url: "https://x.com/kel_ruael" },
  github: "https://github.com/xedotech",
  trainingLog: "https://ren-training-log.vercel.app",
  heavensGate: "https://xedotech.github.io",
  location: "Remote / global",
  // Date the stage statement and facts were last checked against the founder's records.
  updated: "2026-10-18",
} as const;

export const nav = [
  { href: "/research", label: "Research" },
  { href: "/candid", label: "Candid" },
  { href: "/ren", label: "REN" },
  { href: "/how-we-work", label: "How we work" },
  { href: "/log", label: "Log" },
  { href: "/about", label: "About" },
] as const;

export const footerNav = [
  {
    heading: "Lab",
    links: [
      { href: "/research", label: "Research" },
      { href: "/candid", label: "Candid" },
      { href: "/ren", label: "REN" },
      { href: "/log", label: "Log" },
    ],
  },
  {
    heading: "About",
    links: [
      { href: "/how-we-work", label: "How we work" },
      { href: "/about", label: "About the lab" },
      { href: "/company", label: "Nutin Technologies" },
      { href: "/early-team", label: "Early team" },
    ],
  },
  {
    heading: "Contact",
    links: [
      { href: "/contact", label: "Get in touch" },
      { href: `mailto:${site.email}`, label: "Email" },
      { href: site.x.url, label: `X ${site.x.handle}` },
      { href: site.github, label: "GitHub" },
    ],
  },
] as const;

export function mailto(subject?: string): string {
  return subject ? `mailto:${site.email}?subject=${encodeURIComponent(subject)}` : `mailto:${site.email}`;
}

export function formatDate(iso: string): string {
  // Accepts YYYY-MM-DD or YYYY-MM. Month-only dates render as "Oct 2026".
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const month = months[(m ?? 1) - 1];
  return d ? `${d} ${month} ${y}` : `${month} ${y}`;
}
