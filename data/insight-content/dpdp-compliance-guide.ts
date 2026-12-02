// data/insight-content/dpdp-compliance-guide.ts
// Long-form hub guide: running a DPDP Act compliance programme from start to May 2027 and beyond.
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";
import { GUIDE_PART_2 } from "./dpdp-compliance-guide-part2";
import { GUIDE_PART_3 } from "./dpdp-compliance-guide-part3";
import { GUIDE_PART_4 } from "./dpdp-compliance-guide-part4";
import { GUIDE_PART_5 } from "./dpdp-compliance-guide-part5";
import { GUIDE_PART_6 } from "./dpdp-compliance-guide-part6";
import { GUIDE_PART_7 } from "./dpdp-compliance-guide-part7";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 PIB explainer on the Rules · 4 Removal of Difficulties Order · 5 DPBI portal
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.dpdpRulesPib, SRC.rodOrder2026, SRC.dpbiPortal];

const faqs = [
  {
    q: "When do businesses have to comply with the DPDP Act?",
    a: "The DPDP Rules, 2025 were notified on 13 November 2025 with a phased start. The Data Protection Board provisions applied immediately, Consent Manager registration one year later (November 2026), and most business obligations — notices, security safeguards, breach reporting, retention, children's data, Significant Data Fiduciary duties and rights handling — 18 months after notification, in May 2027.",
  },
  {
    q: "Does the DPDP Act apply to small businesses?",
    a: "Yes. The Act has no turnover or headcount threshold: any person that decides why and how digital personal data is processed is a Data Fiduciary. The Government can exempt some classes, such as startups, from certain provisions by notification under section 17(3), but there is no general small-business exemption in the Act.",
  },
  {
    q: "What is the first step towards DPDP compliance?",
    a: "Map your data. List what personal data you collect, from whom, for what purpose, where it is stored, who it is shared with and how long it is kept. Every other step — notices, consent, security, retention and rights — depends on this inventory.",
  },
  {
    q: "What is the maximum penalty under the DPDP Act?",
    a: "Up to ₹250 crore for failing to take reasonable security safeguards to prevent a personal data breach. Other maximums are ₹200 crore (breach intimation and children's duties), ₹150 crore (Significant Data Fiduciary duties), ₹50 crore (any other provision) and ₹10,000 for breach of a Data Principal's duties.",
  },
  {
    q: "Does the DPDP Act apply to paper records?",
    a: "It applies to personal data collected in digital form and to personal data collected in non-digital form and digitised subsequently (section 3(a)). Purely paper records that are never digitised are outside the Act, but most businesses digitise sooner or later.",
  },
  {
    q: "Does the DPDP Act apply to foreign companies?",
    a: "Yes, if they process digital personal data outside India in connection with any activity related to offering goods or services to Data Principals within India (section 3(b)).",
  },
  {
    q: "Is publicly available data covered?",
    a: "Personal data made or caused to be made publicly available by the Data Principal herself, or by another person under a legal obligation to publish it, is outside the Act (section 3(c)(ii)). Other data that happens to be accessible online is not automatically excluded.",
  },
  {
    q: "Do we need a Data Protection Officer?",
    a: "Only Significant Data Fiduciaries must appoint a DPO based in India (section 10). Every other Data Fiduciary must publish the business contact information of a person who can answer Data Principals' questions about processing (Rule 9).",
  },
  {
    q: "Is there a legitimate interests ground like in the GDPR?",
    a: "No. Processing is lawful only with consent or for one of the certain legitimate uses listed in section 7, such as the specified purpose for which a person voluntarily provided data, legal obligations, medical emergencies and employment purposes.",
  },
  {
    q: "Do we have to report every data breach?",
    a: "Yes. The DPDP Act has no risk threshold: every personal data breach must be intimated to the Board and to each affected Data Principal, with a detailed report to the Board within 72 hours under Rule 7.",
  },
  {
    q: "How long does DPDP compliance take?",
    a: "For a mid-sized business, typically six to twelve months for the core programme — inventory, notices, consent, security, vendors, retention, rights and breach readiness — and ongoing work after that. Large and complex organisations often need longer.",
  },
  {
    q: "Who in the company is responsible for DPDP compliance?",
    a: "The company, as Data Fiduciary, is legally responsible. In practice a named privacy lead runs the programme with support from IT, security, legal, HR, marketing and procurement, and the board oversees it. See our guide on director liability.",
  },
  {
    q: "Can the Board block our website or app?",
    a: "Section 37 lets the Central Government, on a reference from the Board, block public access to information enabling a Data Fiduciary to offer goods or services in India where the Board has imposed penalties on it in two or more instances and advises blocking. It is a last resort.",
  },
  {
    q: "Can we appeal a Board decision?",
    a: "Yes. A person aggrieved by an order or direction of the Board can appeal to the Appellate Tribunal — the Telecom Disputes Settlement and Appellate Tribunal — within 60 days (section 29).",
  },
  {
    q: "What is a voluntary undertaking?",
    a: "Section 32 lets the Board accept a voluntary undertaking from a person to take or refrain from specified actions at any stage of an inquiry. Accepting it bars proceedings on the matter covered, unless the person fails to comply.",
  },
  {
    q: "Do the Rules apply to government departments?",
    a: "Yes, the State and its instrumentalities are Data Fiduciaries, with specific exemptions. Section 17(2)(a) allows notified instrumentalities to be exempted for certain purposes, section 17(4) relieves the State from the erasure duties in sections 8(7) and 12(3), and Rule 5 sets standards for processing to provide subsidies, benefits, services, licences and permits.",
  },
  {
    q: "Is there a compliance certificate we can obtain?",
    a: "No official DPDP certification exists. Independent audits, security certifications and readiness assessments are useful evidence, but compliance is judged by what you actually do if the Board inquires.",
  },
  {
    q: "What changed with the Removal of Difficulties Order in 2026?",
    a: "The DPDP (Removal of Difficulties) Order, 2026 of 5 October 2026 made adjustments to resolve difficulties in applying the Act, including clarifying the wording on verifiable consent for children and persons with disability in section 9(1). Check the Order for its full scope.",
  },
  {
    q: "What are the certain legitimate uses in section 7?",
    a: "Nine closed situations: the specified purpose for which a person voluntarily provided data; certain State subsidies, benefits and functions; legal obligations to disclose to the State; complying with judgments and orders; medical emergencies; epidemics; disasters and breakdowns of public order; and employment purposes. Anything else needs consent.",
  },
  {
    q: "What must a DPDP notice contain?",
    a: "Under Rule 3, it must be understandable on its own and include at least an itemised description of the personal data, the specified purposes and the goods or services they enable, and the link and means to withdraw consent, exercise rights and complain to the Board.",
  },
  {
    q: "What is the minimum security a small business needs?",
    a: "Rule 6 applies to everyone: encryption or masking, access control, logging and monitoring, backups, logs kept for at least a year, processor contract terms and organisational measures. For a small team that usually means MFA, encrypted devices, business-only systems, prompt access removal, logging, updates and vendor contracts.",
  },
  {
    q: "Are transfers of personal data outside India allowed?",
    a: "Yes, unless the destination is restricted by a notification under section 16. Laws providing higher protection, such as RBI's payment data storage rule, continue to apply, and Rule 15 adds any requirements the Government sets about foreign State access.",
  },
  {
    q: "Which policies do we need for DPDP compliance?",
    a: "The Act does not list them, but most organisations need an external privacy policy, Rule 3 notices, an employee notice, an internal data protection policy, an information security policy, a breach response plan, a retention schedule, a rights and grievance procedure and a vendor management procedure.",
  },
  {
    q: "Who needs DPDP training?",
    a: "Everyone who handles personal data needs basic awareness, and some teams need more: customer service for rights requests, marketing for consent, engineering for privacy reviews, HR for employee data, procurement for vendors, and the incident team for breach timelines. Leadership needs a briefing on obligations and oversight.",
  },
  {
    q: "What should a Data Processor do to prepare?",
    a: "Expect customers to require processing only on instructions, Rule 6 security, breach notice within hours, help with rights and erasure, a sub-processor list and deletion at contract end. Preparing a standard DPA and evidence pack speeds up every customer review.",
  },
  {
    q: "Does the DPDP Act apply to NGOs and charities?",
    a: "Yes. There is no exemption for non-profits. Donor, beneficiary and volunteer data processed digitally — including field data collected on paper and later digitised — is covered, and NGOs need notices, lawful grounds, security and the other duties like any Data Fiduciary.",
  },
  {
    q: "Is employee data covered by the DPDP Act?",
    a: "Yes. Section 7(i) allows processing for employment purposes without consent, but notices, security, retention, breach intimation and other duties still apply to employee and candidate data.",
  },
  {
    q: "Can we rely on our ISO 27001 certification for DPDP security?",
    a: "It helps but is not enough by itself. Map your controls to each item in Rule 6, including retention of logs for at least one year and security terms in processor contracts, and close any gaps.",
  },
  {
    q: "What happens if someone files a false complaint against us?",
    a: "Section 28 lets the Board close complaints without sufficient grounds and issue a warning or impose costs on the complainant if it finds a complaint false or frivolous. Section 15 also makes filing false or frivolous grievances a breach of the Data Principal's duties, with a penalty of up to ₹10,000.",
  },
  {
    q: "Do we need to register with the Data Protection Board?",
    a: "No. Ordinary Data Fiduciaries do not register. Only Consent Managers must register with the Board, under section 6(9) and Rule 4.",
  },
  {
    q: "How often should the data inventory be updated?",
    a: "At least once a year, and whenever a new product, purpose, vendor, channel or country is added. An out-of-date inventory undermines notices, retention, rights handling and breach response.",
  },
  {
    q: "What usually makes DPDP programmes fail?",
    a: "Ownership and execution rather than legal interpretation: no single accountable lead, an inventory that never finishes, engineering changes that keep slipping, vendors who will not sign contracts, and policies that are approved but not followed in practice.",
  },
  {
    q: "Should we wait for more guidance from the Board before acting?",
    a: "No. The Act and Rules already set the core duties and dates. Guidance may refine details, but inventories, notices, consent, security, breach readiness, vendor contracts and rights handling are needed whatever it says.",
  },
  {
    q: "Where can I read the text of a specific section or Rule?",
    a: "Our provisions pages set out every section of the DPDP Act and every DPDP Rule with plain-language notes and cross-references, starting from the provisions index and the DPDP Rules hub.",
  },
];

