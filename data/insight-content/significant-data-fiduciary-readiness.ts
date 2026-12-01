// data/insight-content/significant-data-fiduciary-readiness.ts
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, checklist, steps, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 PIB explainer
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.dpdpRulesPib];

const faqs = [
  {
    q: "What is a Significant Data Fiduciary under the DPDP Act?",
    a: "A Data Fiduciary, or class of Data Fiduciaries, that the Central Government notifies under section 10(1) based on factors such as the volume and sensitivity of personal data, the risk to Data Principals' rights, and possible impact on India's sovereignty and integrity, electoral democracy, security of the State and public order.",
  },
  {
    q: "What extra obligations does a Significant Data Fiduciary have?",
    a: "It must appoint a Data Protection Officer based in India who is responsible to its board, appoint an independent data auditor, and carry out a periodic Data Protection Impact Assessment and audit. The DPDP Rules require the DPIA and audit once every 12 months, a report of significant observations to the Data Protection Board, due diligence on algorithmic software, and keeping specified data in India where the Government requires it.",
  },
  {
    q: "Can a company decide for itself that it is a Significant Data Fiduciary?",
    a: "No. Designation happens only through a Central Government notification. Companies can and should assess how likely designation is, so that they are ready if notified.",
  },
  {
    q: "What is the penalty for breaching Significant Data Fiduciary obligations?",
    a: "Up to ₹150 crore per instance under the Schedule to the DPDP Act.",
  },
];

