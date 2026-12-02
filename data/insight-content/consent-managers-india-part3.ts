// data/insight-content/consent-managers-india-part3.ts
// Part 3: Account Aggregators compared, architecture and interoperability, Board supervision and penalties, grievances,
// operational risks, timeline.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 DPBI portal · 4 PIB release).
import { cite, callout, table, checklist } from "../guide-content/html";

export const CM_PART_3 = `
<h2 id="account-aggregators">Consent Managers and Account Aggregators</h2>
<p>India already runs a large consent-based data sharing system in finance. Account Aggregators are non-banking financial companies regulated by the Reserve Bank of India that let individuals share financial information — bank statements, deposits, investments, insurance and pension data — from financial information providers to financial information users, on the basis of a digital consent artefact and without the aggregator being able to read the data. The Consent Manager framework clearly draws on that experience.</p>
${table(
  ["Point", "Account Aggregator", "DPDP Consent Manager"],
  [
    ["Regulator", "Reserve Bank of India", "Data Protection Board of India"],
    ["Legal basis", "RBI's directions for NBFC – Account Aggregators", "Sections 2(g) and 6(7)–(9) of the DPDP Act; Rule 4 and the First Schedule"],
    ["Scope", "Financial information among regulated entities", "Personal data in any sector"],
    ["Can it read the data?", "No — data-blind by design", "No — the First Schedule requires shared data to be unreadable by it"],
    ["Who it acts for", "The customer", "The Data Principal, in a fiduciary capacity"],
    ["Form", "NBFC registered with the RBI", "Company incorporated in India, registered with the Board"],
  ],
  "Account Aggregators and Consent Managers compared"
)}
<p class="lg-source-note">Account Aggregator description is a general summary; refer to the RBI's directions for details.</p>
<p>Two questions remain open as the framework develops: whether existing Account Aggregators will also register as Consent Managers to offer cross-sector services, and how the two systems will interoperate where financial and non-financial data meet — for example in lending decisions that combine bank data with other records. Businesses in finance should watch the Board's technical standards closely.</p>

<h2 id="architecture">Technical architecture</h2>
<p>The Act requires the platform to be accessible, transparent and interoperable, and Part A requires independent certification against the data protection standards and technical specifications the Board publishes.${cite(1, 2)} Whatever those standards specify in detail, a Consent Manager platform will need these building blocks:</p>
${table(
  ["Component", "Purpose"],
  [
    ["Identity and account linking", "Link a Data Principal to her accounts at onboarded Data Fiduciaries without the Consent Manager holding their data"],
    ["Consent request API", "Let Data Fiduciaries send consent requests with the notice, purpose, data categories and duration"],
    ["Consent artefact", "A signed, machine-readable record of each consent that both sides can verify"],
    ["Withdrawal and revocation API", "Carry withdrawals to Data Fiduciaries immediately and record acknowledgement"],
    ["Encrypted data path", "Data travels between Data Fiduciaries encrypted so that the Consent Manager cannot read it"],
    ["Dashboard", "Website or app where the Data Principal sees and manages everything"],
    ["Records store", "Tamper-evident records kept for at least seven years, exportable in machine-readable form"],
    ["Grievance module", "Accept, track and resolve complaints within the published period"],
    ["Audit and monitoring", "Evidence for the audit mechanism and periodic reports to the Board"],
  ],
  "Building blocks of a Consent Manager platform"
)}

<h3 id="interoperability">Why interoperability matters</h3>
<p>If each Consent Manager used its own formats, a Data Fiduciary would need a separate integration for every one, and a Data Principal could not move from one Consent Manager to another. Interoperability lets Data Fiduciaries integrate once and accept consents from any registered Consent Manager, and gives individuals choice. That is why section 2(g) uses the word "interoperable", and why the Board's published technical specifications matter as much as the legal text.${cite(1)}</p>

<h2 id="accessibility">Accessible and transparent</h2>
<p>Section 2(g) also requires the platform to be accessible and transparent.${cite(1)} For a country with many languages and wide variation in digital literacy, that suggests:</p>
${checklist([
  "Interfaces in English and the Eighth Schedule languages users need, consistent with the language choice in section 5(3)",
  "Plain explanations of each consent request: who is asking, for what, for how long",
  "Accessibility for users with disabilities — screen readers, contrast, simple navigation",
  "Neutral design: approve and deny with equal prominence; no dark patterns",
  "Clear history of what was shared, with whom and when",
  "Simple withdrawal from the same screen",
])}

<h2 id="supervision">How the Board supervises Consent Managers</h2>
<p>Rule 4 and the Act give the Board a range of tools.${cite(1, 2)}</p>
${table(
  ["Tool", "Source", "When"],
  [
    ["Registration or rejection with reasons", "Rule 4(2)", "On application"],
    ["Call for information", "Rule 4(6)", "At any time"],
    ["Periodic audit reports", "Part B of the First Schedule", "At intervals the Board specifies"],
    ["Directions for corrective measures, after a hearing", "Rule 4(4)", "When the Consent Manager does not meet its obligations"],
    ["Suspension or cancellation of registration, after a hearing and by reasoned order, with directions to protect Data Principals", "Rule 4(5)", "In the interests of Data Principals"],
    ["Inquiry on intimation of breach of registration conditions", "Section 27(1)(d)", "In force since 13 November 2026"],
    ["Inquiry on a Data Principal's complaint about a Consent Manager", "Section 27(1)(c)", "From May 2027"],
    ["Monetary penalty if the breach is significant", "Section 33 and the Schedule", "After inquiry; up to ₹50 crore for breaches not specifically listed"],
  ],
  "Supervision and enforcement"
)}
<p>Section 33(2) requires the Board to weigh the nature, gravity and duration of the breach, the type and nature of the personal data affected, whether it was repetitive, any gain made or loss avoided, mitigation and its timeliness, and proportionality when setting the amount.${cite(1)}</p>
${callout("info", "Suspension protects users first", "<p>Rule 4(5) lets the Board give directions to protect Data Principals when suspending or cancelling a registration. A Consent Manager should have a wind-down plan: how records will be handed to users, how pending consents will be handled and how Data Fiduciaries will be told.</p>")}

<h2 id="grievances">Grievance redressal</h2>
<p>Section 13 gives Data Principals the right to readily available grievance redressal from a Consent Manager, which must respond within the prescribed period, and requires the Data Principal to exhaust that route before approaching the Board.${cite(1)} Rule 14 requires Consent Managers, like Data Fiduciaries, to publish on their website or app how to make requests and the period within which they will respond to grievances — reasonable and not more than 90 days.${cite(2)} Typical grievances will include withdrawals not honoured by a Data Fiduciary, consent requests the person does not recognise, and errors in the records. A Consent Manager cannot fix a Data Fiduciary's failure itself, but it should record the complaint, chase the Data Fiduciary and tell the person how to escalate.</p>

<h2 id="risks">Operational risks for a Consent Manager</h2>
${table(
  ["Risk", "Why it matters", "Mitigation"],
  [
    ["Breach of consent metadata", "Reveals which banks, hospitals or apps a person uses", "Encryption, access control, monitoring; breach response under Rule 7"],
    ["Withdrawal not reaching the Data Fiduciary", "The person believes processing stopped when it has not", "Acknowledgement protocol; retries; alerts; reconciliation"],
    ["Fraudulent account linking", "Someone gives consent in another person's name", "Strong authentication; verification at linking"],
    ["Platform outage", "People cannot withdraw consent when they want to", "High availability; status page; incident reporting"],
    ["Conflict of interest", "Breach of Part B and loss of registration", "Independent directors; disclosure; separation from Data Fiduciaries"],
    ["Change of control without approval", "Breach of Part B", "Board approval built into any transaction plan"],
  ],
  "Risks and mitigations"
)}

<h2 id="timeline">Timeline</h2>
${table(
  ["Date", "Event"],
  [
    ["11 August 2023", "DPDP Act, 2023 receives Presidential assent"],
    ["13 November 2025", "DPDP Rules, 2025 notified; first phase in force, including the Board's establishment"],
    ["13 November 2026", "Section 6(9) and Rule 4 in force; MeitY launches the registration portal on dpbi.gov.in"],
    ["May 2027", "Remaining provisions in force, including sections 6(7) and 6(8), Data Fiduciary obligations and complaints under section 27(1)(c)"],
  ],
  "Consent Manager timeline"
)}
<p class="lg-source-note">Phase dates follow the commencement notification issued with the Rules.${cite(2, 4)}</p>
`;
