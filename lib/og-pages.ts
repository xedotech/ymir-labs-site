export const ogSize = { width: 1200, height: 630 };

// Copy for each page's social card, rendered to /og/<slug>.png at build time.
// Title is the page name (or the Home line); subtitle is the page's lede.
export const ogPages = {
  home: {
    label: "AI research lab",
    title: "More useful intelligence from every unit of compute.",
    subtitle: "An independent AI research lab, designing Candid.",
  },
  research: {
    label: "Research",
    title: "Research",
    subtitle: "Three open questions, and how we will measure answers to them.",
  },
  candid: {
    label: "Candid",
    title: "Candid",
    subtitle: "An AI agent designed to get cheaper on work it has done before. In research and design.",
  },
  ren: {
    label: "REN",
    title: "REN",
    subtitle: "A solo proof of concept: a fine-tune of Qwen3.5-9B trained on free GPUs, with every round six result published.",
  },
  "how-we-work": {
    label: "How we work",
    title: "How we work",
    subtitle: "The rules the lab follows when it runs experiments and when it writes about them.",
  },
  log: { label: "Log", title: "Log", subtitle: "Training rounds, results and lab news, newest first." },
  about: {
    label: "About",
    title: "About",
    subtitle: "Founded in 2026 by Oviezibe Gift Jack. The AI research lab of Nutin Technologies.",
  },
  company: {
    label: "Nutin Technologies",
    title: "Nutin Technologies",
    subtitle: "The parent company of Ymir Labs.",
  },
  "early-team": {
    label: "Early team",
    title: "Early team",
    subtitle: "Machine learning, systems, and simulation and robotics, once the lab is funded.",
  },
  contact: { label: "Contact", title: "Contact", subtitle: "Email is the best way to reach us." },
  privacy: { label: "Legal", title: "Privacy", subtitle: "No cookies, no analytics, no trackers." },
  terms: { label: "Legal", title: "Terms", subtitle: "© 2026 Nutin Technologies" },
} as const;

export type OgSlug = keyof typeof ogPages;
