// data/insight-content/dpdp-removal-of-difficulties-order-2026.ts
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";
import { ROD_PART_2 } from "./dpdp-removal-of-difficulties-order-2026-part2";
import { ROD_PART_3 } from "./dpdp-removal-of-difficulties-order-2026-part3";
import { ROD_PART_4 } from "./dpdp-removal-of-difficulties-order-2026-part4";
import { ROD_PART_5 } from "./dpdp-removal-of-difficulties-order-2026-part5";
import { ROD_PART_6 } from "./dpdp-removal-of-difficulties-order-2026-part6";
import { ROD_PART_7 } from "./dpdp-removal-of-difficulties-order-2026-part7";
import { ROD_PART_8 } from "./dpdp-removal-of-difficulties-order-2026-part8";
import { ROD_PART_9 } from "./dpdp-removal-of-difficulties-order-2026-part9";

// Sources: 1 Gazette S.O. 5458(E) · 2 DPDP Act · 3 DPDP Rules · 4 Section 43 text · 5 India Briefing · 6 SCC Online
// 7 Sansa Legal · 8 Conventus Law · 9 KS&K · 10 Mahadeva Upendra Sinai · 11 Henry VIII clause cases · 12 Privacy Labs timeline
// 13 India Data Law updates · 14 SDF proposal 2026 · 15 Rule 1 commencement
const sources = [SRC.rodOrder2026, SRC.dpdpAct, SRC.dpdpRules, SRC.dpdpaS43, SRC.rodOrderBriefing, SRC.scconlineRod, SRC.sansaRod, SRC.conventusRod, SRC.ksandkRod, SRC.mahadevaSinai, SRC.henryViiiIpleaders, SRC.privacyLabsNov2026, SRC.indiaDataLawNews, SRC.sdfProposal2026, SRC.dpdpRulesR1];

