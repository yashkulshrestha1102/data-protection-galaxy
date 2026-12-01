// data/dpdp-law/sections-11-17.ts
// Chapter III (Rights and Duties of Data Principal) and Chapter IV (Special Provisions).
import type { ActSection } from "./types";
import { callout, table } from "../guide-content/html";

export const SECTIONS_11_17: ActSection[] = [
  {
    n: 11,
    chapter: 3,
    heading: "Right to access information about personal data",
    phase: "may2027",
    summary:
      "Section 11 gives Data Principals the right to a summary of their personal data, the processing done, and who it was shared with, on request.",
    text: [
      "(1) A Data Principal may obtain, from the Data Fiduciary to which she gave consent (including consent deemed under section 7(a)), on a request made in the prescribed manner: (a) a summary of the personal data being processed and the processing activities; (b) the identities of all other Data Fiduciaries and Data Processors with whom the data has been shared, with a description of the data shared; and (c) any other prescribed information.",
      "(2) Clauses (b) and (c) do not apply to sharing with another Data Fiduciary authorised by law to obtain the data, on a written request for preventing, detecting or investigating offences or cyber incidents, or for prosecuting or punishing offences.",
    ],
    meaning: `
<p>The right of access lets a person see what a company holds about them and where it has gone. Three points define its reach:</p>
<ul>
  <li><strong>Who must answer:</strong> the Data Fiduciary that the person gave consent to, or gave data to voluntarily under section 7(a). Data processed under other legitimate uses — for example employment under section 7(i) — falls outside this right.</li>
  <li><strong>What must be given:</strong> a <em>summary</em>, not necessarily a full copy, plus the names of every other Data Fiduciary and Data Processor the data was shared with.</li>
  <li><strong>Law-enforcement carve-out:</strong> sharing with investigating agencies on written request need not be disclosed.</li>
</ul>
<p>Rule 14 requires the Data Fiduciary to publish how to make a request and which identifier (customer ID, email, mobile number and so on) is needed, and to answer grievances within a period not exceeding 90 days. Rule 9 requires every reply to include the contact details of the DPO or the person handling questions.</p>
${callout("info", "No data portability", "<p>The DPDP Act has no right to data portability. A company must give a summary of the data, not a machine-readable copy for transfer to a competitor.</p>")}`,
    rules: [14, 9],
    related: [12, 13, 14, 17],
    penalty: "Up to ₹50 crore (Schedule, item 7).",
    gdpr: "Article 15 (right of access). The GDPR also gives a copy of the data and a right to portability (Article 20).",
    links: [
      { href: "/rights", label: "Data Principal rights" },
      { href: "/insight/data-subject-rights-guide", label: "How to handle rights requests" },
      { href: "/data-principal-rights", label: "Make a rights request" },
    ],
    faqs: [
      { q: "What information can I get under the right to access?", a: "A summary of your personal data and the processing activities, the identities of all other Data Fiduciaries and Data Processors it was shared with and a description of what was shared, and any other prescribed information (section 11(1))." },
      { q: "Is there a right to data portability under the DPDP Act?", a: "No. Section 11 gives a summary of the data and its sharing, not a portable copy. The GDPR's Article 20 portability right has no equivalent in the DPDP Act." },
      { q: "How long does a company have to answer an access request?", a: "The Act leaves this to the rules. Rule 14(3) requires grievances to be answered within a reasonable period not exceeding 90 days." },
    ],
  },
  {
    n: 12,
    chapter: 3,
    heading: "Right to correction and erasure of personal data",
    phase: "may2027",
    summary:
      "Section 12 gives Data Principals the right to correct, complete, update and erase their personal data, unless retention is needed for the purpose or by law.",
    text: [
      "(1) A Data Principal has the right to correction, completion, updating and erasure of personal data she gave consent for (including under section 7(a)), in line with any requirement or procedure under law.",
      "(2) On a request for correction, completion or updating, the Data Fiduciary must (a) correct inaccurate or misleading data, (b) complete incomplete data, and (c) update the data.",
      "(3) A Data Principal may request erasure in the prescribed manner, and the Data Fiduciary must erase the data unless retention is necessary for the specified purpose or for compliance with any law.",
    ],
    meaning: `
<p>Section 12 combines two rights: fixing wrong data and deleting data.</p>
<p><strong>Correction</strong> covers inaccurate or misleading data, incomplete data and outdated data. Section 15(e) puts a matching duty on the person: information given for correction must be verifiably authentic.</p>
<p><strong>Erasure</strong> is the DPDP Act's version of the "right to be forgotten", with two limits. Data can be kept if it is still needed for the specified purpose (for example an active loan), or if a law requires it (tax, company or banking records). If a request is refused, explain which reason applies.</p>
<p>Erasure must reach processors too: under section 8(7)(b) the Data Fiduciary must make its Data Processors erase data they received.</p>
${table(
  ["Request", "Must the company act?"],
  [
    ["Correct a wrong address", "Yes — correct it"],
    ["Delete account and marketing data", "Yes, unless a law or the ongoing purpose needs it"],
    ["Delete invoices before the tax retention period ends", "No — retention is required by law"],
    ["Erase newsletter data also held by an email-marketing vendor", "Yes — the Data Fiduciary must make the processor erase it too"],
    ["Erase payroll records kept under employment", "Section 12 covers data given with consent or under section 7(a), so employment data under section 7(i) is outside this right; labour and tax laws may also require retention"],
  ],
  "How section 12 applies"
)}`,
    rules: [14],
    related: [8, 11, 13, 15],
    penalty: "Up to ₹50 crore (Schedule, item 7).",
    gdpr: "Article 16 (rectification) and Article 17 (erasure).",
    links: [
      { href: "/rights", label: "Data Principal rights" },
      { href: "/resources/case-studies/data-subject-rights-handling", label: "Case study: handling 100+ rights requests a month" },
    ],
    faqs: [
      { q: "Is there a right to be forgotten under the DPDP Act?", a: "Section 12(3) gives a right to erasure. The Data Fiduciary must erase personal data on request unless it is needed for the specified purpose or required to be kept by law." },
      { q: "Can a company refuse to delete my data?", a: "Yes, but only if retention is necessary for the specified purpose or for compliance with any law, such as tax or banking record-keeping rules (section 12(3))." },
    ],
  },
  {
    n: 13,
    chapter: 3,
    heading: "Right of grievance redressal",
    phase: "may2027",
    summary:
      "Section 13 gives Data Principals a right to readily available grievance redressal from Data Fiduciaries and Consent Managers, before going to the Board.",
    text: [
      "(1) A Data Principal has the right to readily available means of grievance redressal provided by a Data Fiduciary or Consent Manager for any act or omission concerning its obligations or her rights under the Act.",
      "(2) The Data Fiduciary or Consent Manager must respond to grievances within the prescribed period from receipt, for all or specified classes of Data Fiduciaries.",
      "(3) The Data Principal must exhaust this grievance redressal opportunity before approaching the Board.",
    ],
    meaning: `
<p>Section 13 makes the company the first stop for complaints. A person cannot go straight to the Data Protection Board; she must first use the Data Fiduciary's (or Consent Manager's) grievance process.</p>
<p>Rule 14(3) sets the outer limit: grievances must be answered within a reasonable period not exceeding <strong>90 days</strong>, and the grievance system must be published on the website or app. A good practice is a much shorter internal target, because a slow or missing reply sends the person to the Board and invites an inquiry.</p>
<p>For a Significant Data Fiduciary, the DPO is the point of contact for grievances (section 10(2)(a)(iv)). Other Data Fiduciaries must publish the contact person under section 8(9) and Rule 9.</p>
${callout("tip", "What an effective mechanism looks like", "<ul><li>One published channel (form or email) linked from the privacy notice</li><li>Every grievance logged with a ticket number and date</li><li>Replies that name the contact person and explain the right to approach the Board</li></ul>")}`,
    rules: [14],
    related: [8, 10, 27, 28],
    penalty: "Up to ₹50 crore (Schedule, item 7).",
    gdpr: "No direct equivalent. Under the GDPR, a person may complain to a supervisory authority without first complaining to the controller (Article 77).",
    links: [
      { href: "/grievance-redressal", label: "Grievance redressal" },
      { href: "/board", label: "Data Protection Board of India" },
    ],
    faqs: [
      { q: "Can I complain directly to the Data Protection Board?", a: "Not first. Section 13(3) requires a Data Principal to exhaust the grievance redressal mechanism of the Data Fiduciary or Consent Manager before approaching the Board." },
      { q: "How long does a company have to resolve a grievance?", a: "A reasonable period not exceeding 90 days under Rule 14(3) of the DPDP Rules, 2025." },
    ],
  },
  {
    n: 14,
    chapter: 3,
    heading: "Right to nominate",
    phase: "may2027",
    summary:
      "Section 14 lets a Data Principal nominate another person to exercise her DPDP rights after her death or if she becomes incapacitated.",
    text: [
      "(1) A Data Principal may nominate, in the prescribed manner, any other individual who will exercise her rights under the Act and rules in the event of her death or incapacity.",
      "(2) \"Incapacity\" means inability to exercise those rights because of unsoundness of mind or infirmity of body.",
    ],
    meaning: `
<p>The right to nominate is unusual among data protection laws. It answers a practical question: who can ask for an account to be closed, or data to be corrected or erased, when the person cannot?</p>
<p>Rule 14(4) lets the Data Principal nominate one or more individuals, in line with the Data Fiduciary's terms of service and applicable law. Companies holding long-term accounts — banks, insurers, email and social media platforms, cloud storage — should:</p>
<ul>
  <li>offer a way to record a nominee in account settings;</li>
  <li>define what proof the nominee must give (for example a death certificate or medical certificate);</li>
  <li>train support teams to process nominee requests like any other rights request.</li>
</ul>`,
    rules: [14],
    related: [11, 12, 13],
    penalty: "Up to ₹50 crore (Schedule, item 7).",
    gdpr: "No equivalent. The GDPR does not apply to deceased persons; some EU countries have their own rules.",
    links: [{ href: "/rights", label: "Data Principal rights" }],
    faqs: [
      { q: "What is the right to nominate under the DPDP Act?", a: "The right to name another individual who will exercise your rights under the Act if you die or become unable to exercise them due to unsoundness of mind or infirmity of body (section 14)." },
      { q: "Can I nominate more than one person?", a: "Yes. Rule 14(4) allows a Data Principal to nominate one or more individuals, in line with the Data Fiduciary's terms of service and applicable law." },
    ],
  },
  {
    n: 15,
    chapter: 3,
    heading: "Duties of Data Principal",
    phase: "may2027",
    summary:
      "Section 15 sets five duties for Data Principals, including no impersonation and no false complaints. Breach can attract a penalty of up to ₹10,000.",
    text: [
      "(a) Comply with all applicable laws while exercising rights under the Act.",
      "(b) Not impersonate another person while providing personal data for a specified purpose.",
      "(c) Not suppress any material information while providing personal data for any document, unique identifier, proof of identity or proof of address issued by the State or its instrumentalities.",
      "(d) Not register a false or frivolous grievance or complaint with a Data Fiduciary or the Board.",
      "(e) Furnish only verifiably authentic information while exercising the right to correction or erasure.",
    ],
    meaning: `
<p>The DPDP Act is one of few data protection laws that puts duties on individuals. The aim is to discourage misuse of the complaint system and identity fraud.</p>
<p>The penalty is small — up to ₹10,000 under item 5 of the Schedule — and the Board can also warn or impose costs on a person who files a false or frivolous complaint (section 28(12)).</p>
<p>For companies, section 15 does not reduce their own obligations: section 8(1) says the Data Fiduciary stays responsible "irrespective of" any failure by the Data Principal to perform her duties.</p>`,
    related: [8, 28, 33],
    penalty: "Up to ₹10,000 (Schedule, item 5).",
    gdpr: "No equivalent.",
    links: [{ href: "/penalties", label: "DPDP penalties" }],
    faqs: [
      { q: "What are the duties of a Data Principal?", a: "To follow applicable laws, not impersonate anyone, not hide material information for State-issued identity documents, not file false or frivolous complaints, and give only authentic information when seeking correction or erasure (section 15)." },
      { q: "What is the penalty for a Data Principal under the DPDP Act?", a: "Up to ₹10,000 for breaching the duties in section 15 (Schedule, item 5)." },
    ],
  },
  {
    n: 16,
    chapter: 4,
    heading: "Processing of personal data outside India",
    phase: "may2027",
    summary:
      "Section 16 allows cross-border transfer of personal data except to countries the Government restricts by notification, without overriding stricter sector laws.",
    text: [
      "(1) The Central Government may, by notification, restrict the transfer of personal data by a Data Fiduciary for processing to any country or territory outside India that it notifies.",
      "(2) Nothing in this section restricts the applicability of any Indian law that provides a higher degree of protection for, or restriction on, transfer of personal data outside India.",
    ],
    meaning: `
<p>India uses a "negative list" model. Transfers abroad are allowed by default; only countries the Government notifies are off-limits. There are no adequacy decisions or standard contractual clauses as under the GDPR.</p>
<p>Three layers still apply:</p>
${table(
  ["Layer", "Source", "Effect"],
  [
    ["Restricted countries", "Section 16(1) notification", "No transfers to notified countries (none notified as of December 2026, as far as we could find)"],
    ["Foreign State access", "Rule 15", "Transfers are subject to requirements the Government may set by order about making data available to a foreign State or its agencies"],
    ["Sector rules", "Section 16(2)", "Stricter laws continue — for example RBI's payment data storage directions and its digital lending rules"],
    ["Significant Data Fiduciaries", "Rule 13(4)", "Personal data specified by the Government, with its traffic data, must stay in India"],
  ],
  "Cross-border transfer rules in India"
)}
<p>The Data Fiduciary remains responsible for overseas processors (section 8(1)), so contracts and security safeguards must travel with the data.</p>`,
    rules: [15, 13],
    related: [8, 10, 17],
    penalty: "Up to ₹50 crore (Schedule, item 7).",
    gdpr: "Chapter V, Articles 44–49 (transfers to third countries), which use adequacy decisions and safeguards rather than a negative list.",
    links: [
      { href: "/cross-border", label: "Cross-border transfers" },
      { href: "/resources/guides/cross-border-data-transfer", label: "Cross-border data transfer guide" },
      { href: "/insight/cross-border-data-transfer", label: "India's section 16 model explained" },
    ],
    faqs: [
      { q: "Can personal data be transferred outside India under the DPDP Act?", a: "Yes, except to countries the Central Government restricts by notification (section 16(1)), and subject to Rule 15 and stricter sector laws such as RBI rules." },
      { q: "Does India have adequacy decisions like the GDPR?", a: "No. India follows a negative-list approach: transfers are allowed unless the destination is restricted by notification." },
    ],
  },
  {
    n: 17,
    chapter: 4,
    heading: "Exemptions",
    phase: "may2027",
    summary:
      "Section 17 sets DPDP Act exemptions: legal claims, courts, crime prevention, foreign contracts, mergers, loan defaults, the State, research, startups.",
    text: [
      "(1) Chapter II (except section 8(1) and (5)), Chapter III and section 16 do not apply where processing is: (a) necessary to enforce a legal right or claim; (b) by a court, tribunal or other judicial, quasi-judicial, regulatory or supervisory body, where necessary for its functions; (c) for preventing, detecting, investigating or prosecuting an offence or contravention of law; (d) of personal data of non-residents, processed in India under a contract with a person outside India; (e) necessary for a court- or tribunal-approved scheme of compromise, arrangement, merger, amalgamation, reconstruction, demerger or transfer of undertaking; (f) to ascertain the financial information, assets and liabilities of a person who has defaulted on a loan or advance from a financial institution.",
      "(2) The Act does not apply to processing (a) by an instrumentality of the State notified by the Central Government in the interests of sovereignty, integrity, State security, friendly relations with foreign States, public order or preventing incitement to related cognisable offences; or (b) necessary for research, archiving or statistical purposes, if the data is not used for any decision specific to a Data Principal and the processing follows prescribed standards.",
      "(3) The Central Government may notify Data Fiduciaries or classes, including startups, to whom section 5, section 8(3) and (7), and sections 10 and 11 do not apply.",
      "(4) For processing by or on behalf of the State, section 8(7) and section 12(3) do not apply; where the processing is not used for a decision affecting the Data Principal, section 12(2) does not apply either.",
      "(5) Within five years of commencement, the Central Government may declare by notification that any provision does not apply to a Data Fiduciary or class for a specified period.",
    ],
    meaning: `
<p>Section 17 has three tiers of exemption.</p>
${table(
  ["Tier", "Who or what", "What still applies"],
  [
    ["Partial — 17(1)", "Legal claims, courts and regulators, crime prevention and investigation, non-residents' data processed in India under a foreign contract, approved mergers and schemes, loan default recovery", "Section 8(1) accountability and 8(5) security safeguards"],
    ["Full — 17(2)", "Notified State agencies for security purposes; research, archiving and statistics meeting the Second Schedule standards (Rule 16)", "Nothing in the Act"],
    ["Notified — 17(3) to (5)", "Startups and other notified classes; the State; any notified class for a set period", "Everything except the provisions switched off"],
  ],
  "The three tiers of section 17"
)}
<p><strong>For Indian IT and BPO companies,</strong> clause 17(1)(d) matters most: data of foreign customers processed in India under a contract with a foreign client is largely outside the Act — but security safeguards still apply, and the client's own law (such as the GDPR) usually applies too.</p>
<p><strong>For startups,</strong> section 17(3) allows an exemption from notice, accuracy, erasure, SDF duties and the right of access, but only if the Government notifies it. No blanket startup exemption exists until then.</p>`,
    rules: [16],
    related: [3, 8, 16],
    gdpr: "Article 23 (restrictions) and Article 89 (research and archiving safeguards).",
    links: [
      { href: "/resources/guides/gdpr-essentials-indian-companies", label: "GDPR essentials for Indian companies" },
      { href: "/dpdp-rules/rule-16", label: "Rule 16: research and archiving exemption" },
    ],
    faqs: [
      { q: "Are startups exempt from the DPDP Act?", a: "Not automatically. Section 17(3) lets the Government notify startups or other classes as exempt from sections 5, 8(3), 8(7), 10 and 11. Until such a notification is issued, startups must comply like any other Data Fiduciary." },
      { q: "Does the DPDP Act apply to Indian companies processing foreign customers' data?", a: "Mostly not. Under section 17(1)(d), processing of non-residents' data in India under a contract with a foreign person is exempt from most of the Act, but section 8(1) accountability and 8(5) security safeguards still apply." },
      { q: "Is research exempt from the DPDP Act?", a: "Processing necessary for research, archiving or statistics is outside the Act if the data is not used for decisions about specific people and the standards in the Second Schedule to the Rules are followed (section 17(2)(b) and Rule 16)." },
    ],
  },
];
