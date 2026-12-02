// data/insight-content/significant-data-fiduciary-readiness-part4.ts
// Part 4: readiness plan, first year after notification, worked example, mistakes, myths, checklist, takeaways.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 PIB · 4 RoD briefing · 5 2026 proposal · 6 status review).
import { cite, callout, table, checklist, steps } from "../guide-content/html";

export const SDF_PART_4 = `
<h2 id="readiness-plan">A 12-month readiness plan</h2>
${steps([
  { title: "Months 1–2: assess likelihood and set governance", body: "Score your business against the section 10(1) factors, brief the board, and agree a sponsor, budget and timeline." },
  { title: "Months 2–3: choose the DPO", body: "Identify an India-based individual with legal, technical and risk experience who can report to the board without conflicts. Write a DPO charter." },
  { title: "Months 3–5: build the data inventory", body: "Map personal data, purposes, grounds, systems, vendors, retention and cross-border flows. Both the DPIA and the audit depend on it." },
  { title: "Months 4–6: inventory algorithms", body: "List every model, ranking, recommendation, scoring and moderation system that touches personal data, with owners, inputs and the decisions it influences." },
  { title: "Months 5–8: run a pilot DPIA", body: "Assess your highest-risk processing using a documented method, record risks to Data Principals and track mitigations." },
  { title: "Months 6–9: select the independent data auditor", body: "Agree scope, independence and evidence requirements; run a readiness audit before the first statutory one." },
  { title: "Months 8–10: prepare for localisation", body: "Identify data sets that could be specified under Rule 13(4) and assess the cost and time to keep them, and their traffic data, in India." },
  { title: "Months 10–12: rehearse the Board report", body: "Draft the report of significant observations, test the board reporting cycle and close gaps before notification." },
])}
${callout("tip", "Start with general compliance", "<p>SDF duties sit on top of the general ones. A company that has not yet built notices, consent, security, breach response, retention and rights handling should do that first — the first data audit will test all of it.</p>")}

<h2 id="first-year">The first year after notification</h2>
${table(
  ["Timing", "Action"],
  [
    ["Day 0", "Notification published; confirm that it applies and from when"],
    ["First 30 days", "Board resolution appointing the DPO (if not already); publish DPO contact details under Rule 9; engage the independent data auditor; confirm the DPIA plan"],
    ["Months 2–6", "Run the DPIA across high-risk processing; algorithm due diligence; localisation analysis for any specified data"],
    ["Months 6–10", "Remediate DPIA findings; auditor fieldwork"],
    ["Months 10–12", "Auditor's report; significant observations furnished to the Board under Rule 13(2); board review"],
    ["Month 12 onwards", "Next annual cycle begins"],
  ],
  "First-year timeline"
)}
<p class="lg-source-note">The 12-month cycle runs from the date of notification under Rule 13(1).${cite(2)}</p>

<h2 id="worked-example">Worked example: a digital lender</h2>
<p>A digital lending platform with 2 crore customers, credit scoring models and partnerships with several banks and NBFCs scored 14 out of 18 on the self-assessment and began SDF readiness.</p>
${table(
  ["Area", "Finding", "Action"],
  [
    ["DPO", "Head of compliance also ran collections", "Appointed a separate DPO reporting to the risk committee"],
    ["Inventory", "Covered core lending but not marketing and app analytics", "Extended to 74 processing activities"],
    ["Algorithms", "Credit model documented; collection prioritisation model was not", "Algorithm register; testing and human review for both models"],
    ["DPIA", "None", "Pilot DPIA on credit decisioning; 23 risks, 9 high"],
    ["Auditor", "Statutory financial auditor proposed", "Separate data protection audit firm appointed for independence and expertise"],
    ["Localisation", "Payment data already in India under RBI rules; KYC images replicated overseas for support", "Support access redesigned to keep images in India"],
  ],
  "Illustrative readiness findings"
)}
<p class="lg-source-note">An illustrative composite, not a specific company.</p>

<h2 id="mistakes">Common mistakes</h2>
<ul>
  <li>Waiting for a notification before starting — the first audit cycle leaves no time to build from scratch.</li>
  <li>Giving the DPO role to someone who also runs a conflicting function.</li>
  <li>Treating the statutory financial auditor as the independent data auditor without checking expertise and independence.</li>
  <li>Running the DPIA as a document exercise without testing systems.</li>
  <li>Leaving algorithms out of scope because they are "just engineering".</li>
  <li>Assuming all data must be localised, or that none will be.</li>
</ul>

<h2 id="myths">Myths and corrections</h2>
${table(
  ["Myth", "Correction"],
  [
    ["\"Big companies are automatically SDFs.\"", "Only notified Data Fiduciaries or classes are SDFs."],
    ["\"SDFs must keep all data in India.\"", "Only data specified under Rule 13(4), and its traffic data."],
    ["\"The DPO can be anywhere.\"", "The DPO must be based in India and responsible to the board."],
    ["\"Audit findings stay internal.\"", "Significant observations go to the Data Protection Board under Rule 13(2)."],
    ["\"The DPIA is a one-off.\"", "It is required every 12 months from notification."],
    ["\"Processors can be SDFs for customer data.\"", "Designation attaches to Data Fiduciaries; customers are the fiduciaries for data processed on their behalf."],
  ],
  "SDF myths"
)}

<h2 id="board-checklist">Board checklist</h2>
${checklist([
  "We have assessed our likelihood of SDF designation and recorded the reasoning",
  "A suitable India-based DPO is identified, with a charter and direct board access",
  "An independent data auditor is shortlisted and independence rules are agreed",
  "A DPIA method covers risks to Data Principals and algorithmic systems",
  "We have an algorithm register and due diligence process",
  "We know which data sets could be localised and what that would cost",
  "The board receives privacy reports at least quarterly",
  "The general DPDP obligations are already in place",
  "Someone tracks the Gazette and MeitY announcements",
])}

<h2 id="takeaways">Key takeaways</h2>
<ul>
  <li>SDFs are designated by Central Government notification under section 10(1), individually or by class.</li>
  <li>Designation adds a DPO based in India and responsible to the board, an independent data auditor, and an annual DPIA and data audit.</li>
  <li>Significant observations go directly to the Data Protection Board.</li>
  <li>Rule 13(3) requires due diligence on algorithms that process personal data; Rule 13(4) can require specified data to stay in India.</li>
  <li>Likely candidates should start readiness now; penalties for SDF breaches reach ₹150 crore.${cite(1)}</li>
</ul>
<p>Related reading: the <a href="/resources/guides/dpia-guide">DPIA guide</a>, the <a href="/resources/guides/dpo-handbook">DPO Handbook</a>, <a href="/dpdpa-act/section-10">section 10</a>, <a href="/dpdp-rules/rule-13">Rule 13</a>, and the full list of <a href="/obligations">Data Fiduciary obligations</a>.</p>
`;
