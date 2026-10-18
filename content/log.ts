import entries from "./log.json";

// Log entries live in log.json, newest first. To add one, put a new object at the top.
// TODO(founder): BRIEF.md gives month-level dates only ("Oct 2026"). Add exact days
// (YYYY-MM-DD) for each entry if you want them shown.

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
