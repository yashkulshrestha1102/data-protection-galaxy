// data/guide-content/dpia-guide-part4.ts
// Part 4: worked DPIA examples — employee monitoring, an EdTech app, AI credit scoring, retail CCTV with facial
// recognition, a hospital patient portal.
// Source numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 GDPR · 4 WP248 · 5 ICO · 6 EU AI Act · 7 SDF proposal 2026 · 8 RoD Order 2026).
import { cite, table } from "./html";

export const DPIA_PART_4 = `
<h2 id="examples">Worked DPIA examples</h2>
<p>The examples below are illustrative summaries showing how the method applies to common Indian scenarios. Real DPIAs need the full description, scoring and evidence.</p>

<h3>1. Employee productivity monitoring</h3>
<p>A services company wants software that records application usage, screenshots and keystroke counts for 2,000 staff. Screening hits systematic monitoring, large scale and vulnerable individuals (employees), so a full DPIA follows.${cite(4)}</p>
${table(
  ["Risk", "Score before", "Measures", "Score after"],
  [
    ["Intrusion into private communications through screenshots", "High (6)", "Disable screenshots; collect aggregate application time only", "Low (2)"],
    ["Use of data for disciplinary decisions without context", "High (6)", "Human review; data not used alone for adverse action", "Medium (3)"],
    ["Access by managers beyond need", "Medium (4)", "Role-based dashboards; HR-only access to individual data", "Low (2)"],
    ["Retention beyond purpose", "Medium (4)", "90-day retention of detailed data", "Low (2)"],
  ],
  "Employee monitoring"
)}
<p>Section 7(i) allows processing for employment purposes, but the DPIA shows how to keep monitoring proportionate and secure.${cite(1)} See <a href="/insight/employee-data-dpdp-act">employee data under the DPDP Act</a>.</p>

<h3>2. An EdTech app for school students</h3>
<p>The app collects names, class, performance data and usage analytics for students aged 8–17. Children's data makes a DPIA essential.${cite(1, 2)}</p>
${table(
  ["Risk", "Score before", "Measures", "Score after"],
  [
    ["Processing without verifiable parental consent", "High (9)", "Parent verification under Rule 10 before account activation", "Low (2)"],
    ["Behavioural tracking and targeted advertising", "High (9)", "No advertising SDKs; analytics limited to aggregate learning metrics", "Low (1)"],
    ["Sharing performance data with third parties", "High (6)", "No sharing except with the school under contract", "Low (2)"],
    ["Breach exposing children's data", "High (6)", "Encryption, access control, incident plan with parent notification", "Medium (3)"],
  ],
  "EdTech app"
)}
<p>See <a href="/insight/edtech-childrens-data-dpdp">EdTech and children's data</a>.</p>

<h3>3. AI credit scoring at a digital lender</h3>
<p>A lender adopts a machine-learning model to score loan applicants. Screening hits evaluation and scoring, automated decisions, financial data and new technology.${cite(4)}</p>
${table(
  ["Risk", "Score before", "Measures", "Score after"],
  [
    ["Inaccurate data leading to wrongful refusal", "High (6)", "Source reconciliation; correction route; human review of borderline refusals", "Medium (3)"],
    ["Bias against groups", "High (6)", "Pre-launch and ongoing outcome testing across groups; proxy variable review", "Medium (3)"],
    ["Training on data without a valid ground", "High (6)", "Separate consent for model training; minimised features", "Low (2)"],
    ["Model vendor reusing data", "Medium (4)", "Contract bars reuse; audit rights", "Low (2)"],
  ],
  "AI credit scoring"
)}
<p>The accuracy duty in section 8(3) applies where personal data is used to make decisions affecting the Data Principal.${cite(1)} For EU deployments, a fundamental rights impact assessment may also be needed for certain high-risk AI uses.${cite(6)} See <a href="/insight/ai-and-data-protection">AI and data protection</a>.</p>

<h3>4. CCTV with facial recognition in retail stores</h3>
<p>A retail chain wants facial recognition to flag known shoplifters. Screening hits systematic monitoring of publicly accessible areas, biometric data, large scale and new technology — a high-risk profile under the GDPR's Article 35(3) and WP248.${cite(3, 4)}</p>
${table(
  ["Risk", "Score before", "Measures", "Score after"],
  [
    ["Misidentification of innocent customers", "High (9)", "Human verification before any action; accuracy thresholds; incident logging", "High (6)"],
    ["Excessive collection of every visitor's face", "High (9)", "Immediate deletion of non-matches; no storage of general footage beyond short periods", "Medium (4)"],
    ["Opaque watch-list criteria", "High (6)", "Written criteria; review and removal process", "Medium (4)"],
    ["Lack of notice", "Medium (4)", "Prominent signage; detailed notice online", "Low (2)"],
  ],
  "Retail facial recognition"
)}
<p>Here the residual risk stays high. The right outcome may be not to proceed, or to use a less intrusive alternative — a legitimate result of a DPIA.${cite(5)}</p>

<h3>5. A hospital patient portal</h3>
<p>A hospital launches a portal for reports, appointments and bills, with an external vendor hosting it.${cite(1, 2)}</p>
${table(
  ["Risk", "Score before", "Measures", "Score after"],
  [
    ["Account takeover exposing reports", "High (6)", "Two-step verification; session controls; login alerts", "Low (2)"],
    ["Vendor access to health data", "Medium (4)", "DPA with access limits, logging and breach notice within hours", "Low (2)"],
    ["Reports sent to wrong patient", "Medium (4)", "Record-matching checks; no reports by plain email", "Low (2)"],
    ["Guardian access for minors and persons under guardianship", "Medium (4)", "Verified parent and guardian roles under Rules 10 and 11", "Low (2)"],
  ],
  "Hospital patient portal"
)}
<p class="lg-source-note">Illustrative examples applying the DPDPA, the DPDP Rules, the GDPR and WP248.${cite(1, 2, 3, 4)}</p>
`;
