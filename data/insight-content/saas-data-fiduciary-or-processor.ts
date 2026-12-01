// data/insight-content/saas-data-fiduciary-or-processor.ts
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, checklist, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 GDPR
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.gdpr];

const faqs = [
  {
    q: "Is a SaaS company a Data Fiduciary or a Data Processor?",
    a: "Usually both. It is a Data Processor for the personal data its customers put into the product and control, and a Data Fiduciary for data it decides to process for its own purposes — its own customer accounts, billing, marketing, website visitors and product analytics it controls.",
  },
  {
    q: "Does the DPDP Act put obligations directly on Data Processors?",
    a: "The Act's duties fall on Data Fiduciaries. A processor's obligations come mainly through its contract with the Data Fiduciary, which must exist under section 8(2) and include security safeguards under Rule 6(1)(f). A processor that uses customer data for its own purposes becomes a Data Fiduciary for that processing.",
  },
  {
    q: "Does the DPDP Act apply to an Indian SaaS company with only foreign customers?",
    a: "Section 17(1)(d) exempts most of the Act for personal data of people outside India processed in India under a contract with a person outside India. Section 8(1) accountability and 8(5) security safeguards still apply, and the customers' own laws — such as the GDPR — usually apply too.",
  },
  {
    q: "Can a SaaS vendor use customer data to train AI models?",
    a: "Only within the role and the contract. If the customer is the Data Fiduciary and has not authorised it, training on its personal data for the vendor's own product is a new purpose, which makes the vendor a Data Fiduciary needing its own lawful ground. Many vendors limit this to aggregated or de-identified data and say so in the contract.",
  },
];

const body = `
<p class="lg-lead">For a SaaS or B2B tech company, the first DPDP question is not "what do we have to do?" but "in which role?" The DPDP Act, 2023 gives almost every duty to the Data Fiduciary — the party that decides the purpose and means. A Data Processor acts on someone else's instructions. Most SaaS companies are both, for different data. Getting this map right decides your notices, contracts, breach process and sales answers.</p>

<h2 id="test">The test</h2>
<p>A Data Fiduciary is any person who alone or with others determines the purpose and means of processing personal data (section 2(i)). A Data Processor is any person who processes personal data on behalf of a Data Fiduciary (section 2(k)).${cite(1)} The test is the same as controller and processor under the GDPR, so existing GDPR role analysis carries over.${cite(3)}</p>

<h2 id="map">A typical SaaS role map</h2>
${table(
  ["Data", "Who decides purpose and means?", "Your role"],
  [
    ["End-user data your customers upload or collect through your product", "Your customer", "Data Processor"],
    ["Your customers' admin users and contacts (account, billing, support)", "You", "Data Fiduciary"],
    ["Website visitors, leads and marketing lists", "You", "Data Fiduciary"],
    ["Product usage telemetry you analyse to improve your product", "You (if you decide to use it)", "Data Fiduciary — needs consent or a section 7 ground"],
    ["Security logs about your platform", "You", "Data Fiduciary"],
    ["Customer data you reuse for your own analytics or AI training", "You", "Data Fiduciary for that new purpose"],
  ],
  "Roles in a typical B2B SaaS business"
)}

<h2 id="processor">When you are a processor</h2>
<p>The Act's duties sit with your customer, but section 8(1) makes your customer responsible for what you do, so customers will push their duties down to you by contract.${cite(1)} Expect, and prepare for, requests to:</p>
${checklist([
  "Sign a DPA with Rule 6 security controls and a breach-notice deadline in hours",
  "Keep processing logs for one year (Rules 6(1)(e) and 8(3))",
  "Support access, correction and erasure requests through admin tools or APIs",
  "Stop processing when a customer passes on a withdrawal of consent (section 6(6))",
  "Delete or return data at the end of the contract and certify it (section 8(7)(b))",
  "Disclose sub-processors and hosting locations",
])}
<p>Build these as product features — export, deletion, audit logs, regional hosting — and they become a sales advantage.</p>

<h2 id="fiduciary">When you are a fiduciary</h2>
<p>For your own customer accounts, marketing and analytics, the full Act applies: notice under section 5 and Rule 3, consent or a section 7 ground, security, breach reporting under Rule 7, erasure, a published contact person (Rule 9) and grievance handling within 90 days (Rule 14).${cite(1, 2)} Section 7(a) often covers account and billing data that customers give you to run the service; marketing and new uses need consent.</p>
${callout("warn", "The role creep trap", "<p>A processor that uses customer data for its own purposes — benchmarking, AI training, upselling to end users — becomes a Data Fiduciary for that processing and needs its own lawful ground. It may also be in breach of its contract with the customer.</p>")}

<h2 id="foreign">Indian SaaS serving foreign customers</h2>
<p>Section 17(1)(d) exempts most of the DPDP Act where personal data of Data Principals outside India is processed in India under a contract with a person outside India. Accountability (section 8(1)) and security safeguards (section 8(5)) still apply.${cite(1)} In practice the customer's law — GDPR, UK GDPR or US state laws — will drive your contract terms, and EU customers will need SCCs and a transfer impact assessment for data accessed from India.</p>

<h2 id="breach">Breach: who tells whom</h2>
${table(
  ["Breach affects", "Your role", "What you do"],
  [
    ["Customer end-user data", "Processor", "Tell each affected customer fast, with the facts they need for Rule 7; they notify the Board and people"],
    ["Your own account, billing or marketing data", "Fiduciary", "Notify affected people and the Board without delay; detailed report within 72 hours"],
    ["Both", "Both", "Run both tracks; coordinate messages so customers are not surprised"],
  ],
  "Breach responsibilities"
)}

<h2 id="sales">Answering customer due diligence</h2>
<p>Security questionnaires from Indian customers now ask DPDP questions. Prepare a short pack: your role statement, DPA, sub-processor list, hosting locations, security summary against Rule 6, breach-notice commitment, and how your product supports rights requests and erasure.</p>
<p>Related: <a href="/insight/data-processing-agreement-dpdp">DPA clause checklist</a>, <a href="/dpdpa-act/section-2">Section 2 — definitions</a>, <a href="/dpdpa-act/section-17">Section 17 — exemptions</a> and <a href="/resources/case-studies/cross-border-compliance">our cross-border compliance case study</a>.</p>
`;

const content = body + faqSection(faqs) + sourcesSection(sources);

export const saasRoles: InsightUpdate = {
  excerpt:
    "Is your SaaS company a Data Fiduciary or a Data Processor under the DPDP Act? A role map for B2B tech, what processors must offer customers, role creep, the section 17(1)(d) exemption for foreign clients, and breach duties.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
