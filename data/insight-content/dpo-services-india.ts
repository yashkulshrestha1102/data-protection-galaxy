// data/insight-content/dpo-services-india.ts
// Long-form guide: Data Protection Officer requirements and choosing DPO services in India.
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";
import { DPO_PART_2 } from "./dpo-services-india-part2";
import { DPO_PART_3 } from "./dpo-services-india-part3";
import { DPO_PART_4 } from "./dpo-services-india-part4";
import { DPO_PART_5 } from "./dpo-services-india-part5";
import { DPO_PART_6 } from "./dpo-services-india-part6";
import { DPO_PART_7 } from "./dpo-services-india-part7";
import { DPO_PART_8 } from "./dpo-services-india-part8";
import { DPO_PART_9 } from "./dpo-services-india-part9";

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
  {
    q: "What is the difference between a DPO and the Rule 9 contact person?",
    a: "Every Data Fiduciary must publish the business contact information of a DPO, if it has one, or of a person able to answer Data Principals' questions on processing. Only Significant Data Fiduciaries must have a DPO meeting section 10(2)(a). The contact person can be an employee or supported by an adviser.",
  },
  {
    q: "How much do DPO services cost in India?",
    a: "Pricing varies by scope, sector and size. Common models are a monthly retainer, a fixed-scope project for the initial programme followed by a retainer, or a fractional arrangement priced by days per month. Compare scope and service levels, not just the headline fee.",
  },
  {
    q: "Can the company secretary or legal head be the DPO?",
    a: "The Act does not prohibit it, but check for conflicts. A DPO must be able to challenge decisions about processing. A legal head who also decides business strategy, or a CS who runs other functions, may face conflicts; many companies separate the roles or put safeguards in place.",
  },
  {
    q: "Is the DPO personally liable for the company's breaches?",
    a: "Penalties under the DPDP Act are imposed on the Data Fiduciary. The Act does not make the DPO personally liable for the company's breaches. Contracts with outsourced providers and employment terms set any separate accountability.",
  },
  {
    q: "Does an Indian company need an EU representative as well as a DPO?",
    a: "Possibly. Under GDPR Article 27, a company without an EU establishment that offers goods or services to, or monitors, people in the EU must usually appoint an EU representative, subject to limited exceptions. That is a separate role from a DPO, and can be provided as a service.",
  },
  {
    q: "What should a DPO service include for an SME?",
    a: "A gap assessment, data inventory, notices and consent texts, vendor contract clauses, a breach runbook, a rights and grievance process, staff training and a named contact for questions — with a light monthly retainer for advice and reviews.",
  },
  {
    q: "How quickly can an outsourced DPO get a company ready?",
    a: "For a small or mid-sized company, a focused first phase — inventory, notices, contracts, breach and rights processes — typically takes three to six months. Larger or regulated organisations take longer.",
  },
  {
    q: "Who should the DPO report to?",
    a: "For a Significant Data Fiduciary, the DPO must be responsible to the board of directors or similar governing body. For others, reporting to the CEO or a board committee gives the role the authority it needs.",
  },
  {
    q: "Can one DPO serve a group of companies?",
    a: "Under the GDPR, a group may appoint a single DPO if they are easily accessible from each establishment (Article 37(2)). Under the DPDP Act, each Significant Data Fiduciary must have a DPO meeting section 10(2)(a); a shared person may work if they genuinely meet that test for each entity.",
  },
  {
    q: "What service levels should we expect from a DPO provider?",
    a: "Response times for routine advice, urgent availability for incidents around the clock, turnaround for reviews and documents, regular reporting, and a named lead with backup. Breach support should be available within hours.",
  },
  {
    q: "What happens to our documents if we change DPO provider?",
    a: "The contract should say that all deliverables — inventory, policies, registers, DPIAs, logs — belong to you and must be handed over in usable form, with a transition period and cooperation from the outgoing provider.",
  },
  {
    q: "What should a DPO job description include?",
    a: "The purpose of the role, responsibilities (inventory, advice, project reviews, rights and grievances, breach response, DPIAs, training, board reporting, regulator liaison), required skills in law, security and risk, and a reporting line to the board or a committee without conflicting duties.",
  },
  {
    q: "Are there mandatory certifications for DPOs in India?",
    a: "No. The DPDP Act does not prescribe qualifications. Courses and professional certifications on Indian law, the GDPR, privacy management and security standards help show knowledge, but experience and judgement matter most.",
  },
  {
    q: "What is the DPO's role during a data breach?",
    a: "Help assess whether personal data is involved, identify affected people and data, advise on CERT-In reporting, draft Rule 7 notices to affected people, prepare the detailed report to the Board within 72 hours, coordinate processors and follow up. The company decides and is responsible.",
  },
  {
    q: "What can an outsourced DPO not do?",
    a: "It cannot take over the company's legal responsibility, make management's risk decisions, fix systems without your engineers, know about processing nobody discloses, or act as an SDF's DPO unless the arrangement meets section 10(2)(a).",
  },
  {
    q: "Should a company that is not an SDF report privacy to its board?",
    a: "It is good practice. A short quarterly pack on roadmap status, top risks, incidents, rights metrics, vendor contracts and regulatory changes keeps leadership informed and shows oversight if the Board ever inquires.",
  },
  {
    q: "Do Indian companies need a UK representative?",
    a: "Possibly. The UK GDPR has a requirement equivalent to GDPR Article 27: a company without a UK establishment that offers goods or services to, or monitors, people in the UK usually needs a UK representative, subject to similar exceptions.",
  },
  {
    q: "Can a global privacy officer abroad act as the Indian DPO?",
    a: "Not for an Indian entity notified as a Significant Data Fiduciary — its DPO must be based in India and responsible to its board. For other Indian entities, a global officer can set standards, but a local contact person who can answer Data Principals' questions is still needed under Rule 9.",
  },
  {
    q: "What records should a DPO keep?",
    a: "The record of processing, notice and consent versions, the rights and grievance log, the breach register, vendor register and DPAs, project reviews, DPIAs, board reports and minutes, and training records.",
  },
  {
    q: "How should we review an outsourced DPO provider?",
    a: "Quarterly: check service levels and deliverables, roadmap progress, incident performance, how well the provider understands your business, whether senior people are engaged, and what should change in scope next quarter.",
  },
  {
    q: "When should the DPO bring in external lawyers?",
    a: "When the Board opens an inquiry, after a large or sensitive breach, when interpretation is uncertain and the stakes are high, in vendor disputes over data liabilities, and when several countries' regulators are involved.",
  },
  {
    q: "Can a startup founder be the privacy contact person?",
    a: "Yes, for a small company. Give them a dedicated email address, a one-page data list, template replies, a request log, a breach plan with key contacts and an external adviser on call. Move the role to a dedicated owner as the company grows.",
  },
  {
    q: "When can a company handle privacy without outside help?",
    a: "When processing is simple — few customers and vendors, no sensitive or children's data, no regulated activity. Consumer businesses with marketing and apps, sensitive data, regulated sectors and possible SDFs usually benefit from specialist help.",
  },
  {
    q: "What should a DPO do about AI tools?",
    a: "Keep an approved list with rules for personal data in prompts, use vendor terms that prohibit training on your data unless agreed, review any model trained on personal data, provide explanations and correction routes for automated decisions, and take extra care with children's data.",
  },
  {
    q: "What does a first-year outsourced DPO plan look like?",
    a: "Discovery and quick fixes in month one; gap assessment, notices and key vendor contracts in month two; breach and rights processes and a roadmap by month three; then retention, marketing, vendor programme, security alignment, DPIAs, metrics and an internal audit through the rest of the year.",
  },
  {
    q: "What questions will the contact person receive most often?",
    a: "How the company got someone's details, what it holds, requests to delete data or stop messages, whether someone's data was in a breach, and how to complain. Prepare model answers based on sections 11 and 12 and Rules 7 and 14.",
  },
  {
    q: "How do we know our privacy function is under-resourced?",
    a: "Missed response periods, launches without privacy review, vendors onboarded before contract checks, nobody knowing where data is stored, no board report this year, slow answers to customer due diligence, or gaps exposed by an incident.",
  },
  {
    q: "What must the DPO or contact person have ready by May 2027?",
    a: "A published Rule 9 contact, a complete record of processing, lawful grounds, Rule 3 notices and section 5(2) plans, working consent and withdrawal, Rule 6 safeguards, a tested breach runbook, a rights and grievance process, DPAs with high-risk vendors, children's data controls and board oversight.",
  },
  {
    q: "Does the DPO need to be a full-time role?",
    a: "Not for most companies. Only Significant Data Fiduciaries must appoint a DPO, and even then the Act does not say full-time, though the duties usually require it. Smaller companies often use a part-time internal owner with fractional or retainer support.",
  },
  {
    q: "Should the DPO's name be published?",
    a: "Rule 9 requires the business contact information of the DPO, if any, or of the person who answers questions on processing to be published prominently. A role-based email and phone number with the person's name or designation is common practice.",
  },
  {
    q: "Can the grievance officer under the IT Intermediary Rules also be the DPDP contact?",
    a: "Yes, one person can hold both roles, but the duties differ: intermediary grievance timelines for content and user complaints, and DPDP timelines for personal data grievances. Keep separate logs or clear categories so neither set of deadlines is missed.",
  },
  {
    q: "What should we do if our DPO leaves?",
    a: "Update the published contact details immediately, appoint an interim lead, make sure records and logs are in company systems, and for a Significant Data Fiduciary, have the board appoint a new DPO meeting section 10(2)(a) without delay.",
  },
  {
    q: "Is a DPO service the same as a privacy audit?",
    a: "No. A DPO service is ongoing advice and operation of the programme. An audit is an independent check of whether the programme works. Using the same firm for both can compromise independence, especially for an SDF's statutory data audit.",
  },
  {
    q: "How do we compare two DPO proposals?",
    a: "Line up scope, named people and their experience, incident availability, response times, deliverables in the first 90 days, ownership of documents, exit terms and total cost over a year — not just the monthly fee.",
  },
  {
    q: "Does a DPO help with customer due diligence questionnaires?",
    a: "Usually, yes. Enterprise customers ask about data handling, security, vendors, breach notice and transfers. A DPO or DPO service can maintain a standard answer pack and evidence so questionnaires are answered consistently and quickly.",
  },
  {
    q: "Should our DPO attend product planning meetings?",
    a: "Ideally, for products that use personal data. Early involvement is the cheapest way to build in notices, consent, minimisation, retention and children's protections, rather than retrofitting them after launch.",
  },
  {
    q: "Is the DPO responsible for security?",
    a: "No. Security is owned by IT and information security. The DPO checks that safeguards meet Rule 6 and the company's privacy risks, and leads the privacy side of incidents, but should not run the security function they are meant to challenge.",
  },
  {
    q: "Can a DPO stop a product launch?",
    a: "The DPO advises; management decides. But a DPO with board access should be able to escalate when a launch carries serious unaddressed privacy risk, and the decision and reasoning should be recorded.",
  },
  {
    q: "Does the DPDP Act require the DPO to be independent?",
    a: "Section 10(2)(a) does not use the word, but it requires the DPO to represent the SDF under the Act and be responsible to the board. In practice that role needs independence from functions that decide how data is processed, as the GDPR expressly requires for its DPOs.",
  },
  {
    q: "Where can I read the DPO provisions themselves?",
    a: "See our pages on section 10 for Significant Data Fiduciary duties, section 8 for the contact person requirement, and Rule 9 for how contact details must be published.",
  },
];

