// data/insight-content/it-act-spdi-rules-to-dpdp-act-part5.ts
// Part 5: how India got here, running both regimes until May 2027, updating contract references, privacy policy changes.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 CERT-In · 4 SPDI Rules · 5 2011 clarification · 6 IT Rules 2022).
import { cite, callout, table, checklist } from "../guide-content/html";

export const ITACT_PART_5 = `
<h2 id="history">How India got from SPDI to DPDP</h2>
<p>The SPDI Rules were always seen as a stopgap — security-focused rules attached to a technology law. The road to a full data protection law ran through the courts and several draft bills.</p>
${table(
  ["Date", "Milestone"],
  [
    ["2008", "IT (Amendment) Act inserts sections 43A and 72A"],
    ["April 2011", "SPDI Rules notified under section 87(2)(ob)"],
    ["August 2017", "Supreme Court in Justice K.S. Puttaswamy v. Union of India recognises privacy as a fundamental right under the Constitution"],
    ["July 2018", "Justice B.N. Srikrishna Committee submits its report and a draft Personal Data Protection Bill"],
    ["December 2019", "Personal Data Protection Bill, 2019 introduced and referred to a Joint Parliamentary Committee"],
    ["August 2022", "The 2019 Bill is withdrawn"],
    ["November 2022", "Draft Digital Personal Data Protection Bill published for consultation"],
    ["August 2023", "DPDP Act passed by Parliament and receives assent on 11 August"],
    ["January 2025", "Draft DPDP Rules published for consultation"],
    ["13 November 2025", "DPDP Rules notified; phased commencement begins"],
    ["May 2027", "Main duties apply; section 43A omitted"],
  ],
  "From SPDI to DPDP — key milestones"
)}
<p>Two ideas from the earlier drafts did not survive into the final Act: a separate category of sensitive and critical personal data with stricter rules, and broad data localisation. The DPDP Act instead treats all personal data alike and allows transfers unless a destination is restricted.${cite(1)}</p>

<h2 id="dual-running">Running both regimes until May 2027</h2>
<p>Between now and the omission of section 43A, many businesses are subject to the SPDI Rules for sensitive data and are preparing for the DPDP Act at the same time. Where the two differ, design for the stricter one so that nothing has to be rebuilt in May 2027.</p>
${table(
  ["Topic", "SPDI requirement now", "Design that satisfies both"],
  [
    ["Consent for SPDI", "Written consent by letter, fax or email", "Electronic consent per purpose with Rule 3 notice, confirmed by email to the person — meets both"],
    ["Privacy policy", "Published on the website with Rule 4 content", "Updated policy covering all personal data, plus separate Rule 3 notices"],
    ["Grievance officer", "Named, with contact details; redress within one month", "Same officer as Rule 9 contact; one-month target kept"],
    ["Security", "Documented programme; ISO 27001 or approved code; annual audit", "ISO 27001 mapped to Rule 6; annual audit continues; logs ≥ 1 year"],
    ["Disclosure", "Prior permission unless in contract or legally required", "Lawful ground per disclosure; data sharing agreements"],
    ["Transfers", "Recipient ensures the same level of protection", "Contracts with DPDP terms for all recipients, in and outside India"],
  ],
  "Designing for both regimes"
)}
<p class="lg-source-note">SPDI requirements from G.S.R. 313(E).${cite(4)}</p>

<h2 id="contract-references">Updating contract references</h2>
<p>Many Indian contracts, policies and vendor questionnaires refer to "the IT Act, 2000 and the SPDI Rules, 2011" or "sensitive personal data or information". After May 2027 those references point to omitted law, which can create uncertainty about what a party promised.</p>
${checklist([
  "Search contract templates, policies and questionnaires for \"SPDI\", \"sensitive personal data\" and \"section 43A\"",
  "Replace with references to \"applicable data protection law, including the Digital Personal Data Protection Act, 2023 and rules made under it\"",
  "Where a clause relied on the SPDI definition of sensitive data — for example a higher security standard — keep the list as a contractual definition so the protection does not disappear",
  "Update security schedules from \"reasonable security practices under section 43A\" to the Rule 6 measures",
  "Review limitation-of-liability clauses that refer to section 43A compensation",
  "Use renewals and DPA addenda to make the changes rather than reopening every contract at once",
])}
${callout("tip", "Keep the sensitive list as a contract term", "<p>The SPDI list of sensitive data was a useful shorthand for \"handle with extra care\". Nothing stops parties from keeping it as a defined term in their own contracts, attached to stronger security or notice obligations.</p>")}

<h2 id="policy-changes">What changes in the privacy policy</h2>
${table(
  ["Section of the policy", "SPDI-era wording", "DPDP-ready wording"],
  [
    ["Scope", "\"This policy covers sensitive personal data or information as defined in the SPDI Rules\"", "\"This policy covers all personal data we process about you\""],
    ["Legal basis", "\"By using our services you consent to…\"", "Purpose-by-purpose explanation of consent and legitimate uses"],
    ["Rights", "\"You may review and correct your information\"", "Access, correction, completion, updating, erasure, grievance and nomination, and how to exercise them"],
    ["Complaints", "Grievance officer details", "Contact person, grievance process and response period, and the right to complain to the Data Protection Board"],
    ["Transfers", "\"We transfer data only to parties ensuring the same level of protection\"", "Where data is processed, and compliance with section 16 and any restrictions"],
    ["Security", "\"We follow ISO 27001\"", "A plain description of safeguards, without implying compliance is guaranteed"],
    ["Children", "Usually silent", "How you handle under-18 users and parental consent"],
  ],
  "Rewriting the policy"
)}
<p>Publish the updated policy before May 2027 and keep a dated copy of the old one, since it remains evidence of what you told people while the SPDI Rules applied.${cite(1, 4)}</p>
<h2 id="sector-rules">Sector rules that sat alongside SPDI</h2>
<p>The SPDI Rules were never the only data rules in India, and the sector rules that ran alongside them continue after May 2027. Section 38(1) says the DPDP Act is in addition to, and not in derogation of, any other law, while section 38(2) gives the DPDP Act priority only where there is a conflict.${cite(1)}</p>
${table(
  ["Sector", "Rules that continue", "Interaction with the DPDP Act"],
  [
    ["Payments", "RBI's 2018 direction that payment system data be stored only in India", "Section 16(2) preserves laws giving a higher degree of protection or restriction on transfers"],
    ["Banking and lending", "RBI customer confidentiality, KYC, outsourcing and digital lending rules", "Apply alongside DPDP duties; KYC retention can be a legal requirement under section 8(7)"],
    ["Telecom", "Licence conditions on confidentiality of subscriber information; TRAI's commercial communication rules", "Apply alongside DPDP consent for marketing"],
    ["Insurance and securities", "IRDAI and SEBI cyber security, outsourcing and record-keeping rules", "Apply alongside DPDP security and retention duties"],
    ["Health", "Professional confidentiality and medical records retention rules", "Fourth Schedule exemptions for children's health services; general DPDP duties otherwise"],
  ],
  "Sector rules that continue"
)}
<p>See our guide to <a href="/insight/sector-specific-data-protection">sector-specific data protection rules</a> for detail.</p>

<h2 id="employees">Employee data under both regimes</h2>
<p>Under the SPDI Rules, employers needed written consent to collect employees' sensitive data — bank details for salary, medical information, biometrics for attendance — and many used a consent clause in the appointment letter. Under the DPDP Act, section 7(i) allows processing for the purposes of employment, or to safeguard the employer from loss or liability, without consent.${cite(1)} That changes the paperwork, not the care required: notices, security, retention and rights still apply. See our <a href="/insight/employee-data-dpdp-act">employee data guide</a>.</p>

<h2 id="board-questions">Questions for the board of directors</h2>
<p>Directors who signed off SPDI compliance years ago should ask management:</p>
${checklist([
  "Has our data inventory been extended beyond sensitive data to all personal data?",
  "Which of our processing activities rely on consent, and do those consents meet section 6?",
  "Have we mapped our security programme to Rule 6, and where are the gaps?",
  "Can we notify affected people and the Board within the Rule 7 timeline, as well as CERT-In within 6 hours?",
  "Have vendor contracts been updated for the DPDP Act?",
  "What is our exposure under the penalty Schedule, and who owns the programme?",
  "Are we on track for May 2027?",
])}
<h2 id="exposure">Exposure compared</h2>
${table(
  ["Point", "Under section 43A", "Under the DPDP Act"],
  [
    ["Who acts", "The affected person files a claim", "The Board, on a complaint, a breach intimation, a government reference or a court direction (section 27)"],
    ["What must be shown", "Negligence in security causing wrongful loss or gain", "Breach of a duty under the Act or Rules"],
    ["Scope", "Security failures over sensitive data", "Any duty — notice, consent, security, breach intimation, children, rights, retention"],
    ["Amount", "Compensation for the loss proved", "Penalty up to the Schedule maximum, set by the factors in section 33(2)"],
    ["Who is paid", "The claimant", "The Consolidated Fund of India"],
    ["Other outcomes", "None beyond compensation", "Directions, voluntary undertakings under section 32, and possible blocking advice to the government under section 37 after repeated penalties"],
  ],
  "From compensation to regulatory enforcement"
)}
<p>The practical shift is from occasional private claims, which were rare under section 43A, to a regulator that can act on any complaint across every duty.${cite(1)}</p>

<h2 id="small-business">Small businesses: what changes most</h2>
<p>Many small businesses never engaged with the SPDI Rules because they held little "sensitive" data. The DPDP Act reaches them through ordinary customer data — names, phone numbers, WhatsApp chats, order lists. The most important changes for them are:</p>
<ul>
  <li>a short notice wherever they ask for consent, especially for marketing;</li>
  <li>basic security for customer lists and spreadsheets;</li>
  <li>contracts with the vendors who hold customer data;</li>
  <li>a contact for privacy questions and a way to delete data on request.</li>
</ul>
<p>See our guide to <a href="/insight/dpdp-compliance-startups-smes">DPDP compliance for startups and SMEs</a>.</p>
`;
