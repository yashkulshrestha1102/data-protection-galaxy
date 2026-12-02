// data/insight-content/it-act-spdi-rules-to-dpdp-act.ts
// Long-form guide: moving from IT Act section 43A and the SPDI Rules, 2011 to the DPDP Act, 2023.
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";
import { ITACT_PART_2 } from "./it-act-spdi-rules-to-dpdp-act-part2";
import { ITACT_PART_3 } from "./it-act-spdi-rules-to-dpdp-act-part3";
import { ITACT_PART_4 } from "./it-act-spdi-rules-to-dpdp-act-part4";
import { ITACT_PART_5 } from "./it-act-spdi-rules-to-dpdp-act-part5";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 CERT-In directions · 4 SPDI Rules, 2011 · 5 2011 clarification · 6 IT Rules amendment 2022
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.certIn, SRC.spdiRules, SRC.spdiClarification, SRC.itRules2022];

const faqs = [
  {
    q: "Are the SPDI Rules, 2011 still in force?",
    a: "Yes, until section 44(2) of the DPDP Act takes effect in May 2027. That provision omits section 43A of the IT Act and the rule-making power in section 87(2)(ob) on which the SPDI Rules rest. Until then, companies should comply with both regimes.",
  },
  {
    q: "Does section 72A of the IT Act survive the DPDP Act?",
    a: "Yes. Section 44(2) omits section 43A and clause (ob) of section 87(2), and amends section 81, but does not touch section 72A, which makes disclosure of personal information in breach of a lawful contract, with intent to cause or knowing it is likely to cause wrongful loss or gain, an offence.",
  },
  {
    q: "What happens to compensation claims under section 43A?",
    a: "Section 43A is omitted from May 2027, and the DPDP Act does not provide compensation to individuals — penalties go to the Consolidated Fund of India (section 34). Whether claims based on events before the omission can still be pursued depends on general principles on the effect of omissions; take legal advice. Other remedies under civil, consumer and contract law remain available.",
  },
  {
    q: "Is ISO 27001 enough for security under the DPDP Act?",
    a: "The SPDI Rules treated IS/ISO/IEC 27001 as one way to show reasonable security practices. The DPDP Rules instead list minimum safeguards in Rule 6. An ISO 27001 programme helps, but you must check that it covers each Rule 6 item, including one-year log retention and processor contract terms.",
  },
  {
    q: "What counted as sensitive personal data under the SPDI Rules?",
    a: "Rule 3 listed passwords; financial information such as bank account, credit card, debit card or other payment instrument details; physical, physiological and mental health condition; sexual orientation; medical records and history; biometric information; and related details provided for a service or received for processing. Information freely available in the public domain or furnished under the RTI Act was excluded.",
  },
  {
    q: "Does the DPDP Act have a category of sensitive personal data?",
    a: "No. The DPDP Act applies the same rules to all digital personal data. Sensitivity still matters in practice — for security measures, for assessing harm in a breach and for how the Board views a failure — and children's data has its own rules in section 9.",
  },
  {
    q: "Was written consent required under the SPDI Rules?",
    a: "Rule 5(1) required consent in writing through letter, fax or email regarding the purpose of use before collecting sensitive personal data. The DPDP Act instead requires consent that is free, specific, informed, unconditional and unambiguous, given by a clear affirmative action — a click or tick can qualify, but blanket \"I agree\" consent does not.",
  },
  {
    q: "Is the SPDI grievance officer the same as the DPDP contact person?",
    a: "They can be the same person. The SPDI Rules required a grievance officer whose name and contact details were published and who redressed grievances within one month. The DPDP Rules require the business contact information of a person who can answer questions on processing (Rule 9) and a grievance mechanism that responds within a published period of up to 90 days (Rule 14).",
  },
  {
    q: "Did the SPDI Rules apply to Indian outsourcing companies?",
    a: "A government press note of 24 August 2011 clarified that the rules on collection and disclosure applied to bodies corporate collecting information from natural persons, not to Indian companies providing services under contract to legal entities. Under the DPDP Act, section 17(1)(d) exempts most of the Act for personal data of people outside India processed in India under a contract with a person outside India.",
  },
  {
    q: "Who is newly covered by the DPDP Act?",
    a: "Anyone processing digital personal data other than for personal or domestic purposes, including the State and non-commercial bodies such as trusts and societies. The SPDI framework applied to bodies corporate — companies, firms, sole proprietorships and associations engaged in commercial or professional activities — and its main duties covered only sensitive data.",
  },
  {
    q: "Do CERT-In's 2022 directions continue after May 2027?",
    a: "Yes. They are issued under section 70B of the IT Act, which the DPDP Act does not amend. Organisations still need to report specified cyber incidents to CERT-In within 6 hours and keep ICT system logs for 180 days within India, in addition to DPDP breach intimation.",
  },
  {
    q: "Do the IT Intermediary Rules still apply?",
    a: "Yes. The IT (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, as amended, continue for intermediaries, including grievance officer duties and their timelines. A platform may need to meet both those rules and the DPDP Act.",
  },
  {
    q: "What changed in the RTI Act because of the DPDP Act?",
    a: "Section 44(3) of the DPDP Act amended section 8(1)(j) of the Right to Information Act, 2005 so that it simply exempts information relating to personal information, removing the earlier wording that allowed disclosure where larger public interest justified it. This provision came into force on 13 November 2025.",
  },
  {
    q: "Which law prevails if the DPDP Act and IT Act conflict?",
    a: "Section 38(2) of the DPDP Act says that in the event of a conflict with any other law, the DPDP Act prevails to the extent of the conflict. Section 44(2) also amended section 81 of the IT Act so that the IT Act's overriding effect does not restrict rights under the DPDP Act.",
  },
  {
    q: "Can we keep our existing privacy policy?",
    a: "Keep it as the long-form policy, but it is not enough on its own. The DPDP Act requires a notice with or before each consent request that is understandable independently, itemises data and purposes, and explains withdrawal, rights and complaints to the Board (section 5, Rule 3).",
  },
  {
    q: "What penalties replace section 43A compensation?",
    a: "The Data Protection Board can impose penalties under the Schedule to the DPDP Act: up to ₹250 crore for failing to take reasonable security safeguards, ₹200 crore for failing to notify a breach and for breaching children's obligations, and up to ₹50 crore for other breaches. Penalties are paid to the government, not to affected individuals.",
  },
  {
    q: "Should we keep the SPDI list of sensitive data in our contracts?",
    a: "It can be useful. After May 2027 references to the SPDI Rules point to omitted law, but parties can keep the list as a contractual definition attached to stronger security or notice duties, so the protection does not disappear.",
  },
  {
    q: "Why did India move away from the sensitive data category?",
    a: "Earlier drafts, including the Personal Data Protection Bill, 2019, had sensitive and critical personal data categories with stricter rules. The DPDP Act, 2023 dropped them in favour of a single set of duties for all personal data, with sensitivity considered through security, penalties and the designation of Significant Data Fiduciaries.",
  },
  {
    q: "What should we do with contracts that refer to section 43A?",
    a: "Replace references to section 43A and the SPDI Rules with references to applicable data protection law, including the DPDP Act and Rules, update security schedules to the Rule 6 measures, and review liability clauses tied to section 43A compensation, ideally at renewal or through a data processing addendum.",
  },
  {
    q: "Do RBI and other sector rules still apply after the SPDI Rules go?",
    a: "Yes. Section 38(1) says the DPDP Act is in addition to other laws, and section 16(2) preserves laws that provide a higher degree of protection or restriction on transfers, such as the RBI's requirement to store payment system data in India.",
  },
  {
    q: "Do employers still need written consent for employee bank and health data?",
    a: "Under the SPDI Rules, yes, until May 2027. Under the DPDP Act, section 7(i) allows processing for employment purposes without consent, though notices, security, retention and rights duties still apply.",
  },
  {
    q: "Is the annual ISO 27001 audit still needed?",
    a: "The SPDI Rules required an independent audit at least once a year, or on significant upgrades, for bodies corporate relying on ISO 27001 or an approved code. That requirement ends with the omission of section 87(2)(ob), but annual audits remain good practice, and Significant Data Fiduciaries must have an independent data audit every year under Rule 13.",
  },
  {
    q: "Who can start action under the DPDP Act, compared with section 43A?",
    a: "Under section 43A, the affected person had to bring a claim. Under section 27 of the DPDP Act, the Board can act on a breach intimation, a complaint by a Data Principal, a reference from the government or a direction of a court, and it can accept voluntary undertakings under section 32.",
  },
  {
    q: "Do small businesses that never followed the SPDI Rules need to act?",
    a: "Yes. The DPDP Act covers ordinary customer data such as names, phone numbers and order lists, not only sensitive data. Small businesses need notices where they ask for consent, basic security, vendor contracts and a way to handle questions and deletion requests.",
  },
  {
    q: "Is the definition of personal data different under the DPDP Act?",
    a: "Slightly. The SPDI Rules defined personal information by reference to information available or likely to be available with the body corporate. The DPDP Act defines personal data as any data about an individual who is identifiable by or in relation to that data, without tying identifiability to what one organisation holds.",
  },
  {
    q: "Does the DPDP Act apply to processing that happened before May 2027?",
    a: "The duties apply from their commencement dates. Data collected earlier is still subject to the Act for ongoing processing after that, which is why section 5(2) requires a notice to people whose consent was given before commencement.",
  },
  {
    q: "Does section 72A apply to employees who leak customer data?",
    a: "It can. Section 72A applies to any person who, while providing services under a lawful contract, accessed personal information and disclosed it without consent or in breach of the contract, intending or knowing it is likely to cause wrongful loss or gain. Employers should remind staff and vendors of it in policies and training, alongside DPDP security duties.",
  },
];