const PART_1 = `
<p class="lg-lead">India's Digital Personal Data Protection Act, 2023 (DPDP Act) and the DPDP Rules, 2025 turn privacy into a legal duty for almost every business that handles customer, employee or vendor data digitally. Compliance follows a clear sequence. This guide is the hub: who is covered, the phased timeline, every obligation mapped to its section and Rule, a ten-step roadmap with deliverables, how to run the programme, how the Board enforces, and the evidence to keep. It links to our detailed guides for each topic.</p>

<nav class="lg-source-note" aria-label="In this guide"><strong>In this guide:</strong> who must comply · exemptions · key definitions · the timeline · section 7 legitimate uses · a Rule 3 notice skeleton · security baseline · SDF indicators · transfers in brief · the obligations matrix · the ten-step roadmap · deliverables per step · running the programme · roles · budget · maturity model · sector quick map · board reporting · KPIs · five scenarios · other Indian laws · annual calendar · Board inquiry readiness · 25-point self-assessment · the policy set · training plan · if you are a processor · how the Board enforces · appeals and undertakings · Data Principal duties · the evidence to keep · common mistakes · myths · six-month plan · FAQs</nav>

<h2 id="who-must-comply">Who must comply</h2>
<p>The Act applies to the processing of digital personal data within India, whether collected in digital form or collected offline and digitised later, and to processing outside India if it is connected with any activity related to offering goods or services to Data Principals in India (section 3).${cite(1)} The person who decides the purpose and means of processing is the <strong>Data Fiduciary</strong>; a person processing on its behalf is a <strong>Data Processor</strong>.</p>
${table(
  ["Situation", "Covered?"],
  [
    ["Indian company processing customer and employee data", "Yes"],
    ["Sole proprietor, partnership, LLP, trust, society or NGO", "Yes — \"person\" includes them"],
    ["Government departments and public authorities", "Yes, with specific exemptions under section 17"],
    ["Foreign company selling online to people in India", "Yes, for that processing (section 3(b))"],
    ["Foreign company with no Indian customers, using an Indian vendor", "The Indian vendor's processing of non-residents' data is largely exempt under section 17(1)(d)"],
    ["An individual keeping contacts on a phone for personal use", "No — personal or domestic purpose (section 3(c)(i))"],
    ["Data a person published about herself on a public profile", "No — made publicly available by the Data Principal (section 3(c)(ii))"],
    ["Paper registers never digitised", "No — but covered once digitised"],
  ],
  "Does the DPDP Act apply?"
)}
<p>There is no size threshold. Extra duties apply only to companies the Government notifies as <a href="/insight/significant-data-fiduciary-readiness">Significant Data Fiduciaries</a>.</p>

<h2 id="exemptions">Exemptions in section 17</h2>
<p>Section 17(1) removes most obligations — Chapter II except section 8(1) and 8(5), Chapter III and section 16 — in specific situations.${cite(1)}</p>
${table(
  ["Clause", "Situation"],
  [
    ["17(1)(a)", "Processing necessary to enforce a legal right or claim"],
    ["17(1)(b)", "Processing by courts, tribunals and bodies with judicial, quasi-judicial, regulatory or supervisory functions, where necessary for those functions"],
    ["17(1)(c)", "Processing in the interests of prevention, detection, investigation or prosecution of offences"],
    ["17(1)(d)", "Processing in India of non-residents' data under a contract with a person outside India"],
    ["17(1)(e)", "Processing necessary for a court- or tribunal-approved scheme of compromise, arrangement, merger, amalgamation or similar"],
    ["17(1)(f)", "Processing to ascertain the financial information, assets and liabilities of a person who has defaulted on a loan or advance"],
  ],
  "Section 17(1) exemptions"
)}
<p>Further, section 17(2) lets the Government exempt notified State instrumentalities for specified interests, and exempts processing for research, archiving or statistical purposes if the data is not used for decisions specific to a Data Principal and the standards in Rule 16 and the Second Schedule are followed.${cite(1, 2)} Section 17(3) allows notified Data Fiduciaries or classes, including startups, to be exempted from sections 5, 8(3), 8(7), 10 and 11. Section 17(5) lets the Government, within five years of commencement, declare that any provision shall not apply to specified Data Fiduciaries for a period.</p>
${callout("warn", "Exemptions are narrow", "<p>Each exemption covers a specific purpose, and sections 8(1) and 8(5) — accountability and security — survive them all. Record any exemption you rely on, for which processing, and why.</p>")}

<h2 id="definitions">Key definitions</h2>
${table(
  ["Term", "Section", "Meaning in short"],
  [
    ["Personal data", "2(t)", "Any data about an individual who is identifiable by or in relation to that data"],
    ["Digital personal data", "2(n)", "Personal data in digital form"],
    ["Processing", "2(x)", "Wholly or partly automated operations on digital personal data — collection, recording, storage, use, sharing, erasure and more"],
    ["Data Principal", "2(j)", "The individual the data relates to; for a child, includes the parent; for a person with disability, the lawful guardian"],
    ["Data Fiduciary", "2(i)", "A person who alone or with others determines the purpose and means of processing"],
    ["Data Processor", "2(k)", "A person who processes on behalf of a Data Fiduciary"],
    ["Consent Manager", "2(g)", "A person registered with the Board that lets Data Principals give, manage, review and withdraw consent"],
    ["Child", "2(f)", "An individual who has not completed 18 years"],
    ["Personal data breach", "2(u)", "Unauthorised processing or accidental disclosure, acquisition, sharing, use, alteration, destruction or loss of access that compromises confidentiality, integrity or availability"],
    ["Significant Data Fiduciary", "2(z)", "A Data Fiduciary or class notified under section 10"],
  ],
  "Definitions you will use every day"
)}
<p>See the <a href="/glossary">glossary</a> and <a href="/dpdpa-act/section-2">section 2</a> for the full list.</p>

<h2 id="timeline">The compliance timeline</h2>
<p>The DPDP Rules, 2025 were notified on 13 November 2025 and came into force in three phases, with matching commencement of the Act's sections.${cite(2, 3)}</p>
${table(
  ["Phase", "What applies", "When"],
  [
    ["Immediately", "Definitions; establishment and functioning of the Data Protection Board (Rules 1, 2 and 17–21; sections 18–26, 35, 38–43 and parts of section 44)", "13 November 2025"],
    ["After 1 year", "Registration and obligations of Consent Managers (Rule 4; section 6(9) and section 27(1)(d))", "13 November 2026"],
    ["After 18 months", "Notice, consent, security safeguards, breach intimation, retention, contact details, children's data, Significant Data Fiduciary duties, rights, cross-border transfers, Board complaints and penalties (Rules 3, 5–16, 22 and 23; remaining sections)", "May 2027"],
  ],
  "Phased commencement"
)}
<p>The Board's online portal has been live at dpbi.gov.in since 13 November 2026.${cite(5)} The DPDP (Removal of Difficulties) Order, 2026 of 5 October 2026 made adjustments to the text, including to section 9(1).${cite(4)}</p>
${callout("warn", "Do not wait for the last phase", "<p>Most of the work — data mapping, rewriting notices, rebuilding consent flows, renegotiating vendor contracts and fixing retention — takes six to twelve months in a mid-sized business. With May 2027 a few months away, programmes that have not started need to start now.</p>")}
`;

const body = PART_1 + GUIDE_PART_6 + GUIDE_PART_2 + GUIDE_PART_3 + GUIDE_PART_5 + GUIDE_PART_7 + GUIDE_PART_4;
const content = body + faqSection(faqs) + sourcesSection(sources);

export const dpdpComplianceGuide: InsightUpdate = {
  excerpt:
    "The complete DPDP Act compliance guide: who is covered and exempt, the phased timeline to May 2027, every obligation mapped to its section and Rule, a ten-step roadmap with deliverables, programme roles and budget, Board enforcement, and the evidence to keep.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
