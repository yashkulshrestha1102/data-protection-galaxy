// data/insight-content/index.ts
// Revised, full-length content for insights, keyed by slug. data/insights.ts merges
// these over the original entries, so the slug, title, author and date stay the same.
import type { InsightUpdate } from "./types";
import { dpdpComplianceGuide } from "./dpdp-compliance-guide";
import { dataSubjectRightsGuide } from "./data-subject-rights-guide";
import { sdfReadiness } from "./significant-data-fiduciary-readiness";
import { crossBorderInsight } from "./cross-border-data-transfer";
import { dpoServicesIndia } from "./dpo-services-india";

export const INSIGHT_UPDATES: Record<string, InsightUpdate> = {
  "dpdp-compliance-guide": dpdpComplianceGuide,
  "data-subject-rights-guide": dataSubjectRightsGuide,
  "significant-data-fiduciary-readiness": sdfReadiness,
  "cross-border-data-transfer": crossBorderInsight,
  "dpo-services-india": dpoServicesIndia,
};
