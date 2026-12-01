// data/insight-content/grievance-officer-dpo-india.ts
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, checklist, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 IT Rules amendment summary · 4 E-commerce Rules summary
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.itRules2022, SRC.ecomRules];

const faqs = [
  {
    q: "What does grievance officer mean?",
    a: "A person an organisation appoints to receive and resolve complaints from users or customers. Indian law requires one under several regimes — the IT Intermediary Rules, 2021, the Consumer Protection (E-Commerce) Rules, 2020 and, until May 2027, the SPDI Rules, 2011. The DPDP Act instead requires a grievance redressal mechanism and a published contact person.",
  },
  {
    q: "Is a grievance officer the same as a DPO?",
    a: "No. A Data Protection Officer under the DPDP Act is required only for Significant Data Fiduciaries and is a senior, India-based individual responsible to the board, who is also the point of contact for grievances. A grievance officer under other rules handles complaints within fixed timelines. One person can hold several roles if the timelines and independence requirements are met.",
  },
  {
    q: "What is the grievance timeline under the DPDP Rules?",
    a: "A reasonable period not exceeding 90 days, which the Data Fiduciary must publish (Rule 14(3)). Intermediaries and e-commerce entities have much shorter timelines under their own rules.",
  },
  {
    q: "Do small companies need a grievance officer under the DPDP Act?",
    a: "They need an effective grievance mechanism (section 8(10)) and must publish the contact details of a person who can answer questions about processing (section 8(9) and Rule 9). The Act does not use the title \"grievance officer\", but most companies designate one person for both.",
  },
];

const body = `
<p class="lg-lead">"Grievance officer", "Data Protection Officer", "contact person", "nodal officer" — Indian companies collect privacy and complaint roles from several laws. They overlap but are not the same. This guide sets out who needs which role, the timelines each law sets, and how to combine them sensibly.</p>

<h2 id="dpdp">What the DPDP Act requires</h2>
${table(
  ["Role", "Who needs it", "Source", "Key features"],
  [
    ["Contact person", "Every Data Fiduciary", "Section 8(9), Rule 9", "Business contact details of a person who can answer questions about processing, published prominently and given in every reply to a rights request"],
    ["Grievance redressal mechanism", "Every Data Fiduciary and Consent Manager", "Sections 8(10), 13; Rule 14(3)", "Published response period, not exceeding 90 days; must be used before a person can go to the Board"],
    ["Data Protection Officer", "Significant Data Fiduciaries only", "Section 10(2)(a)", "Individual based in India, responsible to the board of directors, represents the company under the Act, and is the point of contact for grievances"],
  ],
  "DPDP Act roles"
)}
<p>For most companies, the DPDP Act therefore needs one named contact and one working complaint process — not a DPO.${cite(1, 2)}</p>

<h2 id="other-laws">Other laws that require a grievance officer</h2>
${table(
  ["Law", "Who", "Acknowledge within", "Resolve within"],
  [
    ["IT (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, as amended in 2022", "Intermediaries: social media, marketplaces, hosting, messaging and similar platforms", "24 hours", "15 days; 72 hours for certain content-removal complaints; users can appeal to a Grievance Appellate Committee within 30 days"],
    ["Consumer Protection (E-Commerce) Rules, 2020", "E-commerce entities and sellers on marketplaces", "48 hours", "One month"],
    ["IT (Reasonable Security Practices…) Rules, 2011 — the SPDI Rules", "Bodies corporate handling sensitive personal data", "—", "One month; these rules lose their legal basis when section 44(2) of the DPDP Act takes effect in May 2027"],
  ],
  "Grievance officer rules outside the DPDP Act"
)}
<p class="lg-source-note">IT Rules timelines as amended in October 2022; e-commerce timelines from the 2020 Rules.${cite(3, 4)} Significant social media intermediaries also need a chief compliance officer, a nodal contact person and a resident grievance officer under the IT Rules.</p>

<h2 id="combine">How to combine the roles</h2>
<p>Many companies fall under two or three regimes at once — for example an e-commerce marketplace that is also an intermediary and a Data Fiduciary. A practical model:</p>
<ol>
  <li><strong>One front door</strong> — a single published complaints channel (form and email) for privacy and platform complaints.</li>
  <li><strong>Triage by law</strong> — tag each ticket by the regime that applies and its timeline.</li>
  <li><strong>Work to the shortest clock</strong> — if a ticket is both a data grievance and an e-commerce complaint, the 48-hour acknowledgement and one-month resolution apply, well inside the DPDP limit.</li>
  <li><strong>One named owner</strong> — the grievance officer can also be the DPDP contact person; for a Significant Data Fiduciary, the DPO is the point of contact for DPDP grievances.</li>
</ol>
${callout("key", "Why speed matters under the DPDP Act", "<p>Section 13(3) requires a Data Principal to exhaust your grievance process before going to the Board. A clear, timely reply often closes the matter; silence sends it to the regulator.</p>")}

<h2 id="publish">What to publish</h2>
${checklist([
  "Name or designation, email and address of the contact person or grievance officer",
  "How to make a rights request and the identifier needed (Rule 14(1))",
  "Your grievance response period (Rule 14(3)) and any shorter sector timelines",
  "How to escalate to the Data Protection Board after using your process",
  "For intermediaries and e-commerce entities, the details their own rules require",
])}

<h2 id="person">Choosing the person</h2>
<p>The role needs someone who can get answers from IT, product and legal quickly, keep accurate records, and write plain replies. For companies that are not Significant Data Fiduciaries, an external adviser can support the role, but a named internal owner should sign off replies. For a Significant Data Fiduciary, read <a href="/insight/dpo-services-india">DPO services in India</a> and the <a href="/resources/guides/dpo-handbook">DPO handbook</a>.</p>
<p>Related: <a href="/dpdpa-act/section-13">Section 13 — right of grievance redressal</a>, <a href="/dpdp-rules/rule-9">Rule 9 — contact person</a>, <a href="/dpdp-rules/rule-14">Rule 14 — rights of Data Principals</a> and our <a href="/grievance-redressal">grievance redressal page</a>.</p>
`;

const content = body + faqSection(faqs) + sourcesSection(sources);

export const grievanceOfficer: InsightUpdate = {
  excerpt:
    "Grievance officer, DPO or contact person? What the DPDP Act requires, the timelines under the IT Rules, e-commerce rules and SPDI Rules, and how to combine the roles in one process.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
