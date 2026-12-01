// data/insight-content/dpdp-compliance-guide.ts
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, checklist, steps, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 PIB explainer on the Rules
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.dpdpRulesPib];

const faqs = [
  {
    q: "When do businesses have to comply with the DPDP Act?",
    a: "The DPDP Rules, 2025 were notified in November 2025 with a phased start. The Data Protection Board provisions applied immediately, Consent Manager registration one year later (November 2026), and most business obligations — notices, security safeguards, breach reporting, retention, children's data, Significant Data Fiduciary duties and rights handling — 18 months after notification, that is around May 2027.",
  },
  {
    q: "Does the DPDP Act apply to small businesses?",
    a: "Yes. The Act has no turnover or headcount threshold: any organisation that decides why and how digital personal data is processed is a Data Fiduciary. The Government can exempt some classes, such as start-ups, from certain provisions by notification, but no general small-business exemption exists in the Act.",
  },
  {
    q: "What is the first step towards DPDP compliance?",
    a: "Map your data. List what personal data you collect, from whom, for what purpose, where it is stored, who it is shared with and how long it is kept. Every other step — notices, consent, security, retention and rights — depends on this inventory.",
  },
  {
    q: "What is the maximum penalty under the DPDP Act?",
    a: "Up to ₹250 crore per instance for failing to take reasonable security safeguards to prevent a personal data breach. Other maximums are ₹200 crore (breach notification and children's duties), ₹150 crore (Significant Data Fiduciary duties) and ₹50 crore (any other provision).",
  },
];

