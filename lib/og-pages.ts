export const ogSize = { width: 1200, height: 630 };

// Copy for each page's social card, rendered to /og/<slug>.png at build time.
export const ogPages = {
  home: {
    eyebrow: "An AI research lab",
    title: "More useful intelligence from every unit of compute.",
    subtitle: "Cheaper, faster AI that learns as it works. Early-stage, and honest about it.",
  },
  research: {
    eyebrow: "Research",
    title: "Three questions, measured in the open.",
    subtitle: "Useful work per unit of compute, and the share of our predictions that hold up.",
  },
  candid: {
    eyebrow: "Candid · In research",
    title: "AI agents that get cheaper as they work.",
    subtitle: "Correctable mid-task. Small models on ordinary hardware, even offline.",
  },
  ren: {
    eyebrow: "REN · Proof of concept",
    title: "What one person can do on free GPUs.",
    subtitle: "Six of eight measures clearly better. The one it was trained for: within noise, not a win yet.",
  },
  "how-we-work": {
    eyebrow: "How we work",
    title: "Measure, then claim.",
    subtitle: "Evidence over spectacle. Gates before scale. Every claim labelled.",
  },
  log: {
    eyebrow: "Log",
    title: "A dated record of what changes.",
    subtitle: "Training rounds, results and lab news from Ymir Labs.",
  },
  about: {
    eyebrow: "About",
    title: "A research lab of one, for now.",
    subtitle: "Founded in 2026 by Oviezibe Gift Jack. Global in outlook and audience.",
  },
  company: {
    eyebrow: "Nutin Technologies",
    title: "Technology for the intelligence economy.",
    subtitle: "The parent company of Ymir Labs. Rewriting the Machine.",
  },
  "early-team": {
    eyebrow: "Early team",
    title: "Three roles, planned for when we’re funded.",
    subtitle: "Machine learning, systems, and simulation and robotics.",
  },
  contact: {
    eyebrow: "Contact",
    title: "Get in touch.",
    subtitle: "Researchers, programmes, investors, engineers, educators and design partners.",
  },
  privacy: { eyebrow: "Legal", title: "Privacy", subtitle: "No cookies, no analytics, no trackers." },
  terms: { eyebrow: "Legal", title: "Terms", subtitle: "© 2026 Nutin Technologies" },
} as const;

export type OgSlug = keyof typeof ogPages;
