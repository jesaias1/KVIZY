import { EN_EXCLUDE_IDS } from "./en-exclude";

// Spørgsmål, der handler om det danske sprog og derfor ikke kan stilles på
// engelsk. De udelades i engelsk tilstand og i Dagens quiz på begge sprog.
export const EN_SKIP_IDS: ReadonlySet<string> = new Set([
  "format-depth-016",
  "kz-19g2yqe",
  "kz-1afhunk",
  "kz-1hmmogn",
  "kz-1hzsvdx",
  "kz-1iu4yex",
  "kz-1laq42k",
  "kz-1tgq1n3",
  "kz-1vqvbml",
  "kz-8q055j",
  "kz-9w531p",
  "kz-iqlhhl",
  "kz-iry43v",
  "kz-rrqo8x",
  "kz-rzyyix",
  "kz-snwa9g",
  "variety-117",
]);

// Danske og nordiske kategorier giver ikke mening i et internationalt selskab og
// skjules og udelades derfor, når engelsk er valgt.
export const EN_HIDDEN_CATEGORY_IDS: ReadonlySet<string> = new Set([
  "cat-2",
  "cat-3",
  "cat-16",
  "cat-18",
  "cat-20",
  "cat-22",
  "cat-26",
  "cat-29",
  "cat-30",
  "cat-41",
]);

type Skippable = { id: string; categoryId: string };

/** Udeladt i engelsk tilstand: sprogspørgsmål, danske emner og gennemgåede id'er. */
export function isHiddenInEnglish(question: Skippable) {
  return (
    EN_SKIP_IDS.has(question.id) ||
    EN_EXCLUDE_IDS.has(question.id) ||
    EN_HIDDEN_CATEGORY_IDS.has(question.categoryId)
  );
}
