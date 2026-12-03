// data/insight-content/dpdp-removal-of-difficulties-order-2026-part8.ts
// Part 8: consent records for parents and guardians, re-verification events, disputes about guardianship,
// a data audit evidence pack, choosing a data auditor.
// Citation numbers follow the main file (1 Gazette · 2 DPDP Act · 3 DPDP Rules · 4 Section 43 · 5 India Briefing · 6 SCC Online · 7 Sansa Legal · 8 Conventus Law · 9 KS&K · 10 Mahadeva Upendra Sinai · 11 Henry VIII cases · 12 Privacy Labs · 13 India Data Law · 14 SDF proposal · 15 Rule 1).
import { cite, table, checklist } from "../guide-content/html";

export const ROD_PART_8 = `
<h2 id="consent-records">Consent records for parents and guardians</h2>
<p>Where consent is the basis for processing, the Data Fiduciary must be able to prove that notice was given and consent obtained in line with the Act and Rules (section 6(10)).${cite(2)} For section 9(1), the record should show not only the consent but how the consent-giver was verified.</p>
${table(
  ["Field", "Child", "Person with disability under guardianship"],
  [
    ["Data Principal", "Child's account identifier", "Account identifier of the person"],
    ["Consent-giver", "Parent's identity", "Guardian's identity"],
    ["Basis of authority", "Parenthood or guardianship of the child", "Guardianship order — issuing body, reference, date and any limits"],
    ["Verification method", "Rule 10 method used, such as a virtual token from a digital locker service", "Rule 11 check of the appointing authority's order"],
    ["Notice version and purposes", "As shown to the parent", "As shown to the guardian"],
    ["Time and channel", "Date, time and channel", "Date, time and channel"],
    ["Review date", "The child's 18th birthday", "Expiry or review date of the guardianship order"],
  ],
  "Consent record fields"
)}
<p class="lg-source-note">DPDP Act section 6(10) and Rules 10 and 11.${cite(2, 3)}</p>

<h2 id="reverification">When to verify again</h2>
${checklist([
  "When a child reaches 18 — consent and control pass to the individual",
  "When a guardianship order expires, is varied or is revoked",
  "When a different guardian is appointed",
  "When the purposes of processing change and fresh consent is needed",
  "When there is reason to doubt that the person giving consent is entitled to do so",
])}

<h2 id="disputes">Handling disputes about guardianship</h2>
<p>Disputes arise — for example where a family member claims to act for an adult who has no guardianship order, or where the person concerned objects to a guardian's decision. A Data Fiduciary is not a court and should not decide who ought to be guardian. It should rely on the order of the court, designated authority or local level committee, as Rule 11 contemplates, and route other disputes to its grievance process and to legal advice.${cite(3)}</p>
${checklist([
  "Do not accept informal family authority in place of a guardianship order",
  "Record objections from the person concerned and escalate them",
  "Pause processing that depends on disputed consent where the risk is high",
  "Explain the grievance route and the right to approach the Data Protection Board once available",
])}

<h2 id="evidence-pack">A data audit evidence pack</h2>
<p>For likely Significant Data Fiduciaries, preparing evidence before the first periodic data audit saves time and produces better findings.${cite(2, 3)}</p>
${table(
  ["Area", "Evidence"],
  [
    ["Governance", "Data protection policy, DPO appointment, board and committee papers"],
    ["Data inventory", "Records of personal data, purposes, systems and recipients"],
    ["Notices and consent", "Notice versions, consent logs, parent and guardian verification records"],
    ["Security", "Rule 6 controls, test results, access reviews, log retention"],
    ["Breaches", "Breach register, Rule 7 notices and reports"],
    ["Rights and grievances", "Request logs, response times, grievance outcomes"],
    ["Retention", "Retention schedules and erasure evidence"],
    ["Vendors", "Processor contracts, assessments and monitoring"],
    ["Algorithms", "Due diligence on algorithmic software under Rule 13"],
    ["Previous cycle", "Last DPIA, audit findings and closure evidence"],
  ],
  "Evidence for a periodic data audit"
)}

<h2 id="choosing-auditor">Choosing a data auditor</h2>
${checklist([
  "Independence from the teams that designed and run the compliance programme",
  "Knowledge of the DPDP Act and Rules, including children's and guardian provisions",
  "Technical capability to test security and algorithmic due diligence",
  "A methodology that produces significant observations suitable for reporting to the Data Protection Board",
  "Clear engagement terms describing a data audit under section 10",
])}
<p class="lg-source-note">DPDP Act section 10(2)(b) and Rule 13.${cite(2, 3)} See <a href="/insight/dpo-services-india">DPO services</a> for support models.</p>
`;
