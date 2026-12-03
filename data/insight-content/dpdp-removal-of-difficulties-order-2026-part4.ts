// data/insight-content/dpdp-removal-of-difficulties-order-2026-part4.ts
// Part 4: section 10 in depth — the data auditor and the periodic data audit, Rule 13, what a data audit covers,
// how it differs from other audits, engagement letters, SDF status.
// Citation numbers follow the main file (1 Gazette · 2 DPDP Act · 3 DPDP Rules · 4 Section 43 · 5 India Briefing · 6 SCC Online · 7 Sansa Legal · 8 Conventus Law · 9 KS&K · 10 Mahadeva Upendra Sinai · 11 Henry VIII cases · 12 Privacy Labs · 13 India Data Law · 14 SDF proposal · 15 Rule 1).
import { cite, callout, table, checklist } from "../guide-content/html";

export const ROD_PART_4 = `
<h2 id="section-10-depth">Section 10 in depth</h2>
<p>Section 10 lets the Central Government notify a Data Fiduciary or class of Data Fiduciaries as Significant Data Fiduciaries (SDFs), based on factors such as the volume and sensitivity of data processed, risk to Data Principals' rights, potential impact on India's sovereignty and integrity, electoral democracy, security of the State and public order.${cite(2)} SDFs carry additional obligations under section 10(2):${cite(2)}</p>
${table(
  ["Clause", "Obligation", "Effect of the Order"],
  [
    ["10(2)(a)", "Appoint a Data Protection Officer based in India, responsible to the board of directors or similar governing body, who is the point of contact for grievance redressal", "None"],
    ["10(2)(b)", "Appoint an independent data auditor to carry out a data audit evaluating the SDF's compliance with the Act", "None — this already said \"data audit\""],
    ["10(2)(c)(i)", "Periodic Data Protection Impact Assessment", "None"],
    ["10(2)(c)(ii)", "Periodic audit", "Now \"periodic data audit\""],
    ["10(2)(c)(iii)", "Other measures consistent with the Act, as prescribed", "None"],
  ],
  "Section 10(2) and the Order"
)}

<h2 id="rule-13">Rule 13: how often and what follows</h2>
<p>Rule 13 requires an SDF, once in every twelve months from the date it is notified as such, to undertake a Data Protection Impact Assessment and an audit to ensure effective observance of the Act and Rules, and to cause the person carrying them out to furnish a report containing significant observations to the Data Protection Board. It also requires due diligence that technical measures, including algorithmic software, are not likely to pose a risk to Data Principals' rights, and compliance with any measures restricting specified personal data from being transferred outside India.${cite(3)}</p>
<p>The Order aligns the Act's language with what Rule 13 already describes — an audit of observance of the data protection law — rather than a general audit of the business.${cite(6, 7)}</p>

<h2 id="data-audit-scope">What a "data audit" covers — and what it does not</h2>
${table(
  ["Audit", "Law", "Scope"],
  [
    ["Data audit under the DPDP Act", "Section 10(2)(b) and (c)(ii); Rule 13", "Compliance with the DPDP Act and Rules in processing personal data"],
    ["Statutory financial audit", "Companies Act, 2013", "Truth and fairness of financial statements"],
    ["Secretarial audit", "Section 204, Companies Act", "Compliance with company and other applicable laws, for specified companies"],
    ["Tax audit", "Income-tax law", "Tax compliance"],
    ["Sector IT and cyber audits", "RBI, SEBI, IRDAI and other directions", "Information systems and cyber controls under sector rules"],
  ],
  "Different audits, different scopes"
)}
<p class="lg-source-note">Analysts read the corrected clause as confining the periodic exercise to observance of the Act in relation to personal data.${cite(7)}</p>

<h3>Suggested scope of a periodic data audit</h3>
${checklist([
  "Inventory of personal data, purposes and processing activities",
  "Lawful grounds, notices and consent records",
  "Children's and guardians' consent processes under section 9 and Rules 10–11",
  "Security safeguards under Rule 6 and breach handling under Rule 7",
  "Rights and grievance handling under Rule 14",
  "Retention and erasure, including Rule 8 timelines where applicable",
  "Processor contracts and oversight",
  "Algorithmic due diligence and any data localisation measures under Rule 13",
  "Follow-up of findings from the previous DPIA and audit",
])}

<h2 id="engagement-letters">Engagement letters and audit programmes</h2>
<p>For organisations preparing to be SDFs — and auditors bidding for the work — the corrected wording should flow into documents.${cite(5)}</p>
${table(
  ["Document", "Update"],
  [
    ["Auditor engagement letter", "Describe the engagement as a data audit under section 10 of the DPDP Act and Rule 13, with the scope above"],
    ["Audit charter or policy", "Use \"data audit\" consistently; separate it from internal audit and statutory audit"],
    ["Board and committee papers", "Report data audit findings separately from financial audit matters"],
    ["Report to the Data Protection Board", "Structure significant observations around the Act and Rules"],
  ],
  "Documents to align"
)}
${callout("tip", "Independence", "<p>Section 10(2)(b) requires the data auditor to be independent. Avoid assigning the data audit to the team that designed the compliance programme, and document how independence is achieved.</p>")}

<h2 id="sdf-status">Has anyone been notified as an SDF?</h2>
<p>No Significant Data Fiduciary had been notified at the time of writing. MeitY's February 2026 proposals on SDFs remained proposals.${cite(14)} The section 10 changes therefore matter today mainly for planning by large data businesses likely to be notified, and for auditors developing data audit methods. See <a href="/insight/significant-data-fiduciary-readiness">SDF readiness</a>.</p>
`;
