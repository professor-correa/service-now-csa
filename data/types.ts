export type QuestionType = "single" | "multiple";

export type Domain =
  | "Platform Overview and Navigation"
  | "Instance Configuration"
  | "Configuring Applications for Collaboration"
  | "Self Service & Automation"
  | "Database Management and Platform Security"
  | "Data Migration and Integration";

export interface Question {
  id: number;
  domain: Domain;
  type: QuestionType;
  question: string;
  question_pt: string;
  options: string[];
  /** Same order as `options`. Omitted when the options are product terms that stay in English. */
  options_pt?: string[];
  correct: number | number[]; // index(es) of correct answer(s)
  explanation: string;
  explanation_pt: string;
  /** Where to revise this: SNAF slide deck or Welcome to ServiceNow module. */
  source?: string;
}
