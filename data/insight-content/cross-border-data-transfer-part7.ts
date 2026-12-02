// data/insight-content/cross-border-data-transfer-part7.ts
// Part 7: sector notes, a sample location clause, an internal transfer risk assessment, small-business steps,
// board questions.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 RBI · 4 GDPR · 5 EU adequacy · 6 EU SCCs · 7 status · 8 handbook · 9 MCA · 10 CERT-In).
import { cite, callout, table, checklist, steps } from "../guide-content/html";

export const XB_PART_7 = `
<h2 id="sector-notes">Sector notes</h2>
<h3 id="sn-banking">Banks and NBFCs</h3>
<p>Beyond payment data storage, RBI-regulated entities follow the RBI's rules on outsourcing of IT services, which expect regulator access and audit rights over service providers, attention to the legal environment of offshore locations, and business continuity planning. A cross-border cloud or support arrangement therefore needs both a DPDP-compliant contract and the RBI's outsourcing terms. Payment data and digital lending data have specific India-storage requirements.${cite(3, 8)}</p>
<h3 id="sn-securities">Brokers, depositories and other SEBI-regulated entities</h3>
<p>SEBI's cloud framework requires data of regulated entities on the cloud to be stored within India's legal boundaries, with limited flexibility for entities with foreign parents to keep a copy abroad if the original is readily accessible in India.${cite(8)} Many securities firms therefore keep primary data in Indian regions and restrict offshore access.</p>
<h3 id="sn-insurance">Insurers</h3>
<p>IRDAI's records regulations require policy and claims records to be held on systems located in India.${cite(8)} Analytics, reinsurance reporting and group functions abroad need designs that keep the records themselves in India.</p>
<h3 id="sn-telecom">Telecom operators</h3>
<p>Licence conditions restrict transferring subscriber accounting and user information outside India, with roaming-related exceptions. Customer service, billing and analytics designs follow those conditions in addition to the DPDP Act.</p>
<h3 id="sn-health">Healthcare</h3>
<p>There is no general health data localisation law, but health data is a likely candidate for heightened care: specification under Rule 13(4) for any health SDF, contractual requirements from hospitals and insurers, and strong security expectations. Keep primary health records in India where practical.${cite(2)}</p>
<h3 id="sn-ecommerce">E-commerce and consumer apps</h3>
<p>Mostly governed by the open default, but payment data follows RBI rules through payment partners, and large platforms should consider SDF exposure. Marketing and analytics tools abroad need consent and minimisation.</p>

<h2 id="sample-clause">A sample data location clause</h2>
<blockquote><p><strong>Data location.</strong> The Provider shall store Customer Personal Data only in the locations set out in Annex 1 and shall not transfer it to, or permit access to it from, any other country or territory without the Customer's prior written consent. The Provider shall comply with any restriction on transfer notified under section 16 of the Digital Personal Data Protection Act, 2023, any order under Rule 15 of the Digital Personal Data Protection Rules, 2025, and any data localisation requirement applicable to the Customer and notified to the Provider in writing. If a restriction affects any location in Annex 1, the parties shall cooperate in good faith to migrate the affected data within the period required by law, and the Provider shall bear its own costs of compliance.</p></blockquote>
<p class="lg-source-note">Illustrative wording only — adapt with your lawyers. Provisions referred to: section 16 and Rule 15.${cite(1, 2)}</p>

<h2 id="internal-assessment">An internal transfer risk assessment</h2>
<p>Indian law does not require a transfer impact assessment, but a short internal assessment for significant flows helps you decide and evidences care.</p>
${table(
  ["Question", "Why it matters"],
  [
    ["What data, about whom, and how much?", "Sensitivity and volume drive risk"],
    ["Is any sector localisation rule engaged?", "May prohibit the flow outright"],
    ["Which country, and is it restricted or likely to be?", "Section 16 and exit planning"],
    ["Who could compel disclosure there?", "Rule 15 and foreign State access risk"],
    ["What safeguards apply — contract, encryption, keys, minimisation?", "Reduces risk to Data Principals"],
    ["Could the purpose be met with less data or in India?", "Minimisation and resilience"],
    ["Who approved the flow and when is it reviewed?", "Accountability"],
  ],
  "Internal transfer assessment"
)}

<h2 id="small-business">Small businesses: transfers in five steps</h2>
${steps([
  { title: "List your tools", body: "Email, cloud storage, CRM, accounting, payments, support and AI tools — and where each stores data." },
  { title: "Check the special cases", body: "Payment data stays with your RBI-regulated payment partner; accounting backups must be on Indian servers under company law." },
  { title: "Prefer Indian regions", body: "Choose India where a tool offers it, especially for customer data." },
  { title: "Read the terms", body: "Use business plans with data processing terms; switch off settings that let vendors use your data for their own purposes." },
  { title: "Write it down", body: "A one-page list of tools, locations and contracts is enough to start, and answers customer and auditor questions." },
])}
${callout("info", "Small does not mean exempt", `<p>The DPDP Act has no size threshold. But for most small businesses, transfers are a matter of choosing tools sensibly and keeping records, not of complex legal mechanisms.${cite(1)}</p>`)}

<h2 id="board-questions">Questions for the board</h2>
${checklist([
  "Do we know where our personal data is stored and accessed outside India?",
  "Are we meeting every sector localisation rule that applies to us?",
  "Could we move critical flows within months if a country were restricted?",
  "Are we likely to be a Significant Data Fiduciary, and what data might be specified?",
  "Who monitors notifications and orders, and how quickly do we respond?",
])}
`;
