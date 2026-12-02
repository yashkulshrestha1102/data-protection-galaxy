// data/insight-content/significant-data-fiduciary-readiness.ts
// Long-form guide: Significant Data Fiduciary designation and readiness under section 10 and Rule 13.
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";
import { SDF_PART_2 } from "./significant-data-fiduciary-readiness-part2";
import { SDF_PART_3 } from "./significant-data-fiduciary-readiness-part3";
import { SDF_PART_4 } from "./significant-data-fiduciary-readiness-part4";
import { SDF_PART_5 } from "./significant-data-fiduciary-readiness-part5";
import { SDF_PART_6 } from "./significant-data-fiduciary-readiness-part6";
import { SDF_PART_7 } from "./significant-data-fiduciary-readiness-part7";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 PIB explainer · 4 RoD Order briefing · 5 2026 MeitY proposal report · 6 status review Aug 2026
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.dpdpRulesPib, SRC.rodOrderBriefing, SRC.sdfProposal2026, SRC.xborderStatus2026];

const faqs = [
  {
    q: "What is a Significant Data Fiduciary under the DPDP Act?",
    a: "A Data Fiduciary, or class of Data Fiduciaries, that the Central Government notifies under section 10(1) based on factors such as the volume and sensitivity of personal data, the risk to Data Principals' rights, and possible impact on India's sovereignty and integrity, electoral democracy, security of the State and public order.",
  },
  {
    q: "What extra obligations does a Significant Data Fiduciary have?",
    a: "It must appoint a Data Protection Officer based in India who is responsible to its board, appoint an independent data auditor, and carry out periodic Data Protection Impact Assessments and audits. Rule 13 requires the DPIA and audit once every 12 months, a report of significant observations to the Data Protection Board, due diligence on algorithmic software, and keeping specified data in India where the Government requires it.",
  },
  {
    q: "Can a company decide for itself that it is a Significant Data Fiduciary?",
    a: "No. Designation happens only through a Central Government notification. Companies can and should assess how likely designation is, so that they are ready if notified.",
  },
  {
    q: "What is the penalty for breaching Significant Data Fiduciary obligations?",
    a: "Up to ₹150 crore under the Schedule to the DPDP Act, set by the Board considering the factors in section 33(2).",
  },
  {
    q: "Has any company been notified as a Significant Data Fiduciary yet?",
    a: "Not as far as public commentary up to late 2026 shows. MeitY consulted stakeholders in early 2026 on bringing SDF-related provisions forward, but businesses should check the Gazette and MeitY announcements for the current position rather than rely on any list.",
  },
  {
    q: "Can a whole class of companies be notified as SDFs?",
    a: "Yes. Section 10(1) allows the Government to notify any Data Fiduciary or class of Data Fiduciaries, so a sector or a type of service could be designated together.",
  },
  {
    q: "Must the DPO be a full-time employee?",
    a: "Section 10(2)(a) requires an individual based in India, responsible to the board of directors or similar governing body, who represents the SDF and is the point of contact for grievance redressal. The Act does not say full-time employee, but the role's responsibilities and board reporting make a dedicated senior person the practical choice for most SDFs.",
  },
  {
    q: "Who can be the independent data auditor?",
    a: "The Act requires the auditor to be independent and to carry out a data audit evaluating the SDF's compliance. It does not prescribe qualifications. Choose a firm or individual with data protection and technical audit capability and no conflicts, such as having designed the controls being audited.",
  },
  {
    q: "What does the DPIA have to contain?",
    a: "Section 10(2)(c)(i) describes it as a process comprising a description of the rights of Data Principals and the purpose of processing, assessment and management of the risk to their rights, and other matters prescribed. Rule 13 requires it every 12 months.",
  },
  {
    q: "Does the auditor's report go to the Data Protection Board?",
    a: "Yes. Rule 13(2) requires the SDF to ensure that the person carrying out the DPIA and audit furnishes the Board a report containing significant observations.",
  },
  {
    q: "What is algorithmic due diligence?",
    a: "Rule 13(3) requires an SDF to verify that technical measures, including algorithmic software it uses for hosting, display, uploading, modification, publishing, transmission, storage, updating or sharing personal data, are not likely to pose a risk to Data Principals' rights.",
  },
  {
    q: "Does every SDF have to localise data?",
    a: "No. Rule 13(4) applies only to personal data the Central Government specifies on a committee's recommendation. That data, and the traffic data pertaining to its flow, must not be transferred outside India. Unspecified data follows the general section 16 position.",
  },
  {
    q: "When do the SDF obligations start?",
    a: "Section 10 and Rule 13 are in the phase that begins 18 months after the Rules were notified on 13 November 2025 — May 2027 — unless the timeline is changed. Obligations bite on a company once it is notified, and the 12-month DPIA and audit cycle runs from the date of notification.",
  },
  {
    q: "What did the Removal of Difficulties Order change for SDFs?",
    a: "The DPDP (Removal of Difficulties) Order, 2026 replaced \"audit\" with \"data audit\" in section 10(2)(c)(ii), tying the periodic audit to data protection compliance rather than a general audit.",
  },
  {
    q: "Is a SaaS processor at risk of SDF designation for its customers' data?",
    a: "Designation attaches to a Data Fiduciary. For data a SaaS company processes only as a processor for customers, the customers are the Data Fiduciaries. A SaaS company could still be designated for data it processes as a fiduciary.",
  },
  {
    q: "Can startups be notified as SDFs?",
    a: "Nothing in section 10 excludes them. The factors are about volume, sensitivity and impact, not company age. A fast-growing consumer startup processing sensitive data at scale could be a candidate.",
  },
  {
    q: "How do SDF duties compare with the GDPR?",
    a: "Both require DPOs and DPIAs in some cases, but India adds an annual independent data audit with significant observations sent to the Board, a DPO based in India responsible to the board, algorithmic due diligence, and possible localisation of specified data. The GDPR triggers its duties by processing type rather than by government notification.",
  },
  {
    q: "Can a group appoint one DPO for several notified companies?",
    a: "The Act requires each SDF to appoint a DPO meeting section 10(2)(a). A group can share methods, tools and a group-level lead, but each notified entity should have a DPO who is based in India and responsible to its board, unless one individual can genuinely meet that test for each entity.",
  },
  {
    q: "What should the DPO report to the board each quarter?",
    a: "DPIA progress and open mitigations, audit status and findings, breaches and Rule 7 intimations, rights and grievance metrics, algorithm reviews, localisation status, regulatory developments and decisions the board needs to take.",
  },
  {
    q: "Is the SDF DPIA the same as a GDPR DPIA?",
    a: "Similar in method, but the DPDP DPIA must describe Data Principals' rights and purposes and assess and manage risks to those rights, every 12 months from notification, and its significant observations are reported to the Board. A GDPR DPIA is required for likely high-risk processing and is not routinely sent to a regulator.",
  },
  {
    q: "What evidence should an SDF keep?",
    a: "The DPO appointment and charter, auditor engagement and independence, the annual DPIA and risk register, the data audit report and significant observations, algorithm due diligence records, data location records for specified data, board minutes, and all general compliance evidence.",
  },
  {
    q: "Are significant social media intermediaries automatically SDFs?",
    a: "No. Significant social media intermediary is a category under the IT Intermediary Rules, 2021. SDF status under the DPDP Act requires a separate notification under section 10(1), although large social media platforms engage several of the section 10 factors.",
  },
  {
    q: "What should an SDF do in the first 90 days after an unexpected notification?",
    a: "Pass a board resolution, appoint and publish the DPO, engage an independent data auditor, set the DPIA scope and timetable, check whether any data has been specified under Rule 13(4), and brief the board on the first-year plan.",
  },
  {
    q: "Do SDFs have different breach reporting deadlines?",
    a: "No. Rule 7 applies to every Data Fiduciary: intimation to affected people without delay and a detailed report to the Board within 72 hours. At SDF scale, the challenge is reaching potentially millions of people quickly and handling the questions that follow.",
  },
  {
    q: "What should we ask a prospective independent data auditor?",
    a: "Their data protection audit experience, team expertise, how they test systems and algorithms, any work that could affect independence, how they will report significant observations to the Board under Rule 13(2), how they protect your data during the audit and how they handle disagreements.",
  },
  {
    q: "Who should sign off the annual DPIA?",
    a: "The business owner confirms the description and owns mitigations, the DPO gives an independent view on method and residual risk, legal confirms grounds, and an accountable executive accepts residual risk. The board or a committee should review the summary.",
  },
  {
    q: "What findings are most common in a first data audit?",
    a: "Inventory gaps, weak consent records, withdrawals that do not reach every system, short log retention, processors without proper contracts, retention schedules with no actual deletion, missing age assurance, undocumented algorithms, late rights responses and DPOs without real board access.",
  },
  {
    q: "Can an SDF's service be blocked?",
    a: "Section 37 lets the Central Government, on a reference from the Board after penalties in two or more instances, block public access to information enabling a Data Fiduciary to offer goods or services in India. It applies to any Data Fiduciary, not only SDFs, and is a last resort.",
  },
  {
    q: "How should an SDF manage hundreds of vendors?",
    a: "Tier them by data volume, sensitivity, access and criticality; assess the top tier annually with evidence; use contracts covering Rule 6 safeguards, breach notice, deletion, sub-processors and data location; and keep a register that can answer access requests about processors.",
  },
  {
    q: "What does an SDF's annual cycle look like?",
    a: "Plan DPIA and audit scope early in the year, run assessments and algorithm reviews, then auditor fieldwork and remediation, ending with the audit report, significant observations to the Board under Rule 13(2) and a board review. The DPO reports to the board every quarter.",
  },
  {
    q: "Who needs training in an SDF?",
    a: "The board on section 10, Rule 13 and oversight; senior managers on DPIA ownership; product, data science and engineering on algorithm due diligence and privacy reviews; and customer-facing teams on rights and grievances.",
  },
  {
    q: "Does SDF status change how Consent Managers work with us?",
    a: "No. Any Data Fiduciary must honour consents and withdrawals that arrive through registered Consent Managers. SDFs with large user bases are likely to see more of this traffic, so integration readiness is worth planning.",
  },
  {
    q: "Should likely SDFs publish their DPIAs?",
    a: "The Act does not require publication. Some organisations publish summaries to build trust, but the full DPIA and the auditor's report usually contain sensitive security details and are shared with the Board as Rule 13(2) requires rather than with the public.",
  },
  {
    q: "Is the DPO personally liable under the DPDP Act?",
    a: "Penalties under the Act are imposed on the Data Fiduciary. The DPO represents the SDF and is responsible to the board, but the Act does not make the DPO personally liable for the company's breaches. Internal accountability and employment terms are a separate matter.",
  },
  {
    q: "How can we tell if SDF designation is coming?",
    a: "Watch MeitY consultations on SDF criteria, notifications naming others in your sector, committee recommendations on data to be specified under Rule 13(4), Board decisions involving large platforms, sector regulators' circulars, and your own growth in users or sensitive data.",
  },
  {
    q: "Should a likely SDF appoint a DPO before being notified?",
    a: "It is often sensible. A designate DPO can lead readiness work, build the DPIA method and relationship with the auditor, and be formally appointed by the board on notification. Waiting means starting the first annual cycle without an owner.",
  },
  {
    q: "Does the DPIA have to cover every processing activity?",
    a: "The Act does not set the scope. A practical approach covers all high-risk processing each year and refreshes lower-risk assessments on a rolling basis, with any significant change triggering reassessment. The auditor will test whether the scope is reasonable.",
  },
  {
    q: "What is traffic data in Rule 13(4)?",
    a: "The Rules refer to traffic data pertaining to the flow of specified personal data. In practice it means data about the movement of that data — routing and related metadata — which must also stay in India when the personal data is specified.",
  },
  {
    q: "Can SDF obligations be combined with existing ISO or sector audits?",
    a: "Partly. A single control framework mapped to ISO standards, sector regulators' requirements and the DPDP Act reduces duplication, and evidence can be shared. But the statutory data audit must evaluate compliance with the DPDP Act specifically, and its significant observations must go to the Board under Rule 13(2).",
  },
  {
    q: "What happens if the auditor finds serious problems?",
    a: "Significant observations are reported to the Data Protection Board under Rule 13(2). The best response is a credible remediation plan with owners and dates, attached to the findings and tracked into the next cycle; the Board can still inquire if it sees a breach.",
  },
];

