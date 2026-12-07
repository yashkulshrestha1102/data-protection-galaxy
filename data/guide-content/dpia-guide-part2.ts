// data/guide-content/dpia-guide-part2.ts
// Part 2: the DPDPA definition element by element, Rule 13 cycle, the report to the Board, voluntary DPIAs in India,
// screening questionnaire, related assessments.
// Source numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 GDPR · 4 WP248 · 5 ICO · 6 EU AI Act · 7 SDF proposal 2026 · 8 RoD Order 2026).
import { cite, callout, table, checklist } from "./html";

export const DPIA_PART_2 = `
<h2 id="dpdpa-elements">The DPDPA definition, element by element</h2>
<p>Section 10(2)(c)(i) describes a DPIA as a process with three parts: a description of the rights of Data Principals and the purpose of processing of their personal data; an assessment and management of the risk to the rights of the Data Principals; and such other matters regarding the process as may be prescribed.${cite(1)} Each part has practical content.</p>
${table(
  ["Element", "What to cover", "Evidence"],
  [
    ["Rights of Data Principals", "How the right to information (section 11), correction and erasure (section 12), grievance redressal (section 13) and nomination (section 14) will work for this processing, and how consent can be withdrawn (section 6(4))", "Rights process maps, response times, system capability to find and erase data"],
    ["Purpose of processing", "Each specified purpose, linked to the notice and to the ground relied on — consent or a section 7 legitimate use", "Notice text, consent records, legitimate use analysis"],
    ["Assessment of risk", "Risks to Data Principals' rights — not only to the business — with likelihood and severity", "Risk register with scores and rationale"],
    ["Management of risk", "Controls chosen, owners, deadlines and residual risk", "Action plan, sign-off, test results"],
    ["Other prescribed matters", "Anything the Rules add — for SDFs, the Rule 13 items such as algorithmic due diligence and any localisation measures", "Due diligence records, data location evidence"],
  ],
  "Section 10(2)(c)(i) in practice"
)}
<p class="lg-source-note">DPDP Act sections 6 and 10–14; DPDP Rules, Rule 13.${cite(1, 2)}</p>

<h2 id="rule13-cycle">The Rule 13 cycle for Significant Data Fiduciaries</h2>
${table(
  ["Requirement", "Detail"],
  [
    ["Frequency", "A DPIA and an audit once in every period of twelve months from the date of notification as an SDF (Rule 13(1))"],
    ["Report", "The person carrying out the DPIA and audit furnishes a report containing significant observations to the Data Protection Board (Rule 13(2))"],
    ["Algorithmic due diligence", "Verify that technical measures, including algorithmic software, are not likely to pose a risk to Data Principals' rights (Rule 13(3))"],
    ["Data location", "Ensure specified personal data and related traffic data are not transferred outside India where the Government so specifies on a committee's recommendation (Rule 13(4))"],
    ["Data audit", "The periodic audit is a data audit — clarified by the Removal of Difficulties Order, 2026 — alongside the independent data auditor under section 10(2)(b)"],
  ],
  "Rule 13 at a glance"
)}
<p class="lg-source-note">DPDP Rules, Rule 13; Removal of Difficulties Order, 2026.${cite(2, 8)} No SDF had been notified at the time of writing, and MeitY's February 2026 SDF proposals remained proposals.${cite(7)}</p>

<h3>Writing the significant observations report</h3>
${checklist([
  "Scope: which processing activities, systems and entities were covered, and the period",
  "Method: how risks were identified and scored, and who carried out the work",
  "Findings: significant risks to Data Principals' rights and significant compliance gaps",
  "Measures: controls implemented during the period and their effectiveness",
  "Open actions: each with an owner, a deadline and interim safeguards",
  "Residual risk: what remains and who accepted it",
  "Changes since the last cycle: new products, vendors, data uses or incidents",
])}

<h2 id="voluntary-india">When Indian organisations that are not SDFs should run a DPIA</h2>
<p>Outside the SDF regime, the DPDPA does not mandate DPIAs. But the Act's duties — reasonable security safeguards (section 8(5)), accuracy where data drives decisions (section 8(3)), children's protections (section 9) and accountability for processors (section 8(1)–(2)) — are much easier to meet and to prove with a DPIA in hand.${cite(1)} Practical triggers in an Indian context:</p>
${table(
  ["Trigger", "Why it matters under the DPDPA"],
  [
    ["Children's data or services likely to be used by under-18s", "Verifiable parental consent; ban on tracking, behavioural monitoring and targeted advertising (section 9)"],
    ["Identity documents and government identifiers at scale", "High harm if breached; legal limits on use of some identifiers"],
    ["Health, financial or location data", "Severe harm from disclosure; sector rules also apply"],
    ["Employee monitoring", "Section 7(i) covers employment purposes, but intrusive monitoring raises proportionality and security questions"],
    ["AI models and automated decisions", "Accuracy duty in section 8(3); bias and explainability risks"],
    ["New processors or cross-border hosting", "Processor contracts and any transfer restrictions under section 16"],
    ["Large-scale combination of data sets", "Purpose creep beyond the notice and consent"],
  ],
  "Voluntary DPIA triggers"
)}

<h2 id="screening">A screening questionnaire</h2>
<p>A short, consistent screening step decides whether a full DPIA is needed and leaves a record either way.${cite(4, 5)}</p>
${table(
  ["#", "Question", "If yes"],
  [
    ["1", "Are we, or could we be, a Significant Data Fiduciary for this processing?", "Full DPIA within the Rule 13 cycle"],
    ["2", "Will the processing involve children's personal data?", "Full DPIA"],
    ["3", "Will it evaluate, score or profile people?", "Count towards high-risk criteria"],
    ["4", "Will it make automated decisions with significant effects?", "Count; consider human review"],
    ["5", "Will it systematically monitor people, including employees?", "Count"],
    ["6", "Will it use health, financial, biometric, location or identity data?", "Count"],
    ["7", "Will it process data at large scale?", "Count"],
    ["8", "Will it combine data sets from different sources?", "Count"],
    ["9", "Will it involve vulnerable people such as patients or persons under guardianship?", "Count"],
    ["10", "Will it use new technology such as AI, facial recognition or IoT?", "Count"],
    ["11", "Could it prevent people from using a service or exercising a right?", "Count"],
    ["12", "Will data be processed outside India or by new vendors?", "Review transfers and contracts"],
  ],
  "Screening questions"
)}
<p>Two or more "count" answers usually point to a full DPIA, mirroring the WP248 approach.${cite(4)} Record the screening outcome, the reasons and the reviewer even when no full DPIA follows.</p>

<h2 id="related-assessments">DPIAs and related assessments</h2>
${table(
  ["Assessment", "Focus", "Relationship to the DPIA"],
  [
    ["Security risk assessment", "Threats to systems and information", "Feeds the security risks in the DPIA"],
    ["Transfer impact assessment", "Protection of data sent to another country, often for GDPR transfers", "Can be an annex where data leaves the jurisdiction"],
    ["Legitimate interests assessment", "GDPR balancing test for Article 6(1)(f)", "Not used under the DPDPA, which has no legitimate interests ground; relevant for GDPR processing"],
    ["Fundamental rights impact assessment", "Under Article 27 of the EU AI Act, required of certain deployers of high-risk AI systems before use", "Can complement a GDPR DPIA covering the same system"],
    ["Data audit", "Whether existing processing complies with the law", "Backward-looking counterpart; SDFs need both"],
  ],
  "Related assessments"
)}
<p class="lg-source-note">DPDPA, GDPR and EU AI Act.${cite(1, 3, 6)}</p>
${callout("tip", "One assessment, several outputs", "<p>Many organisations run one integrated assessment and generate the DPIA, the security assessment and, where needed, the transfer or AI assessment from it. This avoids contradictions between documents that describe the same system.</p>")}
`;
