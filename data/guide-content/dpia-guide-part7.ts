// data/guide-content/dpia-guide-part7.ts
// Part 7: sector notes, links between DPIAs and breach response, transfers and retention, questions from boards,
// a first-90-days plan for a DPIA programme.
// Source numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 GDPR · 4 WP248 · 5 ICO · 6 EU AI Act · 7 SDF proposal 2026 · 8 RoD Order 2026).
import { cite, table, checklist, steps } from "./html";

export const DPIA_PART_7 = `
<h2 id="sector-notes">Sector notes</h2>
${table(
  ["Sector", "Typical high-risk processing", "DPIA focus"],
  [
    ["Banking and NBFCs", "Credit scoring, fraud analytics, collections, digital lending apps", "Accuracy of decisions, app permissions, vendor and data location rules"],
    ["Insurance", "Underwriting and claims analytics, health data", "Health data security, automated claim decisions, intermediary access"],
    ["Healthcare", "Patient records, telemedicine, diagnostics AI", "Confidentiality, guardian and parent access, vendor hosting"],
    ["Telecom", "Subscriber data, location, traffic data", "Retention, lawful access requests, marketing consent"],
    ["E-commerce", "Profiling, recommendations, trackers", "Consent for personalisation, dark patterns, erasure after inactivity"],
    ["Education", "Student records, proctoring, learning analytics", "Children's protections and school contracts"],
    ["Employers", "Monitoring, HR analytics, background checks", "Proportionality, employment purposes, retention"],
  ],
  "Sector DPIA focus"
)}
<p>See <a href="/insight/sector-specific-data-protection">sector-specific data protection</a> for each sector's wider rules.</p>

<h2 id="dpia-breach">How DPIAs connect to breach response</h2>
<p>A DPIA's risk register is a ready-made list of the incidents most likely to cause harm. Use it to prioritise breach scenarios for tabletop exercises, to pre-draft safety advice for affected people under Rule 7, and to check that logs and evidence needed for the 72-hour report will exist.${cite(2)} After a breach, review the DPIA: if the incident was a risk scored as low, the scoring needs revisiting. See <a href="/insight/data-breach-response-dpdp">data breach response</a>.</p>

<h2 id="dpia-transfers">Transfers and retention in the DPIA</h2>
${checklist([
  "List every country where data is stored or accessed, including vendor support teams",
  "Check whether any country has been restricted under section 16 — none had been at the time of writing",
  "Check sector rules that require data to stay in India",
  "For SDFs, check any Rule 13(4) localisation measures for specified data",
  "Set retention for each data category and confirm deletion is technically possible",
  "For large e-commerce, gaming and social media platforms, apply the Rule 8 erasure timelines",
])}
<p class="lg-source-note">DPDPA section 16; DPDP Rules 8 and 13.${cite(1, 2)} See <a href="/insight/cross-border-data-transfer">cross-border data transfer</a>.</p>

<h2 id="board-questions">Questions boards ask about DPIAs</h2>
${table(
  ["Question", "A good answer shows"],
  [
    ["Which of our activities are high risk?", "A current list from screening, with DPIA status"],
    ["What are the top residual risks?", "A short ranked list with owners and dates"],
    ["Did any project launch without a required DPIA?", "Exceptions, reasons and remediation"],
    ["Are we likely to be an SDF?", "An assessment against section 10 factors and a Rule 13 readiness plan"],
    ["How do DPIAs feed our budget?", "Mitigations linked to approved spending"],
  ],
  "Board questions"
)}

<h2 id="first-90">A first-90-days plan for a DPIA programme</h2>
${steps([
  { title: "Days 1–15: policy and template", body: "Adopt a short DPIA policy, a screening questionnaire, the template and scoring definitions." },
  { title: "Days 16–30: inventory", body: "List current high-risk processing using the data inventory and screening questions." },
  { title: "Days 31–60: priority DPIAs", body: "Complete DPIAs for the three to five highest-risk activities, starting with children's data, AI and sensitive data." },
  { title: "Days 61–75: embed", body: "Add screening to product, procurement and vendor onboarding processes." },
  { title: "Days 76–90: report", body: "Report results, top residual risks and the review calendar to senior management." },
])}
<p class="lg-source-note">Approach consistent with the DPDPA and Rules and with WP248 and ICO guidance.${cite(1, 2, 4, 5)}</p>
`;
