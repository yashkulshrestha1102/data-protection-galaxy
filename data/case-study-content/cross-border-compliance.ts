// data/case-study-content/cross-border-compliance.ts
import type { CaseStudyUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, table, steps, illustrativeNote } from "../guide-content/html";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 GDPR · 4 EU SCCs · 5 EU adequacy list
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.gdpr, SRC.euScc, SRC.euAdequacy];

const faqs = [
  {
    q: "Which SCC module applies when an Indian company processes EU client data?",
    a: "Usually Module 2 (controller to processor) when the EU client is the controller and the Indian company processes on its instructions, or Module 3 (processor to processor) when the Indian company is a sub-processor.",
  },
  {
    q: "Does India need SCCs for data sent from India to the US?",
    a: "The DPDP Act does not require SCCs. Transfers are allowed unless the destination is restricted by notification under section 16, subject to sector rules and Rule 15. A processing contract is still needed because the Data Fiduciary stays responsible for its processors.",
  },
  {
    q: "What is a transfer impact assessment?",
    a: "A documented assessment, required in practice for GDPR transfers since the Schrems II judgment, of whether the destination country's laws and practices could stop the transfer safeguards from working, and what supplementary measures (such as encryption) are needed.",
  },
];

const content = `
${illustrativeNote()}

<h2 id="overview">Overview</h2>
<p>A technology services company headquartered in India runs delivery centres in Pune and Bengaluru, a sales office in Germany and a cloud platform hosted partly in the US. Personal data moves in every direction: EU clients' customer data is processed by engineers in India, Indian employee data sits in a US HR system, and support tickets from all regions land in one global tool. The company needed a single, defensible approach to cross-border transfers under the GDPR and India's DPDP Act.</p>

<h2 id="challenge">The challenge</h2>
<ul>
  <li>No complete list of where personal data flowed or who could access it remotely.</li>
  <li>Old EU contracts referred to the pre-2021 Standard Contractual Clauses.</li>
  <li>No transfer impact assessments to show EU clients.</li>
  <li>Internal teams assumed India used an "adequacy" system like the EU, which it does not.</li>
  <li>Sub-processors in three countries had inconsistent contract terms.</li>
</ul>

<h2 id="law">Two different legal models</h2>
${table(
  ["Direction", "Governing law", "What is required"],
  [
    ["EU → India (including remote access from India)", "GDPR Chapter V", "India has no adequacy decision, so the 2021 SCCs (or BCRs) plus a transfer impact assessment and supplementary measures"],
    ["India → US or other countries", "DPDP Act section 16, DPDP Rules Rule 15", "Allowed unless the country is restricted by notification; subject to Government requirements on access by foreign States and to sector rules"],
    ["Any processor, anywhere", "DPDP Act section 8", "The Data Fiduciary stays responsible; a valid contract and reasonable security safeguards are required"],
  ],
  "How the transfer rules apply"
)}
<p class="lg-source-note">GDPR Chapter V, the EU adequacy list and the 2021 SCCs; DPDP Act sections 8 and 16 and Rule 15.${cite(1, 2, 3, 4, 5)}</p>

<h2 id="approach">The approach</h2>
${steps([
  { title: "Data-flow mapping", body: "Workshops with each delivery team produced a register of 40+ data flows: systems, countries, data categories, access roles and legal basis." },
  { title: "Role analysis", body: "For each client engagement the company recorded whether it acted as processor or sub-processor, which decided the SCC module." },
  { title: "Contract refresh", body: "All EU client contracts moved to the 2021 SCCs (mainly Module 2), and sub-processor agreements were aligned with the same security and breach-notice terms." },
  { title: "Transfer impact assessments", body: "Legal and security teams documented Indian and US laws on government access, the company's policy for handling such requests, and the safeguards in place." },
  { title: "Supplementary measures", body: "Encryption at rest with client-held keys for sensitive projects, pseudonymised test data, and role-based remote access with full logging." },
  { title: "Indian outbound transfers", body: "Destinations were checked against section 16 notifications; vendor contracts were updated to require DPDP-level security, 24-hour breach notice and deletion on exit." },
  { title: "Monitoring", body: "A named owner tracks EU adequacy changes, Indian notifications and Rule 15 orders, with an annual review of the register." },
])}

<h2 id="outcome">The outcome</h2>
<ul>
  <li>A complete transfer register that answers client due-diligence questions in days, not weeks.</li>
  <li>Consistent contracts across clients and sub-processors.</li>
  <li>Documented transfer impact assessments ready for EU clients and authorities.</li>
  <li>An exit plan for any destination that becomes restricted.</li>
</ul>

<h2 id="why-it-matters">Why it matters</h2>
<p>For Indian technology companies, cross-border compliance is now part of winning EU business. The key is to treat the two directions separately: the GDPR decides how data may leave Europe, and the DPDP Act decides how data may leave India. Read the <a href="/resources/guides/cross-border-data-transfer">cross-border transfer guide</a> and our analysis of <a href="/insight/cross-border-data-transfer">India's section 16 model</a>.</p>
`;

export const crossBorderCase: CaseStudyUpdate = {
  description:
    "How an illustrative Indian technology company mapped EU, Indian and US data flows, moved to the 2021 SCCs, documented transfer impact assessments and aligned vendor contracts under the GDPR and DPDP Act.",
  content,
  lessons: [
    "Treat EU outbound and India outbound transfers as two different legal questions",
    "Remote access from India to EU data is a transfer that needs SCCs",
    "Keep a transfer register with systems, countries, roles and legal tools",
    "Back contracts with real safeguards: encryption, access control and logging",
    "Assign an owner to track adequacy changes and Indian notifications",
  ],
  updated: "1 Dec 2026",
  faqs,
  sources,
};