const PART_1 = `
<p class="lg-lead">"Do we need a DPO?" is one of the first questions Indian companies ask about the Digital Personal Data Protection Act, 2023. The answer depends on whether you are, or may become, a Significant Data Fiduciary — and, even if you are not, someone still has to own privacy. This guide explains when the law requires a Data Protection Officer, what every company needs instead, how the GDPR's DPO rules apply to Indian companies, how to choose between in-house, outsourced and hybrid models, what DPO services should include, how to evaluate and contract a provider, and what the first 90 days should deliver.</p>

<nav class="lg-source-note" aria-label="In this guide"><strong>In this guide:</strong> when the DPDP Act requires a DPO · what every other company needs · GDPR DPO and EU representative rules · in-house, outsourced or hybrid · what DPO services include · service packages by company type · pricing models · service levels · evaluating providers · RFP questions · contract terms · the first 90 days · the annual calendar · KPIs · a DPO job description · a typical week · working with other functions · board pack · project reviews · the DPO in a breach · training and credentials · hiring questions · what outsourcing cannot do · myths · groups and multinationals · EU and UK representatives · budgeting · provider reviews · documentation · working with the Board · external counsel · do it yourself or get help · founders as contact persons · the DPO and AI · a first-year engagement plan · questions people ask · signs you need support · the May 2027 checklist · sector notes · conflicts of interest · red flags · worked examples · FAQs</nav>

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
<p>Every Data Fiduciary must publish the business contact information of a DPO, if it has one, or of a person who can answer Data Principals' questions about the processing of their personal data (section 8(9)).${cite(1)} Rule 9 requires these details to be published prominently on the website or app and mentioned in every response to a communication from a Data Principal exercising her rights.${cite(2)}</p>
${callout("info", "Contact person is not a formality", "<p>The contact person answers questions, handles grievances within the period the Rules set (not more than 90 days) and is usually the first person the Data Protection Board hears about in a complaint. Choose someone who understands your data and can get answers from IT, product and HR.</p>")}
${table(
  ["Company type", "Legal requirement", "Practical recommendation"],
  [
    ["Significant Data Fiduciary", "DPO under section 10(2)(a)", "Senior, dedicated DPO with a team; external support for specialist work"],
    ["Large company not notified", "Rule 9 contact person", "A named privacy lead or DPO by choice; consider readiness for SDF designation"],
    ["Mid-sized company", "Rule 9 contact person", "Internal privacy owner plus outsourced DPO support"],
    ["Startup or SME", "Rule 9 contact person", "Founder or operations lead as contact, with an external adviser on retainer"],
    ["Company with EU operations or EU users", "May need a GDPR DPO and EU representative", "Check GDPR Articles 27 and 37"],
  ],
  "Who needs what"
)}

<h2 id="gdpr">If you also deal with Europe</h2>
<p>The EU GDPR requires a DPO for public authorities, for controllers and processors whose core activities involve large-scale regular and systematic monitoring of individuals, and for those whose core activities involve large-scale processing of special-category or criminal-offence data (Article 37(1)). The DPO must have expert knowledge of data protection law and practice (Article 37(5)), may be an employee or serve under a service contract (Article 37(6)), must be involved in all data protection issues, adequately resourced, free from instructions on carrying out the tasks and from conflicts of interest, and report to the highest management level (Article 38).${cite(3, 4)}</p>
<p>Separately, Article 27 requires a controller or processor without an EU establishment that falls under Article 3(2) — offering goods or services to, or monitoring, people in the EU — to appoint an EU representative, unless processing is occasional, does not include large-scale special-category data and is unlikely to result in a risk.${cite(3)} Indian companies often buy both as services.</p>
${table(
  ["Point", "DPDP Act — SDF DPO", "GDPR DPO"],
  [
    ["When mandatory", "Only for notified Significant Data Fiduciaries", "Public authorities; large-scale monitoring; large-scale special-category data"],
    ["Location", "Based in India", "No residence requirement, but must be accessible"],
    ["Reporting", "Responsible to the board or similar governing body", "Reports to the highest management level"],
    ["Employee or contractor", "An individual; contract model must meet section 10(2)(a)", "Employee or service contract (Article 37(6))"],
    ["Grievances", "Point of contact for grievance redressal", "Contact point for data subjects and the supervisory authority"],
    ["Independence", "Not expressly stated; implied by the role", "Expressly protected (Article 38)"],
  ],
  "DPDP and GDPR DPO compared"
)}
`;

const body = PART_1 + DPO_PART_2 + DPO_PART_3 + DPO_PART_5 + DPO_PART_6 + DPO_PART_7 + DPO_PART_8 + DPO_PART_9 + DPO_PART_4;
const content = body + faqSection(faqs) + sourcesSection(sources);

export const dpoServicesIndia: InsightUpdate = {
  excerpt:
    "A complete guide to Data Protection Officers and DPO services in India: when the DPDP Act and GDPR require a DPO, what every company needs instead, in-house vs outsourced vs hybrid models, service scope, pricing, service levels, contracts, the first 90 days and KPIs.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
