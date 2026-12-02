// data/insight-content/dpdp-act-director-liability-part5.ts
// Part 5: a board oversight programme — questions, dashboard, annual calendar, sample resolution, committee charter,
// minutes, training.
// Citation numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 IT Act · 4 KS&K · 5 ICSI · 6 s149(12) analysis · 7 LODR Reg 21 · 8 RBI IT governance · 9 CERT-In · 10 SDF proposal · 11 Sector cyber frameworks · 12 Rules explainer · 13 Korea PIPA · 14 GDPR).
import { cite, table, checklist, steps } from "../guide-content/html";

export const DL_PART_5 = `
<h2 id="oversight-programme">A board oversight programme</h2>
<p>Commentators recommend board-level oversight through audit, risk or technology committees, regular management reporting, documented data governance policies, vendor risk management and incident response planning.${cite(4)} The elements below turn that into practice.</p>

<h3>Questions every board should ask</h3>
${checklist([
  "Who is accountable for DPDP compliance, and do they have the authority and budget they need?",
  "Do we know what personal data we hold, where it is and who we share it with?",
  "Are our notices and consent journeys compliant, and how do we know?",
  "Could we notify the Board and every affected person of a breach without delay, and file the 72-hour report?",
  "Which vendors process our customers' data, and what do our contracts require of them?",
  "Are we processing children's data, and do we have verifiable parental consent where needed?",
  "Could we be notified as a Significant Data Fiduciary?",
  "What were the findings of the last data protection review, and are the actions closed?",
])}

<h3>A reporting dashboard</h3>
${table(
  ["Metric", "What it tells the board"],
  [
    ["Readiness against the DPDP Act and Rules", "Progress towards the May 2027 deadline"],
    ["Breaches and near misses", "Number, severity, notification timeliness"],
    ["Data Principal requests and grievances", "Volume, response times, complaints escalated"],
    ["Vendor contracts with DPDP terms", "Third-party risk coverage"],
    ["Open audit and DPIA findings", "Remediation discipline"],
    ["Training completion", "Staff awareness"],
    ["Material changes", "New products, data uses, acquisitions or regulations affecting personal data"],
  ],
  "Board dashboard"
)}
<p class="lg-source-note">Most DPDP duties apply 18 months after the Rules were notified on 13 November 2025.${cite(2, 12)}</p>

<h3>An annual calendar</h3>
${table(
  ["Quarter", "Board or committee item"],
  [
    ["Q1", "Approve the annual data protection plan and budget; review the risk register"],
    ["Q2", "Review vendor risk and processor contracts; incident response exercise results"],
    ["Q3", "Review rights handling and grievance metrics; policy updates"],
    ["Q4", "Annual review of the data protection policy; DPIA and audit findings (mandatory for SDFs); inputs for the board's report"],
  ],
  "Annual oversight calendar"
)}

<h2 id="sample-resolution">Sample board resolution</h2>
<p>The wording below is an illustrative starting point for a company adopting a data protection policy and assigning oversight. Adapt it to the company's articles, committee structure and legal advice.</p>
${table(
  ["Clause", "Illustrative wording"],
  [
    ["Policy", "\"RESOLVED THAT the Data Protection Policy placed before the Board be and is hereby approved and adopted with immediate effect.\""],
    ["Oversight", "\"RESOLVED FURTHER THAT the [Audit / Risk Management] Committee be and is hereby authorised to oversee compliance with the Digital Personal Data Protection Act, 2023 and the rules made thereunder, and to report to the Board at least half-yearly.\""],
    ["Accountability", "\"RESOLVED FURTHER THAT [name and designation] be and is hereby designated as the person responsible for data protection compliance and for answering questions from Data Principals on behalf of the Company.\""],
    ["Incidents", "\"RESOLVED FURTHER THAT any personal data breach shall be reported to the Chairperson of the [Committee] without delay, and to the Board at its next meeting.\""],
    ["Authority", "\"RESOLVED FURTHER THAT [officers] be and are hereby severally authorised to do all acts, deeds and things necessary to give effect to this resolution.\""],
  ],
  "Illustrative resolution"
)}
<p class="lg-source-note">Illustrative only. Section 8(9) requires Data Fiduciaries to publish the business contact information of a DPO, if applicable, or a person able to answer Data Principals' questions.${cite(1)}</p>

<h2 id="committee-charter">Committee charter wording</h2>
${checklist([
  "Oversee the company's compliance with data protection laws, including the DPDP Act and Rules",
  "Review the data protection risk register and material incidents",
  "Receive reports from the DPO or data protection lead at least half-yearly",
  "Review results of data protection audits and impact assessments",
  "Oversee remediation of significant findings",
  "Recommend data protection disclosures for the board's report",
])}

<h2 id="minutes">Minutes as evidence</h2>
<p>If the company's governance is examined after a breach, minutes will be among the first documents reviewed. Good minutes show the information directors received, the questions they asked, the decisions taken and the follow-up required. Minutes that record only "the Board noted the update" show little.${cite(5, 6)}</p>

<h2 id="director-training">Training for directors</h2>
${steps([
  { title: "Induction", body: "A short briefing on the DPDP Act, the company's data, its main risks and the oversight structure." },
  { title: "Annual update", body: "Changes in law and enforcement, the company's incidents and readiness, and lessons from peers." },
  { title: "Incident simulation", body: "Directors join part of a tabletop exercise to rehearse their role in a major breach." },
])}
<p>A board awareness session has been described as protective if the Data Protection Board ever investigates the company's data practices.${cite(5)}</p>
`;
