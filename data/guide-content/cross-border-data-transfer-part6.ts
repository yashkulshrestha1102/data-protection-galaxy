// data/guide-content/cross-border-data-transfer-part6.ts
// Part 6: outbound contracts from India — a clause library mapped to DPDP provisions, and the extra terms RBI-regulated
// entities need for offshore outsourcing.
// Source numbers follow the main file (see part 2 header).
import { cite, callout, table, checklist } from "./html";

export const XBG_PART_6 = `
<h2 id="outbound-clauses">Outbound contracts: a clause library mapped to the DPDP Act</h2>
<p>The DPDP Act has no standard transfer clauses. What it does have is a set of duties that the Indian Data Fiduciary keeps wherever the data goes: it remains responsible for processing by or on its behalf by a Data Processor (section 8(1)), may engage a Data Processor only under a valid contract (section 8(2)), and must protect data with reasonable security safeguards (section 8(5)).${cite(1)} Rule 6 lists the minimum safeguards and expressly requires an appropriate provision in the contract with a Data Processor for taking reasonable security safeguards (Rule 6(1)(f)).${cite(2)} A good outbound contract is the way to carry those duties abroad.</p>
${table(
  ["Clause", "What it should say", "DPDP link"],
  [
    ["Scope and instructions", "The processor acts only on documented instructions, for the purposes and data categories listed in a schedule", "Section 8(2); purpose limitation under sections 4–7"],
    ["Security", `Specific measures: encryption, obfuscation, masking or virtual tokens; access control; logging, monitoring and review; backups and continuity; retention of logs for one year`, `Section 8(5); Rule 6(1)(a)–(f)${cite(2)}`],
    ["Breach notice", "Notice to the Data Fiduciary within a fixed number of hours, with the details the Data Fiduciary needs, and ongoing updates", `Section 8(6); Rule 7 — intimation to the Board without delay and a detailed report within 72 hours${cite(1, 2)}`],
    ["Rights support", "Help to locate, correct and erase data and to answer access requests within agreed times", "Sections 11–14; Rule 14"],
    ["Erasure", "Erase data when instructed, when consent is withdrawn or when the purpose ends, including backups on a defined schedule; certify erasure", "Sections 6(6) and 8(7)–(8); Rule 8"],
    ["Accuracy", "Apply corrections the Data Fiduciary passes on; flag data quality issues", "Section 8(3)"],
    ["Sub-processors", "Prior approval or notice and objection; written flow-down of equivalent terms; liability for sub-processors", "Sections 8(1)–(2)"],
    ["Location and transfer", "Approved processing locations; no relocation without consent; compliance with any section 16 notification or Rule 15 order", "Section 16; Rule 15"],
    ["Government requests", "Notice of foreign government requests where lawful; challenge overbroad requests; disclose the minimum", "Rule 15 (availability of data to foreign States)"],
    ["Audit and information", "Right to audit or receive independent audit reports; provide information the Board or a regulator may require", "Sections 8(1) and 36; sector rules"],
    ["Exit", "Return or migration assistance, then deletion, with timelines", "Business continuity; section 8(7)"],
  ],
  "Outbound clause library"
)}
${callout("key", "The contract does not move the liability", `<p>Penalties under the DPDP Act fall on the Data Fiduciary — for example, up to ₹250 crore for failing to take reasonable security safeguards to prevent a personal data breach.${cite(1)} A contract can give you indemnities and evidence, but the Board will still look to the Indian Data Fiduciary.</p>`)}

<h3 id="erasure-schedules">Matching erasure terms to the Third Schedule</h3>
<p>For the classes of Data Fiduciary listed in the Third Schedule of the DPDP Rules — large e-commerce entities, online gaming intermediaries and social media intermediaries above the stated user thresholds — personal data must be erased three years after the Data Principal last approached the Data Fiduciary or exercised rights, subject to exceptions, and the Data Principal must be informed at least 48 hours before erasure.${cite(2)} Overseas processors holding such data need contract terms that let the Data Fiduciary meet those timelines, including for backups.</p>

<h2 id="rbi-offshore">Extra terms for RBI-regulated entities</h2>
<p>Banks, NBFCs, payment system operators, credit information companies and other RBI-regulated entities must also follow the RBI's outsourcing rules. The Reserve Bank of India (Outsourcing of Information Technology Services) Directions, 2023 took effect on 1 October 2023 and included a chapter on cross-border outsourcing.${cite(11)} On 28 November 2025 the RBI issued consolidated, entity-wise "Managing Risks in Outsourcing" Directions; the version for All India Financial Institutions, for example, carries forward the IT outsourcing requirements, including agreement contents and offshore outsourcing terms.${cite(12)} Check the version that applies to your type of entity.</p>
${table(
  ["Requirement", "What it means for a foreign vendor contract"],
  [
    [`Minimum agreement contents`, `The agreement must cover listed items, including storage of data only in India where applicable under extant regulatory requirements, the right to audit the service provider and its subcontractors, prior approval or consent for subcontractors, and non-disclosure of retained information${cite(12)}`],
    [`Governing law`, `For offshore service providers, the governing law of the arrangement must be clearly specified${cite(12)}`],
    [`Regulator access`, `The entity and the RBI must be able to direct and conduct audits or inspections of the service provider${cite(12)}`],
    [`Records availability`, `Availability of records to the entity and the RBI must not be affected even if the service provider is liquidated${cite(12)}`],
    [`Country risk`, `The entity must monitor the host country's government policies and political, social, economic and legal conditions, with contingency and exit strategies${cite(12)}`],
    [`Cloud services`, `Risk frameworks must address multi-location storage or processing; contracts with cloud providers should be in jurisdictions that uphold enforceability of agreements${cite(12)}`],
  ],
  "RBI outsourcing terms that affect cross-border vendors"
)}
<p class="lg-source-note">Summarised from the RBI directions; the AIFI version is cited as an example of the November 2025 entity-wise directions.${cite(11, 12)} Payment system data separately requires storage only in India under the 2018 directive.${cite(3)}</p>
${checklist([
  "Confirm which RBI outsourcing directions apply to your entity type and whether the arrangement is material",
  "Insert RBI audit and inspection rights that reach subcontractors",
  "State the governing law and confirm enforceability in the vendor's jurisdiction",
  "Map where payment data is stored and processed; keep evidence of India storage",
  "Document country-risk monitoring and an exit plan for each offshore vendor",
  "Align DPDP clauses and RBI clauses so they do not contradict each other",
])}

<h3 id="other-sectors-contracts">Other sector regulators</h3>
<p>SEBI-regulated entities and insurers have their own outsourcing and data location rules, and telecom licensees follow licence conditions. The <a href="/insight/cross-border-data-transfer">cross-border insight</a> summarises the localisation requirements by sector; for contracts, the practical rule is the same: start from the sector regulator's mandatory terms, then add the DPDP clauses above.</p>
`;