const PART_1 = `
<p class="lg-lead">Since 2011, Indian data protection has rested on section 43A of the Information Technology Act, 2000 and the SPDI Rules. The Digital Personal Data Protection Act, 2023 replaces that framework in May 2027. For compliance teams the question is practical: what can be reused, what must change, and what still applies from the IT Act? This guide explains the old regime, how the switch happens, compares the two rule by rule, sets out what survives, and gives a transition plan.</p>

<nav class="lg-source-note" aria-label="In this guide"><strong>In this guide:</strong> the old framework · the SPDI Rules one by one · the 2011 clarification · how the switch happens · section 44 in full · side-by-side comparison · rule-by-rule mapping · sensitive data after May 2027 · consent · privacy policy vs notice · grievance officer · ISO 27001 vs Rule 6 · what survives in the IT Act · CERT-In · intermediaries · compensation and remedies · RTI amendment · who is newly covered · outsourcing · how India got here · running both regimes · updating contract references · privacy policy changes · gap assessment · transition plan · worked example · documents to update · common mistakes · FAQs</nav>

<h2 id="old">The old framework</h2>
<p>The IT Act was not written as a data protection law. Privacy protection was added in 2008 through two provisions:</p>
<ul>
  <li><strong>Section 43A</strong> made a body corporate that possesses, deals with or handles sensitive personal data in a computer resource it owns, controls or operates liable to pay compensation if it is negligent in implementing and maintaining reasonable security practices and procedures and thereby causes wrongful loss or wrongful gain to any person.</li>
  <li><strong>Section 72A</strong> made it an offence for any person, including an intermediary, to disclose personal information obtained under a lawful contract without consent or in breach of the contract, with intent to cause, or knowing that it is likely to cause, wrongful loss or wrongful gain.</li>
</ul>
<p>Section 87(2)(ob) let the Central Government prescribe the reasonable security practices and the sensitive personal data under section 43A. Using that power, it notified the SPDI Rules on 11 April 2011 (G.S.R. 313(E)).${cite(4)}</p>

<h2 id="spdi-rules">The SPDI Rules, one by one</h2>
${table(
  ["Rule", "What it required"],
  [
    ["Rule 2 — Definitions", "Defined \"personal information\" as information relating to a natural person which, directly or indirectly, with other information available or likely to be available with a body corporate, is capable of identifying that person"],
    ["Rule 3 — Sensitive personal data or information (SPDI)", "Passwords; financial information (bank account, credit card, debit card or other payment instrument details); physical, physiological and mental health condition; sexual orientation; medical records and history; biometric information — excluding information freely available in the public domain or furnished under the RTI Act or other law"],
    ["Rule 4 — Privacy policy", "Publish a privacy policy on the website covering practices, types of personal information and SPDI collected, purposes, disclosures and security practices"],
    ["Rule 5 — Collection", "Written consent (letter, fax or email) for the purpose of use before collecting SPDI; collect only for a lawful, connected and necessary purpose; tell the person of the collection, purpose, recipients and collecting agency; retain no longer than needed; allow review and correction; allow refusal and withdrawal; appoint a grievance officer and redress grievances within one month"],
    ["Rule 6 — Disclosure", "Prior permission from the provider for disclosure to third parties, unless agreed in the contract or needed for a legal obligation; disclosure to authorised government agencies on written request for specified purposes; no publication of SPDI; no onward disclosure by recipients"],
    ["Rule 7 — Transfer", "Transfer within or outside India only to a recipient ensuring the same level of protection, and only if necessary for a lawful contract or consented to"],
    ["Rule 8 — Security", "Documented information security programme with managerial, technical, operational and physical controls; IS/ISO/IEC 27001 as one standard; approved industry codes as alternatives; audit by an independent auditor approved by the Central Government at least once a year or on significant upgrade"],
  ],
  "SPDI Rules, 2011 — summary"
)}
<p class="lg-source-note">Summarised from G.S.R. 313(E) of 11 April 2011.${cite(4)}</p>

<h3 id="clarification">The 2011 clarification</h3>
<p>Soon after notification, Indian outsourcing companies raised concerns that the rules would make them responsible for consent and disclosure obligations towards foreign customers' end users. A government press note of 24 August 2011 clarified that the rules on collection and disclosure applied to bodies corporate collecting sensitive information directly from natural persons, and that a body corporate in India providing services under a contract to a legal entity, in India or abroad, was not subject to those requirements for that data — though the security obligations in Rule 8 still applied.${cite(5)} The DPDP Act deals with the same issue in section 17(1)(d), covered below.</p>

<h2 id="switch">How the switch happens</h2>
<p>Section 44 of the DPDP Act amends three other laws, and the commencement notification issued with the DPDP Rules on 13 November 2025 brought its parts into force at different times.${cite(1, 2)}</p>
${table(
  ["Provision", "What it does", "In force"],
  [
    ["Section 44(1)", "Amends the Telecom Regulatory Authority of India Act, 1997 so that the Telecom Disputes Settlement and Appellate Tribunal hears appeals against the Board's orders", "13 November 2025"],
    ["Section 44(2)(a)", "Omits section 43A of the IT Act", "May 2027"],
    ["Section 44(2)(b)", "Amends section 81 of the IT Act so that its overriding effect does not restrict rights under the DPDP Act", "May 2027"],
    ["Section 44(2)(c)", "Omits clause (ob) of section 87(2) of the IT Act — the power under which the SPDI Rules were made", "May 2027"],
    ["Section 44(3)", "Amends section 8(1)(j) of the Right to Information Act, 2005", "13 November 2025"],
  ],
  "Section 44 of the DPDP Act"
)}
<p>Until May 2027, section 43A and the SPDI Rules apply alongside the parts of the DPDP framework already in force. Section 38 says the DPDP Act is in addition to, and not in derogation of, other laws, and prevails in case of conflict.${cite(1)}</p>
${callout("key", "Two regimes until May 2027", "<p>For the next few months, a company handling sensitive data must still meet the SPDI Rules — written consent for SPDI, a website privacy policy, a grievance officer with a one-month redress period and Rule 8 security — while building for the DPDP Act. Do not drop SPDI compliance early.</p>")}

<h2 id="compare">Side-by-side comparison</h2>
${table(
  ["Topic", "IT Act + SPDI Rules", "DPDP Act + DPDP Rules"],
  [
    ["Data covered", "Personal information, with most duties for sensitive personal data", "All digital personal data, including non-digital data later digitised; no sensitive category"],
    ["Who is covered", "Bodies corporate — companies, firms, sole proprietorships and associations in commercial or professional activity", "Any person, including the State, unless processing is for personal or domestic purposes"],
    ["Territorial reach", "Mainly activity in India", "Processing in India, and processing outside India in connection with offering goods or services to people in India (section 3)"],
    ["Lawful basis", "Consent for SPDI", "Consent or a listed legitimate use (sections 4, 6, 7)"],
    ["Consent standard", "Written consent by letter, fax or email", "Free, specific, informed, unconditional, unambiguous, by clear affirmative action; withdrawable as easily as given"],
    ["Notice", "Privacy policy on the website; awareness at collection", "Stand-alone notice with each consent request (section 5, Rule 3)"],
    ["Children", "No specific rule", "Verifiable parental consent for under-18s; ban on tracking and targeted ads (section 9)"],
    ["Security", "Documented programme; ISO 27001 as one example; annual audit", "Rule 6 minimum safeguards, including one-year log retention and processor contract terms"],
    ["Breach reporting", "To CERT-In under its directions", "To the Board and every affected person (Rule 7), plus CERT-In"],
    ["Rights", "Review and correction; withdrawal", "Access, correction, completion, updating, erasure, grievance, nomination (sections 11–14)"],
    ["Grievance", "Grievance officer; redress within one month", "Grievance mechanism; response within a published period of up to 90 days"],
    ["Retention", "No longer than needed", "Erase when purpose is served or consent withdrawn; specific timelines for large platforms (Rule 8)"],
    ["Cross-border", "Same level of protection; necessary for contract or consented", "Allowed unless the country is restricted by notification (section 16); Rule 15"],
    ["Enforcement", "Compensation through adjudicating officers and courts", "Data Protection Board inquiries and penalties up to ₹250 crore"],
    ["Who receives money", "The affected person (compensation)", "The Consolidated Fund of India (section 34)"],
  ],
  "SPDI regime vs DPDP regime"
)}
`;

const body = PART_1 + ITACT_PART_2 + ITACT_PART_3 + ITACT_PART_5 + ITACT_PART_4;
const content = body + faqSection(faqs) + sourcesSection(sources);

export const itActTransition: InsightUpdate = {
  excerpt:
    "A complete guide to moving from IT Act section 43A and the SPDI Rules, 2011 to the DPDP Act: the old rules one by one, how section 44 makes the switch in May 2027, a rule-by-rule mapping, what survives (section 72A, CERT-In, intermediary rules), remedies, and a transition plan.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
