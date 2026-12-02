// data/insight-content/significant-data-fiduciary-readiness-part2.ts
// Part 2: the obligations, DPO, independent data auditor, DPIA, data audit, reporting to the Board.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 PIB · 4 RoD briefing · 5 2026 proposal · 6 status review).
import { cite, callout, table, checklist, steps } from "../guide-content/html";

export const SDF_PART_2 = `
<h2 id="obligations">What a Significant Data Fiduciary must do</h2>
${table(
  ["Obligation", "Legal basis", "What it means"],
  [
    ["Appoint a Data Protection Officer", "Section 10(2)(a)", "An individual based in India, responsible to the board of directors or similar governing body, who represents the SDF under the Act and is the point of contact for grievance redressal"],
    ["Appoint an independent data auditor", "Section 10(2)(b)", "Carries out a data audit and evaluates the SDF's compliance with the Act"],
    ["Periodic DPIA", "Section 10(2)(c)(i); Rule 13(1)", "Describes the rights of Data Principals and purposes of processing, and assesses and manages the risk to their rights — once every 12 months from the date of notification"],
    ["Periodic data audit", "Section 10(2)(c)(ii); Rule 13(1)", "Once every 12 months, alongside the DPIA"],
    ["Report to the Board", "Rule 13(2)", "The person who carries out the DPIA and audit gives the Data Protection Board a report containing significant observations"],
    ["Algorithmic due diligence", "Rule 13(3)", "Verify that technical measures, including algorithmic software, are not likely to pose a risk to Data Principals' rights"],
    ["Localisation of specified data", "Rule 13(4)", "Personal data specified by the Government on a committee's recommendation, and its traffic data, must not be transferred outside India"],
    ["All general duties", "Sections 4–9, 11–16", "Every ordinary Data Fiduciary duty continues to apply"],
  ],
  "Additional obligations of Significant Data Fiduciaries"
)}
<p class="lg-source-note">Section 10 of the DPDP Act and Rule 13 of the DPDP Rules.${cite(1, 2)}</p>

<h2 id="dpo">The Data Protection Officer</h2>
<p>Section 10(2)(a) sets four requirements: the DPO shall represent the SDF under the provisions of the Act, be based in India, be an individual responsible to the board of directors or similar governing body, and be the point of contact for the grievance redressal mechanism.${cite(1)} Rule 9 requires the DPO's business contact information to be published and mentioned in every response to a Data Principal exercising her rights.${cite(2)}</p>
${table(
  ["Quality", "Why it matters"],
  [
    ["Seniority", "The DPO reports to the board and must be able to challenge business leaders"],
    ["Legal and technical understanding", "DPIAs, audits and algorithm reviews need both"],
    ["Independence from conflicting roles", "Heading marketing, product or IT at the same time creates conflicts with the oversight role"],
    ["Based in India", "A statutory requirement"],
    ["Resources", "A team or budget to run the programme, not a title alone"],
    ["Access", "Direct access to the board and to information across the company"],
  ],
  "What makes an effective DPO"
)}
<h3 id="dpo-charter">A DPO charter</h3>
${checklist([
  "Appointment by the board, with the statutory role from section 10(2)(a) set out",
  "Reporting line to the board or a board committee, with scheduled meetings",
  "Authority to access information and systems needed for the role",
  "Responsibility for the DPIA cycle, liaison with the independent data auditor and the Data Protection Board",
  "Oversight of grievance redressal and rights handling",
  "Protection from conflicts of interest and from penalty for doing the job",
  "Budget and team",
])}
<p>See the <a href="/insight/grievance-officer-dpo-india">grievance officer and DPO guide</a> and the <a href="/resources/guides/dpo-handbook">DPO Handbook</a>.</p>

<h2 id="auditor">The independent data auditor</h2>
<p>Section 10(2)(b) requires an independent data auditor to carry out a data audit and evaluate compliance with the Act; Rule 13(1) makes the audit annual and Rule 13(2) has the auditor report significant observations to the Board.${cite(1, 2)} The Act does not prescribe qualifications or a register of auditors.</p>
${checklist([
  "No role in designing or operating the controls being audited in the same period",
  "Data protection legal knowledge and technical audit capability",
  "Ability to test systems, not only review documents",
  "Experience with algorithmic and AI systems if you rely on them",
  "Clear engagement terms on scope, access, timing and the Board report",
  "Rotation or other safeguards against familiarity over time",
])}
${callout("info", "Internal audit is not enough on its own", "<p>Internal audit can support the programme, but the statute requires an independent data auditor. Many SDFs will use internal audit for continuous testing and an external firm for the statutory audit.</p>")}

<h2 id="dpia">The Data Protection Impact Assessment</h2>
<p>Section 10(2)(c)(i) describes the DPIA as a process comprising a description of the rights of Data Principals and the purpose of processing, assessment and management of the risk to the rights of Data Principals, and other matters prescribed.${cite(1)} Rule 13(1) requires it once every 12 months from notification.${cite(2)}</p>
${steps([
  { title: "Scope", body: "Decide which processing activities the annual DPIA covers — usually all high-risk processing, plus a refresh of earlier assessments." },
  { title: "Describe", body: "For each activity: purposes, personal data, Data Principals, lawful ground, systems, processors, transfers and retention." },
  { title: "Identify rights at stake", body: "Information, correction and erasure, grievance, nomination, withdrawal — and protections for children." },
  { title: "Assess risks", body: "Likelihood and severity of harm to people: unauthorised access, inaccuracy, unfair decisions, excessive collection, misuse by recipients, harm to children." },
  { title: "Plan mitigations", body: "Controls that reduce each risk, with owners and dates." },
  { title: "Decide", body: "Accept residual risk with sign-off, or change or stop the processing." },
  { title: "Record and review", body: "Keep the DPIA, track mitigations, and update it when processing changes." },
])}
${table(
  ["DPIA section", "Contents"],
  [
    ["Processing description", "Purposes, data, people, systems, flows, retention"],
    ["Necessity and proportionality", "Why each data item is needed; whether less data would do"],
    ["Rights analysis", "How each right is supported in this processing"],
    ["Risk register", "Risks to Data Principals, with likelihood, severity and score"],
    ["Mitigations", "Controls, owners, deadlines"],
    ["Residual risk and decision", "Sign-off by the accountable executive and the DPO's view"],
    ["Review triggers", "Changes that require reassessment"],
  ],
  "DPIA template"
)}
<p>See the <a href="/resources/guides/dpia-guide">DPIA guide</a> and our <a href="/resources/case-studies/dpia-implementation-finance">lending DPIA case study</a>.</p>

<h2 id="data-audit">The annual data audit</h2>
<p>After the Removal of Difficulties Order, section 10(2)(c)(ii) refers to a periodic <strong>data audit</strong>, focusing the obligation on data protection compliance.${cite(4)} A practical audit scope covers:</p>
${table(
  ["Area", "What the auditor tests"],
  [
    ["Governance", "DPO appointment and reporting, policies, board oversight"],
    ["Inventory and lawful grounds", "Completeness and accuracy; grounds for each purpose"],
    ["Notice and consent", "Rule 3 notices, consent records, withdrawal in practice"],
    ["Children", "Age assurance, parental consent, absence of tracking and targeted ads"],
    ["Security", "Rule 6 safeguards, logs kept a year, access reviews"],
    ["Breaches", "Detection, Rule 7 intimations, timeliness"],
    ["Retention", "Schedules and actual deletion"],
    ["Rights and grievances", "Response times, quality, refusals"],
    ["Processors and transfers", "Contracts, oversight, section 16 and Rule 13(4) compliance"],
    ["Algorithms", "Rule 13(3) due diligence evidence"],
    ["DPIA", "Quality and follow-through"],
  ],
  "Data audit scope"
)}

<h2 id="board-report">Reporting significant observations to the Board</h2>
<p>Rule 13(2) requires the SDF to ensure that the person who carries out the DPIA and audit furnishes the Data Protection Board with a report containing significant observations.${cite(2)} That is unusual: findings go to the regulator directly.</p>
${checklist([
  "Agree in the engagement letter how significant observations will be identified and reported",
  "Give management time to respond to draft findings before the report is final",
  "Attach remediation plans with owners and dates to each significant observation",
  "Brief the company's board before the report goes to the Data Protection Board",
  "Track remediation and show progress in the next cycle",
])}
${callout("warn", "No quiet fixes", "<p>Because significant observations reach the regulator, readiness work should find and fix problems before the first statutory audit, not during it.</p>")}
`;