const body = `
<p class="lg-lead">Most organisations only need to meet the DPDP Act's general duties. A smaller group — those the Government notifies as <strong>Significant Data Fiduciaries (SDFs)</strong> — must also run a formal privacy governance programme: an India-based DPO reporting to the board, an independent data auditor, an annual Data Protection Impact Assessment (DPIA) and audit, algorithmic due diligence, and possible data localisation. This article explains how designation works, exactly what is required, and a 12-month readiness plan.</p>

<h2 id="how-designation-works">How designation works</h2>
<p>Under section 10(1) of the DPDP Act, the Central Government may notify any Data Fiduciary, or class of Data Fiduciaries, as Significant Data Fiduciaries on the basis of an assessment of relevant factors, including:${cite(1)}</p>
<ul>
  <li>the <strong>volume and sensitivity</strong> of personal data processed;</li>
  <li>the <strong>risk to the rights</strong> of Data Principals;</li>
  <li>the potential <strong>impact on the sovereignty and integrity of India</strong>;</li>
  <li><strong>risk to electoral democracy</strong>;</li>
  <li><strong>security of the State</strong>; and</li>
  <li><strong>public order</strong>.</li>
</ul>
<p>Designation is by notification only — a company cannot opt in or out. Because the factors focus on scale, sensitivity and societal impact, large platforms, social media and messaging services, big fintech and health-data businesses, telecom and large e-commerce players are the most likely candidates. Treat this as an assessment of likelihood, not a legal test.</p>
${callout(
  "key",
  "Practical point",
  "<p>Track Government notifications and check whether your company, or a class it belongs to, is named. If you think designation is likely, start the readiness work now: building an annual DPIA and audit cycle takes most organisations a year.</p>"
)}

<h2 id="obligations">What a Significant Data Fiduciary must do</h2>
${table(
  ["Obligation", "Legal basis", "What it means"],
  [
    ["Appoint a Data Protection Officer", "Section 10(2)(a)", "An individual based in India, responsible to the board of directors or similar governing body, who represents the SDF under the Act and is the point of contact for grievance redressal"],
    ["Appoint an independent data auditor", "Section 10(2)(b)", "Carries out a data audit and evaluates the SDF's compliance with the Act"],
    ["Periodic DPIA", "Section 10(2)(c)(i); Rule 13(1)", "Describes the rights of Data Principals and purposes of processing, and assesses and manages the risk to their rights — once every 12 months from the date of notification"],
    ["Periodic audit", "Section 10(2)(c)(ii); Rule 13(1)", "Once every 12 months, alongside the DPIA"],
    ["Report to the Board", "Rule 13(2)", "The person who carries out the DPIA and audit gives the Data Protection Board a report containing significant observations"],
    ["Algorithmic due diligence", "Rule 13(3)", "Verify that technical measures, including algorithmic software used to host, display, upload, modify, publish, transmit, store, update or share personal data, are not likely to pose a risk to Data Principals' rights"],
    ["Data localisation for specified data", "Rule 13(4)", "Personal data specified by the Government, on a committee's recommendation, and the traffic data about its flow, must not be transferred outside India"],
  ],
  "Additional obligations of Significant Data Fiduciaries"
)}
<p class="lg-source-note">Section 10 of the DPDP Act and Rule 13 of the DPDP Rules.${cite(1, 2)} The DPDP (Removal of Difficulties) Order, 2026 clarified that the audit in section 10(2)(c)(ii) is a data audit — see our <a href="/insight/dpdp-removal-of-difficulties-order-2026">update</a>.</p>

<h2 id="timing">When the obligations apply</h2>
<p>Rule 13 is among the Rules that come into force 18 months after the DPDP Rules were notified in November 2025, that is around May 2027.${cite(2, 3)} The annual DPIA and audit cycle runs from the date a company is notified as an SDF.</p>

<h2 id="readiness-plan">A 12-month readiness plan</h2>
${steps([
  { title: "Months 1–2: assess likelihood and set governance", body: "Score your business against the section 10(1) factors, brief the board, and agree a sponsor, budget and timeline." },
  { title: "Months 2–3: choose the DPO", body: "Identify an India-based individual with legal, technical and risk experience who can report to the board without conflicts. Write a DPO charter. See our DPO Handbook." },
  { title: "Months 3–5: build the data inventory", body: "Map personal data, purposes, grounds, systems, vendors, retention and cross-border flows. Both the DPIA and the audit depend on it." },
  { title: "Months 4–6: inventory algorithms", body: "List every model, ranking, recommendation, scoring and moderation system that touches personal data, with owners, inputs and the decisions it influences." },
  { title: "Months 5–8: run a pilot DPIA", body: "Assess your highest-risk processing using a documented method, record risks to Data Principals and track mitigations." },
  { title: "Months 6–9: select the independent data auditor", body: "Agree scope, independence and evidence requirements; run a readiness audit before the first statutory one." },
  { title: "Months 8–10: prepare for localisation", body: "Identify data sets that could be specified under Rule 13(4) and assess the cost and time to keep them, and their traffic data, in India." },
  { title: "Months 10–12: rehearse the Board report", body: "Draft the report of significant observations, test the board reporting cycle and close gaps before notification." },
])}

<h2 id="board-checklist">Board checklist</h2>
${checklist([
  "We have assessed our likelihood of SDF designation and recorded the reasoning",
  "A suitable India-based DPO is identified, with a charter and direct board access",
  "An independent data auditor is shortlisted and independence rules are agreed",
  "A DPIA method covers risks to Data Principals and algorithmic systems",
  "We know which data sets could be localised and what that would cost",
  "The board receives privacy reports at least quarterly",
  "The general DPDP obligations (notice, consent, security, breach, retention, rights) are already in place",
])}
<p>Related reading: the <a href="/resources/guides/dpia-guide">DPIA guide</a>, the <a href="/resources/guides/dpo-handbook">DPO Handbook</a>, <a href="/insight/dpdp-act-director-liability">director responsibilities under the DPDP Act</a>, and the full list of <a href="/obligations">Data Fiduciary obligations</a>.</p>
`;

const content = body + faqSection(faqs) + sourcesSection(sources);

export const sdfReadiness: InsightUpdate = {
  excerpt:
    "How Significant Data Fiduciaries are designated under section 10 of the DPDP Act, the extra duties under Rule 13 — India-based DPO, independent data auditor, annual DPIA and audit, algorithmic due diligence, localisation — and a 12-month readiness plan.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
