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
import { ropaDpdp } from "./ropa-under-dpdp-act";
import { employeeData } from "./employee-data-dpdp-act";
import { cookieConsent } from "./cookie-consent-dpdp-act";
import { marketingConsent } from "./marketing-consent-dpdp-act";
import { edtechChildren } from "./edtech-childrens-data-dpdp";
import { consentManagers } from "./consent-managers-india";
import { cmpSelection } from "./consent-management-platform-dpdp";
import { grievanceOfficer } from "./grievance-officer-dpo-india";
import { dpaChecklist } from "./data-processing-agreement-dpdp";
import { saasRoles } from "./saas-data-fiduciary-or-processor";
import { itActTransition } from "./it-act-spdi-rules-to-dpdp-act";
import { startupsSmes } from "./dpdp-compliance-startups-smes";
import { directorLiability } from "./dpdp-act-director-liability";
import { rodOrder2026 } from "./dpdp-removal-of-difficulties-order-2026";
import { dpbPortal2026 } from "./data-protection-board-portal-launch-2026";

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
  "ropa-under-dpdp-act": ropaDpdp,
  "employee-data-dpdp-act": employeeData,
  "cookie-consent-dpdp-act": cookieConsent,
  "marketing-consent-dpdp-act": marketingConsent,
  "edtech-childrens-data-dpdp": edtechChildren,
  "consent-managers-india": consentManagers,
  "consent-management-platform-dpdp": cmpSelection,
  "grievance-officer-dpo-india": grievanceOfficer,
  "data-processing-agreement-dpdp": dpaChecklist,
  "saas-data-fiduciary-or-processor": saasRoles,
  "it-act-spdi-rules-to-dpdp-act": itActTransition,
  "dpdp-compliance-startups-smes": startupsSmes,
  "dpdp-act-director-liability": directorLiability,
  "dpdp-removal-of-difficulties-order-2026": rodOrder2026,
  "data-protection-board-portal-launch-2026": dpbPortal2026,
};
