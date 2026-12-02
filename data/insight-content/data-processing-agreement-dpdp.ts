// data/insight-content/data-processing-agreement-dpdp.ts
// Long-form guide: data processing agreements (DPAs) under the DPDP Act.
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";
import { DPA_PART_2 } from "./data-processing-agreement-dpdp-part2";
import { DPA_PART_3 } from "./data-processing-agreement-dpdp-part3";
import { DPA_PART_4 } from "./data-processing-agreement-dpdp-part4";
import { DPA_PART_5 } from "./data-processing-agreement-dpdp-part5";
import { DPA_PART_6 } from "./data-processing-agreement-dpdp-part6";
import { DPA_PART_7 } from "./data-processing-agreement-dpdp-part7";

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
  {
    q: "Is a DPA a separate document or part of the main contract?",
    a: "Either works. Many businesses use a separate DPA or schedule attached to the master services agreement, so the same data terms can be reused across vendors. What matters is that it forms part of a valid, binding contract.",
  },
  {
    q: "Do we need a DPA with a cloud provider?",
    a: "Yes, if the cloud provider processes personal data on your behalf. Large providers offer standard data processing terms; review them against the checklist and fill gaps in your own policies and configurations where the provider will not negotiate.",
  },
  {
    q: "What breach notice deadline should we put in a DPA?",
    a: "A fixed period in hours — commonly 24 hours or less from the processor becoming aware — so that you can inform affected people without delay and send the detailed report to the Board within 72 hours under Rule 7. Many organisations also have a 6-hour CERT-In reporting duty for specified cyber incidents.",
  },
  {
    q: "Can a processor use sub-processors?",
    a: "Only as the contract allows. The Act does not regulate sub-processing directly, but since the Data Fiduciary is responsible for all processing on its behalf, the DPA should require approval or notice with a right to object, and flow the same terms down the chain.",
  },
  {
    q: "Does a processor have direct obligations under the DPDP Act?",
    a: "Few. The Act places its duties on the Data Fiduciary. A processor's obligations come mainly through the contract, though it remains subject to other laws such as the IT Act and CERT-In's directions, and to the Board's powers to call for information during inquiries.",
  },
  {
    q: "Should the DPA cap the processor's liability?",
    a: "Caps are negotiable. Because DPDP penalties fall on the Data Fiduciary and can reach ₹250 crore for security failures, many fiduciaries seek a separate, higher cap or uncapped liability for data protection breaches, while processors resist. The outcome depends on bargaining power and risk.",
  },
  {
    q: "What happens to data when the contract ends?",
    a: "The DPA should require the processor to return or delete the data, at your choice, within a set period, including backups on their normal cycle, and to certify deletion. Section 8(7)(b) requires the Data Fiduciary to cause its processor to erase data when erasure is due.",
  },
  {
    q: "Do we need a DPA with an individual consultant or freelancer?",
    a: "If they process personal data on your behalf — for example, a freelance payroll accountant or a contract developer with production access — yes. A short DPA or data clause in the engagement letter is enough for low-risk work.",
  },
  {
    q: "Is an Indian DPA needed if the vendor is overseas?",
    a: "Yes. Section 8(2) applies to any Data Processor you engage, wherever it is. Add terms on where data is stored and accessed, transfers under section 16 and Rule 15, and how requests from foreign authorities are handled.",
  },
  {
    q: "What if we are the processor and the customer sends us a DPA?",
    a: "Check it against what you actually do: instructions you can follow, security you actually provide, realistic breach notice times, sub-processors you use, and a liability position you can insure. Offering your own standard DPA that meets the checklist often speeds up negotiations.",
  },
  {
    q: "How often should DPAs be reviewed?",
    a: "Review high-risk vendors' terms and security at least annually, and every DPA when the service, data, location or sub-processors change. Laws and Rules change too — the DPDP framework phases in through May 2027.",
  },
  {
    q: "Do intra-group service companies need DPAs?",
    a: "Yes, where one group company processes personal data on behalf of another — for example a shared-services centre running payroll or customer support. Each company is a separate legal person, so an intra-group agreement is the valid contract section 8(2) requires.",
  },
  {
    q: "Do we need a DPA when sharing data with a partner that uses it for its own purposes?",
    a: "No — a DPA is for processors. A partner using data for its own purposes is a separate Data Fiduciary, so you need a data sharing agreement covering permitted purposes, the lawful basis for your disclosure, accuracy, withdrawal, security, breach notice and deletion.",
  },
  {
    q: "How do we update hundreds of old vendor contracts?",
    a: "Use a short data processing addendum that takes precedence over the existing agreement on personal data. Send it to high-risk vendors and those with upcoming renewals first, track responses, and record approved decisions where a vendor refuses.",
  },
  {
    q: "Should we test the breach clause with vendors?",
    a: "Yes, for high-risk vendors. A tabletop exercise shows whether the notice arrives in time and with the information you need for the Board report due within 72 hours under Rule 7.",
  },
  {
    q: "Is a one-page DPA enough for a small business?",
    a: "For low-risk work with a freelancer or small vendor, a short data clause can meet section 8(2) and Rule 6(1)(f) if it covers purpose limits, confidentiality and security, breach notice, no onward sharing, following instructions and deletion at the end. Move to a full DPA as access and risk grow.",
  },
  {
    q: "Can our processor store data outside India?",
    a: "Generally yes, unless the destination is restricted by a notification under section 16, a Rule 15 order applies, or your sector regulator requires local storage. The DPA should name the countries and require approval for any change.",
  },
  {
    q: "Who should sign DPAs inside our company?",
    a: "Whoever signs the main contract, after review by legal or privacy. Procurement should not release payment or access to a high-risk vendor until the DPA is signed and the security assessment is complete.",
  },
  {
    q: "Can a processor refuse to tell us its sub-processors?",
    a: "It can try, but you need the information. You are responsible for the whole processing chain under section 8(1), and section 11(1)(b) lets people ask which processors their data was shared with. Insist at least on the sub-processors that store or access personal data, with notice of changes.",
  },
  {
    q: "Does a DPA need to be stamped or registered in India?",
    a: "Stamp duty depends on the state and how the agreement is structured and executed; many DPAs are executed as part of, or as an addendum to, a stamped master agreement. Take local legal advice on stamping. Registration is not generally required for commercial service agreements.",
  },
  {
    q: "What evidence should we keep with each DPA?",
    a: "The signed agreement and annexes, the security questionnaire and evidence, certifications, configuration records for cloud services, the sub-processor list, review dates and any incidents. Together they show the Board that the contract was backed by real checks.",
  },
  {
    q: "Is a payment gateway our Data Processor?",
    a: "Often only partly. Payment gateways and aggregators process card and account data to complete your transactions, but they also have their own legal and regulatory duties over that data, such as RBI requirements and fraud monitoring, which makes them Data Fiduciaries for those purposes. Read their terms to see which role they take for which data.",
  },
];

