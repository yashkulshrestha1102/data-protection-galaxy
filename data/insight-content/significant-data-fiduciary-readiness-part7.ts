// data/insight-content/significant-data-fiduciary-readiness-part7.ts
// Part 7: selecting the auditor, DPIA sign-off, algorithm register template, likely audit findings, cost of failure.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 PIB · 4 RoD briefing · 5 2026 proposal · 6 status review).
import { cite, table, checklist } from "../guide-content/html";

export const SDF_PART_7 = `
<h2 id="auditor-rfp">Questions to ask prospective data auditors</h2>
<ol>
  <li>What data protection audits have you performed, and for organisations of what size and sector?</li>
  <li>Who will lead the engagement, and what legal and technical expertise does the team have?</li>
  <li>How do you test controls in systems, not only in documents?</li>
  <li>How do you audit algorithms and AI systems?</li>
  <li>Have you advised us, designed our controls or provided services in the last few years that could affect your independence?</li>
  <li>How will you identify and report significant observations to the Data Protection Board under Rule 13(2)?${cite(2)}</li>
  <li>What access will you need, and how will you protect our data during the audit?</li>
  <li>How do you handle disagreements with management over findings?</li>
</ol>

<h2 id="signoff">Who signs off the DPIA</h2>
${table(
  ["Role", "Responsibility"],
  [
    ["Business owner of the processing", "Accuracy of the description; owns mitigations"],
    ["DPO", "Method, quality and independent view on residual risk"],
    ["Security and engineering", "Technical controls and their status"],
    ["Legal", "Lawful grounds and exemptions"],
    ["Accountable executive", "Accepts residual risk or decides to change the processing"],
    ["Board or committee", "Reviews the annual DPIA summary and high residual risks"],
  ],
  "DPIA sign-off"
)}

<h2 id="algorithm-register">An algorithm register template</h2>
${table(
  ["Field", "Example"],
  [
    ["System name and owner", "Credit decision engine — Head of Risk Analytics"],
    ["Purpose", "Approve, decline or price personal loans"],
    ["Personal data inputs", "Income, bureau score, repayment history, device signals"],
    ["Outputs and decisions", "Approval, limit, interest rate"],
    ["Effect on people", "Significant — access to credit"],
    ["Human oversight", "Manual review for declines near threshold; appeal route"],
    ["Testing", "Quarterly accuracy and outcome analysis"],
    ["Vendor", "In-house model; bureau data from a credit information company"],
    ["Last review", "Date and result"],
  ],
  "Algorithm register entry"
)}
<p>One register entry per system gives the auditor and the DPIA team a shared starting point for Rule 13(3) due diligence.${cite(2)}</p>

<h2 id="likely-findings">Findings to fix before the first audit</h2>
${checklist([
  "Inventory gaps — shadow systems, spreadsheets and marketing tools missing from the record of processing",
  "Bundled or pre-ticked consents, or no record of the notice shown",
  "Withdrawal that does not reach every system and processor",
  "Logs kept for less than a year, or not covering access to personal data",
  "Processors without contracts, or contracts without breach notice and deletion terms",
  "Retention schedules on paper with no actual deletion",
  "Age assurance missing where children use the service",
  "Algorithms with no owner, documentation or review",
  "Rights requests answered late or without the contact person's details",
  "DPO without board access or with conflicting duties",
])}

<h2 id="cost-of-failure">The cost of getting it wrong</h2>
<p>Breach of the additional SDF obligations can attract a penalty of up to ₹150 crore, and the general maximums — up to ₹250 crore for security failures and ₹200 crore for failure to intimate breaches or for children's duties — apply too.${cite(1)} Section 37 allows blocking of a Data Fiduciary's service on the Board's reference after penalties in two or more instances. For an SDF, reputational damage from a public finding may matter as much as the penalty.</p>
<h2 id="vendors-scale">Vendor oversight at SDF scale</h2>
<p>Section 8(1) keeps an SDF responsible for processing by its processors, and the annual data audit will look at how that responsibility is managed.${cite(1)} Large organisations typically have hundreds of vendors touching personal data. A tiered approach keeps oversight proportionate:</p>
${checklist([
  "Tier vendors by data volume, sensitivity, access and criticality",
  "Annual assessments with evidence for the top tier; lighter checks for the rest",
  "Contract terms covering Rule 6 safeguards, breach notice in hours, deletion, sub-processors and data location — including any data specified under Rule 13(4)",
  "Vendor findings included in the DPIA where vendors support high-risk processing",
  "A register that can answer section 11(1)(b) access requests about processors",
])}
<p>See the <a href="/insight/data-processing-agreement-dpdp">DPA guide</a>.</p>

<h2 id="annual-calendar">An annual SDF calendar</h2>
${table(
  ["Quarter", "Activities"],
  [
    ["Q1 after notification anniversary", "Plan the DPIA scope; agree audit scope with the auditor; refresh the algorithm register"],
    ["Q2", "DPIA assessments; algorithm reviews; vendor assessments for the top tier"],
    ["Q3", "Auditor fieldwork; remediation of DPIA findings"],
    ["Q4", "Audit report; significant observations to the Board under Rule 13(2); board review; plan for next year"],
    ["Every quarter", "DPO report to the board; rights and breach metrics; regulatory watch"],
  ],
  "Annual cycle"
)}

<h2 id="sdf-training">Training in an SDF</h2>
<p>The board needs a briefing on section 10, Rule 13 and its oversight role; senior managers on DPIA ownership and sign-off; product, data science and engineering teams on algorithm due diligence and privacy reviews; and customer-facing teams on rights and grievances. Keep attendance records — training is part of the organisational measures the auditor will check.</p>
`;
