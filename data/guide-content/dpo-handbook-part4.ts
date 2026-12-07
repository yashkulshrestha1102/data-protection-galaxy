// data/guide-content/dpo-handbook-part4.ts
// Part 4: the DPDP Rules 2025 rule by rule — commencement phases, what each rule asks of the DPO, and a countdown plan to
// 13 May 2027.
// Source numbers follow the main file (see part 2 header).
import { cite, callout, table, steps } from "./html";

export const DPO_PART_4 = `
<h2 id="rules-workbook">The DPDP Rules 2025, rule by rule</h2>
<p>The DPDP Rules, 2025 were notified in November 2025 and commence in three phases.${cite(2, 10)} A DPO should plan work by phase, because the rules that matter most to companies — notice, security, breach, erasure, children, Significant Data Fiduciaries and rights — all start on the same day.</p>
${table(
  ["Phase", "Date", "What commences"],
  [
    ["Phase 1", "On publication (November 2025)", "Rules 1 and 2, and Rules 17 to 21 on the Board's appointment, salaries, procedure, digital functioning and employees"],
    ["Phase 2", "One year after publication (13 November 2026)", "Rule 4 on registration and obligations of Consent Managers"],
    ["Phase 3", "Eighteen months after publication (13 May 2027)", "Rules 3, 5 to 16, 22 and 23"],
  ],
  "Commencement of the DPDP Rules"
)}
<p class="lg-source-note">Rule 1 of the DPDP Rules; PIB release on the Rules.${cite(2, 10)}</p>

<h3 id="rules-table">What each rule asks of the DPO</h3>
${table(
  ["Rule", "Subject", "DPO action"],
  [
    ["Rule 3", "Notice by the Data Fiduciary", "Make notices understandable independently of other information, with an itemised description of personal data and specified purposes, and the communication link and means to withdraw consent, exercise rights and complain to the Board"],
    ["Rule 4 and First Schedule", "Consent Managers", "If integrating with a Consent Manager, check its registration with the Board and its obligations"],
    ["Rule 5 and Second Schedule", "Processing by the State for subsidies, benefits and services", "Relevant to government bodies and their vendors"],
    ["Rule 6", "Reasonable security safeguards", "Map controls to the minimum list: encryption, obfuscation, masking or virtual tokens; access control; logs, monitoring and review; continuity and backups; one-year retention of logs and personal data for detection and remediation unless law requires otherwise; processor contract provisions; technical and organisational measures"],
    ["Rule 7", "Intimation of personal data breach", "Intimate each affected Data Principal without delay with the prescribed content; intimate the Board without delay and give a detailed report within 72 hours of becoming aware, or longer if the Board allows"],
    ["Rule 8 and Third Schedule", "Time period for erasure", "Apply three-year erasure for listed large e-commerce, online gaming and social media entities, with at least 48 hours' notice before erasure"],
    ["Rule 9", "Contact information", "Publish prominently the business contact information of the DPO or contact person on the website or app, and mention it in every response to a Data Principal's communication about rights"],
    ["Rule 10", "Verifiable consent for children's data", "Choose and document verification methods for parental consent and identity"],
    ["Rule 11", "Persons with disability", "Verify that a lawful guardian is appointed under the applicable law before accepting consent"],
    ["Rule 12 and Fourth Schedule", "Exemptions from parts of section 9", "Use only for the listed classes and purposes"],
    ["Rule 13", "Additional obligations of SDFs", "Annual DPIA and audit with a report to the Board; due diligence on algorithmic software; localisation of specified data if notified"],
    ["Rule 14", "Rights of Data Principals", "Publish how rights can be exercised and identifiers needed; respond to grievances within a period not exceeding 90 days; support nomination"],
    ["Rule 15", "Transfer outside India", "Comply with any requirements specified by order about making data available to foreign States"],
    ["Rule 16 and Second Schedule", "Research, archiving and statistical purposes", "Apply the standards in the Schedule if relying on this exemption"],
    ["Rule 22", "Appeals to the Appellate Tribunal", "Note the digital filing process for appeals"],
    ["Rule 23 and Seventh Schedule", "Calling for information", "Set up a response process for information calls from the Government"],
  ],
  "DPDP Rules: DPO actions"
)}
<p class="lg-source-note">Summarised from the DPDP Rules, 2025.${cite(2)} The Removal of Difficulties Order, 2026 made clarifications that affect Rules 10, 11 and 13; see our <a href="/insight/dpdp-removal-of-difficulties-order-2026">analysis of the Order</a>.${cite(9)}</p>
${callout("warn", "Rule 6 changes retention thinking", `<p>Many companies have spent years reducing retention. Rule 6 requires logs, associated personal data and traffic data to be kept for one year for detection, investigation and remediation of unauthorised access, unless another law requires longer. The DPO should reconcile this with erasure duties: keep the minimum needed for that purpose, restrict access to it, and delete it on schedule.${cite(2)}</p>`)}

<h2 id="countdown">A countdown plan to 13 May 2027</h2>
<p>Working back from the Phase 3 date gives a realistic plan for a DPO starting in late 2026. Adjust the months to the size of the organisation.</p>
${steps([
  { title: "December–January: inventory and scope", body: "Complete the processing register with roles, grounds, data categories, locations and retention. Finish the scope memo for group and foreign entities." },
  { title: "January–February: notices and consent", body: "Rewrite notices to Rule 3, add language options under section 5(3), plan legacy notices under section 5(2), and fix withdrawal journeys." },
  { title: "February–March: security and breach", body: "Map Rule 6 controls, switch on one-year log retention, update processor contracts, and rehearse the Rule 7 breach process with the CERT-In 6-hour report alongside." },
  { title: "March: children and special groups", body: "Decide age assurance and verifiable parental consent under Rule 10, guardian verification under Rule 11, and any Fourth Schedule exemptions." },
  { title: "March–April: rights and grievances", body: "Publish the rights page under Rule 14, test access, correction, erasure and nomination journeys, and set the grievance clock well inside 90 days." },
  { title: "April: erasure", body: "Configure erasure schedules and, for Third Schedule classes, the 48-hour pre-erasure notice." },
  { title: "Early May: board report and go-live", body: "Report readiness and residual risks to the board, record decisions, and freeze a dated evidence pack as at 13 May 2027." },
])}
`;
