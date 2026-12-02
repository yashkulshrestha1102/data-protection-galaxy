// data/insight-content/cross-border-data-transfer-part2.ts
// Part 2: sector localisation rules, company law backups, CERT-In logs, Rule 15 and Rule 13(4) in more detail.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 RBI · 4 GDPR · 5 EU adequacy · 6 EU SCCs · 7 status · 8 handbook · 9 MCA · 10 CERT-In).
import { cite, callout, table, checklist } from "../guide-content/html";

export const XB_PART_2 = `
<h2 id="sector-rules">Sector rules that override the default</h2>
<p>Section 16(2) preserves Indian laws that give a higher degree of protection or restriction on transfers.${cite(1)} For many businesses, these sector rules matter more than section 16 itself.</p>
${table(
  ["Sector", "Rule", "What it requires"],
  [
    ["Payment systems", "RBI directive on storage of payment system data (6 April 2018) and FAQs", "Entire payment data stored only in India; data processed abroad deleted there and brought back within one business day or 24 hours, whichever is earlier"],
    ["Digital lending", "RBI digital lending rules", "Data collected by regulated lenders and their lending service providers stored on servers located in India"],
    ["Securities market", "SEBI framework for adoption of cloud services", "Data of regulated entities on the cloud stored within India's legal boundaries; entities with foreign parents may keep a copy abroad if the original is readily accessible in India"],
    ["Insurance", "IRDAI (Maintenance of Insurance Records) Regulations, 2015", "Policy and claim records held on systems located in India"],
    ["Telecom", "Unified Licence conditions", "Restrictions on transferring subscriber accounting and user information outside India, with roaming-related exceptions"],
    ["All companies", "Companies (Accounts) Rules, 2014, amended August 2022", "Daily backups of electronic books of account kept in servers physically located in India"],
    ["All service providers in scope", "CERT-In directions, 28 April 2022", "ICT logs maintained for a rolling 180 days within Indian jurisdiction"],
  ],
  "Indian localisation rules that apply alongside the DPDP Act"
)}
<p class="lg-source-note">Summarised from the RBI's payment data FAQs, a localisation handbook, the August 2022 company law amendment and CERT-In's directions.${cite(3, 8, 9, 10)} Check each regulator's current text before relying on it.</p>
${callout("key", "Sector first, then DPDP", "<p>For a bank, payment firm, insurer, broker or telecom operator, start the transfer analysis with the sector regulator's rules. The DPDP Act's open default does not override them.</p>")}

<h3 id="rbi-payments">RBI payment data in detail</h3>
<p>The RBI's 2018 directive requires all system providers to ensure that the entire data relating to payment systems operated by them is stored in a system only in India. The data covers the full end-to-end transaction details and information collected, carried or processed as part of the payment message or instruction. For the foreign leg of a cross-border transaction, a copy may also be stored abroad. Processing abroad is allowed if the data is deleted from foreign systems and brought back to India within one business day or 24 hours from payment processing, whichever is earlier.${cite(3)}</p>
${checklist([
  "Identify every system that stores or processes payment data, including fraud and analytics tools",
  "Confirm primary storage in India",
  "For any foreign processing, evidence deletion abroad within the RBI timeline",
  "Flow the requirement down to payment aggregators, gateways and technology vendors",
])}

<h3 id="company-law">Company law: daily backups in India</h3>
<p>Every company must keep books of account and financial records. The Companies (Accounts) Fourth Amendment Rules, 2022, notified on 5 August 2022, require backups of books kept in electronic mode — including those stored at a place outside India — to be kept in servers physically located in India on a daily basis.${cite(9)} Businesses using overseas accounting or ERP systems need an Indian backup, whatever the DPDP Act allows.</p>

<h3 id="cert-in-logs">CERT-In: logs in India</h3>
<p>CERT-In's directions under section 70B of the IT Act require service providers, intermediaries, data centres, body corporates and government organisations to maintain logs of all their ICT systems securely for a rolling period of 180 days within Indian jurisdiction, and to report specified incidents within 6 hours.${cite(10)} Logging tools hosted abroad need an Indian copy or configuration that meets this.</p>

<h2 id="rule-15">Rule 15 in more detail</h2>
<p>Rule 15 provides that any personal data processed by a Data Fiduciary may be transferred outside India subject to the Data Fiduciary meeting any requirements the Central Government may specify, by general or special order, in respect of making such personal data available to any foreign State, or to any person or entity under the control of or any agency of such a State.${cite(2)} It addresses the risk of foreign government access rather than the destination as such. No order had been made public in reviews up to late 2026.${cite(7)} Prepare by knowing which vendors could be compelled by foreign governments to disclose data, and how your contracts handle such requests.</p>

<h2 id="rule-13-4">Rule 13(4) for Significant Data Fiduciaries</h2>
<p>Only Significant Data Fiduciaries are affected, and only for personal data the Government specifies on a committee's recommendation. That data, and the traffic data pertaining to its flow, must not be transferred outside India.${cite(2)} See <a href="/insight/significant-data-fiduciary-readiness">SDF readiness</a> for preparation.</p>
`;
