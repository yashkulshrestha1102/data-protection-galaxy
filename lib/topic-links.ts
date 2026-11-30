// lib/topic-links.ts
// Key facts and related internal links for the 7 DPDP topic pages.
// Facts are short, quotable summaries of the Act (section numbers included).

export type TopicKey =
  | "rights"
  | "obligations"
  | "penalties"
  | "cross-border"
  | "lawful-processing"
  | "board"
  | "provisions";

interface TopicExtras {
  facts: string[];
  related: { title: string; href: string }[];
}

export const TOPIC_EXTRAS: Record<TopicKey, TopicExtras> = {
  rights: {
    facts: [
      "4 rights in Chapter III: information, correction and erasure, grievance redressal, nomination (Sections 11–14)",
      "Consent can be withdrawn at any time, as easily as it was given (Section 6(4))",
      "Use the Data Fiduciary's grievance mechanism before going to the Board (Section 13(3))",
      "No right to data portability or to object, unlike the GDPR",
    ],
    related: [
      { title: "Data subject rights guide", href: "/insight/data-subject-rights-guide" },
      { title: "Rights handling case study", href: "/resources/case-studies/data-subject-rights-handling" },
      { title: "GDPR vs DPDPA", href: "/resources/guides/gdpr-vs-dpdpa" },
      { title: "Grievance redressal", href: "/grievance-redressal" },
    ],
  },
  obligations: {
    facts: [
      "Every Data Fiduciary stays responsible, even when a Data Processor acts for it (Section 8(1))",
      "Every personal data breach must be reported to the Board and affected Data Principals (Section 8(6))",
      "Children under 18 need verifiable parental consent; no tracking or targeted ads (Section 9)",
      "Significant Data Fiduciaries: India-based DPO, independent data auditor, periodic DPIA (Section 10)",
    ],
    related: [
      { title: "DPIA guide", href: "/resources/guides/dpia-guide" },
      { title: "DPO Handbook", href: "/resources/guides/dpo-handbook" },
      { title: "Significant Data Fiduciary readiness", href: "/insight/significant-data-fiduciary-readiness" },
      { title: "DPDPA complete guide", href: "/resources/guides/dpdpa-2023-complete-guide" },
    ],
  },
  penalties: {
    facts: [
      "Maximum penalty: up to ₹250 crore per instance (Schedule)",
      "Up to ₹200 crore for failing to report a breach or for breaching children's duties",
      "Up to ₹150 crore for breaching Significant Data Fiduciary duties",
      "Imposed by the Data Protection Board after an inquiry (Section 33)",
    ],
    related: [
      { title: "Director liability under the DPDP Act", href: "/insight/dpdp-act-director-liability" },
      { title: "Data breach response", href: "/insight/data-breach-response-dpdp" },
      { title: "Healthcare breach case study", href: "/resources/case-studies/data-breach-healthcare" },
      { title: "DPDPA complete guide", href: "/resources/guides/dpdpa-2023-complete-guide" },
    ],
  },
  "cross-border": {
    facts: [
      "Transfers outside India are allowed by default (Section 16(1))",
      "The Central Government may restrict transfers to notified countries",
      "Stricter sector rules, such as RBI payment-data storage, still apply (Section 16(2))",
      "Rule 15 lets the Government set conditions on access by foreign States",
    ],
    related: [
      { title: "Cross-border transfer guide", href: "/resources/guides/cross-border-data-transfer" },
      { title: "Cross-border case study", href: "/resources/case-studies/cross-border-compliance" },
      { title: "GDPR for Indian companies", href: "/resources/guides/gdpr-essentials-indian-companies" },
      { title: "Cross-border insights", href: "/insight/cross-border-data-transfer" },
    ],
  },
  "lawful-processing": {
    facts: [
      "Two grounds only: consent or a legitimate use (Section 4)",
      "A notice must come before or with the consent request (Section 5)",
      "Consent must be free, specific, informed, unconditional and unambiguous (Section 6)",
      "Legitimate uses are a closed list in Section 7 — there is no 'legitimate interests' ground",
    ],
    related: [
      { title: "Click-wrap agreements and consent", href: "/insight/click-wrap-agreements-consent" },
      { title: "Consent management case study", href: "/resources/case-studies/consent-management-ecommerce" },
      { title: "GDPR vs DPDPA", href: "/resources/guides/gdpr-vs-dpdpa" },
      { title: "Glossary", href: "/glossary" },
    ],
  },
  board: {
    facts: [
      "The Data Protection Board of India is set up under Section 18",
      "It inquires into breaches and imposes penalties (Sections 27 and 33)",
      "It works as a digital office (Section 28)",
      "Appeals against its orders go to TDSAT within 60 days (Section 29)",
    ],
    related: [
      { title: "Board portal launch", href: "/insight/data-protection-board-portal-launch-2026" },
      { title: "Removal of Difficulties Order 2026", href: "/insight/dpdp-removal-of-difficulties-order-2026" },
      { title: "Penalties", href: "/penalties" },
      { title: "DPDPA complete guide", href: "/resources/guides/dpdpa-2023-complete-guide" },
    ],
  },
  provisions: {
    facts: [
      "44 sections in 9 chapters (Act No. 22 of 2023)",
      "Covers digital personal data, including offline data later digitised (Section 3)",
      "DPDP Rules 2025 were notified in November 2025 and apply in phases",
      "Penalties go up to ₹250 crore per instance (Schedule)",
    ],
    related: [
      { title: "DPDPA complete guide", href: "/resources/guides/dpdpa-2023-complete-guide" },
      { title: "DPDP compliance guide", href: "/insight/dpdp-compliance-guide" },
      { title: "Glossary", href: "/glossary" },
      { title: "Free certificate course", href: "/certificate-course" },
    ],
  },
};
