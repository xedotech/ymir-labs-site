import type { StatusKind } from "@/components/Status";

// Candid outcomes from BRIEF.md §4. Outcomes only: never how Candid works (BRIEF §12.1).

export interface Outcome {
  id: string;
  title: string;
  body: string;
  status: StatusKind;
}

export const outcomes: readonly Outcome[] = [
  {
    id: "cheaper",
    title: "Gets cheaper with experience",
    body: "Most AI systems spend the same compute on a task the hundredth time as the first. Candid is designed to get faster and cheaper on kinds of work it has already done.",
    status: "research",
  },
  {
    id: "correctable",
    title: "Correctable mid-task",
    body: "Change your mind halfway through a long job, such as a large software build, and Candid is designed to update the parts your change affects and keep going, without starting again or breaking earlier work.",
    status: "research",
  },
  {
    id: "runs",
    title: "Runs on ordinary hardware",
    body: "Small versions for ordinary laptops, including offline, so data can stay on the device. Larger versions in the cloud or on an organisation’s own servers.",
    status: "research",
  },
  {
    id: "tested",
    title: "Predictions checked against hardware",
    body: "A virtual lab for electronics, robotics and engineering experiments, with key predictions checked against measurements on a physical bench and published with what is needed to reproduce them.",
    status: "planned",
  },
  {
    id: "open",
    title: "Small models released openly",
    body: "We plan to release the small models openly.",
    status: "planned",
  },
];

export const audiences: readonly string[] = [
  "Software teams with long builds.",
  "Engineering groups and universities running experiments.",
  "Schools and learners on ordinary laptops.",
  "Organisations that keep data on their own servers.",
];

export const researchQuestions: readonly string[] = [
  "How can a system reuse what it learned on earlier tasks so similar work costs less next time?",
  "How can an agent take a change of instructions in the middle of a long task and update only what is affected?",
  "How far can simulation results be trusted, and how do we measure that against real hardware?",
];
