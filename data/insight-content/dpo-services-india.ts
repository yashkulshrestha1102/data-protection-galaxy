// data/insight-content/dpo-services-india.ts
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, checklist, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 GDPR · 4 WP243 DPO guidelines
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.gdpr, SRC.edpbDpo];

const faqs = [
  {
    q: "Is a Data Protection Officer mandatory for every company in India?",
    a: "No. Under the DPDP Act a DPO is mandatory only for Significant Data Fiduciaries (section 10(2)(a)). Every other Data Fiduciary must publish the business contact details of a person who can answer Data Principals' questions about processing (section 8(9) and Rule 9).",
  },
  {
    q: "Can an Indian company outsource its DPO?",
    a: "For companies that are not Significant Data Fiduciaries, the contact person role can be supported by an external adviser. For a Significant Data Fiduciary, the DPO must be an individual based in India who is responsible to the board and represents the company under the Act, so any outsourced model must be structured to meet those requirements. Under the EU GDPR, a DPO can serve under a service contract (Article 37(6)).",
  },
  {
    q: "What qualifications should a DPO have?",
    a: "The DPDP Act does not prescribe qualifications. In practice a DPO needs working knowledge of the DPDP Act and Rules, sector rules, information security and risk management, and the standing to challenge senior management. The GDPR requires expert knowledge of data protection law and practice (Article 37(5)).",
  },
  {
    q: "What does a DPO do day to day?",
    a: "Advises on new products and vendors, keeps the data inventory and policies current, oversees rights requests and grievances, leads breach response and reporting, runs training, supports DPIAs and audits, and reports to the board.",
  },
];

const body = `
<p class="lg-lead">"Do we need a DPO?" is one of the first questions Indian companies ask about the Digital Personal Data Protection Act, 2023 (DPDP Act). The answer depends on whether you are, or may become, a Significant Data Fiduciary — and, even if you are not, someone still has to own privacy. This article explains when the law requires a Data Protection Officer, what every company needs instead, and how to choose between an in-house, outsourced or hybrid model.</p>

<h2 id="when-required">When the DPDP Act requires a DPO</h2>
<p>The DPDP Act makes a DPO mandatory for <strong>Significant Data Fiduciaries</strong> only. Section 10(2)(a) says the DPO must:${cite(1)}</p>
<ol>
  <li>represent the Significant Data Fiduciary under the Act;</li>
  <li>be <strong>based in India</strong>;</li>
  <li>be an <strong>individual responsible to the board of directors</strong> or similar governing body; and</li>
  <li>be the <strong>point of contact for the grievance redressal mechanism</strong>.</li>
</ol>
<p>Companies become Significant Data Fiduciaries only when the Central Government notifies them. Read <a href="/insight/significant-data-fiduciary-readiness">SDF readiness</a> to assess your likelihood.</p>

<h2 id="everyone-else">What every other company needs</h2>
<p>Every Data Fiduciary must publish the business contact information of a DPO, if it has one, or of a person who can answer Data Principals' questions about the processing of their personal data (section 8(9)).${cite(1)} The DPDP Rules require these details to be published prominently on the website or app and mentioned in every response to a request to exercise rights (Rule 9).${cite(2)}</p>
${callout(
  "info",
  "Contact person is not a formality",
  "<p>The contact person answers questions, handles grievances within the period the Rules set (not more than 90 days) and is usually the first person the Data Protection Board hears about in a complaint. Choose someone who understands your data and can get answers from IT, product and HR.</p>"
)}

<h2 id="gdpr">If you also deal with Europe</h2>
<p>The EU GDPR requires a DPO for public authorities, for organisations whose core activities involve large-scale regular and systematic monitoring of individuals, and for large-scale processing of special-category or criminal-offence data (Article 37(1)). The DPO must be independent, involved in all data protection issues, adequately resourced, free from conflicts of interest and report to the highest management level (Article 38).${cite(3, 4)} Indian companies caught by the GDPR may need a DPO for their EU operations even if they are not an SDF in India.</p>

<h2 id="models">In-house, outsourced or hybrid?</h2>
${table(
  ["Model", "Best for", "Strengths", "Watch-outs"],
  [
    ["In-house DPO", "Significant Data Fiduciaries; large or data-heavy businesses", "Deep knowledge of the business; always available; meets the 'individual responsible to the board' requirement naturally", "Cost; hard to hire; risk of conflict if the DPO also runs IT, marketing or legal operations"],
    ["Outsourced DPO or privacy adviser", "Companies that are not SDFs; start-ups and SMEs", "Specialist expertise; scalable cost; benchmarks from other clients", "Must be given access to people and systems; for an SDF, structure must satisfy section 10(2)(a)"],
    ["Hybrid", "Mid-size companies and groups", "Internal owner for day-to-day work, external experts for DPIAs, audits, training and incidents", "Needs clear roles so nothing falls between the two"],
  ],
  "Choosing a DPO model"
)}

<h2 id="selection">How to choose a DPO or DPO service</h2>
${checklist([
  "Working knowledge of the DPDP Act and Rules, plus sector rules (RBI, SEBI, IRDAI, health) that apply to you",
  "Security literacy: can read a penetration test, an access review and an incident report",
  "Independence: no role that decides the purposes and means of processing",
  "Standing to escalate to the board and to say 'no' to a launch",
  "Experience running breach response and regulator communication",
  "For an SDF: an individual based in India who can be named and is responsible to the board",
  "For EU work: knowledge of GDPR Articles 37–39 and the EDPB-endorsed DPO guidelines",
])}

<h2 id="scope">What a good DPO engagement covers</h2>
${table(
  ["Area", "Deliverables"],
  [
    ["Foundation", "Data inventory, gap assessment against the DPDP Act and Rules, privacy roadmap"],
    ["Documentation", "Notices, consent texts, policies, retention schedule, vendor contract clauses"],
    ["Operations", "Rights and grievance handling, breach runbook, vendor reviews"],
    ["Assurance", "DPIAs, internal audits, support for the independent data auditor (SDFs)"],
    ["Governance", "Quarterly board reports, KPIs, training and awareness"],
  ]
)}

<h2 id="red-flags">Red flags</h2>
<ul>
  <li>A DPO who also heads marketing, IT or the business unit whose processing they must review.</li>
  <li>A service that only supplies templates, with no access to your systems or people.</li>
  <li>No named individual — for an SDF, the Act requires one.</li>
  <li>No plan for the 72-hour breach report to the Data Protection Board.</li>
</ul>
<p>For the full job description, KPIs and an annual calendar, read the <a href="/resources/guides/dpo-handbook">DPO Handbook</a>. To talk to our team about DPO support, <a href="/contact">contact us</a>.</p>
`;

const content = body + faqSection(faqs) + sourcesSection(sources);

export const dpoServicesIndia: InsightUpdate = {
  excerpt:
    "When the DPDP Act requires a Data Protection Officer (Significant Data Fiduciaries only), what every other company needs instead, GDPR rules for EU work, and how to choose an in-house, outsourced or hybrid DPO model.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
