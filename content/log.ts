import entries from "./log.json";

// Log entries live in log.json, newest first. To add one, put a new object at the top.
// Dates are YYYY-MM-DD, taken from the public REN training log (evaluation or training day, Africa/Lagos).

export interface LogLink {
  href: string;
  label: string;
}

export interface LogEntry {
  slug: string;
  /** YYYY-MM or YYYY-MM-DD */
  date: string;
  kind: "Lab" | "REN" | "Research" | "Candid";
  title: string;
  summary: string;
  body: string[];
  links: LogLink[];
}

export const log: LogEntry[] = entries as LogEntry[];
