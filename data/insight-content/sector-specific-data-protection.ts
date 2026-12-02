// data/insight-content/sector-specific-data-protection.ts
// Long-form guide: how sector rules sit alongside the DPDP Act in India.
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";
import { SECTOR_PART_2 } from "./sector-specific-data-protection-part2";
import { SECTOR_PART_3 } from "./sector-specific-data-protection-part3";
import { SECTOR_PART_4 } from "./sector-specific-data-protection-part4";
import { SECTOR_PART_5 } from "./sector-specific-data-protection-part5";
import { SECTOR_PART_6 } from "./sector-specific-data-protection-part6";
import { SECTOR_PART_7 } from "./sector-specific-data-protection-part7";
import { SECTOR_PART_8 } from "./sector-specific-data-protection-part8";
import { SECTOR_PART_9 } from "./sector-specific-data-protection-part9";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 RBI payment data FAQs · 4 RBI Digital Lending Directions
// · 5 CERT-In directions · 6 Dark patterns guidelines · 7 Cybersecurity 2026 India guide · 8 Localisation handbook
// · 9 E-commerce Rules · 10 IT Rules amendment 2022 · 11 TRAI 2025 · 12 Labour Codes · 13 Record retention laws
const sources = [
  SRC.dpdpAct,
  SRC.dpdpRules,
  SRC.rbiLocalisation,
  SRC.rbiDigitalLending,
  SRC.certIn,
  SRC.darkPatterns,
  SRC.cyberIndia2026,
  SRC.localisationHandbook,
  SRC.ecomRules,
  SRC.itRules2022,
  SRC.trai2025,
  SRC.labourCodes,
  SRC.recordRetention,
];

