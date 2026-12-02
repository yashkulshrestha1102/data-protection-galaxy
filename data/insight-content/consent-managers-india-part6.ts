// data/insight-content/consent-managers-india-part6.ts
// Part 6: anatomy of a consent request, the Consent Manager's own data, security mapped to Rule 6, breaches,
// readiness self-assessment for businesses.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 DPBI portal · 4 PIB release · 5 GDPR).
import { cite, callout, table, checklist } from "../guide-content/html";

export const CM_PART_6 = `
<h2 id="anatomy">Anatomy of a consent request</h2>
<p>Whatever format the Board's standards settle on, a consent request carried by a Consent Manager has to carry enough information to satisfy section 5 and Rule 3 — the person must be able to understand the request on its own and make a specific, informed choice.${cite(1, 2)} A typical request contains:</p>
${table(
  ["Field", "Example", "Why it is needed"],
  [
    ["Requesting Data Fiduciary", "ABC Finance Ltd", "The person must know who is asking"],
    ["Providing Data Fiduciary (if any)", "XYZ Bank Ltd", "For sharing between companies"],
    ["Specified purpose", "Assess personal loan application no. 4471", "Consent must be specific to a purpose"],
    ["Itemised personal data", "Salary credits for the last 6 months; account holder name", "Rule 3 requires an itemised description"],
    ["Duration", "Valid for 30 days; one-time fetch", "Limits the consent in time"],
    ["Notice reference and language", "Notice v5, Tamil", "Evidence of what was shown"],
    ["Withdrawal, rights and complaint routes", "Withdraw in this app; rights at abc.example/privacy; complaint to the Board", "Required by section 5 and Rule 3"],
    ["Signature or integrity check", "Digital signature of the requesting Data Fiduciary", "Lets all parties verify the request was not altered"],
  ],
  "What a consent request should contain"
)}
${callout("tip", "Narrow requests get approved", "<p>A request for six months of salary credits for one loan is easy to understand and approve. A request for \"all account data, for any purpose, indefinitely\" fails section 6(1)'s requirement that consent be specific and limited to necessary data — and most people will deny it.</p>")}

<h2 id="own-data">The Consent Manager's own personal data</h2>
<p>A Consent Manager cannot read the data it helps share, but it does hold personal data of its own: users' account details, the identity of the businesses they deal with, consent histories and grievance records. For that data it is itself a Data Fiduciary, and the ordinary DPDP obligations apply — notice, purpose limitation, security, breach intimation, erasure where appropriate and rights.${cite(1)} The seven-year record-keeping obligation in Part B sits alongside the erasure duty in section 8(7), which yields where retention is necessary for compliance with law.${cite(1, 2)}</p>
<p>Consent metadata is sensitive in practice even though the Act does not have a "sensitive data" category: knowing that a person has consented to share data with a particular hospital, lender or counselling service reveals a great deal. A Consent Manager should treat its metadata store with the same care as health or financial data.</p>

<h2 id="security">Security expectations mapped to Rule 6</h2>
<p>Part B requires reasonable security safeguards, and Rule 6 sets the minimum measures for any Data Fiduciary.${cite(2)} For a Consent Manager they translate as follows:</p>
${table(
  ["Rule 6 measure", "In a Consent Manager"],
  [
    ["Encryption, obfuscation, masking or virtual tokens", "End-to-end encryption of shared data; encryption of consent records and metadata at rest; tokenised identifiers for linked accounts"],
    ["Access control", "Strict role-based access for staff; no routine staff access to individual consent histories"],
    ["Visibility through logs, monitoring and review", "Logging of every consent, withdrawal and staff access; anomaly detection on account linking"],
    ["Measures for continued processing after compromise, including backups", "High availability and tested recovery, so people can always withdraw consent"],
    ["Log retention of at least one year", "Retain security logs at least one year; consent records separately for seven years"],
    ["Contractual safeguards with processors", "Security and confidentiality terms with hosting and technology vendors, without sub-contracting Consent Manager obligations"],
    ["Technical and organisational measures", "Security governance, training, independent testing and the audit mechanism reported to the Board"],
  ],
  "Rule 6 measures for a Consent Manager"
)}

<h2 id="breach">If a Consent Manager is breached</h2>
<p>A breach of a Consent Manager's own systems — for example, exposure of consent histories — is a personal data breach under section 2(u). Section 8(6) and Rule 7 require intimation to each affected Data Principal without delay and a detailed report to the Board within 72 hours, or a longer period the Board allows.${cite(1, 2)} Because a Consent Manager also sits in the flow between businesses, its incident plan should cover telling onboarded Data Fiduciaries promptly, so that they can suspend affected flows and meet their own obligations. A serious breach may also lead the Board to consider corrective directions, suspension or cancellation under Rule 4.${cite(2)}</p>

<h2 id="readiness">Readiness self-assessment for businesses</h2>
${table(
  ["Question", "Ready", "Not ready"],
  [
    ["Are consents recorded by purpose, data category and duration?", "Structured records per purpose", "A single \"agreed to terms\" flag"],
    ["Can a withdrawal from an external channel stop processing everywhere?", "Central consent service checked by all systems", "Each tool keeps its own list"],
    ["Do notices exist as versioned, itemised texts?", "Versioned notices per purpose and language", "One long privacy policy"],
    ["Can you accept and verify signed consent artefacts?", "API layer able to validate artefacts", "No integration capability"],
    ["Is someone tracking the Board's standards and register?", "Named owner", "Nobody"],
  ],
  "Are you ready for Consent Managers?"
)}
<p>Businesses that score "ready" on most questions will find a Consent Manager integration straightforward. Those that do not have work to do for the DPDP Act anyway — Consent Managers simply make the gaps visible sooner.</p>
<h2 id="due-diligence">Questions to ask before integrating with a Consent Manager</h2>
<p>A Consent Manager is not your vendor, but integrating with one still exposes your customers and your processes to its reliability. Before connecting, a business should be able to answer these questions from the Consent Manager's published information and its own testing:</p>
${checklist([
  "Is it registered, and do its registered details on the Board's website match the company you are dealing with?",
  "Which version of the Board's technical standards does its platform implement, and how does it handle changes?",
  "How quickly are withdrawals delivered, and what happens if your endpoint is unavailable?",
  "How does it authenticate users when they link accounts, to prevent consent in someone else's name?",
  "What availability does it commit to, and how are incidents communicated to onboarded Data Fiduciaries?",
  "How are grievances that involve your business passed to you, and in what timeframe?",
  "What are its fees, if any, and do its terms try to give you any influence over how requests are shown to users? (They should not.)",
  "What is its plan for handing over records and pending consents if its registration is suspended or cancelled?",
])}
<p>Record the answers and review them annually. If the Board publishes its own guidance on integration, align your checks with it.${cite(3)}</p>
`;
