// data/insight-content/dpdp-compliance-guide-part2.ts
// Part 2: the obligations matrix and the ten-step roadmap with tasks and deliverables.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 PIB explainer · 4 RoD Order · 5 DPBI portal).
import { cite, callout, table, checklist } from "../guide-content/html";

export const GUIDE_PART_2 = `
<h2 id="obligations">The obligations matrix</h2>
<p>Every Data Fiduciary obligation, where it comes from, and the maximum penalty for breaching it.${cite(1, 2)}</p>
${table(
  ["Obligation", "Act", "Rules", "Maximum penalty"],
  [
    ["Process only for a lawful purpose, with consent or a legitimate use", "Sections 4, 6, 7", "—", "₹50 crore"],
    ["Give a notice with or before each consent request", "Section 5", "Rule 3", "₹50 crore"],
    ["Notice to people who consented before commencement", "Section 5(2)", "Rule 3", "₹50 crore"],
    ["Valid consent; withdrawal as easy as consent; stop on withdrawal", "Section 6", "—", "₹50 crore"],
    ["Provide services to the State, subsidies and benefits to standards", "Section 7(b)", "Rule 5, Second Schedule", "₹50 crore"],
    ["Be accountable for processing, including by processors", "Section 8(1)", "—", "₹50 crore"],
    ["Engage processors only under a valid contract", "Section 8(2)", "Rule 6(1)(f)", "₹50 crore"],
    ["Ensure accuracy for decisions or disclosure", "Section 8(3)", "—", "₹50 crore"],
    ["Implement technical and organisational measures", "Section 8(4)", "—", "₹50 crore"],
    ["Take reasonable security safeguards", "Section 8(5)", "Rule 6", "₹250 crore"],
    ["Intimate personal data breaches to the Board and each affected person", "Section 8(6)", "Rule 7", "₹200 crore"],
    ["Erase data when the purpose ends or consent is withdrawn", "Section 8(7), 8(8)", "Rule 8, Third Schedule", "₹50 crore"],
    ["Publish contact information for questions", "Section 8(9)", "Rule 9", "₹50 crore"],
    ["Provide grievance redressal", "Section 8(10), 13", "Rule 14", "₹50 crore"],
    ["Verifiable parental consent; no detriment, tracking or targeted ads for children", "Section 9", "Rules 10–12, Fourth Schedule", "₹200 crore"],
    ["Significant Data Fiduciary duties: DPO, auditor, DPIA", "Section 10", "Rule 13", "₹150 crore"],
    ["Respond to rights: information, correction, erasure, nomination", "Sections 11–14", "Rule 14", "₹50 crore"],
    ["Comply with any restriction on transfers outside India", "Section 16", "Rule 15", "₹50 crore"],
    ["Comply with Board directions and voluntary undertakings", "Sections 28, 32", "—", "Up to ₹50 crore for breach of an undertaking (Schedule)"],
  ],
  "DPDP obligations at a glance"
)}
<p class="lg-source-note">Penalty column from the Schedule to the DPDP Act; actual amounts are set by the Board under section 33(2).${cite(1)} See the <a href="/obligations">obligations</a> and <a href="/penalties">penalties</a> pages.</p>

<h2 id="roadmap">The ten-step roadmap</h2>
<p>The steps below are in the order that works for most organisations. Each one lists what to do, what to produce and where to read more.</p>

<h3 id="step-1">Step 1 — Appoint an owner and get board backing</h3>
<p>Name a privacy lead, set a budget and report progress to the board. Penalties fall on the company, and directors increasingly ask what is being done — see <a href="/insight/dpdp-act-director-liability">director liability</a>. If you may be notified as a Significant Data Fiduciary, plan for a Data Protection Officer based in India.</p>
${checklist([
  "Board or leadership resolution approving the programme",
  "Named privacy lead with time and authority",
  "Working group: IT, security, legal, HR, marketing, procurement, customer service",
  "Budget for tools, external help and remediation",
])}

<h3 id="step-2">Step 2 — Map your personal data</h3>
<p>Build an inventory of every system, form, app, spreadsheet and vendor that touches personal data: categories of data, Data Principals (customers, employees, children), purpose, storage location, recipients and retention.${cite(1)}</p>
${checklist([
  "Record of processing activities, one row per purpose",
  "Data-flow diagrams for key journeys",
  "List of systems and vendors holding personal data",
  "Flags for children's data, cross-border flows and high-risk processing",
])}
<p>Read: <a href="/insight/ropa-under-dpdp-act">building a DPDP data inventory</a>.</p>

<h3 id="step-3">Step 3 — Fix a lawful ground for each purpose</h3>
<p>Each purpose needs either consent or one of the certain legitimate uses in section 7 — for example, the specified purpose for which the person voluntarily provided data, compliance with a law, medical emergencies or employment. There is no general "legitimate interests" ground, so marketing and analytics usually need consent.${cite(1)}</p>
${checklist([
  "Lawful ground recorded for every purpose in the inventory",
  "List of consent-based purposes to drive notices and consent flows",
  "Written reasoning for any section 7 reliance",
])}
<p>Read: <a href="/lawful-processing">lawful processing</a> and <a href="/insight/employee-data-dpdp-act">employee data</a>.</p>

<h3 id="step-4">Step 4 — Rewrite your notices</h3>
<p>Give a notice before or with every consent request, in English or any Eighth Schedule language at the person's choice. Rule 3 requires it to be understandable on its own, give an itemised description of the personal data and the specified purposes, and explain how to withdraw consent, exercise rights and complain to the Board.${cite(1, 2)}</p>
${checklist([
  "Rule 3 notice for each consent journey",
  "Translations into the languages your users need",
  "Section 5(2) notice plan for existing users",
  "Updated long-form privacy policy",
])}
<p>Use the <a href="/consent-notice">consent notice builder</a> for first drafts.</p>

<h3 id="step-5">Step 5 — Rebuild consent and withdrawal</h3>
<p>Consent must be free, specific, informed, unconditional and unambiguous, by a clear affirmative action, and limited to necessary data. Withdrawal must be as easy as giving consent, and after withdrawal processing must stop at you and your processors within a reasonable time. The burden of proving notice and consent is on you (section 6(10)).${cite(1)}</p>
${checklist([
  "Unbundled, per-purpose consent with no pre-ticked boxes",
  "Consent records with notice versions",
  "Self-service withdrawal on every channel",
  "Withdrawal propagated to all systems and processors",
])}
<p>Read: <a href="/insight/consent-management-platform-dpdp">consent management platforms</a>, <a href="/insight/cookie-consent-dpdp-act">cookies</a>, <a href="/insight/marketing-consent-dpdp-act">marketing consent</a> and <a href="/insight/click-wrap-agreements-consent">click-wrap agreements</a>.</p>

<h3 id="step-6">Step 6 — Put security safeguards in place</h3>
<p>Rule 6 lists minimum measures: encryption, obfuscation, masking or virtual tokens; access control; visibility through logs, monitoring and review; continuity measures including backups; retention of logs and relevant data for at least one year; contract terms with processors; and organisational measures.${cite(2)}</p>
${checklist([
  "Gap assessment of current controls against each Rule 6 item",
  "Log retention extended to at least one year",
  "Access reviews for systems holding personal data",
  "Remediation plan with owners and dates",
])}

<h3 id="step-7">Step 7 — Prepare for breaches</h3>
<p>Every personal data breach must be intimated to the Board and to each affected person without delay, with a detailed report to the Board within 72 hours of becoming aware, or a longer period the Board allows (Rule 7).${cite(2)} Many organisations must also report to CERT-In within 6 hours.</p>
${checklist([
  "Breach response runbook covering both regimes",
  "Templates for notices to people and reports to the Board",
  "Contact lists and decision-makers on call",
  "A tabletop exercise before May 2027",
])}
<p>Read: <a href="/insight/data-breach-response-dpdp">breach response</a>.</p>

<h3 id="step-8">Step 8 — Set retention and erasure rules</h3>
<p>Erase personal data once consent is withdrawn or the purpose is no longer served, unless a law requires you to keep it, and make your processors erase too (section 8(7)). Rule 8 and the Third Schedule set erasure after three years of inactivity, with 48 hours' notice, for large e-commerce, online gaming and social media intermediaries.${cite(1, 2)}</p>
${checklist([
  "Retention schedule per purpose, with legal retention periods identified",
  "Deletion jobs or procedures for each system",
  "Processor deletion obligations in contracts",
])}

<h3 id="step-9">Step 9 — Build rights and grievance handling</h3>
<p>Publish how people can request information, correction or erasure, nominate someone, and raise a grievance; answer grievances within a published period of not more than 90 days; publish your DPO's or contact person's details (Rules 9 and 14).${cite(2)}</p>
${checklist([
  "Request channels on website and app",
  "Identity verification and request log",
  "Response templates and timelines",
  "Grievance contact published",
])}
<p>Read: <a href="/insight/data-subject-rights-guide">the rights guide</a> and <a href="/insight/grievance-officer-dpo-india">grievance officer and DPO</a>.</p>

<h3 id="step-10">Step 10 — Fix vendors, children's data and transfers</h3>
<p>Sign processing contracts with every vendor, add age-gating and verifiable parental consent for under-18s, stop tracking and targeted ads directed at children, and record where data leaves India.${cite(1)}</p>
${checklist([
  "Data processing agreements with all processors",
  "Age gate and Rule 10 parental consent flow where children may use your service",
  "Register of transfers outside India and sector data-location rules",
])}
<p>Read: <a href="/insight/data-processing-agreement-dpdp">DPAs</a>, <a href="/insight/edtech-childrens-data-dpdp">children's data</a> and <a href="/insight/cross-border-data-transfer">cross-border transfers</a>.</p>

${callout("key", "Steps overlap in practice", "<p>Steps 4 to 10 can run in parallel once the inventory and lawful grounds are settled. Most programmes run three workstreams at once: legal and notices; technology and security; operations and vendors.</p>")}
`;
