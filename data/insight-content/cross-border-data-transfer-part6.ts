// data/insight-content/cross-border-data-transfer-part6.ts
// Part 6: governance, myths, common mistakes, timeline, monitoring.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 RBI · 4 GDPR · 5 EU adequacy · 6 EU SCCs · 7 status · 8 handbook · 9 MCA · 10 CERT-In).
import { cite, table, checklist } from "../guide-content/html";

export const XB_PART_6 = `
<h2 id="governance">Governance for transfers</h2>
${table(
  ["Task", "Owner"],
  [
    ["Transfer register and annual review", "Privacy lead"],
    ["Sector localisation compliance", "Compliance, with the relevant business"],
    ["Cloud region and architecture decisions", "IT and security"],
    ["Vendor contracts with location terms", "Procurement and legal"],
    ["Monitoring section 16 notifications, Rule 15 orders and Rule 13(4) specifications", "Legal"],
    ["Exit planning", "IT, with procurement"],
    ["Board reporting on transfer risks", "Privacy lead"],
  ],
  "Who owns transfer compliance"
)}

<h2 id="monitoring">What to monitor</h2>
${checklist([
  "Notifications under section 16 restricting countries or territories",
  "Rule 15 orders on making data available to foreign States",
  "Rule 13(4) specifications if you are, or may become, a Significant Data Fiduciary",
  "Changes to RBI, SEBI, IRDAI, telecom and company law localisation rules",
  "Changes to foreign transfer regimes that affect data coming into India, such as EU adequacy decisions",
  "Vendors' changes to hosting regions and sub-processors",
])}
<p class="lg-source-note">Framework provisions in section 16 and Rules 13 and 15.${cite(1, 2)}</p>

<h2 id="myths">Myths and corrections</h2>
${table(
  ["Myth", "Correction"],
  [
    ["\"India requires all personal data to be stored in India.\"", "The DPDP Act allows transfers unless a country is restricted; localisation comes from sector rules and possible SDF specifications."],
    ["\"India has adequacy decisions like the EU.\"", "No. India uses a negative list under section 16."],
    ["\"We need Indian SCCs.\"", "The Act has no government-approved clauses; contracts are still needed under section 8(2)."],
    ["\"Section 16 is already in force.\"", "Section 16 and Rule 15 take effect in May 2027."],
    ["\"If the vendor is abroad, the breach is the vendor's problem.\"", "The Data Fiduciary remains responsible and must intimate breaches under Rule 7."],
    ["\"Data coming from the EU follows Indian rules.\"", "The EU exporter must meet GDPR transfer rules; India has no EU adequacy decision."],
    ["\"Encryption makes transfers irrelevant.\"", "Encryption reduces risk but data is still being transferred and processed; sector rules still apply."],
  ],
  "Transfer myths"
)}

<h2 id="mistakes">Common mistakes</h2>
<ul>
  <li>Mapping storage locations but forgetting remote access and support teams abroad.</li>
  <li>Ignoring backups and disaster recovery copies in other regions.</li>
  <li>Assuming the DPDP Act's open default overrides RBI, SEBI or IRDAI rules.</li>
  <li>Forgetting company law's daily Indian backup of electronic books of account.${cite(9)}</li>
  <li>No exit plan for flows that could be restricted.</li>
  <li>Not naming overseas processors when answering access requests.</li>
</ul>

<h2 id="timeline">Timeline</h2>
${table(
  ["Date", "Event"],
  [
    ["6 April 2018", "RBI directive on storage of payment system data"],
    ["28 April 2022", "CERT-In directions, including 180-day log retention in India"],
    ["5 August 2022", "Companies (Accounts) Fourth Amendment Rules require daily Indian backups of electronic books"],
    ["11 August 2023", "DPDP Act receives assent with the section 16 negative-list model"],
    ["13 November 2025", "DPDP Rules notified, including Rules 13 and 15 for the later phase"],
    ["May 2027", "Section 16 and Rule 15 take effect"],
  ],
  "Transfer milestones"
)}
<p class="lg-source-note">Dates from the RBI directive, CERT-In directions, the 2022 company law amendment and the DPDP framework.${cite(3, 9, 10)}</p>
<h2 id="if-restricted">If a country you use is restricted</h2>
<ol>
  <li>Read the notification closely: which Data Fiduciaries, which data, from when, and any transition period.</li>
  <li>Use your transfer register to list every flow to that country, including backups, remote access and sub-processors.</li>
  <li>Stop new transfers covered by the notification from its effective date.</li>
  <li>Activate the exit plan for each flow: an Indian region, another permitted country or a process change.</li>
  <li>Instruct processors in writing and obtain confirmation of migration and deletion.</li>
  <li>Update notices, the register and responses to access requests.</li>
  <li>Report progress to leadership until every affected flow is closed.</li>
</ol>
<p>Speed depends on preparation: a business with a current register and tested exit plans can move in weeks; one without may need months and may have to pause services in the meantime.${cite(1)}</p>
`;
