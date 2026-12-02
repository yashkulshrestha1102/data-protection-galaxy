// data/insight-content/cross-border-data-transfer.ts
// Long-form guide: cross-border transfers of personal data under the DPDP Act and Indian sector rules.
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";
import { XB_PART_2 } from "./cross-border-data-transfer-part2";
import { XB_PART_3 } from "./cross-border-data-transfer-part3";
import { XB_PART_4 } from "./cross-border-data-transfer-part4";
import { XB_PART_5 } from "./cross-border-data-transfer-part5";
import { XB_PART_6 } from "./cross-border-data-transfer-part6";
import { XB_PART_7 } from "./cross-border-data-transfer-part7";
import { XB_PART_8 } from "./cross-border-data-transfer-part8";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 RBI payment data FAQs · 4 GDPR · 5 EU adequacy list · 6 EU SCCs
// · 7 Status review Aug 2026 · 8 Localisation handbook · 9 MCA backup rule · 10 CERT-In directions
const sources = [
  SRC.dpdpAct,
  SRC.dpdpRules,
  SRC.rbiLocalisation,
  SRC.gdpr,
  SRC.euAdequacy,
  SRC.euScc,
  SRC.xborderStatus2026,
  SRC.localisationHandbook,
  SRC.mcaBackup2022,
  SRC.certIn,
];

