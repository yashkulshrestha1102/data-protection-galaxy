// data/insight-content/data-protection-board-portal-launch-2026-part8.ts
// Part 8: responding to a Board notice, documents the Board may ask for, limits on the Board's inquiry powers,
// company law steps for Consent Manager applicants, verifying registered Consent Managers.
// Citation numbers follow the main file (1 Portal · 2 PIB · 3 DPDP Act · 4 DPDP Rules · 5 Rule 1 · 6 First Schedule · 7 KS&K · 8 Privacy Labs · 9 PPC Land · 10 India Data Law status · 11 India Data Law updates · 12 DIC digital office · 13 Selection committee · 14 PIB explainer).
import { cite, callout, table, checklist, steps } from "../guide-content/html";

export const DPB_PART_8 = `
<h2 id="responding">Responding to a notice from the Board</h2>
<p>Once the Board is functioning and its inquiry powers apply, a Data Fiduciary may receive a notice about a complaint or a breach intimation. A calm, organised response makes a difference: timely mitigation and cooperation are among the factors the Board must weigh when deciding a penalty (section 33(2)).${cite(3)}</p>
${steps([
  { title: "Log and verify", body: "Record the notice, confirm it came through the Board's official channels, and note every deadline." },
  { title: "Assemble the team", body: "Bring in the DPO or contact person, legal, the business owner and, for breaches, security." },
  { title: "Preserve evidence", body: "Stop routine deletion of relevant records and collect notices, consent logs, grievance files and system records." },
  { title: "Assess the facts", body: "Establish what happened before writing anything; check the grievance history with the complainant." },
  { title: "Consider resolution options", body: "Weigh remedial action, mediation if directed, or a voluntary undertaking under section 32." },
  { title: "Respond accurately", body: "File a factual, consistent response through the prescribed digital channel and keep a copy." },
  { title: "Follow through", body: "Track any directions or undertakings to completion and report to senior management." },
])}

<h2 id="documents">Documents the Board may ask for</h2>
${table(
  ["Document", "Why"],
  [
    ["Privacy notices and their version history", "To check what the complainant was told (section 5 and Rule 3)"],
    ["Consent records", "The Data Fiduciary must prove notice and consent where consent is relied on (section 6(10))"],
    ["Grievance file", "To confirm the grievance route was used and how it was handled (section 13 and Rule 14)"],
    ["Security documentation", "To assess reasonable safeguards (section 8(5) and Rule 6)"],
    ["Breach register and reports", "For breach-related inquiries (Rule 7)"],
    ["Processor contracts", "To show how processing by vendors is governed (section 8(2))"],
    ["Retention schedules and erasure evidence", "For complaints about data kept too long (section 8(7) and Rule 8)"],
  ],
  "Likely document requests"
)}
<p class="lg-source-note">DPDP Act and Rules as cited.${cite(3, 4)} The Board has civil court powers to summon persons, take evidence and require documents for its inquiries (section 28).</p>

<h2 id="limits">Limits on the Board's inquiry powers</h2>
<p>The Act balances the Board's powers with protections for businesses. The Board must give the person concerned an opportunity of being heard before imposing a penalty, and the Act states that it shall not prevent access to premises or take equipment into custody in a way that may adversely affect a person's day-to-day functioning. Penalties require a finding that a breach is significant.${cite(3)}</p>
${callout("info", "Proportionality is built in", "<p>The section 33(2) factors — including the nature, gravity and duration of the breach, mitigation and the likely impact of the penalty — mean the Board is expected to calibrate outcomes, not apply the maximum by default.</p>")}

<h2 id="company-law">Company law steps for a Consent Manager applicant</h2>
<p>Several First Schedule conditions require changes to a company's own governance. Company secretaries will typically handle these steps.${cite(6)}</p>
${table(
  ["Step", "Company law action"],
  [
    ["Constitutional provisions", "Alter the memorandum and articles to include the conflict-of-interest obligations and to make their amendment subject to the Board's approval — alteration requires a special resolution of shareholders under sections 13 and 14 of the Companies Act, 2013"],
    ["Filing", "File the special resolution with the Registrar of Companies in Form MGT-14 within 30 days under section 117"],
    ["Net worth", "Obtain a chartered accountant's certificate showing net worth of at least ₹2 crore"],
    ["Directors' interests", "Review directors' disclosures of interest, such as those made under section 184, against the conflict-of-interest obligations"],
    ["Ownership disclosure", "Prepare the list of promoters, directors, key managerial personnel, senior management and holders above 2% for publication"],
    ["Board approval", "Pass a board resolution approving the application and authorising signatories"],
  ],
  "Corporate steps"
)}
<p class="lg-source-note">First Schedule conditions; Companies Act steps as commonly applied.${cite(6, 11)} Check the portal's document list before filing.</p>

<h2 id="verify-cm">Verifying a registered Consent Manager</h2>
${checklist([
  "Check the Board's published list on dpbi.gov.in",
  "Match the company name and corporate identity number with the provider's documents",
  "Read the provider's published ownership and conflict-of-interest disclosures",
  "Ask for its registration details and any conditions attached",
  "Recheck periodically, since registration can be suspended or cancelled",
])}
<p class="lg-source-note">PIB and the First Schedule.${cite(2, 6)}</p>
`;