const faqs = [
  {
    q: "What is the DPDP (Removal of Difficulties) Order, 2026?",
    a: "An order made by the Central Government under section 43(1) of the DPDP Act, notified as S.O. 5458(E). Dated 5 October 2026 and in force from 6 October 2026, it makes two wording changes: it inserts 'of' in section 9(1) and replaces 'audit' with 'data audit' in section 10(2)(c)(ii).",
  },
  {
    q: "Does the Order create new obligations?",
    a: "No. Commentators describe both changes as textual corrections that clarify the intended meaning. The Order does not change who must obtain verifiable consent, how it is obtained, the frequency of Significant Data Fiduciary audits, or any commencement date.",
  },
  {
    q: "What changed in section 9(1)?",
    a: "The phrase 'a child or a person with disability' became 'a child or of a person with disability'. The insertion separates the two categories, so verifiable consent of a parent is needed for a child's data, and verifiable consent of a lawful guardian is needed for the data of a person with disability who has a lawful guardian.",
  },
  {
    q: "What changed in section 10(2)(c)(ii)?",
    a: "The Significant Data Fiduciary's 'periodic audit' became a 'periodic data audit', aligning it with the independent data auditor's 'data audit' in section 10(2)(b) and making clear that the exercise concerns personal data processing rather than a general audit of the company.",
  },
  {
    q: "When did the Order take effect?",
    a: "On publication in the Official Gazette, reported as 6 October 2026. Sections 9 and 10 themselves apply from 13 May 2027, so the Order affects compliance planning rather than any duty already in force.",
  },
  {
    q: "Does the Order change the May 2027 deadline?",
    a: "No. The Order changed no commencement date. Most DPDP duties, including sections 9 and 10, apply from 13 May 2027 under Rule 1 of the DPDP Rules.",
  },
  {
    q: "Under which power was the Order made?",
    a: "Section 43(1) of the DPDP Act, which allows the Central Government, by order published in the Official Gazette, to make provisions not inconsistent with the Act that appear necessary or expedient to remove a difficulty in giving effect to it.",
  },
  {
    q: "Is there a time limit on removal of difficulties orders?",
    a: "Yes. Section 43(2) bars orders after three years from the commencement of the Act. On the reading taken in published analysis, the window runs from 13 November 2025, so further orders remain possible until around November 2028.",
  },
  {
    q: "Must the Order be placed before Parliament?",
    a: "Yes. Section 43(3) requires every such order to be laid before each House of Parliament as soon as may be after it is made. The Order took effect on publication in the Gazette.",
  },
  {
    q: "Can a removal of difficulties order change the substance of an Act?",
    a: "The Supreme Court has held that such powers cover minor adaptations where a genuine difficulty exists, and cannot change the basic structure, scheme or essential provisions of the statute. Section 43 also requires orders to be not inconsistent with the Act.",
  },
  {
    q: "Does every person with a disability now need a guardian's consent?",
    a: "No. Section 9(1) applies only to a person with disability who has a lawful guardian. Persons with disabilities who have no guardian give their own consent like any other adult.",
  },
  {
    q: "How must a lawful guardian be verified?",
    a: "Rule 11 requires the Data Fiduciary to observe due diligence to verify that the guardian was appointed by a court of law, a designated authority or a local level committee under the law applicable to guardianship.",
  },
  {
    q: "What is the difference between a guardian and a nominee?",
    a: "A lawful guardian acts for a person with disability from appointment, within the limits of the order, and gives verifiable consent under section 9(1). A nominee under section 14 exercises the Data Principal's rights only in the event of death or incapacity.",
  },
  {
    q: "Is a Significant Data Fiduciary's data audit the same as its statutory audit?",
    a: "No. The data audit concerns observance of the DPDP Act and Rules in processing personal data. The statutory financial audit, secretarial audit and tax audit are separate exercises under other laws.",
  },
  {
    q: "Has any company been notified as a Significant Data Fiduciary?",
    a: "Not at the time of writing. MeitY's February 2026 proposals on SDFs remained proposals, so the section 10 change matters mainly for planning by large data businesses and auditors.",
  },
  {
    q: "Do we need to change our children's consent flow because of the Order?",
    a: "Usually not. The Order does not change Rule 10. Update any quotation of section 9(1) and confirm that parent and guardian routes are separate, but the parental consent mechanism itself is unchanged.",
  },
  {
    q: "How should we cite the Act after the Order?",
    a: "Refer to the DPDP Act as modified by the Digital Personal Data Protection (Removal of Difficulties) Order, 2026, and use the corrected wording when quoting sections 9(1) and 10(2)(c)(ii).",
  },
  {
    q: "Were the sections changed by the Order already in force?",
    a: "No. Sections 9 and 10 apply from 13 May 2027 under the phased commencement. The Order therefore shapes compliance planning rather than any duty already being enforced.",
  },
  {
    q: "What should a consent record show for a guardian's consent?",
    a: "The person's account, the guardian's identity, the guardianship order relied on (issuing body, reference, date and limits), how it was verified under Rule 11, the notice version and purposes, the time and channel, and a review date tied to the order.",
  },
  {
    q: "What happens when a child turns 18?",
    a: "The individual is no longer a child under section 2(f), so consent and control pass to them. Organisations should plan to seek the individual's own consent where consent is the basis for continued processing.",
  },
  {
    q: "Can a family member consent for an adult with a disability without a guardianship order?",
    a: "Section 9(1) and Rule 11 rely on a lawful guardian appointed by a court, designated authority or local level committee. Informal family authority is not a substitute; disputes should go to the grievance process and legal advice.",
  },
  {
    q: "What evidence should an SDF prepare for its first data audit?",
    a: "Governance papers, the data inventory, notice and consent records including parent and guardian verification, Rule 6 security evidence, the breach register, rights and grievance logs, retention and erasure evidence, processor contracts, algorithmic due diligence and closure of previous findings.",
  },
  {
    q: "Who can be the independent data auditor?",
    a: "The Act requires independence but does not prescribe qualifications. Choose an auditor independent of the teams that designed and run the programme, with knowledge of the DPDP Act and Rules and the technical ability to test security and algorithms.",
  },
  {
    q: "Do the bans on tracking and targeted advertising now apply to persons with disabilities?",
    a: "No. Sections 9(2) and 9(3) refer only to children. The correction to section 9(1) concerns verifiable consent of a lawful guardian; it does not extend the children's prohibitions to adults under guardianship.",
  },
  {
    q: "What should organisations do now about the Order?",
    a: "Update any text that quotes sections 9(1) or 10(2)(c)(ii), confirm that parent and guardian consent routes are separate and verifiable, and, for likely SDFs, describe the periodic exercise as a data audit with an independent auditor.",
  },
  {
    q: "Does the Order affect Consent Managers?",
    a: "Not directly. It changes sections 9(1) and 10(2)(c)(ii) only. Consent Manager registration under Rule 4 and section 6(9), in force since 13 November 2026, is unaffected.",
  },
  {
    q: "Why did the Government use an order instead of amending the Act through Parliament?",
    a: "Section 43 allows the Central Government to remove difficulties in giving effect to the Act by order, within three years of commencement, without a fresh Act of Parliament. The Government treated the two wording issues as drafting difficulties suitable for that route, subject to laying the Order before Parliament.",
  },
  {
    q: "Could the Order be challenged in court?",
    a: "Any executive order can be challenged, and published analyses note that whether a textual correction is a 'difficulty' under section 43 has not been tested. Because the changes match the reading most practitioners already took and add no obligations, the practical risk for businesses is low.",
  },
  {
    q: "Is the Order relevant to the Supreme Court challenges to the DPDP Act?",
    a: "Not directly. The pending challenges concern other provisions of the Act and Rules, and no provision had been stayed at the time of writing. The Order corrects wording in sections 9(1) and 10(2)(c)(ii) only.",
  },
  {
    q: "Where can I read the official text?",
    a: "The Order is published in the Gazette of India as S.O. 5458(E). Read it together with the DPDP Act, 2023 and the DPDP Rules, 2025; links are in the sources for this guide.",
  },
  {
    q: "Who should own the follow-up on the Order inside an organisation?",
    a: "The data protection or legal team, with input from product owners who run children's and guardian consent journeys and, for likely Significant Data Fiduciaries, from internal audit and the company secretary, who manage audit charters and board papers.",
  },
];