const faqs = [
  {
    q: "Does the DPDP Act replace RBI, health or e-commerce data rules?",
    a: "No. The DPDP Act applies alongside sector rules. Section 38 says it is in addition to other laws and prevails only where there is a conflict, and section 16(2) keeps stricter transfer and localisation rules in force.",
  },
  {
    q: "What data rules apply to digital lending apps in India?",
    a: "Under the RBI's Digital Lending Directions, 2025, data collection must be need-based and done with the borrower's prior and explicit consent with an audit trail, explicit consent is needed before sharing personal information with third parties, and data must be stored only on servers located in India. The DPDP Act applies on top.",
  },
  {
    q: "How fast must cyber incidents be reported in India?",
    a: "Under CERT-In's directions of 28 April 2022, specified cyber incidents must be reported to CERT-In within 6 hours of noticing them, and ICT logs kept for 180 days within India. A personal data breach must also be intimated to the Data Protection Board and affected people under the DPDP Act, and sector regulators have their own reporting rules.",
  },
  {
    q: "Are dark patterns illegal in India?",
    a: "Yes, for platforms, advertisers and sellers covered by the Consumer Protection Act. The Guidelines for Prevention and Regulation of Dark Patterns, 2023 specify 13 practices, including false urgency, basket sneaking, confirm shaming, forced action, subscription traps, drip pricing and disguised advertising.",
  },
  {
    q: "Do SEBI-regulated entities have their own incident reporting timelines?",
    a: "Yes. Under SEBI's Cybersecurity and Cyber Resilience Framework of August 2024, incidents covered by CERT-In's directions must be reported to SEBI and CERT-In within six hours and on SEBI's portal within 24 hours, with other incidents reported within 24 hours.",
  },
  {
    q: "Is there a separate health data law in India?",
    a: "No enacted one. Patient data is governed by the DPDP Act alongside professional confidentiality rules, the Mental Healthcare Act, 2017, telemedicine guidelines and the National Digital Health Ecosystem's policies. A proposed Digital Information Security in Healthcare Act was discussed but not enacted.",
  },
  {
    q: "Can a bank refuse an erasure request?",
    a: "Yes, where retention is required by law — for example, KYC and transaction records that anti-money-laundering rules require banks to keep for set periods. Section 12(3) of the DPDP Act allows refusal where retention is necessary for compliance with law.",
  },
  {
    q: "Does the DPDP Act cover telecom subscriber data?",
    a: "Yes. Telecom operators also follow licence conditions on subscriber information, the Telecommunications Act, 2023, the Telecom Cyber Security Rules, 2024 and TRAI's rules on commercial communications. All apply alongside the DPDP Act.",
  },
  {
    q: "Which platforms must erase data after three years of inactivity?",
    a: "Under Rule 8 and the Third Schedule, e-commerce entities and social media intermediaries with at least 2 crore registered users in India, and online gaming intermediaries with at least 50 lakh, must erase data of inactive users after three years for most purposes, with 48 hours' notice.",
  },
  {
    q: "Do insurers need to keep data in India?",
    a: "IRDAI's records regulations require policy and claims records to be held on systems located in India, and IRDAI's information and cyber security guidelines of 2023 add security, monitoring, logging and incident reporting requirements.",
  },
  {
    q: "Are hospitals exempt from parental consent for children?",
    a: "The Fourth Schedule exempts clinical establishments, mental health establishments and healthcare professionals from verifiable parental consent and the tracking ban when providing health services to a child, to the extent necessary to protect the child's health. Other duties still apply.",
  },
  {
    q: "Does the DPDP Act affect Account Aggregators?",
    a: "Account Aggregators already operate a consent-based, data-blind model under RBI directions. The DPDP Act adds general duties for the financial institutions that share and receive data, and its Consent Manager framework draws on a similar idea for all sectors.",
  },
  {
    q: "Do e-commerce companies have separate grievance rules?",
    a: "Yes. The Consumer Protection (E-Commerce) Rules, 2020 require a grievance officer who acknowledges complaints within 48 hours and redresses them within one month. DPDP grievances follow the Data Fiduciary's published period of up to 90 days.",
  },
  {
    q: "How should a regulated company handle conflicting deadlines?",
    a: "Build one incident runbook and one rights process that meet the shortest applicable deadline — for example CERT-In's 6 hours and a sector regulator's timeline for incidents, and the e-commerce rules' one month alongside the DPDP grievance period.",
  },
  {
    q: "Do labour laws affect employee data retention?",
    a: "Yes. Labour, tax and provident fund laws require employment records to be kept for set periods, which justifies retaining them despite DPDP erasure duties. The Labour Codes came into force on 21 November 2025, with rules being finalised.",
  },
  {
    q: "Do the dark patterns guidelines apply to consent screens?",
    a: "They apply to platforms and sellers in consumer journeys, which include consent and sign-up screens. A design that nags, hides the refusal option or forces data sharing can breach both the guidelines and the DPDP Act's consent standard.",
  },
  {
    q: "Does the DPDP Act have an exemption for journalism?",
    a: "No. Unlike earlier drafts and many foreign laws, the DPDP Act, 2023 has no specific journalistic exemption. Media organisations should take advice on editorial processing and document their reasoning; subscription and advertising data follow ordinary rules.",
  },
  {
    q: "Are clinical trials covered by the DPDP Act?",
    a: "Yes, alongside the New Drugs and Clinical Trials Rules, 2019. The research exemption in section 17(2)(b) applies only where data is not used for decisions specific to individuals and the Rule 16 standards are followed, which does not fit managing individual participants' care.",
  },
  {
    q: "Are housing societies Data Fiduciaries?",
    a: "Yes, for residents', staff and visitors' data they process digitally, such as through visitor management apps. The app provider is usually their processor. Keep visitor logs only as long as needed and limit access to residents' details.",
  },
  {
    q: "Can hotels keep copies of guests' ID cards?",
    a: "Only where the law or genuine security needs require, stored securely and retained for the legally required period. Foreign guest reporting to immigration authorities is a legal obligation; using guest data for marketing needs consent.",
  },
  {
    q: "What should breach notices say in different sectors?",
    a: "Rule 7 requires the breach, likely consequences, mitigation, safety steps and a contact. Safety steps differ: card blocking and OTP warnings for banking, fake recovery call warnings for lending, SIM swap alerts for telecom, password changes for e-commerce.",
  },
  {
    q: "Are CA and CS firms Data Fiduciaries?",
    a: "Often, for their own processing and for statutory work where they decide how to deliver it; sometimes they act as processors for clients. Either way, director and shareholder identity documents, payroll and KYC records need secure handling, clear roles in engagement letters and retention set by professional and statutory rules.",
  },
  {
    q: "Do law firms have to comply with the DPDP Act?",
    a: "Yes, for their own processing. Section 17(1)(a) exempts processing necessary to enforce legal rights or claims from most duties, but security safeguards and accountability still apply, and firm marketing and staff data follow ordinary rules.",
  },
  {
    q: "Does a manufacturer with no consumers need to worry about the DPDP Act?",
    a: "Yes. It processes employees', contract workers', visitors', dealers' staff and B2B contacts' data, plus CCTV and access control records. Employee data, plant security systems, dealer portals and B2B marketing are the usual priorities.",
  },
  {
    q: "Is fitness or wellness app data treated as sensitive?",
    a: "The DPDP Act has no sensitive category, so the same duties apply. But body, health, sleep and menstrual data raise security expectations and breach harm, so use it only for the service, keep marketing consent separate and review third-party SDKs.",
  },
  {
    q: "How can a company keep track of rules from many regulators?",
    a: "Keep one regulatory register: each rule, regulator, data affected, requirement, interaction with the DPDP Act, owner, evidence and review date. It turns a multi-regulator programme into one manageable list.",
  },
  {
    q: "Can one control framework serve both DPDP and financial regulators?",
    a: "Yes. Map each control — policy, encryption, access, logging, continuity, third-party risk, incident reporting, data location — to Rule 6 and the relevant RBI, SEBI or IRDAI framework. One control, tested once, can evidence several requirements.",
  },
  {
    q: "How should a hospital map patient data under the DPDP Act?",
    a: "Follow the patient journey: booking, registration, consultation, labs, billing and insurance, reminders, records retention and emergencies. For each stage, record the data, the lawful ground, the vendors involved and the retention rule.",
  },
  {
    q: "What data duties apply at each stage of an online purchase?",
    a: "Consent for non-essential trackers while browsing, a notice and no forced marketing consent at sign-up, processing for the order under section 7(a) with RBI-regulated payment partners at checkout, processor contracts with logistics, retention limits for support, consent per channel for marketing, and Rule 8 erasure for large platforms after inactivity.",
  },
  {
    q: "Does the DPDP Act apply to Indian BPOs processing foreign customers' data?",
    a: "Mostly not. Under section 17(1)(d), where a person in India processes personal data of Data Principals outside India under a contract with a person outside India, Chapter II applies only through section 8(1) and section 8(5) — responsibility for compliance and reasonable security safeguards. Rights under Chapter III and section 16 do not apply. The firm's own employees and any Indian customers' data remain fully covered.",
  },
  {
    q: "Can a government IT contractor reuse citizen data for its own products?",
    a: "No. The department is usually the Data Fiduciary and the contractor a Data Processor. The State's legitimate uses and exemptions cover the government's processing, not the contractor's own purposes.",
  },
];

