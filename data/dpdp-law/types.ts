// data/dpdp-law/types.ts
// Section-by-section and rule-by-rule explainers for the DPDP Act, 2023 and the DPDP Rules, 2025.
// "text" items are plain-English summaries of each sub-section, not the official wording.

export interface LawFaq {
  q: string;
  a: string;
}

export interface LawLink {
  href: string;
  label: string;
}

/** When a provision takes effect (G.S.R. 843(E) and G.S.R. 846(E), 13 November 2025). */
export type Phase = "nov2025" | "nov2026" | "may2027" | "mixed";

export interface ActSection {
  n: number;
  chapter: number;
  heading: string;
  phase: Phase;
  /** Extra detail when parts of the section start on different dates. */
  phaseNote?: string;
  /** One-line answer used as the meta description (keep under ~155 characters). */
  summary: string;
  /** Sub-section by sub-section summary. Start each item with its label, e.g. "(1)". */
  text: string[];
  /** Plain-English explanation (HTML). */
  meaning: string;
  rules?: number[];
  related?: number[];
  /** Penalty under the Schedule to the Act, where one applies. */
  penalty?: string;
  /** Nearest GDPR provision, for readers who know EU law. */
  gdpr?: string;
  links?: LawLink[];
  faqs: LawFaq[];
}

export interface DpdpRule {
  n: number;
  heading: string;
  phase: Exclude<Phase, "mixed">;
  /** Sections of the Act this Rule carries out. */
  sections: number[];
  summary: string;
  text: string[];
  meaning: string;
  /** Schedule to the Rules that this Rule relies on (HTML). */
  schedule?: string;
  links?: LawLink[];
  faqs: LawFaq[];
}