const PART_1 = `
<p class="lg-lead">Most organisations only need to meet the DPDP Act's general duties. A smaller group — those the Government notifies as <strong>Significant Data Fiduciaries (SDFs)</strong> — must also run a formal privacy governance programme: an India-based DPO responsible to the board, an independent data auditor, an annual Data Protection Impact Assessment (DPIA) and data audit with significant observations reported to the Data Protection Board, algorithmic due diligence, and possible localisation of specified data. This guide explains how designation works, assesses who is likely to be notified, explains each obligation in depth, and gives a readiness plan.</p>

<nav class="lg-source-note" aria-label="In this guide"><strong>In this guide:</strong> how designation works · the six factors explained · current status · who is likely to be notified · a self-assessment · the obligations · the DPO · the independent data auditor · the DPIA · the data audit · reporting to the Board · algorithmic due diligence · localisation under Rule 13(4) · sector regulators · governance and board oversight · budget · sample DPIA risk register · international comparison · DPO team design · quarterly DPO report · working with the Board · evidence pack · sector notes · general duties at scale · if timelines change · signals worth watching · choosing the auditor · DPIA sign-off · algorithm register · findings to fix early · the cost of failure · vendor oversight at scale · annual calendar · training · readiness plan · the first year after notification · worked example · common mistakes · myths · checklist · FAQs</nav>

<h2 id="how-designation-works">How designation works</h2>
<p>Under section 10(1) of the DPDP Act, the Central Government may notify any Data Fiduciary, or class of Data Fiduciaries, as Significant Data Fiduciaries on the basis of an assessment of such relevant factors as it may determine, including:${cite(1)}</p>
<ul>
  <li>the <strong>volume and sensitivity</strong> of personal data processed;</li>
  <li>the <strong>risk to the rights</strong> of Data Principals;</li>
  <li>the potential <strong>impact on the sovereignty and integrity of India</strong>;</li>
  <li><strong>risk to electoral democracy</strong>;</li>
  <li><strong>security of the State</strong>; and</li>
  <li><strong>public order</strong>.</li>
</ul>
<p>Designation is by notification only — a company cannot opt in or out — and the list of factors is open ("including"), so the Government may consider others. A notification can name individual companies or a class, such as a type of service above a scale.</p>

<h2 id="factors">The six factors explained</h2>
${table(
  ["Factor", "What it points to", "Questions to ask about your business"],
  [
    ["Volume of personal data", "Scale — the number of Data Principals and the amount of data", "How many people in India do we hold data about? How fast is it growing?"],
    ["Sensitivity of personal data", "Health, financial, biometric, children's, location and similar data", "Do we process data whose misuse causes serious harm?"],
    ["Risk to Data Principals' rights", "Profiling, automated decisions, opaque processing, vulnerable users", "Do our systems make or shape decisions about people?"],
    ["Sovereignty and integrity of India", "Critical infrastructure, national datasets, foreign control", "Would misuse or foreign access to our data matter to the State?"],
    ["Electoral democracy", "Platforms that shape political information and advertising", "Do we host, rank or target political content?"],
    ["Security of the State and public order", "Communications, identity, mass platforms", "Could misuse of our data or systems affect public order?"],
  ],
  "Section 10(1) factors in practice"
)}
${callout("key", "Treat it as a likelihood, not a test", "<p>The factors are open and the decision is the Government's. The useful question for a business is not \"are we legally an SDF?\" but \"how likely is designation, and how ready would we be?\"</p>")}

<h2 id="status">Current status</h2>
<p>Section 10 and Rule 13 belong to the phase of the DPDP framework that comes into force 18 months after the Rules were notified on 13 November 2025 — in May 2027.${cite(2, 3)} In early 2026 MeitY consulted stakeholders on proposals that included bringing the power to notify SDFs and the related cross-border restrictions forward; those were reported as proposals.${cite(5)} Public reviews up to late 2026 did not identify any SDF notification or any restriction under section 16.${cite(6)} The DPDP (Removal of Difficulties) Order, 2026 changed "audit" to "data audit" in section 10(2)(c)(ii).${cite(4)}</p>
${callout("warn", "Check the Gazette", "<p>Notifications can be issued at short notice. Assign someone to track the Gazette and MeitY announcements, and decide in advance what you will do in the first 30 days after a notification.</p>")}

<h2 id="candidates">Who is likely to be notified?</h2>
${table(
  ["Type of business", "Factors engaged", "Likelihood (indicative)"],
  [
    ["Large social media and messaging platforms", "Volume, rights, electoral democracy, public order", "High"],
    ["Large search, content and recommendation platforms", "Volume, rights, electoral democracy", "High"],
    ["Large banks, payment platforms and lenders", "Volume, sensitivity (financial), rights (credit decisions)", "High"],
    ["Telecom operators", "Volume, sensitivity (location, communications), security of the State", "High"],
    ["Large e-commerce marketplaces", "Volume, profiling", "Medium to high"],
    ["Large health platforms, hospital chains, health insurers", "Sensitivity (health), volume", "Medium to high"],
    ["Large EdTech platforms", "Children's data, volume", "Medium"],
    ["Identity, credit information and background verification services", "Sensitivity, rights", "Medium"],
    ["Ride-hailing and delivery platforms", "Volume, location data", "Medium"],
    ["Mid-sized B2C businesses", "Some volume or sensitivity", "Low to medium"],
    ["B2B processors acting for customers", "Customers are the fiduciaries", "Low for processor data"],
  ],
  "Indicative likelihood of designation"
)}
<p class="lg-source-note">An indicative assessment based on the section 10(1) factors, not a prediction of any notification.${cite(1)}</p>

<h2 id="self-assessment">A self-assessment</h2>
<p>Score each statement from 0 (not at all) to 3 (strongly). A total of 10 or more out of 18 suggests designation is a realistic possibility worth preparing for.</p>
<ol>
  <li>We hold personal data about a very large number of people in India.</li>
  <li>A large share of it is health, financial, biometric, location or children's data.</li>
  <li>Our systems make or significantly shape decisions about people — credit, eligibility, pricing, content ranking, moderation.</li>
  <li>Our data or services matter to critical infrastructure or national datasets.</li>
  <li>We host, rank or target political or public-interest content.</li>
  <li>Misuse or outage of our systems could affect public order or security.</li>
</ol>
`;

const body = PART_1 + SDF_PART_2 + SDF_PART_3 + SDF_PART_5 + SDF_PART_6 + SDF_PART_7 + SDF_PART_4;
const content = body + faqSection(faqs) + sourcesSection(sources);

export const sdfReadiness: InsightUpdate = {
  excerpt:
    "A complete guide to Significant Data Fiduciaries under the DPDP Act: how section 10 designation works, who is likely to be notified, the DPO, independent data auditor, annual DPIA and data audit, Board reporting, algorithmic due diligence, Rule 13(4) localisation and a readiness plan.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
