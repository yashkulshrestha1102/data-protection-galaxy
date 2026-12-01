// data/dpdp-law/index.ts
// Section-by-section DPDP Act and rule-by-rule DPDP Rules data, with helpers.
import type { ActSection, DpdpRule, Phase } from "./types";
import { SECTIONS_1_10 } from "./sections-1-10";
import { SECTIONS_11_17 } from "./sections-11-17";
import { SECTIONS_18_44 } from "./sections-18-44";
import { DPDP_RULES } from "./rules";

export type { ActSection, DpdpRule, Phase, LawFaq, LawLink } from "./types";

/** Date this section-by-section material was last checked against the official texts. */
export const LAW_REVIEWED = "1 December 2026";
export const LAW_REVIEWED_ISO = "2026-12-01";

export const ACT_CHAPTERS: { n: number; roman: string; title: string; sections: [number, number] }[] = [
  { n: 1, roman: "I", title: "Preliminary", sections: [1, 3] },
  { n: 2, roman: "II", title: "Obligations of Data Fiduciary", sections: [4, 10] },
  { n: 3, roman: "III", title: "Rights and Duties of Data Principal", sections: [11, 15] },
  { n: 4, roman: "IV", title: "Special Provisions", sections: [16, 17] },
  { n: 5, roman: "V", title: "Data Protection Board of India", sections: [18, 26] },
  { n: 6, roman: "VI", title: "Powers, Functions and Procedure to be followed by Board", sections: [27, 28] },
  { n: 7, roman: "VII", title: "Appeal and Alternate Dispute Resolution", sections: [29, 32] },
  { n: 8, roman: "VIII", title: "Penalties and Adjudication", sections: [33, 34] },
  { n: 9, roman: "IX", title: "Miscellaneous", sections: [35, 44] },
];

export const ACT_SECTIONS: ActSection[] = [...SECTIONS_1_10, ...SECTIONS_11_17, ...SECTIONS_18_44].sort(
  (a, b) => a.n - b.n
);

export const RULES: DpdpRule[] = [...DPDP_RULES].sort((a, b) => a.n - b.n);

export const PHASE_LABEL: Record<Phase, string> = {
  nov2025: "In force since 13 November 2025",
  nov2026: "In force from November 2026 (one year after 13 November 2025)",
  may2027: "In force from May 2027 (18 months after 13 November 2025)",
  mixed: "Starts in phases",
};

export const PHASE_SHORT: Record<Phase, string> = {
  nov2025: "In force",
  nov2026: "Nov 2026",
  may2027: "May 2027",
  mixed: "Phased",
};

export const sectionSlug = (n: number) => `section-${n}`;
export const ruleSlug = (n: number) => `rule-${n}`;
export const sectionHref = (n: number) => `/dpdpa-act/${sectionSlug(n)}`;
export const ruleHref = (n: number) => `/dpdp-rules/${ruleSlug(n)}`;

const parse = (slug: string, prefix: string) => {
  const m = new RegExp(`^${prefix}-(\\d{1,2})$`).exec(slug);
  return m ? Number(m[1]) : NaN;
};

export const getSection = (slug: string) => ACT_SECTIONS.find((s) => s.n === parse(slug, "section"));
export const getRule = (slug: string) => RULES.find((r) => r.n === parse(slug, "rule"));
export const sectionByNumber = (n: number) => ACT_SECTIONS.find((s) => s.n === n);
export const ruleByNumber = (n: number) => RULES.find((r) => r.n === n);
export const chapterOf = (n: number) => ACT_CHAPTERS.find((c) => n >= c.sections[0] && n <= c.sections[1])!;

/** Rules that implement a section: those listed on the section plus those that point back to it. */
export const rulesForSection = (n: number) => {
  const own = sectionByNumber(n)?.rules ?? [];
  const back = RULES.filter((r) => r.sections.includes(n)).map((r) => r.n);
  return Array.from(new Set([...own, ...back]))
    .sort((a, b) => a - b)
    .map((x) => ruleByNumber(x)!)
    .filter(Boolean);
};

// Shorter wording for the <title> tag when the official heading is long (the H1 keeps the full heading).
const SECTION_SHORT: Record<number, string> = {
  10: "Significant Data Fiduciary Duties",
  11: "Right to Access Personal Data",
  12: "Right to Correction and Erasure",
  16: "Transfer of Data Outside India",
  19: "Board Composition and Qualifications",
  20: "Board Members' Salary and Term",
  21: "Disqualification of Board Members",
  22: "Resignation and Vacancies on the Board",
  25: "Board Members as Public Servants",
  30: "TDSAT Orders Executable as Decree",
  34: "Penalties to Consolidated Fund",
  35: "Good Faith Protection",
  37: "Government Power to Block Access",
  41: "Laying Rules Before Parliament",
};
const RULE_SHORT: Record<number, string> = {
  3: "Consent Notice Requirements",
  4: "Consent Manager Registration",
  5: "State Subsidies and Benefits",
  8: "Data Erasure Periods",
  9: "Contact Person for Data Questions",
  10: "Verifiable Parental Consent",
  11: "Consent of Lawful Guardians",
  12: "Children's Data Exemptions",
  13: "Significant Data Fiduciary Duties",
  15: "Cross-Border Data Transfer",
  16: "Research and Archiving Exemption",
  17: "Appointment of Board Members",
  18: "Board Members' Salary",
  19: "Board Meetings and Inquiry Timeline",
  21: "Board Staff Terms",
  23: "Government Calls for Information",
};

/** Title tag, e.g. "Section 8 DPDP Act 2023: General obligations of Data Fiduciary". */
export const sectionTitle = (s: ActSection) => `Section ${s.n} DPDP Act 2023: ${SECTION_SHORT[s.n] ?? s.heading}`;
export const ruleTitle = (r: DpdpRule) => `Rule ${r.n} DPDP Rules 2025: ${RULE_SHORT[r.n] ?? r.heading}`;
