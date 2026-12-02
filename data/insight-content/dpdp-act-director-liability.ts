// data/insight-content/dpdp-act-director-liability.ts
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";
import { DL_PART_2 } from "./dpdp-act-director-liability-part2";
import { DL_PART_3 } from "./dpdp-act-director-liability-part3";
import { DL_PART_4 } from "./dpdp-act-director-liability-part4";
import { DL_PART_5 } from "./dpdp-act-director-liability-part5";
import { DL_PART_6 } from "./dpdp-act-director-liability-part6";
import { DL_PART_7 } from "./dpdp-act-director-liability-part7";
import { DL_PART_8 } from "./dpdp-act-director-liability-part8";
import { DL_PART_9 } from "./dpdp-act-director-liability-part9";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 IT Act · 4 KS&K director liability · 5 ICSI Chartered Secretary · 6 Section 149(12) analysis
// 7 SEBI LODR Reg 21 · 8 RBI IT governance directions · 9 CERT-In · 10 SDF proposal 2026 · 11 Sector cyber frameworks
// 12 DPDP Rules explainer · 13 Korea PIPA 2026 · 14 GDPR
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.itAct2000, SRC.kskDirector, SRC.icsiDpdpBoard, SRC.idLiability149, SRC.lodrReg21, SRC.rbiItGov2023, SRC.certIn, SRC.sdfProposal2026, SRC.cyberIndia2026, SRC.dpdpRulesPib, SRC.koreaPipa2026, SRC.gdpr];