const PART_1 = `
<p class="lg-lead">On 5 October 2026 the Central Government used, for the first time, its power under section 43 of the Digital Personal Data Protection Act, 2023 to "remove difficulties" in giving effect to the Act. The resulting Digital Personal Data Protection (Removal of Difficulties) Order, 2026 changes only three words — but those words sit in two of the Act's most demanding provisions: verifiable consent for children and persons with disabilities, and audits by Significant Data Fiduciaries. This guide explains exactly what changed, why it matters, the legal basis and limits of a removal of difficulties order, and what organisations should update.</p>

<nav class="lg-source-note" aria-label="In this guide"><strong>In this guide:</strong> the Order at a glance · text before and after · what did not change · section 43 explained · the three-year window · laying before Parliament · how courts read removal of difficulties powers · narrow and wide clauses · is a textual correction a difficulty? · removal of difficulties orders in other laws · section 9(1) in depth · children and persons with disabilities · Rules 10 and 11 · guardianship laws · consent journeys · section 10 in depth · data auditor and periodic data audit · Rule 13 · scope of a data audit · engagement letters · who is affected · documents to update · timeline · watch list · myths · reading the Act after the Order · effects for individuals · guardian, nominee and supported decisions · accessible consent · DPIA and data audit · assessment memo · committee questions · consent records for parents and guardians · re-verification · guardianship disputes · data audit evidence pack · choosing a data auditor · what stays children-only · plan to May 2027 · staff note · Act and Rules mapped · Rule 13 wording · key terms · GDPR comparison · drafting lessons · key takeaways · FAQs</nav>

<h2 id="at-a-glance">The Order at a glance</h2>
${table(
  ["Point", "Detail"],
  [
    ["Title", "Digital Personal Data Protection (Removal of Difficulties) Order, 2026"],
    ["Notification", "S.O. 5458(E), Ministry of Electronics and Information Technology"],
    ["Date", "Dated 5 October 2026; in force from 6 October 2026, on publication in the Official Gazette"],
    ["Legal basis", "Section 43(1) of the DPDP Act"],
    ["Provisions changed", "Section 9(1) and section 10(2)(c)(ii)"],
    ["Nature of change", "Textual corrections described as clarifying legislative intent"],
    ["New obligations", "None"],
    ["Commencement dates", "Unchanged — sections 9 and 10 apply from 13 May 2027"],
  ],
  "Key facts"
)}
<p class="lg-source-note">Gazette notification and published analyses.${cite(1, 6, 8, 13)}</p>

<h2 id="before-after">The text before and after</h2>
${table(
  ["Provision", "Before the Order", "After the Order"],
  [
    ["Section 9(1)", "\"…before processing any personal data of a child or a person with disability who has a lawful guardian obtain verifiable consent of the parent of such child or the lawful guardian, as the case may be…\"", "\"…before processing any personal data of a child or <strong>of</strong> a person with disability who has a lawful guardian obtain verifiable consent of the parent of such child or the lawful guardian, as the case may be…\""],
    ["Section 10(2)(c)(ii)", "\"periodic audit\"", "\"periodic <strong>data</strong> audit\""],
  ],
  "Wording changes"
)}
<p class="lg-source-note">Wording from the DPDP Act and reports of the Order's amendments.${cite(1, 2, 5, 7, 8)} Check the Gazette text for the authoritative wording.</p>

<h2 id="why-it-matters">Why three words matter</h2>
<p>Statutes are read word by word, and small drafting gaps can produce arguments that the legislature never intended. In section 9(1), the missing "of" allowed the phrase "a child or a person with disability who has a lawful guardian" to be read as a single composite description — raising the question whether the qualifier "who has a lawful guardian" applied to children too. With "of" inserted, the two categories stand apart: a child, and a person with disability who has a lawful guardian.${cite(7, 8)}</p>
<p>In section 10, the Act already required a Significant Data Fiduciary to appoint an independent data auditor to carry out a "data audit" (section 10(2)(b)), but then listed a "periodic audit" among its other measures (section 10(2)(c)(ii)). The unqualified word "audit" could be read as a general audit of the company's affairs. The Order aligns the two references so that both concern data protection.${cite(2, 6, 7)}</p>
${callout("info", "Corrections, not new law", `<p>Every published analysis reviewed for this guide treats the Order as clarificatory. It does not create a new compliance regime, change the consent mechanism, alter the scope or frequency of audits, or move any deadline.${cite(5, 7, 8, 9)}</p>`)}

<h2 id="unchanged">What did not change</h2>
${table(
  ["Area", "Position after the Order"],
  [
    ["Who must give verifiable consent", "The parent for a child; the lawful guardian for a person with disability who has one"],
    ["How consent is verified", "Rules 10 and 11 of the DPDP Rules, unchanged"],
    ["The ban on tracking and targeted advertising directed at children", "Section 9(3), unchanged"],
    ["Who is a Significant Data Fiduciary", "Still to be notified by the Central Government under section 10(1)"],
    ["Frequency of DPIAs and audits for SDFs", "Rule 13 — once every twelve months, unchanged"],
    ["Penalties", "Up to ₹200 crore for children's obligations and ₹150 crore for SDF obligations, unchanged"],
    ["Commencement", "Sections 9 and 10 from 13 May 2027, unchanged"],
  ],
  "Unchanged by the Order"
)}
<p class="lg-source-note">DPDP Act, DPDP Rules and analyses of the Order.${cite(2, 3, 7, 12, 15)}</p>
`;

const body = PART_1 + ROD_PART_2 + ROD_PART_3 + ROD_PART_4 + ROD_PART_5 + ROD_PART_6 + ROD_PART_8 + ROD_PART_9 + ROD_PART_7;
const content = body + faqSection(faqs) + sourcesSection(sources);

export const rodOrder2026: InsightUpdate = {
  excerpt:
    "The DPDP (Removal of Difficulties) Order, 2026 (S.O. 5458(E)) inserts 'of' in section 9(1) and makes the SDF 'periodic audit' a 'periodic data audit'. The exact changes, section 43 and its limits, Rules 10, 11 and 13, and what to update.",
  content,
  readTime: readTimeOf(content),
  updated: "3 Dec 2026",
  faqs,
  sources,
};
