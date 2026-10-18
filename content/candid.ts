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
    body: "Most AI pays full price for every task, even one it has solved a thousand times. Candid is designed to get faster and cheaper on the kinds of work it has already done.",
    status: "research",
  },
  {
    id: "correctable",
    title: "Correctable mid-task",
    body: "Change your mind halfway through a large job, say a big software build, and Candid updates what needs to change, checks what else that affects, and carries on. No starting over. No quietly breaking earlier work.",
    status: "research",
  },
  {
    id: "runs",
    title: "Runs where people are",
    body: "Small versions designed to run on ordinary laptops, offline, so data can stay on the device and costs stay predictable. Larger versions in the cloud or on a company’s own servers.",
    status: "research",
  },
  {
    id: "tested",
    title: "Tested, not just described",
    body: "A virtual lab for electronics, robotics and engineering experiments, with key predictions checked against real measurements on a physical bench, and every result published with what’s needed to reproduce it. The bench doesn’t exist yet.",
    status: "planned",
  },
  {
    id: "open",
    title: "Open where it matters",
    body: "We plan to release small models openly.",
    status: "planned",
  },
];

export const audiences: readonly { title: string; body: string }[] = [
  {
    title: "Developers and software teams",
    body: "Long software builds you can redirect halfway through, without starting over.",
  },
  {
    title: "Engineers, hardware startups and universities",
    body: "Experiments run in simulation, with key predictions checked against real measurements.",
  },
  {
    title: "Schools and learners",
    body: "Small models designed for the ordinary laptops people already have, working offline.",
  },
  {
    title: "Organisations that keep data on their own infrastructure",
    body: "Versions designed to run on your own servers, so data stays where it belongs.",
  },
];

export const researchQuestions: readonly string[] = [
  "How can a system reuse what it learned on earlier tasks so similar work costs less next time?",
  "How can an agent take a change of instructions in the middle of a long task and update only what is affected?",
  "How far can simulation results be trusted, and how do we measure that against real hardware?",
];
