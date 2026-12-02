// data/insight-content/dpo-services-india-part3.ts
// Part 3: evaluating providers, RFP questions, contract terms, the first 90 days, the annual calendar, KPIs.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 GDPR · 4 WP243).
import { cite, callout, table, checklist, steps } from "../guide-content/html";

export const DPO_PART_3 = `
<h2 id="selection">How to choose a DPO or DPO service</h2>
${checklist([
  "Working knowledge of the DPDP Act and Rules, plus sector rules (RBI, SEBI, IRDAI, health) that apply to you",
  "Security literacy: can read a penetration test, an access review and an incident report",
  "Independence: no role that decides the purposes and means of processing",
  "Standing to escalate to the board and to say \"no\" to a launch",
  "Experience running breach response and regulator communication",
  "For an SDF: an individual based in India who can be named and is responsible to the board",
  "For EU work: knowledge of GDPR Articles 37–39 and the EDPB-endorsed DPO guidelines",
])}
<p class="lg-source-note">Requirements from section 10(2)(a) of the DPDP Act and GDPR Articles 37–39.${cite(1, 3, 4)}</p>

<h2 id="rfp">Questions to ask a DPO provider</h2>
<ol>
  <li>Who exactly will be our DPO or lead adviser, and what is their experience in our sector?</li>
  <li>How many clients does that person support, and how will you guarantee availability?</li>
  <li>How will you handle a breach at 2 a.m. on a Sunday?</li>
  <li>Can you show anonymised examples of an inventory, a DPIA and a board report you have produced?</li>
  <li>How will you work with our IT, product, HR and marketing teams?</li>
  <li>Which parts of our compliance will you do, and which will remain ours?</li>
  <li>How do you avoid conflicts — for example, if you also sell technology or audit services?</li>
  <li>What insurance do you carry for professional advice?</li>
  <li>How do you keep up with changes in the DPDP framework and sector rules?</li>
  <li>If we are notified as a Significant Data Fiduciary, how would your service change?</li>
</ol>

<h2 id="contract">Contract terms for a DPO service</h2>
${table(
  ["Term", "What to include"],
  [
    ["Scope", "Services, deliverables and what is excluded"],
    ["People", "Named lead and backup; approval for changes"],
    ["Service levels", "Response times, incident availability, reporting"],
    ["Confidentiality and data protection", "The provider is processing your data — a data processing agreement with Rule 6 security and breach notice"],
    ["Independence", "Freedom to give honest advice; no penalty for raising concerns"],
    ["Ownership of deliverables", "All documents and registers belong to you"],
    ["Liability and insurance", "Limits appropriate to the advice; professional indemnity cover"],
    ["Term and exit", "Notice period, transition support and hand-over of all records"],
    ["Regulatory cooperation", "Support during Board inquiries and audits"],
  ],
  "DPO service contract"
)}
<p>Your DPO provider sees your most sensitive information — so treat it as a high-risk processor, with a <a href="/insight/data-processing-agreement-dpdp">data processing agreement</a> and security checks.${cite(1, 2)}</p>

<h2 id="first-90-days">What the first 90 days should deliver</h2>
${steps([
  { title: "Weeks 1–2: kick-off and discovery", body: "Meet leadership and function heads; collect existing policies, contracts, system lists and incident history; agree priorities." },
  { title: "Weeks 3–6: inventory and gap assessment", body: "Build the record of processing for key activities; assess gaps against the DPDP Act, Rules and sector rules; rank by risk." },
  { title: "Weeks 5–8: quick wins", body: "Publish the Rule 9 contact; fix the worst consent and notice problems; sign DPAs with the highest-risk vendors; write the breach runbook." },
  { title: "Weeks 7–10: processes", body: "Set up rights and grievance handling, vendor onboarding checks and privacy review for new projects." },
  { title: "Weeks 9–12: governance", body: "Present the roadmap and first board report; agree KPIs; schedule training." },
])}
${callout("tip", "Ask for the roadmap in writing", "<p>At day 90 you should have a dated roadmap to May 2027 with owners for every item. If you do not, the engagement is drifting.</p>")}

<h2 id="calendar">An annual DPO calendar</h2>
${table(
  ["When", "Activity"],
  [
    ["Monthly", "Rights and grievance metrics; incident review; new vendor and project reviews"],
    ["Quarterly", "Board or leadership report; access reviews for key systems; policy updates"],
    ["Twice a year", "Breach tabletop exercise; notice accuracy review"],
    ["Annually", "Inventory refresh; retention and deletion checks; vendor risk reviews; training; internal audit"],
    ["Annually (SDFs)", "DPIA and independent data audit under Rule 13; significant observations to the Board"],
  ],
  "DPO calendar"
)}
<p class="lg-source-note">Rule 13 sets the annual cycle for Significant Data Fiduciaries.${cite(2)}</p>

<h2 id="kpis">KPIs for a DPO function</h2>
${table(
  ["KPI", "Target or signal"],
  [
    ["Processing activities with a lawful ground recorded", "100%"],
    ["High-risk vendors with signed DPAs", "100%"],
    ["Rights requests answered within the published time", "Above 95%"],
    ["Grievances escalated to the Board", "Trending down"],
    ["New projects reviewed before launch", "100% of those involving personal data"],
    ["Breaches intimated within Rule 7 timelines", "100%"],
    ["Staff trained this year", "Above 90%"],
    ["Open audit or DPIA actions past due", "Close to zero"],
  ],
  "DPO KPIs"
)}
`;
