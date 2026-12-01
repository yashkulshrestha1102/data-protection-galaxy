// data/insight-content/data-processing-agreement-dpdp.ts
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, checklist, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 GDPR · 4 CERT-In directions
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.gdpr, SRC.certIn];

const faqs = [
  {
    q: "Is a data processing agreement mandatory under the DPDP Act?",
    a: "Yes, in substance. Section 8(2) allows a Data Fiduciary to engage a Data Processor only under a valid contract, and Rule 6(1)(f) requires that contract to include provisions for reasonable security safeguards.",
  },
  {
    q: "Does the DPDP Act list required DPA clauses like GDPR Article 28?",
    a: "No. The Act requires a valid contract and the Rules require security provisions, but there is no clause-by-clause list. Because the Data Fiduciary stays responsible for its processors (section 8(1)), the contract should cover every duty the processor helps it meet.",
  },
  {
    q: "Can we use our GDPR DPA for Indian vendors?",
    a: "As a base, yes. Add India-specific terms: a breach notice deadline short enough to meet Rule 7's 72-hour report, one-year log retention under Rules 6 and 8(3), erasure under section 8(7)(b), and handling of withdrawal of consent under section 6(6).",
  },
  {
    q: "Who is liable if a processor causes a breach?",
    a: "The Data Fiduciary faces the Board and any penalty under the DPDP Act, regardless of the contract (section 8(1)). The contract is how the Data Fiduciary recovers losses from the processor, so indemnities and caps matter.",
  },
];

const body = `
<p class="lg-lead">Every cloud host, payroll bureau, CRM, SMS gateway and support desk that handles personal data for you is a Data Processor. Under the DPDP Act, 2023 you stay responsible for what they do — so the contract is your main control. This checklist sets out the clauses an Indian data processing agreement (DPA) should contain and why.</p>

<h2 id="law">What the law says</h2>
<ul>
  <li><strong>Section 8(1):</strong> the Data Fiduciary is responsible for compliance for any processing carried out on its behalf by a Data Processor, irrespective of any agreement to the contrary.${cite(1)}</li>
  <li><strong>Section 8(2):</strong> a Data Processor may be engaged to process personal data for offering goods or services only under a valid contract.</li>
  <li><strong>Section 8(5):</strong> the duty to take reasonable security safeguards covers processing by a Data Processor.</li>
  <li><strong>Section 8(7)(b):</strong> the Data Fiduciary must cause its processor to erase data when it must be erased.</li>
  <li><strong>Rule 6(1)(f):</strong> contracts with processors must contain provisions for reasonable security safeguards.${cite(2)}</li>
  <li><strong>Rule 8(3):</strong> the one-year retention of personal data, traffic data and logs applies to processing by processors too.</li>
</ul>
<p>The Act places its duties on the Data Fiduciary, so a processor's obligations under the DPDP Act come mainly through your contract.</p>

<h2 id="clauses">The clause checklist</h2>
${table(
  ["Clause", "What it should say", "Why"],
  [
    ["Scope and instructions", "Purpose, data categories, Data Principals, duration; process only on documented instructions", "Keeps processing within your specified purpose"],
    ["Confidentiality", "Staff bound by confidentiality; access on need-to-know", "Security safeguards (section 8(5))"],
    ["Security measures", "Encryption or masking, access control, logging and monitoring, backups, per Rule 6", "Rule 6(1)(f)"],
    ["Log retention", "Keep processing logs for at least one year and make them available", "Rules 6(1)(e) and 8(3)"],
    ["Breach notice", "Notify you without undue delay — set a fixed deadline such as 24 hours — with the facts Rule 7 needs", "You must inform the Board and people without delay and report in 72 hours"],
    ["Sub-processors", "Prior approval or notice and right to object; same terms flow down", "You remain responsible for the whole chain"],
    ["Assistance with rights", "Help answer access, correction, erasure and grievance requests within your deadlines", "Sections 11–13, Rule 14"],
    ["Consent withdrawal", "Stop processing within a set time when you pass on a withdrawal", "Section 6(6)"],
    ["Accuracy", "Update or correct data on your instruction", "Section 8(3)"],
    ["Erasure and return", "Delete or return data at the end of the service or on instruction, and certify it", "Section 8(7)(b)"],
    ["Location and transfers", "Where data is stored and accessed; no new country without approval; foreign government access requests passed to you", "Section 16, Rule 15, sector rules"],
    ["Audit and information", "Reports, certifications and audit rights; cooperation with Board inquiries", "Section 8(4); Board powers in section 28"],
    ["Liability and indemnity", "Indemnity for losses from the processor's breach of the DPA; caps set with penalty exposure in mind", "Penalties fall on you (section 8(1))"],
  ],
  "Indian DPA clause checklist"
)}
${callout("warn", "Set the breach deadline in hours", `<p>Rule 7 requires a detailed report to the Board within 72 hours of the Data Fiduciary becoming aware of a breach. If your vendor can take "a reasonable time" to tell you, you may miss it. Many organisations also need to report to CERT-In within 6 hours under its 2022 directions.${cite(4)}</p>`)}

<h2 id="gdpr">GDPR Article 28 vs the DPDP Act</h2>
<p>GDPR Article 28 lists the mandatory content of a processor contract.${cite(3)} The DPDP Act does not, but the checklist above covers the same ground and adds Indian specifics. If you already use a GDPR DPA, add an India schedule rather than writing a new agreement:</p>
${checklist([
  "Map GDPR terms to DPDP terms (controller → Data Fiduciary, data subject → Data Principal)",
  "Add a fixed breach-notice deadline tied to Rule 7",
  "Add one-year log retention under Rules 6 and 8(3)",
  "Add withdrawal-of-consent handling under section 6(6)",
  "Add RBI, IRDAI or other sector data-location terms where they apply",
])}

<h2 id="process">Making it work in practice</h2>
<ol>
  <li><strong>List your processors</strong> from the data inventory and accounts payable.</li>
  <li><strong>Rank by risk</strong> — volume and sensitivity of data, access level, location.</li>
  <li><strong>Paper the high-risk ones first</strong>, using your DPA or the vendor's if it meets the checklist.</li>
  <li><strong>Check security</strong> with a short questionnaire and evidence (certifications, test reports).</li>
  <li><strong>Review yearly</strong>, and whenever the service or sub-processors change.</li>
</ol>
<p>Related: <a href="/dpdpa-act/section-8">Section 8 — general obligations</a>, <a href="/dpdp-rules/rule-6">Rule 6 — security safeguards</a>, <a href="/insight/saas-data-fiduciary-or-processor">is your SaaS company a fiduciary or a processor?</a> and our <a href="/resources/case-studies/data-breach-healthcare">vendor breach case study</a>.</p>
`;

const content = body + faqSection(faqs) + sourcesSection(sources);

export const dpaChecklist: InsightUpdate = {
  excerpt:
    "The clauses an Indian data processing agreement needs under the DPDP Act: section 8(2) and Rule 6 requirements, breach-notice deadlines tied to the 72-hour rule, log retention, sub-processors, erasure and indemnities.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
