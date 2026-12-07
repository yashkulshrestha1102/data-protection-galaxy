// data/guide-content/dpia-guide-part8.ts
// Part 8: quick reference for common processing types, writing tips, a DPIA glossary.
// Source numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 GDPR · 4 WP248 · 5 ICO · 6 EU AI Act · 7 SDF proposal 2026 · 8 RoD Order 2026).
import { cite, table, checklist } from "./html";

export const DPIA_PART_8 = `
<h2 id="quick-reference">Quick reference: common processing types</h2>
${table(
  ["Processing", "Key risks", "Key controls"],
  [
    ["Biometric attendance for staff", "Excessive biometric collection; breach of templates that cannot be changed", "Alternatives such as cards; template-only storage; encryption; short retention after exit"],
    ["Visitor management at offices or societies", "Photos and IDs kept indefinitely; wide access", "Minimal fields; short retention; limited access; vendor terms"],
    ["Customer chatbot", "Disclosure of one customer's data to another; prompts sent to an AI provider", "Authentication before account data is shown; enterprise AI terms; log retention limits"],
    ["Loyalty programme", "Profiling beyond the programme; sharing with partners", "Separate consent for personalisation and partner sharing; clear notice"],
    ["Call recording", "Recording without notice; long retention", "Announcement at call start; retention by purpose; access logging"],
    ["CRM or cloud migration", "Data copied to test environments; new hosting locations", "Masked test data; transfer checks; decommissioning old systems"],
    ["Payroll outsourcing", "Bank and salary data with a vendor", "DPA; encryption; breach notice terms; access reviews"],
    ["Website analytics and trackers", "Tracking without consent; third-party data sharing", "Consent for non-essential trackers; no tracking of children; vendor review"],
    ["Background verification of hires", "Excessive checks; sensitive findings shared widely", "Role-based checks; notice to candidates; restricted results"],
    ["Marketing personalisation", "Use of purchase history without valid consent", "Separate opt-in; easy withdrawal; data minimisation"],
  ],
  "Common processing types"
)}
<p class="lg-source-note">Applying the DPDPA, Rules 6 and 8, and DPIA guidance.${cite(1, 2, 4, 5)}</p>

<h2 id="writing-tips">Writing a DPIA people will read</h2>
${checklist([
  "Write for a reader outside the project — a regulator, auditor or new team member",
  "Prefer specific facts (\"300 agents can view order history\") to general statements (\"limited access\")",
  "Explain why each risk was scored as it was",
  "Link every mitigation to an owner and a date",
  "Keep the executive summary to one page: purpose, top risks, decisions, residual risk",
  "Attach evidence rather than describing it",
])}

<h2 id="glossary">DPIA glossary</h2>
${table(
  ["Term", "Meaning"],
  [
    ["Data Principal", "The individual to whom personal data relates; for a child, includes the parent; for a person with disability under guardianship, includes the lawful guardian"],
    ["Data Fiduciary", "The person who determines the purpose and means of processing"],
    ["Significant Data Fiduciary", "A Data Fiduciary notified under section 10 with extra duties, including periodic DPIAs and data audits"],
    ["Screening", "A short assessment deciding whether a full DPIA is needed"],
    ["Inherent risk", "Risk before new mitigations"],
    ["Residual risk", "Risk remaining after mitigations"],
    ["Prior consultation", "Under GDPR Article 36, consulting the supervisory authority where high residual risk remains"],
    ["Significant observations", "The findings an SDF's DPIA and audit report must furnish to the Data Protection Board under Rule 13(2)"],
  ],
  "Glossary"
)}
<p class="lg-source-note">DPDPA sections 2 and 10, Rule 13 and GDPR Article 36.${cite(1, 2, 3)}</p>
`;