const faqs = [
  {
    q: "Does India use adequacy decisions or standard contractual clauses for data transfers?",
    a: "No. The DPDP Act does not use an adequacy list or government-approved standard contractual clauses. Section 16 allows transfers by default and lets the Central Government restrict transfers to specific countries by notification. Contracts are still good practice because the Data Fiduciary stays responsible for its processors.",
  },
  {
    q: "Which countries are restricted for data transfers from India?",
    a: "None, as far as public reviews up to late 2026 show. Section 16 itself takes effect in May 2027. Check the latest notifications before relying on any destination; stricter sector rules, such as RBI payment-data storage, apply regardless.",
  },
  {
    q: "Can an Indian company store customer data on a cloud server outside India?",
    a: "Generally yes under the DPDP Act, unless the destination is restricted by notification, a sector rule requires local storage, or the company is a Significant Data Fiduciary and the Government has specified the data for localisation under Rule 13(4). The company must still apply security safeguards and have a contract with the cloud provider.",
  },
  {
    q: "Does the DPDP Act change how EU data can be sent to India?",
    a: "No. Data leaving the EU is governed by the GDPR. India has no EU adequacy decision, so EU exporters normally use Standard Contractual Clauses or Binding Corporate Rules with a transfer impact assessment.",
  },
  {
    q: "Is remote access from abroad a transfer?",
    a: "The DPDP Act does not define transfer, but making data available to someone outside India — including through remote access by support staff or engineers — is generally treated as a cross-border transfer in practice. Map remote access alongside storage locations.",
  },
  {
    q: "Do we need consent to transfer data abroad?",
    a: "Not as such. The DPDP Act does not make consent a condition of transfer. The processing itself needs consent or a legitimate use, and the notice should be accurate. Some sector rules and foreign laws have their own requirements.",
  },
  {
    q: "What does section 16(2) mean?",
    a: "It preserves any other Indian law that provides a higher degree of protection for, or restriction on, transfers of personal data outside India. So sector localisation rules — RBI, SEBI, IRDAI, telecom licences and company law backups — continue to apply.",
  },
  {
    q: "What is Rule 15?",
    a: "Rule 15 makes transfers of personal data outside India subject to any requirements the Central Government specifies, by general or special order, about making that personal data available to a foreign State or any person or entity under the control of or acting for a foreign State.",
  },
  {
    q: "Do RBI's payment data rules allow processing abroad?",
    a: "The RBI requires payment system data to be stored only in India. Its FAQs allow processing abroad if the data is deleted from foreign systems and brought back to India within one business day or 24 hours of payment processing, whichever is earlier.",
  },
  {
    q: "Must company accounts be kept in India?",
    a: "Under the Companies (Accounts) Rules, 2014 as amended in August 2022, backups of books of account kept in electronic mode, including those stored outside India, must be kept in servers physically located in India on a daily basis.",
  },
  {
    q: "Do CERT-In's directions require data in India?",
    a: "They require logs of ICT systems to be maintained securely for a rolling 180 days within Indian jurisdiction, and specified providers to maintain certain records. They do not require all personal data to be stored in India.",
  },
  {
    q: "Is India on any foreign government's restricted list?",
    a: "India does not have an EU adequacy decision, so EU and UK exporters need safeguards. India is not among the countries of concern under the US Department of Justice's 2025 bulk sensitive data rule. Check each foreign regime's current lists.",
  },
  {
    q: "What happens if a country we use is later restricted?",
    a: "Transfers to that country would have to stop for the Data Fiduciaries and data the notification covers. Keep an exit plan: know what data goes where, which vendors could move to other regions, and how long migration would take.",
  },
  {
    q: "Does section 17(1)(d) help Indian outsourcing companies?",
    a: "Yes. Most of the DPDP Act, including section 16, does not apply to personal data of people outside India processed in India under a contract with a person outside India. Accountability and security duties under sections 8(1) and 8(5) remain.",
  },
  {
    q: "Do group companies abroad count as recipients?",
    a: "Yes. Sharing with a parent or affiliate outside India is a transfer and, where the affiliate uses the data for its own purposes, sharing with another Data Fiduciary. Intra-group agreements and notices should cover it.",
  },
  {
    q: "Should the notice mention transfers abroad?",
    a: "The Rule 3 notice must give an itemised description of the data and purposes. Mentioning significant transfers, such as processing by overseas vendors or group companies, makes the notice fairer and helps answer section 11 requests about recipients.",
  },
  {
    q: "Did India ever require all data to be stored locally?",
    a: "Earlier drafts proposed it: the 2018 draft bill required a serving copy in India, and the 2019 Bill required sensitive data to continue to be stored in India. The 2022 draft used a positive list of permitted countries. The final DPDP Act, 2023 adopted a negative list instead.",
  },
  {
    q: "Can employees abroad access Indian customer data?",
    a: "Generally yes under the DPDP Act, but it is a transfer to manage. Limit access by role, use controlled environments, log access with location, cover it in agreements, and check whether your sector regulator restricts access to certain data from abroad.",
  },
  {
    q: "Can we use global AI tools with personal data?",
    a: "The DPDP Act does not prohibit it, but each tool is a processor relationship and a transfer. Use enterprise terms with no training on your data, redact personal data where possible, publish an approved-use policy and keep sector rules in mind.",
  },
  {
    q: "Must a breach at an overseas vendor be reported in India?",
    a: "Yes. If it affects personal data you are responsible for as Data Fiduciary, Rule 7 requires intimation to affected people and a detailed report to the Board within 72 hours, wherever the vendor is located.",
  },
  {
    q: "Do government contracts require data in India?",
    a: "Government departments typically use MeitY-empanelled cloud providers and require data to be hosted in India under their own policies and contracts, in addition to the DPDP Act.",
  },
  {
    q: "Do RBI outsourcing rules affect cross-border cloud use?",
    a: "Yes. RBI-regulated entities following the RBI's rules on outsourcing of IT services must secure regulator access and audit rights, consider the legal environment of offshore locations and plan for continuity, in addition to payment data and digital lending storage rules.",
  },
  {
    q: "What should a data location clause say?",
    a: "Name the permitted storage and access locations, prohibit changes without approval, require compliance with any section 16 restriction, Rule 15 order and notified sector requirement, and commit both parties to cooperate on migration if a location becomes restricted.",
  },
  {
    q: "Do Indian businesses need a transfer impact assessment?",
    a: "Indian law does not require one. A short internal assessment for significant flows — data, sector rules, destination, foreign access risk, safeguards and approval — is still good practice and evidence of care.",
  },
  {
    q: "What should small businesses do about transfers?",
    a: "List their tools and where they store data, leave payment data with RBI-regulated partners, keep accounting backups on Indian servers, prefer Indian regions, use business terms that limit vendor use of data, and write it all down.",
  },
  {
    q: "What is the difference between data residency and data localisation?",
    a: "Residency is usually a choice or contractual promise to store data in a country; localisation is a legal requirement. In India, localisation comes from sector rules and possibly Rule 13(4) for SDFs, while the DPDP Act itself uses a negative list for transfers.",
  },
  {
    q: "Does encryption remove the need to follow localisation rules?",
    a: "No. Encryption reduces risk and supports Rule 6 safeguards, especially when you control the keys, but encrypted data stored abroad is still stored abroad for the purposes of sector localisation rules.",
  },
  {
    q: "How does the DPDP Act apply to a global capability centre in India?",
    a: "For non-residents' data processed for a foreign group company under contract, section 17(1)(d) leaves only sections 8(1) and 8(5). For data of the group's Indian entities, or of people in India, the full Act applies and the Indian entity is the Data Fiduciary.",
  },
  {
    q: "Will Indian banks ask SaaS vendors to host in India?",
    a: "Increasingly, yes — driven by RBI outsourcing expectations, payment and digital lending storage rules, and DPDP readiness. Vendors serving banks commonly offer Indian regions and restrict offshore access to customer data.",
  },
  {
    q: "What should we tell customers who ask where their data is stored?",
    a: "Name the regions used for primary storage, backups and disaster recovery, explain any offshore access and its controls, say whether an India-only option exists, and describe your exit plan and policy on foreign government requests.",
  },
  {
    q: "What should be ready for cross-border compliance by May 2027?",
    a: "A complete transfer register, sector localisation rules met, contracts with location terms, notices that mention significant processing abroad, an access request process that can name overseas recipients, monitoring of notifications, and exit plans for key flows.",
  },
  {
    q: "Do we need to tell the Data Protection Board about our transfers?",
    a: "No. The DPDP Act has no registration or approval process for transfers. You must comply with any restriction or order and keep records so that you can show compliance if the Board inquires.",
  },
  {
    q: "Can data about Indian customers be processed by a vendor in a country with weak privacy laws?",
    a: "The DPDP Act does not assess foreign laws unless a country is restricted under section 16. But you remain responsible for the processing, so contract terms, encryption, minimisation and due diligence matter more where foreign protections are weaker.",
  },
  {
    q: "Does a transfer need a separate lawful ground?",
    a: "Not under the DPDP Act. The processing must have a lawful ground — consent or a legitimate use — and transferring data to a processor for that purpose is part of the processing. Sharing with a separate Data Fiduciary abroad for its own purposes needs its own basis, usually consent.",
  },
  {
    q: "Are backups abroad a transfer?",
    a: "Yes. Backups and disaster recovery copies outside India are stored abroad and should be in your transfer register. Company law also requires daily backups of electronic books of account on servers in India.",
  },
  {
    q: "Where can I read section 16 itself?",
    a: "Our section 16 page sets out the provision with plain-language notes, and the cross-border page explains how it works with Rule 15 and sector rules.",
  },
  {
    q: "How quickly would we need to act if a country is restricted?",
    a: "From the notification's effective date, subject to any transition period it sets. Businesses with a current transfer register and tested exit plans can usually migrate in weeks; without them, it can take months.",
  },
  {
    q: "Does the DPDP Act stop foreign companies from collecting data from Indians directly?",
    a: "No. A foreign company offering goods or services to people in India is itself a Data Fiduciary under section 3(b) for that processing, and must comply with the Act. Section 16 concerns transfers by Data Fiduciaries to other countries; it does not ban foreign companies from serving Indian users.",
  },
  {
    q: "Should we move everything to Indian cloud regions now?",
    a: "Not necessarily. The DPDP Act does not require it. Move data that sector rules require in India, consider Indian regions for sensitive and high-volume customer data, and keep a clear reason and exit plan for anything that stays abroad.",
  },
];

