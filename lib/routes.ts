// Every public route, for the sitemap.
export const routes = [
  { path: "/", priority: 1 },
  { path: "/research", priority: 0.9 },
  { path: "/candid", priority: 0.9 },
  { path: "/ren", priority: 0.9 },
  { path: "/how-we-work", priority: 0.8 },
  { path: "/log", priority: 0.7 },
  { path: "/about", priority: 0.7 },
  { path: "/company", priority: 0.6 },
  { path: "/early-team", priority: 0.6 },
  { path: "/contact", priority: 0.6 },
  { path: "/legal/privacy", priority: 0.2 },
  { path: "/legal/terms", priority: 0.2 },
] as const;