const PART_1 = `
<p class="lg-lead">Every cloud host, payroll bureau, CRM, SMS gateway, call centre and support desk that handles personal data for you is a Data Processor. Under the DPDP Act, 2023 you stay responsible for what they do — so the contract is your main control. This guide explains what the law requires, sets out the clauses an Indian data processing agreement (DPA) should contain with sample wording, gives annex templates, covers sector overlays and cloud providers, and shows how to run a vendor programme around it.</p>

<nav class="lg-source-note" aria-label="In this guide"><strong>In this guide:</strong> what the law says · who is a Data Processor · common processors · the clause checklist · GDPR Article 28 compared · sample clauses · annex templates · breach notice form · cloud and large vendors · sector overlays · function-specific addenda · security questionnaire · negotiation playbook · processor register · data sharing agreements · amending existing contracts · vendor breach drill · Board inquiries · short-form DPA for small businesses · processors outside India · sub-processing chains · mixed roles · when you are the processor · liability and insurance · vendor risk lifecycle · worked example · common mistakes · 60-day plan · FAQs</nav>

<h2 id="law">What the law says</h2>
<ul>
  <li><strong>Section 8(1):</strong> the Data Fiduciary is responsible for compliance for any processing carried out on its behalf by a Data Processor, irrespective of any agreement to the contrary.${cite(1)}</li>
  <li><strong>Section 8(2):</strong> a Data Processor may be engaged to process personal data for offering goods or services only under a valid contract.</li>
  <li><strong>Section 8(3):</strong> data used to make a decision about a person, or disclosed to another Data Fiduciary, must be complete, accurate and consistent — which processors often maintain.</li>
  <li><strong>Section 8(5):</strong> the duty to take reasonable security safeguards covers processing by a Data Processor.</li>
  <li><strong>Section 6(6):</strong> after a withdrawal of consent, the Data Fiduciary must cause its processors to stop processing within a reasonable time.</li>
  <li><strong>Section 8(7)(b):</strong> the Data Fiduciary must cause its processor to erase data when it must be erased.</li>
  <li><strong>Rule 6(1)(f):</strong> contracts with processors must contain provisions for reasonable security safeguards.${cite(2)}</li>
  <li><strong>Rules 6(1)(e) and 8(3):</strong> the one-year retention of logs and related data applies to processing by processors too.</li>
</ul>
<p>The Act places its duties on the Data Fiduciary, so a processor's obligations under the DPDP Act come mainly through your contract.</p>

<h2 id="who">Who is a Data Processor?</h2>
<p>A Data Processor is any person who processes personal data on behalf of a Data Fiduciary (section 2(k)); the Data Fiduciary is the one that decides the purpose and means (section 2(i)).${cite(1)} The test is who decides why the data is processed, not who holds it.</p>
${table(
  ["Question", "If yes"],
  [
    ["Does the vendor process data only to deliver the service you asked for?", "Likely a Data Processor"],
    ["Does the vendor decide what data to collect, or use it for its own purposes (product improvement, benchmarking, advertising, model training)?", "A Data Fiduciary for those purposes"],
    ["Does the vendor have its own legal duties over the data (a bank, an auditor, a lawyer)?", "Usually an independent Data Fiduciary"],
    ["Is the vendor only providing infrastructure with no access to content?", "Often still a processor for storage, with limited obligations in practice"],
  ],
  "Quick role test"
)}
<p>Mixed roles are common. See <a href="/insight/saas-data-fiduciary-or-processor">is your SaaS company a fiduciary or a processor?</a> for the detailed analysis.</p>

<h2 id="common">Common processors in an Indian business</h2>
${table(
  ["Function", "Typical processors", "Data at risk"],
  [
    ["IT and hosting", "Cloud providers, managed service providers, data centres", "Everything"],
    ["HR", "Payroll bureaus, HRMS, background verification agencies, recruitment platforms", "Employee identity, bank, salary, health"],
    ["Customer service", "Call centres, helpdesk software, chat tools", "Customer contact, account and complaint data"],
    ["Marketing", "CRM, email platforms, SMS gateways, WhatsApp solution providers, agencies", "Contact data, preferences, purchase history"],
    ["Finance", "Payment gateways (often fiduciaries for their own duties), billing tools, collection agencies", "Payment and account data"],
    ["Operations", "Logistics partners, field-service vendors, document storage", "Addresses, phone numbers, documents"],
    ["Security", "Monitoring services, physical security and CCTV vendors", "Logs, images"],
    ["Analytics and AI", "Analytics tools, AI and transcription services", "Behavioural data, content of interactions"],
  ],
  "Where processors sit"
)}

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
${callout("warn", "Set the breach deadline in hours", `<p>Rule 7 requires a detailed report to the Board within 72 hours of the Data Fiduciary becoming aware of a breach. If your vendor can take "a reasonable time" to tell you, you may miss it. Many organisations also need to report specified cyber incidents to CERT-In within 6 hours under its 2022 directions.${cite(4)}</p>`)}

<h2 id="gdpr">GDPR Article 28 vs the DPDP Act</h2>
<p>GDPR Article 28 lists the mandatory content of a processor contract.${cite(3)} The DPDP Act does not, but the checklist above covers the same ground and adds Indian specifics.</p>
${table(
  ["Point", "GDPR Article 28", "DPDP Act"],
  [
    ["Contract required", "Yes, with listed content", "Yes (section 8(2)); security provisions required by Rule 6(1)(f)"],
    ["Processor's direct liability", "Processors have direct obligations and liability", "Duties fall mainly on the Data Fiduciary"],
    ["Sub-processors", "Prior authorisation required by law", "Not regulated directly — set by contract"],
    ["Breach notice by processor", "Without undue delay", "Not specified — set a fixed deadline by contract"],
    ["Log retention", "Not specified", "At least one year under the Rules"],
    ["Withdrawal of consent", "General rules", "Processors must be made to stop (section 6(6))"],
  ],
  "GDPR and DPDP processor terms compared"
)}
<p>If you already use a GDPR DPA, add an India schedule rather than writing a new agreement: map the terms (controller to Data Fiduciary, data subject to Data Principal), add a fixed breach-notice deadline tied to Rule 7, one-year log retention, withdrawal handling and any sector data-location terms.</p>
`;

const body = PART_1 + DPA_PART_2 + DPA_PART_3 + DPA_PART_5 + DPA_PART_6 + DPA_PART_7 + DPA_PART_4;
const content = body + faqSection(faqs) + sourcesSection(sources);

export const dpaChecklist: InsightUpdate = {
  excerpt:
    "A complete guide to data processing agreements under India's DPDP Act: what section 8 and Rule 6 require, a clause checklist with sample wording, annex templates, breach-notice terms tied to the 72-hour rule, cloud and sector overlays, liability, and a vendor programme.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
