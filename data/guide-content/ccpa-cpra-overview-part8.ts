// data/guide-content/ccpa-cpra-overview-part8.ts
// Part 8: request handling in detail, deletion exceptions, record-keeping, an annual compliance calendar.
// Source numbers follow the main file (1 CCPA statute · 2 CPI thresholds · 3 2025 regulations announcement · 4 CPPA regulations · 5 California AG · 6 DPDP Act · 7 US states 2026 · 8 Honda and Todd Snyder · 9 Tractor Supply · 10 Healthline · 11 General Motors · 12 DROP processing · 13 DROP update · 14 AB 566).
import { cite, table, checklist } from "./html";

export const CCPA_PART_8 = `
<h2 id="requests-matrix">Request handling in detail</h2>
${table(
  ["Request", "Verification", "Timeline", "Notes"],
  [
    ["Know or access", "Reasonable verification; higher for specific pieces of information", "Acknowledge in 10 business days; respond in 45 days, extendable once by 45", "Provide in a portable format where requested"],
    ["Delete", "Reasonable verification", "Same as above", "Direct service providers and contractors to delete; statutory exceptions apply"],
    ["Correct", "Reasonable verification", "Same as above", "Consider the totality of the evidence about accuracy"],
    ["Opt out of sale or sharing", "None", "As soon as feasible, within 15 business days", "Includes GPC signals"],
    ["Limit sensitive PI", "None", "As soon as feasible, within 15 business days", "Only where sensitive PI is used beyond permitted purposes"],
  ],
  "Request types"
)}
<p class="lg-source-note">CCPA and regulations.${cite(1, 4)}</p>

<h2 id="deletion-exceptions">When a business may refuse deletion</h2>
<p>The CCPA lists exceptions where a business need not delete personal information, including where it is reasonably necessary to:${cite(1)}</p>
${checklist([
  "Complete the transaction or provide a good or service the consumer requested",
  "Help ensure security and integrity",
  "Debug to identify and repair errors",
  "Exercise free speech or ensure another consumer's right to free speech",
  "Comply with California's Electronic Communications Privacy Act",
  "Engage in certain public-interest research, with safeguards",
  "Enable solely internal uses reasonably aligned with the consumer's expectations",
  "Comply with a legal obligation",
])}
<p>Explain the refusal and the reason to the consumer, delete what is not covered by the exception, and do not use retained data for other purposes.${cite(1, 4)}</p>

<h2 id="records">Record-keeping</h2>
<p>The regulations require businesses to keep records of consumer requests and how they responded for at least 24 months, and not to use those records for any other purpose.${cite(4)} Keep the request date, type, verification steps, response date and outcome, with reasons for any refusal.</p>

<h2 id="calendar">An annual CCPA calendar</h2>
${table(
  ["When", "Task"],
  [
    ["Every year", "Re-test applicability thresholds; check CPI-adjusted amounts when the agency updates them"],
    ["At least every 12 months", "Review and update the privacy policy"],
    ["Quarterly", "Scan websites and apps for pixels, SDKs, banner behaviour and GPC handling"],
    ["Quarterly", "Review request metrics and response times"],
    ["Annually", "Review vendor and partner contracts and the sub-processor list"],
    ["As triggered", "Risk assessments for new significant-risk processing; ADMT readiness ahead of January 2027"],
    ["Annually", "Training for marketing, product, support and HR teams"],
  ],
  "CCPA compliance calendar"
)}
<p class="lg-source-note">CCPA, regulations and the 2025 regulatory package.${cite(1, 2, 3, 4)}</p>
`;
