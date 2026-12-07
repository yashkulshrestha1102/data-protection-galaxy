// data/guide-content/cross-border-data-transfer-part7.ts
// Part 7: a due diligence questionnaire for overseas recipients, a negotiation playbook for transfer terms, and the transfer
// file to keep for each flow.
// Source numbers follow the main file (see part 2 header).
import { cite, callout, table, checklist } from "./html";

export const XBG_PART_7 = `
<h2 id="dd-questionnaire">A due diligence questionnaire for overseas recipients</h2>
<p>Before an Indian Data Fiduciary sends personal data to a vendor abroad, it should know enough to show that the choice was reasonable. The questions below are grouped so that each answer links to a contract clause or a DPDP duty. Ask for evidence, not just yes or no.</p>
${table(
  ["Area", "Question", "Evidence to request", "Why it matters"],
  [
    ["Entity and control", "Which legal entity will process the data, and who ultimately owns or controls it?", "Corporate chart; registration details", `Rule 15 concerns availability of data to foreign States and entities under their control${cite(2)}`],
    ["Locations", "In which countries will data be stored, processed or accessed, including support and backups?", "Data location schedule; sub-processor list with locations", `Section 16 notifications and sector rules${cite(1)}`],
    ["Government access", "Which laws could compel disclosure, how many requests has the vendor received, and what is its challenge policy?", "Transparency report; request policy", "Rule 15 and exit planning"],
    ["Security", "Which Rule 6 measures does the vendor operate?", "Certifications, recent audit reports, penetration test summaries", `Section 8(5); Rule 6${cite(2)}`],
    ["Logging", "Are access logs kept, reviewed and retained for at least one year, and can they be shared after an incident?", "Logging standard; sample log extract", `Rule 6(1)(c) and (e)${cite(2)}; CERT-In log rules where applicable${cite(10)}`],
    ["Breach handling", "How fast will the vendor tell you, and what information will it give?", "Incident response plan; contractual hours", `Board intimation without delay and a 72-hour report under Rule 7${cite(2)}`],
    ["Deletion", "How and when is data deleted, including backups and logs?", "Deletion procedure; certificate template", `Section 8(7); Rule 8${cite(1, 2)}`],
    ["Own use", "Does the vendor use customer data for its own purposes, such as product improvement or AI training?", "Product terms; data use policy", "A vendor using data for its own purposes may be a Data Fiduciary, not a processor"],
    ["Sub-processors", "Who are they, where are they, and how are changes notified?", "Current list; notice mechanism", `Responsibility under section 8(1)${cite(1)}`],
    ["Regulator cooperation", "Will the vendor allow audits by you and, where required, your sector regulator?", "Audit clause; past regulator audits", `RBI and other sector outsourcing rules${cite(12)}`],
    ["Continuity and exit", "How would data be returned or migrated if you had to leave quickly?", "Exit plan; export formats", "Readiness for a section 16 restriction"],
  ],
  "Overseas recipient questionnaire"
)}
${callout("tip", "Score, decide, record", "<p>Use a simple three-level score — acceptable, acceptable with conditions, not acceptable — for each area. Record the conditions as contract terms or project tasks, and note who approved the decision and when.</p>")}

<h2 id="negotiation">A negotiation playbook for transfer terms</h2>
<p>Large global vendors start with their own data processing addendum and rarely accept bespoke drafting. Indian customers have more leverage than they think on the points that the law actually requires. The table below lists the pushbacks Indian legal teams hear most often and workable responses.</p>
${table(
  ["Vendor position", "Risk for the Indian Data Fiduciary", "Workable response"],
  [
    ["\"Our standard DPA already covers GDPR, so it covers India.\"", "GDPR-only terms may miss DPDP specifics such as Rule 6's one-year log retention and Rule 7's report contents", `Ask for an India addendum, or confirm in writing how each Rule 6 and Rule 7 item is met${cite(2)}`],
    ["\"We notify breaches without undue delay.\"", "An undefined time can exceed what you need for the Board's 72-hour report", "Ask for a fixed outer limit in hours and a commitment to provide the information you need"],
    ["\"We can move data between our regions as needed.\"", "Data could move to a later-restricted country or outside sector rules", "Limit processing to listed regions; require notice and consent for changes"],
    ["\"Audits are limited to our third-party reports.\"", "Sector regulators may require direct audit rights", "Accept reports as the default, with direct audit rights for regulators and for serious incidents"],
    ["\"Sub-processor changes are posted on our website.\"", "Changes may go unnoticed", "Subscribe to change notices and secure a right to object or terminate"],
    ["\"We may use service data to improve our products.\"", "Use of personal data for the vendor's own purposes changes roles and needs a lawful basis", "Exclude personal data, or limit to aggregated and de-identified data"],
    ["\"Liability is capped at fees paid.\"", "A cap may be far below the cost of a serious breach", "Seek a higher, separate cap for data protection and security breaches"],
    ["\"We will comply with lawful government requests.\"", "No notice or challenge commitments", "Add notice where lawful, challenge of overbroad requests and minimum disclosure"],
  ],
  "Common pushbacks and responses"
)}
${callout("info", "Pick your battles", "<p>Prioritise terms that the law or your regulator requires: security safeguards, breach notice, erasure, processing locations, regulator audit rights and, for payment data, India storage. Commercial points such as liability caps matter, but they are negotiable in a way that legal requirements are not.</p>")}

<h2 id="transfer-file">The transfer file: what to keep for each flow</h2>
<p>When the Data Protection Board, a sector regulator or a client asks how a flow is controlled, the answer should be a single file, not a search through inboxes.</p>
${checklist([
  "Flow description: parties, roles, data categories, people affected, purposes, systems, locations, retention",
  "Route decision: which rules apply and why, including any sector rule and the section 17(1)(d) analysis for inbound work",
  "Due diligence questionnaire with evidence and score",
  "Signed contract set: main agreement, data processing terms, SCCs or IDTA where relevant, sector clauses",
  "Security schedule or Annex II, mapped to Rule 6",
  "Sub-processor list and change history",
  "Transfer impact assessment support or India law annex, where an exporter requested it",
  "Government request log entries relating to the flow",
  "Review dates, findings and actions",
  "Exit plan and last test date",
])}
<p class="lg-source-note">Items reflect DPDP Act section 8 and Rules 6–8 and 15, with sector and foreign requirements where relevant.${cite(1, 2, 6, 12)}</p>
`;
