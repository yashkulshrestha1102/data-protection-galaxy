// data/insight-content/consent-managers-india-part2.ts
// Part 2: Part A eligibility, registration process, Part B obligations, business models and conflicts, records.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 DPBI portal · 4 PIB release).
import { cite, callout, table, checklist, steps } from "../guide-content/html";

export const CM_PART_2 = `
<h2 id="eligibility">Becoming a Consent Manager: the nine Part A conditions</h2>
<p>Rule 4(1) allows a person who meets the conditions in Part A of the First Schedule to apply to the Board for registration.${cite(2)} The conditions, and what they mean in practice:</p>
${table(
  ["Condition", "What it means in practice"],
  [
    ["Company incorporated in India", "A company under the Companies Act, 2013. Individuals, partnerships, LLPs and foreign companies cannot register directly"],
    ["Sufficient technical, operational and financial capacity", "The ability to run a secure, always-available platform and meet every Part B obligation — engineering team, security operations, support, grievance handling"],
    ["Sound financial condition and general character of management", "Clean financial statements and a management team without regulatory or integrity concerns"],
    ["Net worth of at least ₹2 crore", "Measured as for company law purposes; this is a minimum, not a guarantee of sufficient capacity"],
    ["Volume of business, capital structure and earning prospects", "A credible plan showing the business can sustain itself without compromising its duties to individuals"],
    ["Directors, key managerial personnel and senior management of good reputation, fairness and integrity", "Fit-and-proper style scrutiny of the people running the company"],
    ["Memorandum and articles with conflict-of-interest provisions, amendable only with the Board's prior approval", "Constitutional documents that lock in the duty to avoid conflicts with Data Fiduciaries"],
    ["Operations in the interest of Data Principals", "The business model must serve individuals, not only the companies that pay"],
    ["Independent certification of the interoperable platform", "An independent body certifies that the platform meets the data protection standards and technical specifications the Board publishes, and that appropriate technical and organisational measures are in place"],
  ],
  "Part A of the First Schedule — eligibility"
)}
<p class="lg-source-note">Summarised from the First Schedule to the DPDP Rules, 2025. Read the official text before applying.</p>
${callout("warn", "₹2 crore is the floor, not the bar", "<p>Net worth gets the attention, but the harder conditions are qualitative: capacity, integrity, conflict-free ownership and independent platform certification. The Board can make inquiries before deciding (Rule 4(2)).</p>")}

<h2 id="process">The registration process</h2>
<p>MeitY launched the online registration portal on 13 November 2026, the day the framework took effect. Applications go to the Data Protection Board through its website, dpbi.gov.in; the Board assesses them and will publish the list of registered Consent Managers there.${cite(3, 4)}</p>
${steps([
  { title: "Check eligibility", body: "Confirm the company meets every Part A condition, including net worth, management integrity and conflict-of-interest provisions in the memorandum and articles." },
  { title: "Get the platform certified", body: "Engage an independent body to certify the interoperable platform against the Board's published standards and specifications." },
  { title: "Prepare the application", body: "Gather the particulars the Board publishes on its website: corporate documents, financial statements, management details, ownership, platform certification, security and grievance arrangements." },
  { title: "Apply through the portal", body: "Submit on dpbi.gov.in. The Board may make inquiries and ask for more information (Rule 4(2))." },
  { title: "Registration or rejection", body: "If satisfied, the Board registers the applicant and publishes its details. If not, it rejects the application with reasons in writing." },
  { title: "Ongoing compliance", body: "Meet the Part B obligations from the first day, report to the Board through the audit mechanism, and seek approval before any change of control." },
])}
<p>The Rules do not set a statutory time limit for the Board's decision or a fee in the provisions summarised here. Check the Board's website for current application requirements.${cite(3)}</p>

<h2 id="obligations">The thirteen Part B obligations</h2>
<p>Rule 4(3) requires a registered Consent Manager to meet the obligations in Part B of the First Schedule.${cite(2)}</p>
${table(
  ["Obligation", "What it requires"],
  [
    ["Consent routing", "Let Data Principals give consent directly to an onboarded Data Fiduciary, or through another onboarded Data Fiduciary that holds their data"],
    ["No-read sharing", "Ensure shared personal data is not readable by the Consent Manager"],
    ["Records", "Record consents given, denied and withdrawn; the notices preceding consent; and sharing with transferee Data Fiduciaries"],
    ["Access to records", "Give Data Principals access to their records on the platform, and in machine-readable form on request"],
    ["Retention of records", "Keep records for at least seven years, or longer if agreed with the Data Principal or required by law"],
    ["Platform", "Develop and maintain a website or app as the primary means of access to its services"],
    ["No sub-contracting", "Not sub-contract or assign the performance of its obligations"],
    ["Security", "Take reasonable security safeguards to prevent personal data breaches"],
    ["Fiduciary capacity", "Act in a fiduciary capacity towards the Data Principal"],
    ["Conflicts of interest", "Avoid conflicts with Data Fiduciaries, including through interests held by directors, key managerial personnel and senior management"],
    ["Disclosure", "Publish information about promoters, directors, key managerial personnel, senior management and significant shareholders"],
    ["Audit", "Maintain an effective audit mechanism to review, monitor and evaluate its controls and compliance, and report outcomes to the Board periodically"],
    ["Change of control", "Not transfer control by sale, merger or otherwise without the Board's prior approval, and meet any conditions the Board sets"],
  ],
  "Part B of the First Schedule — obligations (summary)"
)}

<h3 id="sub-contracting">What "no sub-contracting" means</h3>
<p>A Consent Manager can buy cloud hosting, security tools and software, but it cannot hand its obligations to someone else. In practice that means the registered company must itself run the consent service, own the relationship with Data Principals, answer grievances and remain responsible for every obligation, even when vendors supply components. Contracts with technology vendors should make clear that the vendor does not perform the Consent Manager's functions or decide anything about consents.</p>

<h2 id="business-models">Business models and conflicts of interest</h2>
<p>The Act and Rules do not say who pays a Consent Manager. The possible models each create pressures that the fiduciary duty and conflict rules are meant to contain:</p>
${table(
  ["Model", "Who pays", "Conflict risk and safeguard"],
  [
    ["Per-consent or per-request fee from Data Fiduciaries", "Businesses requesting data", "Incentive to encourage more consents — design must stay neutral; no nudging towards \"approve\""],
    ["Subscription from Data Fiduciaries to be onboarded", "Businesses", "Risk of favouring large payers — equal treatment and transparent onboarding"],
    ["Free to individuals, funded by group company", "A related business", "Classic conflict — close scrutiny of ownership, disclosure and separation"],
    ["Fee from individuals for premium features", "Data Principals", "Basic consent management should not be paywalled if that undermines the duty to act for individuals"],
  ],
  "Possible business models"
)}
${callout("key", "The test the Board is likely to apply", "<p>Does the Consent Manager's design, ownership and revenue model let it act genuinely on the Data Principal's behalf? Interface choices that push people to approve requests, or ownership ties to large Data Fiduciaries, cut against the fiduciary duty and conflict rules in Part B.</p>")}

<h2 id="records">Records a Consent Manager must keep</h2>
<p>Records are both an obligation and the Consent Manager's main product: they let individuals see their history and prove what they agreed to.${cite(2)}</p>
${table(
  ["Record", "Typical contents"],
  [
    ["Consent given", "Data Principal, requesting Data Fiduciary, providing Data Fiduciary (if any), purpose, data categories, duration, notice reference, timestamp"],
    ["Consent denied", "The request and the denial, with timestamp"],
    ["Consent withdrawn", "The consent withdrawn, time, and when the withdrawal was communicated to the Data Fiduciary"],
    ["Notice", "The notice the Data Principal saw before deciding, in the language she chose"],
    ["Sharing", "Which transferee Data Fiduciary received data under which consent, and when"],
  ],
  "Consent Manager records"
)}
${checklist([
  "Keep records for at least seven years, or longer where agreed or legally required",
  "Show each Data Principal her full history in the app",
  "Export records in a machine-readable format on request",
  "Protect records with access controls, encryption and logging — they reveal whom a person deals with",
  "Make records tamper-evident so they can serve as evidence in disputes",
])}
`;
