// data/insight-content/gdpr-compliance-guide.ts
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, checklist, steps, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";

// Sources: 1 GDPR · 2 EDPB territorial scope · 3 EU adequacy list · 4 EU SCCs · 5 DPC TikTok decision · 6 DPDP Act
const sources = [SRC.gdpr, SRC.edpbScope, SRC.euAdequacy, SRC.euScc, SRC.dpcTikTok, SRC.dpdpAct];

const faqs = [
  {
    q: "Is remote access from India to EU personal data a transfer under the GDPR?",
    a: "Yes. When staff or systems in India can view or access personal data held in the EU, the EU regulators treat it as a transfer to a third country, so it needs a Chapter V tool such as Standard Contractual Clauses and a transfer impact assessment — even if the data is never copied to India.",
  },
  {
    q: "How long does GDPR compliance take for an Indian company?",
    a: "A focused first phase — scope decision, data inventory, notices, contracts and breach process — usually takes about three months. A complete programme with DPIAs, rights handling, training and audits typically takes six to twelve months, depending on size and data volume.",
  },
  {
    q: "Do Indian companies need an EU representative?",
    a: "Yes, if they fall under the GDPR through Article 3(2) — offering goods or services to, or monitoring, people in the EU — and have no EU establishment, unless their processing is occasional, low-risk and does not involve large-scale special-category data (Article 27).",
  },
  {
    q: "What happens if an Indian company ignores the GDPR?",
    a: "EU authorities can fine up to €20 million or 4% of worldwide annual turnover, order processing or data flows to stop, and individuals can claim compensation. In practice, EU clients also stop sharing data with suppliers that cannot show compliance.",
  },
];

const body = `
<p class="lg-lead">For Indian businesses with European customers, staff or clients, the EU General Data Protection Regulation (GDPR) is not a one-time legal check — it is an operating discipline. This article is a practical playbook: how to decide what applies, what to do in the first 90 days, what a full programme looks like, and what recent enforcement teaches companies whose teams in India handle EU data. For the legal basics, read our <a href="/resources/guides/gdpr-essentials-indian-companies">GDPR Essentials guide</a>.</p>

<h2 id="decide-scope">Step one: decide how the GDPR reaches you</h2>
<p>Your obligations depend on your role. Record the answer in writing — regulators and EU clients will ask for it.${cite(1, 2)}</p>
${table(
  ["Your situation", "How the GDPR applies", "Key documents"],
  [
    ["EU subsidiary or branch", "Directly, under Article 3(1)", "Full controller programme for the EU entity"],
    ["Selling to or tracking people in the EU, no EU office", "Directly, under Article 3(2)", "Privacy notices, records, lawful bases, EU representative (Article 27)"],
    ["IT, BPO or SaaS vendor processing for EU clients", "Mainly through contracts with the EU controller", "Article 28 data processing agreement, Standard Contractual Clauses, security schedule"],
    ["Indian employer with EU-based staff", "Directly, for that employee data", "Employee notices, HR records, transfer safeguards"],
  ],
  "Mapping your GDPR role"
)}

<h2 id="first-90-days">The first 90 days</h2>
${steps([
  { title: "Inventory EU personal data", body: "List every system, team and vendor that touches EU data, including support tools, analytics, backups and offshore delivery teams with remote access." },
  { title: "Record lawful bases", body: "For each purpose, choose one of the six Article 6 bases. Where you rely on legitimate interests, write a short balancing assessment." },
  { title: "Fix notices and cookies", body: "Publish Article 13–14 notices for EU users and make sure non-essential cookies load only after consent." },
  { title: "Close the contract gaps", body: "Sign Article 28 terms with clients and sub-processors, and put the 2021 Standard Contractual Clauses in place for every transfer to India or elsewhere." },
  { title: "Prepare for incidents", body: "Agree who decides whether a breach is notifiable and how you will meet the 72-hour deadline (or your client's shorter contractual deadline)." },
  { title: "Appoint the roles you need", body: "Decide whether you need a DPO (Article 37) and an EU representative (Article 27), and name an internal owner either way." },
])}
<p class="lg-source-note">Requirements from GDPR Articles 6, 13–14, 27, 28, 33, 37 and 44–49.${cite(1)}</p>

<h2 id="full-programme">The full programme (months 4–12)</h2>
${table(
  ["Workstream", "What good looks like"],
  [
    ["Records of processing (Article 30)", "Complete, owned and reviewed at least yearly"],
    ["Data subject rights (Articles 12–22)", "A ticketed process that answers within one month, with identity checks and templates"],
    ["DPIAs (Article 35)", "Screening for every new project; full DPIAs for high-risk processing such as profiling or large-scale sensitive data"],
    ["Security (Article 32)", "Encryption, access reviews, logging, tested backups and regular penetration tests"],
    ["Vendor management", "Due diligence before onboarding, sub-processor lists, audit rights and exit plans"],
    ["Training and culture", "Role-based training for engineers, support and sales; annual refreshers"],
    ["Accountability (Article 5(2))", "Policies, evidence and board reporting that prove compliance"],
  ]
)}

<h2 id="transfers">Transfers: the issue that matters most for India</h2>
<p>India has no EU adequacy decision, so data that moves from the EU to India — including <strong>remote access</strong> by staff in India to data hosted in Europe — needs a Chapter V tool, usually the 2021 Standard Contractual Clauses, plus a transfer impact assessment and any supplementary measures.${cite(1, 3, 4)}</p>
${callout(
  "warn",
  "Lesson from enforcement",
  `<p>In 2025 the Irish Data Protection Commission fined TikTok €530 million and ordered corrective measures, finding among other things that transfers of EEA users' data, through remote access by staff in China, did not meet GDPR requirements.${cite(5)} The lesson for Indian delivery centres: be ready to show which staff can access EU data, under which contract, with what safeguards, and how you would respond to a government access request.</p>`
)}
<p>Practical safeguards EU clients often ask Indian suppliers for:</p>
${checklist([
  "Role-based access with named users and quarterly access reviews",
  "Encryption in transit and at rest, with keys managed in the EU where possible",
  "Pseudonymised test data instead of live EU data in development",
  "A written policy for handling government requests for data",
  "Logs that show who accessed EU data and when",
])}