const PART_1 = `
<p class="lg-lead">Cross-border data transfer is one of the most misunderstood parts of India's Digital Personal Data Protection Act, 2023. Many summaries describe Indian "adequacy decisions" or "government-approved contractual clauses" — but the Act uses neither. This guide explains the model India actually chose, the sector rules that override it, how India compares with the EU, UK, China, Singapore and the US, how data comes into India from abroad, and how to build a practical transfer programme.</p>

<nav class="lg-source-note" aria-label="In this guide"><strong>In this guide:</strong> India's model · section 16 explained · Rule 15 · Rule 13(4) · current status · what counts as a transfer · you stay responsible · sector localisation rules · company law backups · CERT-In logs · how the rule evolved · transfers and other duties · remote teams · global SaaS and AI tools · overseas vendor due diligence · government data · comparison with other regimes · data coming into India · transfer impact assessments about India · governance · monitoring · myths · common mistakes · timeline · if a country is restricted · sector notes · sample location clause · internal transfer assessment · small businesses · board questions · residency vs localisation · key management · SaaS for banks · a global capability centre · answering customer questions · getting ready for May 2027 · mapping transfers · transfer register · contract terms · technical measures · cloud region strategy · group companies · exit planning · scenarios · worked example · checklist · FAQs</nav>

<h2 id="india-model">India's model: open by default, restricted by notification</h2>
<p>Section 16(1) of the DPDP Act lets the Central Government, by notification, <strong>restrict</strong> the transfer of personal data by a Data Fiduciary for processing to any country or territory outside India.${cite(1)} Everything not restricted is allowed. This is often called a <strong>negative-list</strong> approach — the opposite of the EU's adequacy model.</p>
${table(
  ["Provision", "What it does"],
  [
    ["Section 16(1)", "The Government may restrict transfers to notified countries or territories"],
    ["Section 16(2)", "Other Indian laws giving a higher degree of protection or restriction on transfers continue to apply"],
    ["Rule 15", "Transfers are subject to any requirements the Government specifies, by general or special order, about making personal data available to a foreign State or entities it controls"],
    ["Rule 13(4)", "Significant Data Fiduciaries must keep personal data specified by the Government on a committee's recommendation, and its traffic data, in India"],
    ["Section 17(1)(d)", "Section 16 does not apply to non-residents' data processed in India under a contract with a person outside India"],
  ],
  "The transfer framework"
)}
<p class="lg-source-note">Sections 16 and 17 of the DPDP Act; Rules 13 and 15 of the DPDP Rules.${cite(1, 2)}</p>
${callout("warn", "Correcting a common myth", "<p>The DPDP Act does <strong>not</strong> create Indian adequacy decisions, Indian standard contractual clauses or binding corporate rules. Those mechanisms belong to the EU GDPR. Under Indian law, the questions are: is the destination restricted, does a sector rule require local storage, does any Rule 15 order or Rule 13(4) specification apply, and have you kept your security and contractual duties?</p>")}

<h2 id="status">Current status</h2>
<p>Section 16 and Rule 15 are in the phase that takes effect in May 2027.${cite(2)} Public reviews up to late 2026 found no country restricted under section 16, no Rule 15 order and no data specified under Rule 13(4).${cite(7)} The framework is therefore open today, but notifications could follow once the provisions are in force. Sector rules already apply.</p>

<h2 id="what-is-transfer">What counts as a transfer?</h2>
<p>The Act does not define "transfer". Processing under section 2(x) includes storage, retrieval, use, sharing and disclosure by transmission or otherwise making available.${cite(1)} In practice, treat these as transfers outside India:</p>
<ul>
  <li>storing data in a cloud region or data centre outside India;</li>
  <li>sending data to a vendor, group company or partner abroad;</li>
  <li>remote access to data in India by staff or vendors located outside India;</li>
  <li>backups or disaster recovery copies outside India;</li>
  <li>support tools, analytics and AI services that process data abroad.</li>
</ul>

<h2 id="still-responsible">You stay responsible wherever the data goes</h2>
<p>Being allowed to transfer data does not move responsibility. The Data Fiduciary remains responsible for processing by its processors (section 8(1)), may engage a processor only under a valid contract (section 8(2)), and must protect the data with reasonable security safeguards (section 8(5)).${cite(1)} An overseas cloud, CRM or support vendor is a compliance risk to manage through contracts, security reviews and breach-notice terms — see the <a href="/insight/data-processing-agreement-dpdp">DPA guide</a>.</p>
`;

const body = PART_1 + XB_PART_2 + XB_PART_5 + XB_PART_3 + XB_PART_6 + XB_PART_7 + XB_PART_8 + XB_PART_4;
const content = body + faqSection(faqs) + sourcesSection(sources);

export const crossBorderInsight: InsightUpdate = {
  excerpt:
    "A complete guide to cross-border data transfers under India's DPDP Act: the section 16 negative list, Rules 13(4) and 15, current status, sector localisation rules (RBI, SEBI, IRDAI, telecom, company law), comparisons with the GDPR, PIPL and others, data coming into India, and a practical transfer programme.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
