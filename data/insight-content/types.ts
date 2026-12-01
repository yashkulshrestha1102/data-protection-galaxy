// data/insight-content/types.ts
import type { GuideFaq, GuideSource } from "../guide-content/types";

/** Full, revised content for an insight. Merged over the entry in data/insights.ts by slug. */
export interface InsightUpdate {
  excerpt?: string;
  content: string;
  readTime: string;
  updated: string;
  faqs: GuideFaq[];
  sources: GuideSource[];
}
