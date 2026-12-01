// data/case-study-content/types.ts
import type { GuideFaq, GuideSource } from "../guide-content/types";

/** Full, revised content for a case study. Merged over the entry in data/case-studies.ts by slug. */
export interface CaseStudyUpdate {
  description?: string;
  content: string;
  lessons: string[];
  updated: string;
  faqs: GuideFaq[];
  sources: GuideSource[];
}
