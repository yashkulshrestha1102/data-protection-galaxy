// data/guide-content/gdpr-vs-dpdpa-part8.ts
// Part 8: children compared in detail, one breach under both laws, DPO roles compared, a "which is stricter" scorecard.
// Source numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 GDPR · 4 EU adequacy · 5 PIB explainer · 6 EU Digital Omnibus · 7 EDPB territorial scope · 8 EU SCCs · 9 Planet49 · 10 Meta transfers fine).
import { cite, table } from "./html";

export const GVD_PART_8 = `
<h2 id="children-detail">Children compared in detail</h2>
${table(
  ["Point", "GDPR", "DPDPA"],
  [
    ["Age", "16 for information society services offered directly to a child; member states may set 13 to 15", "Under 18 for all processing"],
    ["Scope of parental consent", "Only where consent is the lawful basis for information society services offered directly to a child", "All processing of a child's personal data"],
    ["Verification", "Reasonable efforts to verify parental consent, taking into account available technology", "Verifiable consent with due diligence on the parent's identity and adulthood (Rule 10)"],
    ["Profiling and advertising", "Recitals call for specific protection; no outright ban in the Regulation", "Tracking, behavioural monitoring and targeted advertising directed at children prohibited (s.9(3))"],
    ["Harmful processing", "General principles and DPIAs", "Processing likely to cause a detrimental effect on well-being prohibited (s.9(2))"],
    ["Exemptions", "None specific", "Rule 12 and the Fourth Schedule for classes such as clinical establishments and educational institutions"],
  ],
  "Children compared"
)}
<p class="lg-source-note">GDPR Article 8; DPDPA section 9; DPDP Rules 10–12.${cite(1, 2, 3)} See <a href="/insight/edtech-childrens-data-dpdp">EdTech and children's data</a>.</p>

<h2 id="one-breach">One breach under both laws</h2>
<p>A ransomware attack on an Indian SaaS company exposes the contact details of 8,000 EU customers' employees and 20,000 Indian users. The company assesses the incident under both laws.${cite(1, 2, 3)}</p>
${table(
  ["Step", "EU customers' data (company is a processor)", "Indian users' data (company is a Data Fiduciary)"],
  [
    ["Who notifies the regulator", "Each EU customer, as controller; the company notifies customers without undue delay (Art. 33(2))", "The company notifies the Data Protection Board without delay and files a detailed report within 72 hours (Rule 7)"],
    ["Threshold", "Controllers notify unless the breach is unlikely to result in a risk", "No threshold — every breach"],
    ["Individuals", "Controllers notify where the risk is high", "The company notifies each affected user without delay"],
    ["Other reports", "Depends on member state and sector", "CERT-In within 6 hours for reportable incidents"],
    ["Records", "Controllers document all breaches", "Breach register as evidence"],
  ],
  "Two regimes, one incident"
)}
<p>The incident log, facts and timeline should be the same in every report; only the outputs differ. See <a href="/insight/data-breach-response-dpdp">data breach response</a>.</p>

<h2 id="dpo-compared">DPO roles compared</h2>
${table(
  ["Point", "GDPR", "DPDPA"],
  [
    ["When required", "Public bodies; core activities involving large-scale regular and systematic monitoring or special categories (Art. 37)", "Significant Data Fiduciaries only (s.10(2)(a))"],
    ["Location", "Easily accessible from each establishment", "Based in India"],
    ["Reporting line", "Reports to the highest management level (Art. 38(3))", "Responsible to the board of directors or similar governing body"],
    ["Independence", "No instructions on tasks; protected from dismissal for performing tasks (Art. 38)", "Not expressly addressed"],
    ["Tasks", "Inform and advise, monitor compliance, advise on DPIAs, cooperate with the authority (Art. 39)", "Represent the SDF under the Act; point of contact for grievance redressal"],
    ["Others", "—", "Every Data Fiduciary publishes contact details of a DPO or a person able to answer questions (s.8(9))"],
  ],
  "DPO compared"
)}
<p>See <a href="/insight/dpo-services-india">DPO services in India</a>.${cite(1, 3)}</p>

<h2 id="scorecard">Which law is stricter? A scorecard</h2>
${table(
  ["Area", "Stricter law", "Why"],
  [
    ["Lawful grounds", "DPDPA", "No contract or legitimate interests ground"],
    ["Sensitive data", "GDPR", "Special categories with extra conditions"],
    ["Children", "DPDPA", "Under 18, all processing, outright advertising ban"],
    ["Breach notification", "DPDPA", "Every breach, to regulator and individuals"],
    ["Rights", "GDPR", "More rights, including portability and objection"],
    ["Transfers", "GDPR", "Restricted without safeguards"],
    ["Penalty ceiling", "GDPR for large firms", "Turnover-based"],
    ["Documentation", "GDPR", "Records of processing and DPIAs for high-risk processing"],
    ["Duties on individuals", "DPDPA", "Section 15 duties with penalties"],
  ],
  "Stricter by area"
)}
<p class="lg-source-note">Comparison of the GDPR and the DPDPA.${cite(1, 3)}</p>
`;
