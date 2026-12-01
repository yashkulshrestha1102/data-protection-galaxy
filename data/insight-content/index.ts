// data/insight-content/index.ts
// Revised, full-length content for insights, keyed by slug. data/insights.ts merges
// these over the original entries, so the slug, title, author and date stay the same.
import type { InsightUpdate } from "./types";
import { dpdpComplianceGuide } from "./dpdp-compliance-guide";
import { dataSubjectRightsGuide } from "./data-subject-rights-guide";
import { sdfReadiness } from "./significant-data-fiduciary-readiness";
import { crossBorderInsight } from "./cross-border-data-transfer";
import { dpoServicesIndia } from "./dpo-services-india";
import { gdprComplianceGuide } from "./gdpr-compliance-guide";
import { sectorSpecific } from "./sector-specific-data-protection";
import { aiAndDataProtection } from "./ai-and-data-protection";
import { clickWrapConsent } from "./click-wrap-agreements-consent";
import { globalLaws } from "./global-data-protection-laws";
import { breachResponse } from "./data-breach-response-dpdp";

export const INSIGHT_UPDATES: Record<string, InsightUpdate> = {
  "dpdp-compliance-guide": dpdpComplianceGuide,
  "data-subject-rights-guide": dataSubjectRightsGuide,
  "significant-data-fiduciary-readiness": sdfReadiness,
  "cross-border-data-transfer": crossBorderInsight,
  "dpo-services-india": dpoServicesIndia,
  "gdpr-compliance-guide": gdprComplianceGuide,
  "sector-specific-data-protection": sectorSpecific,
  "ai-and-data-protection": aiAndDataProtection,
  "click-wrap-agreements-consent": clickWrapConsent,
  "global-data-protection-laws": globalLaws,
  "data-breach-response-dpdp": breachResponse,
};