const faqs = [
  {
    q: "Are directors personally liable under the DPDP Act?",
    a: "Not automatically. The DPDP Act imposes duties and monetary penalties on the Data Fiduciary, and it has no provision making directors or officers vicariously liable for the company's contraventions. Directors' exposure comes mainly from their duties under company law, sector regulation and other statutes such as the IT Act.",
  },
  {
    q: "Who pays a DPDP penalty?",
    a: "The person on whom the Board imposes it — usually the Data Fiduciary, which is typically a company. 'Person' under section 2(s) includes individuals, companies, firms and other bodies, so an individual who is a Data Fiduciary can be penalised in that capacity.",
  },
  {
    q: "Does the DPDP Act create any criminal offences?",
    a: "No. The DPDP Act provides for civil monetary penalties imposed by the Data Protection Board, not criminal offences. Criminal provisions in other laws, such as the IT Act, continue to apply where their conditions are met.",
  },
  {
    q: "What is the maximum DPDP penalty?",
    a: "Up to ₹250 crore for failing to take reasonable security safeguards to prevent a personal data breach. Other maximums include ₹200 crore for failing to notify a breach or breaching children's data obligations, ₹150 crore for breaching Significant Data Fiduciary obligations and ₹50 crore for other breaches.",
  },
  {
    q: "Can independent directors be held liable for data protection failures?",
    a: "Under section 149(12) of the Companies Act, an independent or non-executive director is liable only for acts of omission or commission that occurred with their knowledge, attributable through board processes, and with their consent or connivance, or where they did not act diligently. Diligent oversight is therefore the main protection.",
  },
  {
    q: "Does section 85 of the IT Act still matter?",
    a: "Yes, for offences under the IT Act. Section 85 makes persons in charge of and responsible for a company's business liable for the company's IT Act offences unless they prove lack of knowledge or due diligence. Section 43A, the old compensation provision for data protection failures, was omitted by the DPDP Act.",
  },
  {
    q: "Does the directors' responsibility statement cover DPDP compliance?",
    a: "Section 134(5)(f) of the Companies Act requires directors to state that they devised proper systems to ensure compliance with all applicable laws and that those systems were adequate and operating effectively. The DPDP Act is an applicable law, so the statement should be supported by evidence of a working compliance system.",
  },
  {
    q: "Must a listed company's risk management committee cover data protection?",
    a: "SEBI LODR Regulation 21 requires the functions delegated to the risk management committee of specified listed entities to specifically cover cyber security, and its risk framework includes information and cyber security risks. Personal data protection fits squarely within that remit.",
  },
  {
    q: "What does the RBI expect of bank and NBFC boards on IT risk?",
    a: "The RBI's IT governance directions of November 2023 require a board-level IT Strategy Committee of at least three directors chaired by an independent director, meeting at least quarterly, board approval and annual review of IT and information security policies, and a Chief Information Security Officer.",
  },
  {
    q: "Is the DPO personally liable under the DPDP Act?",
    a: "No. The Act does not impose penalties on the DPO personally for the Data Fiduciary's contraventions. For Significant Data Fiduciaries, the DPO must be based in India and responsible to the board of directors.",
  },
  {
    q: "Can the Government block a company's platform for data protection failures?",
    a: "Under section 37, the Central Government may, on a reference from the Data Protection Board and after giving an opportunity of being heard, block public access to a Data Fiduciary's computer resource or platform where penalties have been imposed in two or more instances and it is in the interest of the general public.",
  },
  {
    q: "Should data protection appear in the board's report?",
    a: "Data protection and cyber risk belong in the risk management statement under section 134(3)(n), and the ICSI has suggested disclosing the company's DPDP compliance posture in the board's report. Disclosures should be accurate and not overstate readiness.",
  },
  {
    q: "Can the secretarial audit cover DPDP compliance?",
    a: "Yes. The DPDP Act is an applicable law for most companies, and the ICSI has suggested extending the secretarial audit under section 204 of the Companies Act to cover DPDP compliance.",
  },
  {
    q: "Do nominee directors have different duties on data protection?",
    a: "No. Nominee directors owe the same duties to the company as other directors. Investors increasingly ask portfolio companies about DPDP readiness, and nominee directors often raise it at board level.",
  },
  {
    q: "Does D&O insurance cover data protection claims?",
    a: "It depends on the policy. Check whether investigation and defence costs for regulatory inquiries are covered, whether there are data or cyber exclusions, how the D&O and cyber policies interact, and whether penalties are insurable under the policy and the law.",
  },
  {
    q: "What should directors ask after a major breach?",
    a: "When the company became aware and whether the Board and affected people were notified without delay; whether the 72-hour report and any CERT-In report were filed; the root cause and whether it had been flagged before; the position on penalties and undertakings; and who owns each remediation action and when the board will be briefed again.",
  },
  {
    q: "Is a government company exempt from the DPDP Act?",
    a: "Not automatically. The State has specific legitimate uses under section 7, and the Government may exempt notified instrumentalities under section 17(2)(a). Unless a notification covers the company, the Act applies and its board has ordinary Companies Act duties.",
  },
  {
    q: "How can board minutes help directors?",
    a: "Minutes show what information directors received, the questions they asked, the decisions they took and the follow-up required. Under section 149(12), knowledge attributable through board processes and diligence both matter, so detailed minutes help independent and non-executive directors show they acted diligently.",
  },
  {
    q: "Can directors be summoned by the Data Protection Board?",
    a: "Yes, as witnesses. Under section 28, the Board has civil court powers to summon and examine any person on oath, receive evidence on affidavit and require documents to be produced. Directors are not penalised under the Act, but they may be asked what the company knew and did.",
  },
  {
    q: "Who should approve a voluntary undertaking to the Board?",
    a: "Usually the board of directors. An undertaking under section 32 commits the company to specified actions, timelines or publicity, and failing to honour it is treated as a breach of the Act, so it needs clear ownership and progress reporting.",
  },
  {
    q: "What should a first DPDP board paper include?",
    a: "Its purpose, the key duties and deadlines, a summary of the company's personal data, a gap assessment by area, the top risks with owners, a plan and budget to May 2027, the decisions sought and the date of the next report.",
  },
  {
    q: "Are directors of EdTech and gaming companies at greater risk?",
    a: "Their companies carry heavier obligations for children's data, with penalties of up to ₹200 crore for breaching them. Directors are not personally penalised, but boards should receive specific reporting on age assurance, parental consent and advertising practices.",
  },
  {
    q: "Is DPDP compliance an IT matter or a board matter?",
    a: "Both, but it should be governed as a compliance and risk programme with business owners, not left to IT alone. Notices, consent, vendor contracts, retention and breach response all involve business decisions that the board oversees.",
  },
  {
    q: "Can a company's DPDP penalty be passed on to directors?",
    a: "The DPDP Act does not provide for it. The penalty is imposed on the person found in breach — usually the company. Whether a company could pursue individuals under general law for losses is a separate question that depends on the facts and on company law, and directors should take advice if it arises.",
  },
  {
    q: "Do startup founders who are directors face more risk?",
    a: "Not under the DPDP Act itself, which penalises the company. But founders who also run product and engineering are closer to the decisions, so for IT Act offences section 85 focuses on those in charge of the business, and they would need to show due diligence. A basic compliance programme before scaling is the practical answer.",
  },
  {
    q: "How often should the board discuss data protection?",
    a: "At least twice a year for most companies, and at every meeting of the responsible committee. Listed entities' risk management committees must meet at least twice a year, and RBI-regulated IT Strategy Committees at least quarterly, giving natural slots for DPDP reporting.",
  },
  {
    q: "What is the single most useful thing a board can do now?",
    a: "Name an accountable executive for DPDP compliance, receive a gap assessment with a plan and budget to May 2027, assign a committee to oversee it, and record each review and follow-up in the minutes. That creates both a working programme and evidence of diligent oversight.",
  },
  {
    q: "Does the GDPR impose personal liability on directors?",
    a: "The GDPR's administrative fines are imposed on controllers and processors. Whether directors can be personally liable depends on each EU country's national law, so Indian groups with European operations should check local rules.",
  },
];

