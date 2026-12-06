// Candid roadmap from BRIEF.md §4. These are plans, not results.
// Always render with "Timing depends on funding."

export interface Milestone {
  when: string;
  items: readonly string[];
}

export const roadmap: readonly Milestone[] = [
  {
    when: "After funding",
    items: ["A physical lab bench.", "The first simulated prediction compared with a real measurement."],
  },
  {
    when: "Dec 2026 to Jan 2027",
    items: [
      "First agent demo: it takes a mid-task change on a large software project and finishes faster than starting over.",
      "The first small model running offline on a laptop.",
    ],
  },
  {
    when: "Feb to Mar 2027",
    items: [
      "Private beta.",
      "A robot-arm task learned in simulation and repeated on a real arm.",
      "Measurements of repeated tasks getting cheaper.",
    ],
  },
  {
    when: "Apr 2027",
    items: ["Public demo.", "An openly released small model.", "Reproducible experiment packs."],
  },
];
