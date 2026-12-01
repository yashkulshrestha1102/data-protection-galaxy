// data/case-study-content/index.ts
// Revised, full-length content for case studies, keyed by slug. data/case-studies.ts
// merges these over the original entries, so the slug, title, industry and date stay the same.
import type { CaseStudyUpdate } from "./types";
import { healthcareBreach } from "./data-breach-healthcare";
import { consentEcommerce } from "./consent-management-ecommerce";
import { crossBorderCase } from "./cross-border-compliance";
import { dpiaFinance } from "./dpia-implementation-finance";
import { dsrHandling } from "./data-subject-rights-handling";

export const CASE_STUDY_UPDATES: Record<string, CaseStudyUpdate> = {
  "data-breach-healthcare": healthcareBreach,
  "consent-management-ecommerce": consentEcommerce,
  "cross-border-compliance": crossBorderCase,
  "dpia-implementation-finance": dpiaFinance,
  "data-subject-rights-handling": dsrHandling,
};
