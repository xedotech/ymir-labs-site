// REN round six ("s06") results and training facts, from the s06 evaluation and the public training log.
// Held-out test set; compared with the untouched base model in the same session;
// 95% bootstrap confidence intervals. A result counts as better only when the
// interval excludes zero. Update this file when new verified numbers are available.

export type Verdict = "better" | "no-change" | "within-noise";

export interface Score {
  /** Score as a proportion (or Brier score), as reported. */
  value: number;
  /** Optional raw count, shown as "36/42". */
  count?: readonly [number, number];
}

export interface ResultRow {
  id: string;
  measure: string;
  /** Short qualifier shown under the measure name. */
  note?: string;
  n: number;
  base: Score;
  ren: Score;
  lowerIsBetter?: boolean;
  verdict: Verdict;
  verdictLabel: string;
}

export const renRound = {
  label: "Round six",
  baseModel: "Qwen3.5-9B",
  hardware: "2× NVIDIA T4",
  platform: "Kaggle free tier",
  rounds: 6,
} as const;

export const renResults: readonly ResultRow[] = [
  {
    id: "terminal",
    measure: "Terminal tasks completed",
    note: "End state checked",
    n: 42,
    base: { value: 0.857, count: [36, 42] },
    ren: { value: 0.976, count: [41, 42] },
    verdict: "within-noise",
    verdictLabel: "Within noise: not a win yet",
  },
  {
    id: "judgements",
    measure: "Quick judgements",
    note: "Accuracy",
    n: 300,
    base: { value: 0.677 },
    ren: { value: 0.853 },
    verdict: "better",
    verdictLabel: "Clearly better",
  },
  {
    id: "calibration",
    measure: "Calibration",
    note: "Brier score, lower is better",
    n: 300,
    base: { value: 0.419 },
    ren: { value: 0.212 },
    lowerIsBetter: true,
    verdict: "better",
    verdictLabel: "Clearly better",
  },
  {
    id: "structured",
    measure: "Right answer in structured-format tasks",
    n: 350,
    base: { value: 0.654 },
    ren: { value: 0.989 },
    verdict: "better",
    verdictLabel: "Clearly better",
  },
  {
    id: "format",
    measure: "Format compliance",
    n: 350,
    base: { value: 0.894 },
    ren: { value: 1.0 },
    verdict: "better",
    verdictLabel: "Clearly better",
  },
  {
    id: "tools",
    measure: "Tool-using agent turns answered correctly",
    n: 50,
    base: { value: 0.74 },
    ren: { value: 1.0 },
    verdict: "better",
    verdictLabel: "Clearly better",
  },
  {
    id: "knowledge",
    measure: "General knowledge",
    note: "MMLU-Pro",
    n: 200,
    base: { value: 0.615 },
    ren: { value: 0.62 },
    verdict: "no-change",
    verdictLabel: "No clear change (no loss)",
  },
  {
    id: "code",
    measure: "Code problems solved",
    note: "HumanEval+",
    n: 163,
    base: { value: 0.804, count: [131, 163] },
    ren: { value: 0.822, count: [134, 163] },
    verdict: "no-change",
    verdictLabel: "No clear change (no loss)",
  },
  {
    id: "interruption",
    measure: "Handles the interruption",
    n: 42,
    base: { value: 0.786, count: [33, 42] },
    ren: { value: 0.881, count: [37, 42] },
    verdict: "within-noise",
    verdictLabel: "Within noise: not a win yet",
  },
];

export interface Fact {
  label: string;
  value: string;
  detail?: string;
}

export const trainingFacts: readonly Fact[] = [
  { label: "Optimiser steps", value: "187" },
  { label: "Training examples", value: "7,719" },
  { label: "Tokens", value: "2.40M" },
  { label: "LoRA rank", value: "16" },
  { label: "Throughput", value: "~216", detail: "tokens per second" },
  { label: "Wall-clock time", value: "~3.4 h", detail: "in one free Kaggle session" },
  { label: "Skipped or NaN steps", value: "0" },
  { label: "Hardware", value: "2× T4", detail: "NVIDIA, Kaggle free tier" },
];

export const dataProvenance: readonly string[] = [
  "Openly licensed datasets and programmatic generators.",
  "No outputs from OpenAI or Anthropic models.",
  "Held-out test set checked for overlap with the training data.",
];

export function formatScore(s: Score): string {
  return s.value.toFixed(3);
}
