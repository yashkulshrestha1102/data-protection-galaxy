// data/guide-content/cross-border-data-transfer-part3.ts
// Part 3: the 2021 EU SCCs read clause by clause from the Indian importer's side — modules, structure, Clause 8, sub-processors,
// rights, liability, annexes.
// Source numbers follow the main file (see part 2 header).
import { cite, callout, table, checklist } from "./html";

export const XBG_PART_3 = `
<h2 id="scc-importer">The EU Standard Contractual Clauses from the Indian side</h2>
<p>India has no EU adequacy decision, so most personal data sent from the EU to India travels under the Standard Contractual Clauses adopted by Commission Implementing Decision (EU) 2021/914.${cite(5, 6)} Indian IT, BPO, SaaS and GCC teams sign them constantly, often without reading them. The Clauses are not a formality: they give the people whose data is transferred enforceable rights against the importer, they cannot be changed in substance, and they prevail over any conflicting commercial term.${cite(6)}</p>

<h3 id="scc-modules">Choosing the module</h3>
${table(
  ["Module", "Exporter → importer", "Typical Indian use"],
  [
    ["Module 1", "Controller → controller", "An EU company shares data with an Indian partner that uses it for its own purposes, such as a reseller or a joint marketing partner"],
    ["Module 2", "Controller → processor", "The most common: an EU client sends data to an Indian IT or BPO provider that acts on its instructions"],
    ["Module 3", "Processor → processor", "An EU service provider subcontracts part of its client work to an Indian company"],
    ["Module 4", "Processor → controller", "An EU processor returns data to its Indian controller client, for example an Indian company using an EU-based vendor"],
  ],
  "The four SCC modules"
)}
<p class="lg-source-note">Decision (EU) 2021/914, Annex.${cite(6)}</p>
${callout("info", "Picking the wrong module is a real defect", "<p>If the Indian party actually decides why and how data is used — for example, it enriches client data for its own products — Module 2 does not describe the relationship. Regulators and courts look at the facts, not the label in the contract.</p>")}

<h3 id="scc-structure">How the Clauses are organised</h3>
${table(
  ["Section", "Clauses", "What they do"],
  [
    ["Section I", "Clauses 1–7", "Purpose and scope, effect and invariability, third-party beneficiary rights, interpretation, hierarchy, description of the transfer, and an optional docking clause that lets new parties join"],
    ["Section II", "Clauses 8–13", "Data protection safeguards, use of sub-processors, data subject rights, redress, liability and supervision"],
    ["Section III", "Clauses 14–15", "Local laws and practices affecting compliance, and obligations if public authorities seek access"],
    ["Section IV", "Clauses 16–18", "Non-compliance and termination, governing law, choice of forum and jurisdiction"],
    ["Annexes", "Annex I, II and III", "Parties and description of the transfer; technical and organisational measures; list of sub-processors (Modules 2 and 3)"],
  ],
  "Structure of the 2021 SCCs"
)}

<h3 id="scc-clause8">Clause 8 (Module 2): what the Indian processor must actually do</h3>
<p>Clause 8 is the operational heart of the Clauses for a processor. Each sub-clause maps to something a delivery team must be able to show.${cite(6)}</p>
${table(
  ["Sub-clause", "Obligation in short", "Evidence an Indian importer should keep"],
  [
    ["8.1 Instructions", "Process only on documented instructions; tell the exporter if unable to follow them", "Statements of work, change requests and a log of client instructions"],
    ["8.2 Purpose limitation", "Process only for the specific purposes in Annex I.B", "Annex I.B that matches the real service; no reuse for analytics or product training without instructions"],
    ["8.3 Transparency", "Make a copy of the Clauses available to data subjects on request (commercial secrets may be redacted)", "A redacted copy ready to send"],
    ["8.4 Accuracy", "Tell the exporter about inaccurate or outdated data and cooperate to fix it", "Ticket category for data quality issues"],
    ["8.5 Duration and erasure or return", "Process only for the agreed duration; delete or return data at the end, and certify deletion", "Deletion certificates; backup expiry schedule"],
    ["8.6 Security", "Implement Annex II measures; give access only to staff bound by confidentiality; notify the exporter of a personal data breach without undue delay", "Annex II mapped to real controls; confidentiality undertakings; breach runbook naming the client contact"],
    ["8.7 Sensitive data", "Apply the specific restrictions or extra safeguards in Annex I.B for special categories", "Separate handling procedure for health, biometric or similar data"],
    ["8.8 Onward transfers", "Disclose data to a third party only on the exporter's instructions and only to a party bound by the Clauses or another valid route", "Sub-processor list; flow-down agreements"],
    ["8.9 Documentation and compliance", "Deal promptly with exporter enquiries; keep documentation; allow and contribute to audits", "Audit-ready evidence pack; certifications; audit history"],
  ],
  "Clause 8 for an Indian processor"
)}
${callout("key", "The breach clock is the client's, not yours", `<p>Clause 8.6 requires notice to the exporter without undue delay. The EU controller then has its own 72-hour clock to notify its supervisory authority under GDPR Article 33.${cite(4)} Indian processors should commit to a fixed number of hours in the main contract — commonly 24 to 48 — and separately track their own DPDP and CERT-In duties for any data of people in India.</p>`)}

<h3 id="scc-subprocessors">Clause 9: sub-processors</h3>
<p>Clause 9(a) offers two options. Under <strong>Option 1</strong> the importer needs the exporter's specific prior written authorisation for each sub-processor. Under <strong>Option 2</strong> the exporter gives a general written authorisation and the importer must inform the exporter of intended changes in advance, within an agreed period, so the exporter can object.${cite(6)} The importer must bind each sub-processor by a written contract that gives at least the same protection, and stays fully responsible to the exporter for the sub-processor's performance.</p>
${checklist([
  "Prefer Option 2 with a realistic notice period (for example 30 days) for service delivery at scale",
  "Keep Annex III current — it is the list the exporter relies on",
  "Flow down Clause 8 obligations, including breach notice timelines, to every sub-processor",
  "Give clients a self-service page or email list for sub-processor changes",
  "Check whether a new sub-processor is in a third country, which creates an onward transfer",
])}

<h3 id="scc-rights">Clauses 10 to 13: rights, redress, liability and supervision</h3>
${table(
  ["Clause", "Module 2 position", "Practical note for India"],
  [
    ["10 Data subject rights", "The importer notifies the exporter of any request it receives and does not respond itself unless authorised; it assists the exporter", "Route requests that arrive at Indian support desks to the client within a fixed time"],
    ["11 Redress", "The importer informs data subjects of a contact point for complaints; an optional clause allows an independent dispute resolution body", "Name a contact point in the Annex; keep a complaints log"],
    ["12 Liability", "Each party is liable to the other for damage it causes by breaching the Clauses; the importer is liable to data subjects for material or non-material damage it causes; liability to data subjects can be joint and several", "Commercial liability caps in the main contract cannot cut down data subjects' rights under the Clauses"],
    ["13 Supervision", "The importer submits to the jurisdiction of, and cooperates with, the competent EU supervisory authority named in Annex I.C", "An Indian company can be asked to answer an EU regulator's enquiry about the client's data"],
  ],
  "Clauses 10–13 in practice"
)}
<p class="lg-source-note">Clauses 2, 5 and 10–13 of the SCCs.${cite(6)}</p>

<h3 id="scc-17-18">Clauses 16 to 18: termination, governing law and forum</h3>
<p>Under Clause 16 the importer must inform the exporter promptly if it cannot comply with the Clauses; the exporter may suspend transfers, and in defined cases terminate the contract so far as it concerns processing under the Clauses. For Modules 2 and 3, Clause 17 offers a choice between the law of the EU Member State in which the exporter is established, if it allows for third-party beneficiary rights, or the law of another Member State that does so; Clause 18 requires disputes to be resolved by the courts of an EU Member State.${cite(6)} The main services agreement can still be governed by Indian law, but the Clauses themselves cannot.</p>

<h3 id="scc-annexes">Filling in the Annexes well</h3>
${table(
  ["Annex", "Common mistake", "Better practice"],
  [
    ["I.A Parties", "Only the group parent is named, though an Indian subsidiary processes the data", "Name the actual importing entity and its role"],
    ["I.B Description", "Generic text: \"customer data for services\"", "Categories of people, data fields, sensitive data, frequency, nature and purpose, retention, sub-processor transfers"],
    ["I.C Supervisory authority", "Left blank", "Identify the authority under Clause 13 based on the exporter's establishment"],
    ["II Technical and organisational measures", "A copy of a marketing security page", "Specific measures: encryption, key management, access control, logging, testing, incident response, deletion — the same ones you can evidence"],
    ["III Sub-processors", "Out of date within months", "Live list with name, location, service and data categories"],
  ],
  "Annex quality checklist"
)}
${callout("tip", "Reuse Annex II for India", `<p>The measures you list in Annex II overlap heavily with Rule 6 of the DPDP Rules — encryption or masking, access control, logging and monitoring, backups and a one-year retention of logs, and contractual safeguards for processors.${cite(2)} Maintain one control library and reference it from both.</p>`)}
`;
