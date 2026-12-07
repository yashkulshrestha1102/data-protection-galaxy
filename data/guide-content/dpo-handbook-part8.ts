// data/guide-content/dpo-handbook-part8.ts
// Part 8: templates — a DPO charter, a board resolution outline, an annual DPO report to the board, and a handover checklist.
// Source numbers follow the main file (see part 2 header).
import { cite, callout, table, checklist } from "./html";

export const DPO_PART_8 = `
<h2 id="templates">Templates: charter, resolution, annual report and handover</h2>
<p>The documents below turn the legal requirements into a working role. They are outlines to adapt with your lawyers, not finished legal documents.</p>

<h3 id="charter">A DPO charter</h3>
${table(
  ["Section", "Suggested content", "Legal anchor"],
  [
    ["Purpose", "The DPO advises on and monitors compliance with the DPDP Act, the DPDP Rules and, where relevant, the GDPR and other privacy laws", "DPDP section 10(2)(a); GDPR Article 39"],
    ["Appointment and location", "Named individual; for an SDF, based in India", "Section 10(2)(a)(ii)"],
    ["Reporting line", "Reports to the board of directors or a board committee; direct access to the chair of that committee", "Section 10(2)(a)(iii); GDPR Article 38(3)"],
    ["Independence", "No instructions on the performance of DPO tasks; no dismissal or penalty for performing them", "GDPR Article 38(3); good practice in India"],
    ["Involvement", "Consulted early on new processing, vendors, transfers, incidents and DPIAs", "GDPR Articles 35(2) and 38(1)"],
    ["Access and resources", "Access to systems, data, staff and records; budget for team, tools, training and external advice", "GDPR Article 38(2)"],
    ["Grievances", "Point of contact for grievance redressal; authority to direct responses", "Section 10(2)(a)(iv); Rule 14"],
    ["Regulator contact", "Represents the company before the Data Protection Board and acts as contact point for supervisory authorities", "Section 10(2)(a)(i); GDPR Article 39(1)(e)"],
    ["Conflicts", "Other roles listed and assessed annually", "GDPR Article 38(6)"],
    ["Confidentiality", "Bound by confidentiality on matters learned in the role", "GDPR Article 38(5)"],
    ["Reporting", "Quarterly report to the committee and an annual report to the board", "Good practice"],
  ],
  "DPO charter outline"
)}
<p class="lg-source-note">Legal anchors: DPDP Act section 10 and Rule 14; GDPR Articles 35, 38 and 39.${cite(1, 2, 3)}</p>

<h3 id="resolution">A board resolution outline</h3>
${checklist([
  "Resolves to appoint the named individual as Data Protection Officer with effect from a date",
  "Records that the DPO is based in India and reports to the board or a named committee",
  "Approves the DPO charter and the annual budget",
  "Authorises the DPO to represent the company before the Data Protection Board and to sign intimations and responses",
  "Directs publication of the DPO's business contact information under section 8(9) and Rule 9",
  "Approves the appointment of the independent data auditor, separately from the DPO",
  "Notes the DPIA and data audit plan for the year",
])}
<p class="lg-source-note">Items track sections 8(9) and 10(2) and Rules 9 and 13.${cite(1, 2)}</p>

<h3 id="annual-report">The annual DPO report to the board</h3>
<p>The board of a Significant Data Fiduciary is the body the DPO is responsible to, and directors need enough information to oversee privacy risk.${cite(1)} A good annual report fits in a few pages and an appendix of metrics.</p>
${table(
  ["Section", "What to include"],
  [
    ["1. Summary", "Overall assessment, top three risks, decisions needed from the board"],
    ["2. Legal developments", "Changes in the DPDP framework, Board guidance, court decisions and sector rules during the year"],
    ["3. Processing landscape", "New products, vendors, transfers and data uses; changes to the processing register"],
    ["4. DPIAs and audit", "DPIAs completed, high risks and their status; the independent data audit's significant observations and the report sent to the Board under Rule 13"],
    ["5. Incidents", "Personal data breaches, intimations made, 72-hour reports, CERT-In reports, root causes and fixes"],
    ["6. Rights and grievances", "Volumes by type, response times against the 90-day outer limit, escalations, complaints to the Board"],
    ["7. Vendors and transfers", "Processor reviews, contract gaps, transfer register changes, any section 16 or Rule 15 developments"],
    ["8. Children and special groups", "Verifiable consent outcomes; any child-related incidents"],
    ["9. Training and culture", "Completion rates, role-based training, privacy champion activity"],
    ["10. Resources and independence", "Budget used, team changes, any conflicts or instructions that affected independence"],
    ["11. Plan for next year", "Priorities, budget request, metrics and targets"],
  ],
  "Annual DPO report outline"
)}
${callout("tip", "Make the board decide something", "<p>Reports that only inform are read once. End each report with specific decisions for the board: approve a budget, accept a residual risk in writing, or direct a change in a business practice. Minutes of those decisions are strong evidence of governance.</p>")}

<h3 id="handover">A handover checklist when the DPO changes</h3>
${checklist([
  "Board resolution appointing the successor and updated charter",
  "Updated contact details on the website, app, notices and rights responses",
  "Updated contacts with the Data Protection Board, EU supervisory authorities, clients and key vendors",
  "Transfer of the processing register, DPIA register, breach log, grievance register and memo library",
  "List of open incidents, open Board or regulator matters and their deadlines",
  "Status of the independent data audit and the next Rule 13 report",
  "Open advice where management has not followed the DPO's recommendation, with decision records",
  "Access to tools, mailboxes and evidence stores transferred and old access removed",
])}
<p class="lg-source-note">Contact and publication duties come from section 8(9) and Rule 9.${cite(1, 2)}</p>
`;
