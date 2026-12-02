// data/insight-content/cross-border-data-transfer-part4.ts
// Part 4: the transfer programme — mapping, register, contracts, technical measures, cloud regions, group companies,
// exit planning, scenarios, worked example, checklist, takeaways.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 RBI · 4 GDPR · 5 EU adequacy · 6 EU SCCs · 7 status · 8 handbook · 9 MCA · 10 CERT-In).
import { cite, callout, table, checklist, steps } from "../guide-content/html";

export const XB_PART_4 = `
<h2 id="programme">Building a transfer programme</h2>
${steps([
  { title: "Map the flows", body: "From your data inventory, list every place personal data is stored, processed or accessed outside India: vendors, cloud regions, group companies, remote staff, backups." },
  { title: "Classify the data", body: "Flag data covered by sector rules (payments, lending, insurance, securities, telecom, accounts) and data that could be specified for SDFs." },
  { title: "Check each destination", body: "Against section 16 notifications, Rule 15 orders and sector rules. Today, sector rules are the main constraint." },
  { title: "Paper the relationships", body: "Data processing agreements with vendors; intra-group agreements; data sharing agreements with partners." },
  { title: "Apply technical measures", body: "Encryption, key management, access controls, logging, minimisation of what leaves India." },
  { title: "Record and monitor", body: "Keep a transfer register; watch for notifications; review annually and on every new vendor or region." },
  { title: "Plan the exit", body: "Know how you would move each flow back to India or to another country if required." },
])}

<h2 id="register">A transfer register</h2>
${table(
  ["Field", "Example"],
  [
    ["Data and Data Principals", "Customer support tickets — customers"],
    ["Recipient and role", "[Helpdesk vendor] — Data Processor"],
    ["Destination countries", "United States (storage); Philippines (support access)"],
    ["Purpose", "Customer support"],
    ["Sector rules", "None"],
    ["Contract", "DPA signed 2027-03-01; sub-processors listed"],
    ["Technical measures", "Encryption at rest; SSO; masking of payment fields"],
    ["Exit option", "Vendor offers an India region; migration estimated at 6 weeks"],
    ["Review date", "2028-03"],
  ],
  "Transfer register entry"
)}

<h2 id="contracts">Contract terms for transfers</h2>
<p>Section 8(2) requires a valid contract with every processor.${cite(1)} For overseas recipients, add:</p>
${checklist([
  "Named countries of storage and access; no change without approval",
  "Compliance with any section 16 restriction, Rule 15 order or sector rule",
  "Notice of foreign government requests, where lawful, and disclosure of the minimum",
  "Security safeguards meeting Rule 6 and breach notice in hours",
  "Return or deletion of data at the end, including copies abroad",
  "Cooperation with migration if a destination becomes restricted",
])}

<h2 id="technical">Technical measures</h2>
${table(
  ["Measure", "Why it helps"],
  [
    ["Encryption at rest and in transit", "Protects data wherever it is stored"],
    ["Keys held in India or by you", "Limits what a foreign provider or authority can read"],
    ["Pseudonymisation before transfer", "Sends less identifiable data abroad"],
    ["Minimisation", "Transfers only the fields the foreign process needs"],
    ["Access controls and logging", "Shows who accessed data from where"],
    ["Regional configuration", "Keeps primary storage and backups in chosen regions"],
  ],
  "Technical measures for transfers"
)}

<h2 id="cloud">Cloud region strategy</h2>
<p>Most major cloud providers operate Indian regions. A sensible default for Indian businesses is primary storage in India, with clear reasons for anything elsewhere. That keeps sector rules simple, prepares for any Rule 13(4) specification, and reduces exposure if section 16 restrictions are notified. Global tools without Indian hosting — some analytics, support and AI services — can still be used where the law allows, with minimisation and contracts.</p>

<h2 id="group">Group companies</h2>
<p>Multinational groups often centralise HR, finance, IT and customer data at a parent or regional hub. Under the DPDP Act, each Indian entity remains responsible for its processing. Put intra-group data processing or sharing agreements in place, describe group sharing in notices, and remember that the Indian entity must be able to answer access requests about recipients under section 11(1)(b).${cite(1)}</p>

<h2 id="exit">Exit planning</h2>
${checklist([
  "For each foreign flow, an alternative: Indian region, another country or a process change",
  "Estimated time and cost of migration",
  "Vendor commitments to support migration",
  "A trigger: who decides and how quickly once a notification appears",
])}

<h2 id="scenarios">Scenarios</h2>
<h3>A SaaS start-up hosting in Singapore or the US</h3>
<p>Allowed under the DPDP Act unless the country is restricted. Sign a processing agreement with the cloud provider, encrypt data, keep logs for at least one year and keep CERT-In logs in India, and make sure breach-notice terms let you report to the Board within 72 hours.${cite(2, 10)}</p>
<h3>An IT or BPO company receiving EU client data</h3>
<p>The EU exporter uses GDPR transfer tools — usually the 2021 SCCs — and a transfer impact assessment.${cite(6)} Indian law adds security and accountability under section 17(1)(d).${cite(1)}</p>
<h3>A payments company</h3>
<p>RBI storage rules apply on top of the DPDP Act. Overseas processing is possible only within the RBI's deletion and repatriation rules.${cite(3)}</p>
<h3>A multinational group with HQ abroad</h3>
<p>Indian subsidiaries share employee and customer data with the parent. Intra-group agreements, notices that mention group sharing, Indian backups of accounts, and a record of what flows where.${cite(9)}</p>
<h3>A hospital using a foreign AI tool</h3>
<p>Health data sent to an overseas AI service is a transfer and processing by a processor. Minimise and pseudonymise, contract for no training on patient data, and prepare for health data being specified if the hospital becomes an SDF.</p>
<h3>A possible Significant Data Fiduciary</h3>
<p>Plan for Rule 13(4): identify data sets that could be specified and estimate the cost of keeping them, and their traffic data, in India.${cite(2)}</p>

<h2 id="worked-example">Worked example: a mid-sized insurer</h2>
${table(
  ["Flow", "Finding", "Action"],
  [
    ["Policy administration system", "Hosted in India", "No change; recorded"],
    ["Claims analytics vendor", "Processed claims data in a foreign region", "Moved to an Indian region to meet IRDAI records rules; analytics on pseudonymised data"],
    ["Customer support tool", "US-hosted; tickets included policy numbers and health details", "Masking of health fields; DPA with location terms"],
    ["Group reinsurance reporting", "Data sent to a foreign parent", "Intra-group agreement; aggregated reporting where possible"],
    ["Accounting ERP", "Foreign-hosted", "Daily backup to Indian servers under company law"],
  ],
  "Illustrative findings"
)}
<p class="lg-source-note">An illustrative composite, not a specific company. IRDAI records requirement summarised from a localisation handbook.${cite(8)}</p>

<h2 id="checklist">Transfer checklist</h2>
${checklist([
  "Map every country, vendor, group entity and remote access point that receives personal data",
  "Check each destination against current section 16 notifications and Rule 15 orders",
  "Apply sector localisation rules (RBI, SEBI, IRDAI, telecom, company law, CERT-In)",
  "Sign processing contracts covering location, security, breach notice, erasure and government requests",
  "Encrypt data in transit and at rest; keep logs for at least one year",
  "For EU data received, sign the right SCC module and support the exporter's transfer impact assessment",
  "Keep a transfer register and an exit plan",
])}

<h2 id="takeaways">Key takeaways</h2>
<ul>
  <li>India's DPDP Act allows transfers unless a country is restricted by notification; no restrictions had been notified in reviews up to late 2026.</li>
  <li>Sector rules — RBI, SEBI, IRDAI, telecom, company law and CERT-In — continue to require local storage for specific data.</li>
  <li>Rule 15 and Rule 13(4) give the Government further tools on foreign State access and SDF data.</li>
  <li>Responsibility stays with the Data Fiduciary wherever data goes: contracts, security and records matter.</li>
  <li>Data coming into India follows the sender's law; India has no EU adequacy decision.</li>
</ul>
<p>Related reading: <a href="/cross-border">Cross-border transfers under section 16</a>, the <a href="/resources/guides/cross-border-data-transfer">cross-border transfer guide</a>, the <a href="/resources/case-studies/cross-border-compliance">cross-border case study</a> and <a href="/resources/guides/gdpr-essentials-indian-companies">GDPR essentials for Indian companies</a>.</p>
`;
