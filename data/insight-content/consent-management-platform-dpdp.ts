// data/insight-content/consent-management-platform-dpdp.ts
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, checklist, steps, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 Dark patterns guidelines
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.darkPatterns];

const faqs = [
  {
    q: "Is a consent management platform required by the DPDP Act?",
    a: "No law requires a particular tool. But the Act puts the burden of proving notice and consent on the Data Fiduciary (section 6(10)) and requires withdrawal to be as easy as consent (section 6(4)). For any business collecting consent at scale, a CMP is the practical way to meet both.",
  },
  {
    q: "Does a CMP make us DPDP compliant?",
    a: "No. A CMP records and enforces consent choices. Notices, lawful grounds for non-consent processing, security, breach response, rights handling, retention and vendor contracts are all separate work.",
  },
  {
    q: "Should the CMP vendor host data in India?",
    a: "The DPDP Act does not require it, but sector rules may (for example RBI rules for regulated entities), and Significant Data Fiduciaries may face localisation for specified data under Rule 13(4). Prefer a vendor that can host in India and contractually commits to it.",
  },
  {
    q: "How long should consent records be kept?",
    a: "Long enough to prove consent if it is questioned — at least for as long as you rely on the consent, plus a period to cover complaints and inquiries. Rule 8(3) also requires processing logs to be kept for at least one year.",
  },
];

const body = `
<p class="lg-lead">A consent management platform (CMP) is the software that shows notices, collects choices, stores proof and pushes withdrawals to your other systems. Many were built for the EU's cookie rules. The DPDP Act asks for more: purpose-level consent across web, app and offline channels, notices in Indian languages, and withdrawal that reaches every processor. Here is how to choose one.</p>

<h2 id="requirements">What the law asks the tool to support</h2>
${table(
  ["Legal requirement", "Source", "What the CMP must do"],
  [
    ["Notice before or with every consent request", "Section 5, Rule 3", "Show a stand-alone notice with itemised data and purposes; version it"],
    ["Choice of English or an Eighth Schedule language", "Sections 5(3), 6(3)", "Serve notices in multiple Indian languages"],
    ["Free, specific, unambiguous consent by a clear affirmative action", "Section 6(1)", "Per-purpose toggles, no pre-ticks, equal accept and reject"],
    ["Withdrawal as easy as consent", "Section 6(4)", "Self-service preference centre on web and app"],
    ["Stop processing at you and your processors after withdrawal", "Section 6(6)", "Push withdrawal events to downstream tools and vendors"],
    ["Prove notice and consent", "Section 6(10)", "Tamper-evident records: who, what notice, which purposes, when, how"],
    ["Verifiable parental consent for under-18s", "Section 9, Rule 10", "Age gate and a parent-verification flow"],
    ["Consent through Consent Managers", "Section 6(7)", "Accept consent and withdrawals from registered Consent Managers"],
  ],
  "DPDP requirements a CMP must support"
)}

<h2 id="evaluate">Evaluation checklist</h2>
<h3>Coverage</h3>
${checklist([
  "Web, mobile apps (iOS and Android SDKs), and assisted or offline channels such as call centres and store tablets",
  "Cookie and tracker blocking before consent, as well as non-cookie purposes such as marketing and data sharing",
  "One consent record per person across channels, linked by a customer ID",
])}
<h3>Notices and languages</h3>
${checklist([
  "Notice editor with version history and approval workflow",
  "Support for Hindi and other Eighth Schedule languages, including right fonts and scripts",
  "Ability to show itemised data and purposes as Rule 3 requires",
])}
<h3>Records and proof</h3>
${checklist([
  "Immutable logs with timestamp, notice version, purposes, channel and user identifier",
  "Export of a person's full consent history on request",
  "Configurable retention for records and logs",
])}
<h3>Withdrawal and integrations</h3>
${checklist([
  "Preference centre that users can reach in one step",
  "APIs and webhooks to update CRM, marketing, analytics and ad platforms",
  "Ready connectors for your main tools, and a way to confirm downstream deletion or suppression",
])}
<h3>Security and hosting</h3>
${checklist([
  "Rule 6 controls: encryption, access control, logging, backups",
  "India hosting option and a clear sub-processor list",
  "Breach notice to you within a short contractual deadline, so you can meet Rule 7",
])}

<h2 id="design">Design traps to avoid</h2>
<p>The 2023 dark patterns guidelines apply to platforms in India and list practices such as interface interference, forced action, nagging and confirm shaming.${cite(3)} A CMP template that makes "Accept" bright and "Reject" hard to find, or that re-prompts after every refusal, creates risk under both regimes. Ask vendors for templates with equal-weight choices and configurable re-prompt intervals.</p>

<h2 id="process">A simple selection process</h2>
${steps([
  { title: "Write down your purposes", body: "List every consent-based purpose and channel from your data inventory. This is your requirements list." },
  { title: "Shortlist three vendors", body: "Check India hosting, Indian language support, mobile SDKs and the integrations you need." },
  { title: "Run a pilot", body: "Implement on one site or app. Test reject-all, withdrawal and downstream suppression end to end." },
  { title: "Review the contract", body: "The CMP vendor is your Data Processor: require Rule 6 security, breach notice, sub-processor approval and deletion on exit." },
  { title: "Roll out and monitor", body: "Track consent rates, withdrawal requests and sync failures monthly." },
])}
${callout("tip", "Build or buy?", "<p>Companies with one website and a few purposes can build a compliant banner and preference centre in-house. Once you have several apps, offline channels or many marketing tools, keeping records consistent and withdrawals synchronised is usually cheaper with a specialist platform.</p>")}

<h2 id="rfp">Questions for the vendor</h2>
<ol>
  <li>Where is our consent data hosted, and who are your sub-processors?</li>
  <li>How do you prove that a given notice version was shown to a given user?</li>
  <li>How does a withdrawal reach our CRM, email, SMS, WhatsApp and ad platforms, and how fast?</li>
  <li>Which Indian languages do you support out of the box?</li>
  <li>How will you support integration with registered Consent Managers?</li>
  <li>What happens to our data when the contract ends?</li>
</ol>
<p>Related: <a href="/insight/consent-managers-india">Consent Managers in India</a>, <a href="/insight/cookie-consent-dpdp-act">cookie consent</a>, <a href="/dpdpa-act/section-6">Section 6 — consent</a> and our free <a href="/consent-notice">consent notice builder</a>.</p>
`;

const content = body + faqSection(faqs) + sourcesSection(sources);

export const cmpSelection: InsightUpdate = {
  excerpt:
    "How to choose a consent management platform for the DPDP Act: the legal requirements it must support, an evaluation checklist, dark-pattern traps, a five-step selection process and questions for vendors.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