const PART_1 = `
<p class="lg-lead">When a company faces a penalty of up to ₹250 crore, directors naturally ask: can this reach me personally? Under India's Digital Personal Data Protection Act, 2023 (DPDP Act), the direct answer is reassuring — the Act places its duties and penalties on the Data Fiduciary, not on directors. But that is not the whole answer. Company law duties of care, board responsibility statements, sector regulators' governance rules, the surviving provisions of the IT Act and the practical scrutiny that follows a major breach all bring data protection into the boardroom. This guide explains where directors' exposure really lies and what an effective board oversight programme looks like.</p>

<nav class="lg-source-note" aria-label="In this guide"><strong>In this guide:</strong> the short answer · who bears penalties · the penalty schedule · why boards still care · the DPDP Act's design · IT Act provisions that survive · employees and individuals · Significant Data Fiduciaries and the board · Companies Act duties · independent directors · board reports and secretarial audit · listed entities · banks and NBFCs · other regulated sectors · D&O insurance · board oversight programme · reporting dashboard · annual calendar · sample resolution · committee charter · minutes as evidence · scenarios · global comparison · myths · checklist · senior officers · the DPO and the board · groups and nominee directors · foreign-owned subsidiaries · government companies · reliance and skills · board timeline · questions after an incident · the Board's inquiry powers · voluntary undertakings · approving the policy · red flags · board decisions · oversight by company type · sample board paper · vendor questions · children's data businesses · other laws · common board mistakes · key takeaways · FAQs</nav>

<h2 id="short-answer">The short answer</h2>
${callout("key", "No automatic personal liability under the DPDP Act", "<p>The DPDP Act does not contain an 'offences by companies' clause, does not create criminal offences, and does not make directors vicariously liable for the company's contraventions. Its obligations fall on the Data Fiduciary, and penalties are imposed on the person found in breach — usually the company.</p>")}
<p>Commentators agree that the Act does not generally provide for automatic personal liability of directors, while stressing that the absence of express liability does not remove governance obligations under broader corporate law.${cite(1, 4)} The Institute of Company Secretaries of India has described the effect as institutional accountability at board level rather than personal criminal exposure.${cite(5)}</p>

<h2 id="who-pays">Who bears DPDP penalties</h2>
<p>The Data Protection Board imposes monetary penalties on a "person" found to have committed a significant breach (section 33). "Person" is defined broadly in section 2(s) to include an individual, a Hindu undivided family, a company, a firm, an association of persons or body of individuals, the State and every artificial juristic person.${cite(1)} In practice the person in breach is the Data Fiduciary — the entity that decides the purpose and means of processing.</p>
${table(
  ["Breach", "Maximum penalty"],
  [
    ["Failure to take reasonable security safeguards to prevent a personal data breach (section 8(5))", "₹250 crore"],
    ["Failure to notify the Board or affected Data Principals of a breach (section 8(6))", "₹200 crore"],
    ["Breach of additional obligations for children (section 9)", "₹200 crore"],
    ["Breach of additional obligations of Significant Data Fiduciaries (section 10)", "₹150 crore"],
    ["Breach of duties of Data Principals (section 15)", "₹10,000"],
    ["Breach of a voluntary undertaking accepted by the Board (section 32)", "Up to the amount applicable to the breach for which proceedings were instituted"],
    ["Breach of any other provision of the Act or Rules", "₹50 crore"],
  ],
  "The Schedule to the DPDP Act"
)}
<p class="lg-source-note">Schedule to the DPDP Act.${cite(1)} Penalties are credited to the Consolidated Fund of India (section 34), not paid as compensation to individuals.</p>

<h2 id="why-care">Why boards still care</h2>
${table(
  ["Source of exposure", "How it reaches directors"],
  [
    ["Company law", "Duties of good faith, care, skill and diligence; responsibility statements on compliance systems in the board's report"],
    ["Sector regulators", "Board-level governance requirements for cyber and IT risk in banking, securities and other sectors"],
    ["IT Act", "Section 85 liability of persons in charge for the company's IT Act offences"],
    ["Shareholders and lenders", "Questions, claims and covenant issues after a major incident"],
    ["Reputation and enterprise value", "Customer loss, valuation impact and governance ratings"],
    ["The size of the penalty", "A fine of up to ₹250 crore is a board-level financial risk in itself"],
  ],
  "Where directors' exposure comes from"
)}
<p class="lg-source-note">Drawn from the DPDP Act, the IT Act and published commentary.${cite(1, 3, 4)}</p>
`;

const body = PART_1 + DL_PART_2 + DL_PART_3 + DL_PART_4 + DL_PART_5 + DL_PART_6 + DL_PART_7 + DL_PART_8 + DL_PART_9;
const content = body + faqSection(faqs) + sourcesSection(sources);

export const directorLiability: InsightUpdate = {
  excerpt:
    "Are directors personally liable under India's DPDP Act? Who bears penalties of up to ₹250 crore, how Companies Act duties, section 149(12), SEBI and RBI governance rules and the IT Act create board-level exposure, and a practical board oversight programme.",
  content,
  readTime: readTimeOf(content),
  updated: "2 Dec 2026",
  faqs,
  sources,
};