const PART_1 = `
<p class="lg-lead">The Digital Personal Data Protection Act, 2023 is a horizontal law — it applies to every sector. But banks, insurers, brokers, hospitals, telecom operators, e-commerce platforms, schools and employers also answer to sector regulators whose rules on data storage, consent, security and incident reporting were written for their industries. This guide maps those layers sector by sector, shows where they agree and where they pull in different directions, and explains how to build one programme that satisfies the DPDP Act and your regulator.</p>

<nav class="lg-source-note" aria-label="In this guide"><strong>In this guide:</strong> how the layers fit · cross-sector rules · banking and NBFCs · digital lending · payments · credit information and Account Aggregators · securities markets · insurance · healthcare · telecom · e-commerce · online platforms and gaming · education · employment · government services · priorities by sector · pharma and clinical research · hospitality · housing societies · retail · logistics and mobility · media · NGOs · regulators and the Board · groups · breach wording by sector · board questions · myths · professional services · manufacturing and B2B · real estate · fitness and wellness · connected vehicles · utilities · one regulatory register · financial control map · patient journey map · e-commerce journey map · sector timeline · IT services and BPO · gig platforms · government contractors · notice language · May 2027 by sector · incident reporting matrix · retention conflicts · consent overlaps · regulator-by-regulator programme · worked examples · checklist · FAQs</nav>

<h2 id="how-layers-work">How the layers fit together</h2>
<p>The DPDP Act sets the baseline: notice, consent or a legitimate use, security safeguards, breach intimation, retention limits and rights.${cite(1)} Sector rules sit on top. Section 38(1) says the Act is in addition to, and not in derogation of, other laws; section 38(2) gives the DPDP Act priority only where there is a conflict; and section 16(2) preserves any law that provides a higher degree of protection or restriction on transfers.${cite(1)}</p>
${table(
  ["Situation", "What applies"],
  [
    ["Sector rule is stricter (for example, data must stay in India)", "Both — meet the stricter rule"],
    ["Sector rule requires retention the DPDP Act would otherwise end", "Retention is lawful — section 8(7) and 12(3) allow retention required by law"],
    ["Sector rule requires processing without consent (KYC, reporting)", "Section 7 legitimate uses cover compliance with law and orders"],
    ["Sector rule and DPDP Act genuinely conflict", "The DPDP Act prevails to the extent of the conflict (section 38(2))"],
    ["Sector rule is silent", "The DPDP Act alone"],
  ],
  "How DPDP and sector rules interact"
)}

<h2 id="cross-sector">Cross-sector rules that apply to almost everyone</h2>
<ul>
  <li><strong>CERT-In directions (28 April 2022):</strong> report specified cyber incidents within 6 hours of noticing them, synchronise system clocks, and keep ICT logs for 180 days within India.${cite(5)}</li>
  <li><strong>DPDP breach intimation:</strong> every personal data breach to the Data Protection Board and each affected person without delay, with a detailed report to the Board within 72 hours (Rule 7).${cite(2)}</li>
  <li><strong>DPDP log retention:</strong> processing logs and related data kept for at least one year (Rule 8(3)).${cite(2)}</li>
  <li><strong>Dark patterns guidelines (30 November 2023):</strong> 13 prohibited practices for platforms, advertisers and sellers.${cite(6)}</li>
  <li><strong>Company law and tax record-keeping:</strong> books of account and tax records kept for statutory periods.${cite(13)}</li>
</ul>
${callout("key", "One incident, several reports", "<p>A ransomware attack on a bank's customer database can trigger a 6-hour CERT-In report, a report to the RBI under its own requirements, and DPDP breach intimation to the Board and every affected customer. Build one incident runbook that covers every clock.</p>")}
`;

const body = PART_1 + SECTOR_PART_2 + SECTOR_PART_3 + SECTOR_PART_5 + SECTOR_PART_6 + SECTOR_PART_7 + SECTOR_PART_8 + SECTOR_PART_9 + SECTOR_PART_4;
const content = body + faqSection(faqs) + sourcesSection(sources);

export const sectorSpecific: InsightUpdate = {
  excerpt:
    "A complete map of sector rules alongside the DPDP Act: banking, digital lending, payments, credit information, securities (SEBI CSCRF), insurance (IRDAI), healthcare, telecom, e-commerce, platforms, education, employment and government — with incident reporting, retention and consent overlaps.",
  content,
  readTime: readTimeOf(content),
  updated: "2 Dec 2026",
  faqs,
  sources,
};
