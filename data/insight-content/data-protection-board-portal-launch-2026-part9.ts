// data/insight-content/data-protection-board-portal-launch-2026-part9.ts
// Part 9: grievance handling as the gateway to the Board, readiness by organisation size, a Board-facing plan to May 2027.
// Citation numbers follow the main file (1 Portal · 2 PIB · 3 DPDP Act · 4 DPDP Rules · 5 Rule 1 · 6 First Schedule · 7 KS&K · 8 Privacy Labs · 9 PPC Land · 10 India Data Law status · 11 India Data Law updates · 12 DIC digital office · 13 Selection committee · 14 PIB explainer).
import { cite, callout, table, checklist } from "../guide-content/html";

export const DPB_PART_9 = `
<h2 id="grievance-gateway">Grievance handling: the gateway to the Board</h2>
<p>Because a Data Principal must exhaust the business's grievance route before complaining to the Board (section 13(3)), the grievance process is the most important Board-facing control a business has. Rule 14 requires Data Fiduciaries and Consent Managers to publish on their website or app the means by which a Data Principal may make a request to exercise rights, and any particulars needed to identify her; to implement appropriate technical and organisational measures to respond to grievances within a period published by them, not exceeding 90 days; and to have systems that make the process effective.${cite(3, 4)}</p>
${table(
  ["Element", "Good practice"],
  [
    ["Access", "A clear link from the privacy notice and account settings; more than one channel"],
    ["Acknowledgement", "An acknowledgement with a reference number soon after receipt"],
    ["Identification", "Ask only for what is needed to confirm the person's identity"],
    ["Response period", "Publish a period well within 90 days and meet it"],
    ["Escalation", "A second-level review before the final response"],
    ["Final response", "A reasoned reply that explains the outcome and the right to complain to the Board"],
    ["Records", "A log of every grievance, response and timeline, kept as evidence"],
  ],
  "A grievance process built for Board scrutiny"
)}
${callout("tip", "Resolve it before the Board sees it", "<p>Most complaints that reach a regulator started as grievances that were ignored or answered badly. Fixing problems at the grievance stage is cheaper for everyone and is exactly what the Act's design encourages.</p>")}

<h2 id="by-size">Readiness by organisation size</h2>
${table(
  ["Organisation", "Board-facing priorities"],
  [
    ["Small business or startup", "A published contact, a simple grievance form with a log, a one-page breach playbook, and notice wording that mentions the Board"],
    ["Mid-size company", "Grievance tooling with timelines, a breach response plan with templates, an evidence index, a named response team"],
    ["Large enterprise", "Integrated rights and grievance platform, incident response tied to CERT-In and sector reporting, a regulatory response protocol and board-level oversight"],
    ["Likely Significant Data Fiduciary", "All of the above, plus a DPO responsible to the board and annual DPIA and data audit reports to the Board"],
  ],
  "Priorities by size"
)}
<p class="lg-source-note">Based on the DPDP Act, Rules 7, 13 and 14 and the Board's functions.${cite(3, 4)}</p>

<h2 id="board-plan">A Board-facing plan to 13 May 2027</h2>
${table(
  ["Period", "Actions"],
  [
    ["December 2026", "Assign owners for grievances, breach intimation and Board correspondence; brief management on the portal launch and the Board's status"],
    ["January–February 2027", "Publish the grievance process and response period; update notices to describe the route to the Board"],
    ["March 2027", "Build the evidence index — notices, consent logs, grievance logs, security and breach records"],
    ["April 2027", "Run a breach intimation drill and a mock Board notice exercise; check the portal for published procedures"],
    ["May 2027", "Go live; monitor grievances and incidents closely in the first weeks"],
  ],
  "Plan to May 2027"
)}
<p class="lg-source-note">Commencement under Rule 1.${cite(5)}</p>
${checklist([
  "Check dpbi.gov.in monthly for appointments, forms and guidance",
  "Track the Supreme Court proceedings on the DPDP Act and Rules",
  "Update this plan if the commencement date or Board procedures change",
])}
`;