<h2 id="dpdpa-overlap">Running GDPR and the DPDP Act together</h2>
<p>Most Indian companies also process Indian customers' and employees' data, so they need both regimes. Build one programme with India-specific and EU-specific layers. The biggest differences: the DPDP Act has no legitimate-interests ground, treats everyone under 18 as a child, and requires every breach to be reported to the Data Protection Board and affected people.${cite(6)} Processing of non-residents' data under a foreign contract is largely exempt from the DPDP Act, but its security duty still applies (section 17(1)(d)).${cite(6)} See our <a href="/resources/guides/gdpr-vs-dpdpa">GDPR vs DPDPA guide</a> and <a href="/compare/dpdpa-vs-gdpr">comparison table</a>.</p>

<h2 id="penalties">What is at stake</h2>
<ul>
  <li><strong>Fines:</strong> up to €20 million or 4% of worldwide annual turnover for breaches of principles, lawful bases, rights and transfer rules; up to €10 million or 2% for other duties (Article 83).${cite(1)}</li>
  <li><strong>Orders:</strong> authorities can suspend data flows to a third country — often more damaging to an outsourcing business than a fine.</li>
  <li><strong>Compensation:</strong> individuals can claim for material and non-material damage (Article 82).${cite(1)}</li>
  <li><strong>Commercial loss:</strong> EU clients increasingly score suppliers on privacy maturity before awarding contracts.</li>
</ul>
<p>Need help building a dual GDPR–DPDP programme? <a href="/contact">Talk to our team</a> or start with the free <a href="/scorecard">readiness assessment</a>.</p>
`;

const content = body + faqSection(faqs) + sourcesSection(sources);

export const gdprComplianceGuide: InsightUpdate = {
  excerpt:
    "A practical GDPR playbook for Indian businesses: deciding how the GDPR applies, the first 90 days, the full 12-month programme, transfers and remote access from India, enforcement lessons, and running GDPR alongside the DPDP Act.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
