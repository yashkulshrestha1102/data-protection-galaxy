// data/insight-content/cross-border-data-transfer.ts
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, checklist, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 RBI payment data FAQs · 4 GDPR · 5 EU adequacy list · 6 EU SCCs
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.rbiLocalisation, SRC.gdpr, SRC.euAdequacy, SRC.euScc];

const faqs = [
  {
    q: "Does India use adequacy decisions or standard contractual clauses for data transfers?",
    a: "No. The DPDP Act does not use an adequacy list or government-approved standard contractual clauses. Section 16 allows transfers by default and lets the Central Government restrict transfers to specific countries by notification. Contracts are still good practice because the Data Fiduciary stays responsible for its processors.",
  },
  {
    q: "Which countries are restricted for data transfers from India?",
    a: "Transfers are restricted only to countries the Central Government notifies under section 16. Check the latest notifications before relying on any destination; stricter sector rules, such as RBI payment-data storage, apply regardless.",
  },
  {
    q: "Can an Indian company store customer data on a cloud server outside India?",
    a: "Generally yes under the DPDP Act, unless the destination is restricted by notification, a sector rule requires local storage, or the company is a Significant Data Fiduciary and the Government has specified the data for localisation under Rule 13(4). The company must still apply security safeguards and have a contract with the cloud provider.",
  },
  {
    q: "Does the DPDP Act change how EU data can be sent to India?",
    a: "No. Data leaving the EU is governed by the GDPR. India has no EU adequacy decision, so EU exporters normally use Standard Contractual Clauses or Binding Corporate Rules with a transfer impact assessment.",
  },
];

const body = `
<p class="lg-lead">Cross-border data transfer is one of the most misunderstood parts of India's Digital Personal Data Protection Act, 2023 (DPDP Act). Many summaries describe Indian "adequacy decisions" or "government-approved contractual clauses" — but the Act does not use either. This article explains the model India actually chose, how it compares with the EU, China and Singapore, and what it means for common business set-ups.</p>

<h2 id="india-model">India's model: open by default, restricted by notification</h2>
<p>Section 16(1) of the DPDP Act lets the Central Government, by notification, <strong>restrict</strong> the transfer of personal data by a Data Fiduciary to any country or territory outside India.${cite(1)} Everything not restricted is allowed. Lawyers call this a <strong>negative-list</strong> or "blacklist" approach — the opposite of the EU's adequacy model.</p>
<ul>
  <li><strong>Stricter laws still apply.</strong> Section 16(2) preserves any other Indian law that gives a higher degree of protection or restriction on transfers.${cite(1)}</li>
  <li><strong>Rule 15</strong> makes transfers subject to any requirements the Government specifies, by general or special order, about making personal data available to a foreign State or an entity under its control.${cite(2)}</li>
  <li><strong>Rule 13(4)</strong> lets the Government require a Significant Data Fiduciary to keep specified personal data, and the traffic data about its flow, inside India, on a committee's recommendation.${cite(2)}</li>
</ul>
${callout(
  "warn",
  "Correcting a common myth",
  "<p>The DPDP Act does <strong>not</strong> create Indian adequacy decisions, Indian standard contractual clauses or binding corporate rules. Those mechanisms belong to the EU GDPR. Under Indian law, the questions are: is the destination restricted, does a sector rule require local storage, and have you kept your security and contractual duties?</p>"
)}

<h2 id="still-responsible">You stay responsible wherever the data goes</h2>
<p>Being allowed to transfer data does not move responsibility. The Data Fiduciary remains responsible for complying with the Act for any processing done on its behalf by a Data Processor (section 8(1)), may engage a processor only under a valid contract (section 8(2)), and must protect the data with reasonable security safeguards (section 8(5)).${cite(1)} An overseas cloud, CRM or support vendor is therefore a compliance risk you must manage through contracts, security reviews and breach-notice terms.</p>

<h2 id="sector-rules">Sector rules that override the default</h2>
<p>The best-known example is payments. The Reserve Bank of India requires the entire payment data of payment system operators to be stored only in India; data processed abroad must be deleted there and brought back within one business day or 24 hours, whichever is earlier.${cite(3)} Securities, insurance, telecom and government data also carry their own localisation or hosting rules. Our <a href="/resources/guides/cross-border-data-transfer">cross-border transfer guide</a> lists them and gives a step-by-step programme.</p>

<h2 id="comparison">How India compares with other regimes</h2>
${table(
  ["Regime", "Default position", "Main transfer tools"],
  [
    ["India — DPDP Act", "Transfers allowed unless the destination is restricted by notification", "None required by the Act; contracts and security duties under section 8; sector rules apply"],
    ["EU — GDPR", "Transfers restricted unless a safeguard applies", "Adequacy decisions, Standard Contractual Clauses, Binding Corporate Rules, limited derogations"],
    ["China — PIPL", "Transfers restricted unless a route applies", "Security assessment by the Cyberspace Administration, standard contract, or certification"],
    ["Singapore — PDPA", "Transfers allowed if the recipient gives comparable protection", "Contracts, binding corporate rules, certifications or consent"],
  ],
  "Cross-border transfer models compared"
)}
<p class="lg-source-note">EU position from GDPR Chapter V.${cite(4)} India has no EU adequacy decision.${cite(5)}</p>

<h2 id="scenarios">What this means in practice</h2>
<h3>A SaaS start-up hosting in Singapore or the US</h3>
<p>Allowed under the DPDP Act unless the country is restricted. Sign a processing agreement with the cloud provider, encrypt data, keep logs for at least one year, and make sure breach-notice terms let you report to the Board within 72 hours.</p>
<h3>An IT or BPO company receiving EU client data</h3>
<p>The EU exporter must use GDPR transfer tools — usually the 2021 Standard Contractual Clauses${cite(6)} — and a transfer impact assessment. Indian law adds a security duty: section 17(1)(d) exempts most DPDP obligations for processing non-residents' data under a foreign contract, but keeps sections 8(1) and 8(5).${cite(1)}</p>
<h3>A payments company</h3>
<p>RBI localisation applies on top of the DPDP Act. Overseas processing is possible only within the RBI's deletion and repatriation rules.${cite(3)}</p>
<h3>A possible Significant Data Fiduciary</h3>
<p>Plan for Rule 13(4): identify data sets that could be specified for localisation and estimate the cost of keeping them, and their traffic data, in India.</p>

<h2 id="checklist">Transfer checklist</h2>
${checklist([
  "Map every country, vendor and group entity that receives personal data",
  "Check each destination against current section 16 notifications and Rule 15 orders",
  "Apply sector localisation rules (RBI, SEBI, IRDAI, telecom, government)",
  "Sign processing contracts covering security, breach notice, erasure and audit",
  "Encrypt data in transit and at rest; keep logs for at least one year",
  "For EU data received, sign the right SCC module and support the exporter's transfer impact assessment",
  "Keep an exit plan if a destination is restricted",
])}
<p>Related reading: <a href="/cross-border">Cross-border transfers under section 16</a>, the <a href="/resources/case-studies/cross-border-compliance">cross-border case study</a> and <a href="/resources/guides/gdpr-essentials-indian-companies">GDPR essentials for Indian companies</a>.</p>
`;

const content = body + faqSection(faqs) + sourcesSection(sources);

export const crossBorderInsight: InsightUpdate = {
  excerpt:
    "How cross-border transfers really work under India's DPDP Act: the section 16 negative list, Rules 13(4) and 15, RBI localisation, how India compares with the GDPR, PIPL and Singapore, and practical scenarios.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