const body = `
<p class="lg-lead">India's Digital Personal Data Protection Act, 2023 (DPDP Act) and the DPDP Rules, 2025 turn privacy into a legal duty for almost every business that handles customer, employee or vendor data digitally. The good news is that compliance follows a clear sequence. This guide gives you a practical, ten-step roadmap — what to do, in what order, and what evidence to keep — so you are ready before the main obligations apply in 2027.</p>

<h2 id="who-must-comply">Who must comply</h2>
<p>The Act applies to the processing of <strong>digital personal data</strong> within India, including data collected offline and later digitised, and to processing outside India if it is connected with offering goods or services to people in India.${cite(1)} The organisation that decides the purpose and means of processing is the <strong>Data Fiduciary</strong>; a vendor that processes data on its behalf is a <strong>Data Processor</strong>.</p>
<ul>
  <li><strong>No size threshold:</strong> start-ups, SMEs, hospitals, schools, NGOs and listed companies are all covered.</li>
  <li><strong>Excluded:</strong> processing for purely personal or domestic purposes, and personal data that the person has made publicly available, or that someone has published under a legal duty (section 3(c)).${cite(1)}</li>
  <li><strong>Extra duties</strong> apply to companies the Government notifies as <a href="/insight/significant-data-fiduciary-readiness">Significant Data Fiduciaries</a>.</li>
</ul>

<h2 id="timeline">The compliance timeline</h2>
<p>The DPDP Rules, 2025 were notified in November 2025 and come into force in three phases:${cite(2, 3)}</p>
${table(
  ["Phase", "What applies", "When"],
  [
    ["Immediately", "Definitions and the provisions setting up the Data Protection Board of India (Rules 1, 2 and 17–21)", "November 2025"],
    ["After 1 year", "Registration and obligations of Consent Managers (Rule 4)", "November 2026"],
    ["After 18 months", "Notice, security safeguards, breach intimation, retention, contact details, children's data, Significant Data Fiduciary duties, rights, cross-border transfers and the remaining Rules (Rules 3, 5–16, 22 and 23)", "Around May 2027"],
  ],
  "Phased commencement of the DPDP Rules, 2025"
)}
${callout(
  "warn",
  "Do not wait for the last phase",
  "<p>Most of the work — data mapping, rewriting notices, rebuilding consent flows, renegotiating vendor contracts and fixing retention — takes 6 to 12 months in a mid-sized business. Starting in 2027 is too late.</p>"
)}

<h2 id="roadmap">A ten-step compliance roadmap</h2>
${steps([
  { title: "Appoint an owner and get board backing", body: "Name a privacy lead (and a DPO if you may be a Significant Data Fiduciary), set a budget and report progress to the board. Penalties are imposed on the company, so this is a governance issue, not only an IT task." },
  { title: "Map your personal data", body: "Build an inventory of every system, form, app, spreadsheet and vendor that touches personal data: categories of data, Data Principals (customers, employees, children), purpose, storage location, recipients and retention period." },
  { title: "Fix a lawful ground for each purpose", body: "Each purpose needs either consent or one of the 'certain legitimate uses' in section 7 (for example, employment purposes or compliance with a law). There is no general 'legitimate interests' ground, so marketing and analytics usually need consent." },
  { title: "Rewrite your notices", body: "Give a notice before or with every consent request, in clear and plain language, available in English or any language in the Eighth Schedule. The Rules require it to stand on its own, list the personal data and the specific purpose, and explain how to withdraw consent, exercise rights and complain to the Board." },
  { title: "Rebuild consent and withdrawal", body: "Consent must be free, specific, informed, unconditional and unambiguous, given by a clear affirmative action, and limited to the data needed for the purpose. Withdrawal must be as easy as giving consent; after withdrawal, stop processing and make your processors stop." },
  { title: "Put security safeguards in place", body: "The Rules list minimum measures: encryption, obfuscation or masking, access control, logs and monitoring to detect unauthorised access, backups for continuity, and contract terms with processors. Keep logs for at least one year." },
  { title: "Prepare for breaches", body: "Write a breach runbook. Every personal data breach must be intimated to the Data Protection Board and to each affected person without delay, with a detailed report to the Board within 72 hours." },
  { title: "Set retention and erasure rules", body: "Erase personal data once consent is withdrawn or the purpose is no longer served, unless a law requires you to keep it. Large e-commerce, gaming and social media platforms must erase data after three years of inactivity, with 48 hours' notice." },
  { title: "Build rights and grievance handling", body: "Publish how people can request information, correction or erasure, nominate someone, and raise a grievance. Answer grievances within the period the Rules set — not more than 90 days — and publish your DPO or contact person's details." },
  { title: "Fix vendors, children's data and transfers", body: "Sign processing contracts with every vendor, add age-gating and verifiable parental consent for under-18s, stop tracking and targeted ads directed at children, and record where data leaves India." },
])}
<p class="lg-source-note">Steps drawn from sections 4–17 of the DPDP Act and Rules 3, 6–10 and 14 of the DPDP Rules.${cite(1, 2)}</p>

<h2 id="evidence">The evidence you should keep</h2>
<p>If the Data Protection Board opens an inquiry, it will want to see what you did, not what you intended. Keep these records current:</p>
${checklist([
  "Data inventory and data-flow map, reviewed at least once a year",
  "Every version of your privacy notices and consent texts, with dates",
  "Consent and withdrawal records, with timestamps",
  "Security policies, access reviews and system logs (at least one year)",
  "Breach register, including incidents you assessed and reported",
  "Vendor contracts and security assessments",
  "Rights and grievance requests, with response dates",
  "Retention schedule and erasure logs",
  "Training records for staff who handle personal data",
])}

<h2 id="common-mistakes">Common mistakes to avoid</h2>
<ul>
  <li><strong>Copying a GDPR policy.</strong> The DPDP Act has different lawful grounds, stricter children's rules and no risk threshold for breach reporting. See <a href="/resources/guides/gdpr-vs-dpdpa">GDPR vs DPDPA</a>.</li>
  <li><strong>Bundled consent.</strong> One checkbox for terms, marketing and data sharing will not meet the "specific" and "unconditional" tests.</li>
  <li><strong>Forgetting employees.</strong> HR data is covered. Section 7 allows processing for employment purposes, but notices, security and retention still apply.</li>
  <li><strong>Ignoring vendors.</strong> You remain responsible for your processors (section 8(1)).</li>
  <li><strong>Keeping data "just in case".</strong> Over-retention increases breach impact and breaches the erasure duty.</li>
</ul>

<h2 id="penalties">What non-compliance costs</h2>
${table(
  ["Breach", "Maximum penalty"],
  [
    ["Failure to take reasonable security safeguards", "₹250 crore"],
    ["Failure to notify a personal data breach", "₹200 crore"],
    ["Breach of obligations relating to children", "₹200 crore"],
    ["Breach of Significant Data Fiduciary obligations", "₹150 crore"],
    ["Breach of any other provision", "₹50 crore"],
  ]
)}
<p class="lg-source-note">Schedule to the DPDP Act. Penalties are imposed per instance by the Data Protection Board after an inquiry.${cite(1)} More detail: <a href="/penalties">Penalties under the DPDP Act</a>.</p>

<h2 id="next-steps">Next steps</h2>
<p>Take the free <a href="/scorecard">DPDPA readiness assessment</a> to see where you stand, generate first-draft notices with the <a href="/generator">document generator</a>, and use the <a href="/resources/guides/dpdpa-2023-complete-guide">DPDP Act complete guide</a> as your reference. Teams that need training can take the free <a href="/certificate-course">DPDPA certificate course</a>.</p>
`;

const content = body + faqSection(faqs) + sourcesSection(sources);

export const dpdpComplianceGuide: InsightUpdate = {
  excerpt:
    "A practical ten-step roadmap to DPDP Act 2023 compliance: who is covered, the phased timeline to May 2027, notices, consent, security, breaches, retention, rights, vendors — and the evidence to keep.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
