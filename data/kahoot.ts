import { Question } from "./types";
import { questions } from "./questions";

/**
 * Live quiz scope: everything the class has covered up to and including
 * Lab 4.3.1 (Import HHD hardware data) — SNAF modules 0 to 3 plus module 4
 * sections 4.1 (Table administration), 4.2 (Application and access control)
 * and 4.3 (Import data).
 *
 * Only slide-sourced questions are eligible, so the scope boundary is
 * provable: a question with no `source` cannot be placed in the syllabus.
 */
const IN_SCOPE = /^SNAF Module ([0-3]\b|4 · (4\.[123]\b|Lab 4\.[123]))/;

export const quizPool: Question[] = questions.filter(
  (q) => q.source && IN_SCOPE.test(q.source),
);

/** Seconds allowed per question — multi-answer questions get more time. */
export function timeLimitFor(q: Question): number {
  return q.type === "multiple" ? 30 : 20;
}

/**
 * Kahoot-style scoring: a correct answer is worth up to 1000 points, decaying
 * linearly with time to a floor of 500 at the buzzer. A wrong answer, a
 * partial multi-select or no answer scores 0.
 */
export function scoreFor(elapsedMs: number, limitSeconds: number): number {
  const ratio = Math.min(elapsedMs / (limitSeconds * 1000), 1);
  return Math.round(1000 * (1 - ratio / 2));
}

export function isAnswerCorrect(q: Question, selected: number[]): boolean {
  const correct = Array.isArray(q.correct) ? [...q.correct].sort() : [q.correct];
  const given = [...selected].sort();
  return correct.length === given.length && correct.every((v, i) => v === given[i]);
}

/** Deterministic shuffle so every device derives the same order from a seed. */
export function seededPick(pool: Question[], count: number, seed: number): Question[] {
  let s = seed >>> 0;
  const rand = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  const copy = [...pool];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(count, copy.length));
}

/** Room PINs are 6 digits, like Kahoot. */
export function newPin(): string {
  return String(Math.floor(100000 + Math.random() * 900000));
}
