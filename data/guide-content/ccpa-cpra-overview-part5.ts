// data/guide-content/ccpa-cpra-overview-part5.ts
// Part 5: data brokers, the Delete Act and DROP; the 2026 regulations in practice; other US states; a 90-day plan for
// Indian companies; a DPDPA-and-CCPA operating model.
// Source numbers follow the main file (1 CCPA statute · 2 CPI thresholds · 3 2025 regulations announcement · 4 CPPA regulations · 5 California AG · 6 DPDP Act · 7 US states 2026 · 8 Honda and Todd Snyder · 9 Tractor Supply · 10 Healthline · 11 General Motors · 12 DROP processing · 13 DROP update · 14 AB 566).
import { cite, callout, table, checklist, steps } from "./html";

export const CCPA_PART_5 = `
<h2 id="data-brokers">Data brokers, the Delete Act and DROP</h2>
<p>California's Delete Act (SB 362, 2023) requires data brokers to register with the agency every year and created the Delete Request and Opt-out Platform (DROP), which lets a consumer ask every registered data broker to delete their personal information with one request.${cite(13)}</p>
${table(
  ["Point", "Position"],
  [
    ["Consumer launch", "DROP opened to consumers on 1 January 2026; more than 242,000 Californians had submitted requests by late February 2026"],
    ["Broker obligations", "From 1 August 2026, brokers must download DROP request lists at least once every 45 days and process them, deleting non-exempt personal information including inferences"],
    ["Service providers", "Brokers must direct their service providers and contractors to delete matching records"],
    ["Faster deletion", "From 1 January 2027, deletion requests must be processed within 30 days, under later legislation"],
    ["Registration", "Annual registration is due by 31 January; failing to register carries a penalty of US$200 per day"],
    ["Enforcement", "A data broker enforcement strike force is identifying unregistered brokers"],
  ],
  "Delete Act and DROP"
)}
<p class="lg-source-note">From the agency's DROP guidance and reporting on its February 2026 update.${cite(12, 13)}</p>
${callout("warn", "Indian data and analytics firms", "<p>Indian companies that collect and sell or license information about Californians with whom they have no direct relationship — for example lead lists, enrichment data or people-search data — may be data brokers under California law. Check registration and DROP duties before selling into the US market.</p>")}

<h2 id="regs-in-practice">The 2026 regulations in practice</h2>
${table(
  ["Obligation", "Practical first steps"],
  [
    ["Risk assessments", "Identify processing that presents significant risk — selling or sharing, sensitive personal information, ADMT for significant decisions — and start assessments for it"],
    ["Cybersecurity audits", "Determine which audit deadline applies based on revenue and prepare an independent audit programme"],
    ["ADMT", "List uses of automated decision-making for significant decisions; design pre-use notices, opt-out and access processes ahead of 1 January 2027"],
  ],
  "Getting started with the 2026 rules"
)}
<p class="lg-source-note">Dates from the agency's announcement of the final regulations.${cite(3)} An Indian company already planning DPIAs and audits for DPDPA Significant Data Fiduciary readiness can reuse much of the method.${cite(6)}</p>

<h2 id="other-states">Other US states</h2>
<p>By the start of 2026, 19 US states had comprehensive consumer privacy laws, with Indiana, Kentucky and Rhode Island taking effect on 1 January 2026 and Oregon adding new requirements the same day.${cite(7)} Most follow a common pattern — thresholds based on the number of residents' records, opt-out of sale, targeted advertising and profiling, opt-in for sensitive data — but none matches California exactly.${cite(7)}</p>
${table(
  ["Feature", "California", "Typical other state"],
  [
    ["Coverage threshold", "Revenue, volume or data-sale share", "Number of residents' records, sometimes with revenue share from sales"],
    ["Employee and B2B data", "Covered", "Usually excluded"],
    ["Sensitive data", "Right to limit", "Opt-in consent in most states"],
    ["Dedicated regulator and detailed regulations", "Yes", "Usually Attorney General enforcement"],
    ["Private right of action", "For certain data breaches", "Generally none"],
  ],
  "California and other states"
)}
<p>See <a href="/insight/global-data-protection-laws">global data protection laws</a> for the wider picture.</p>

<h2 id="plan-90">A 90-day CCPA plan for an Indian company</h2>
${steps([
  { title: "Days 1–10: applicability", body: "Test the three thresholds using group revenue and Californian user counts; record the result." },
  { title: "Days 11–30: data map", body: "List Californian personal information, including employees and B2B contacts, and every disclosure — especially pixels, SDKs and partners." },
  { title: "Days 31–50: notices and choices", body: "Publish the notice at collection and privacy policy; add the Your Privacy Choices link; implement GPC with account-level application." },
  { title: "Days 51–70: requests and contracts", body: "Build separate request paths for opt-outs and for know, delete and correct; put CCPA terms into vendor and partner contracts." },
  { title: "Days 71–90: monitor and plan", body: "Set up quarterly scans of consent tools; assess risk assessment, audit and ADMT duties; brief management." },
])}

<h2 id="operating-model">One operating model for the DPDPA and the CCPA</h2>
${table(
  ["Capability", "DPDPA need", "CCPA need", "Shared build"],
  [
    ["Data inventory", "Purposes, grounds, retention", "Categories, sources, disclosures, sale or sharing", "One inventory with both views"],
    ["Notices", "Itemised notice before consent (Rule 3)", "Notice at collection and privacy policy", "Layered notices by jurisdiction"],
    ["Consent and choices", "Consent for most optional processing", "Opt-out of sale and sharing; GPC", "One preference centre with regional logic"],
    ["Rights", "Information, correction, erasure, grievance, nomination", "Know, delete, correct, opt-out, limit", "One request workflow with regional rules"],
    ["Vendors", "Processor contracts (section 8(2))", "Service provider and contractor terms", "Combined addendum"],
    ["Assessments", "DPIA and data audit for SDFs", "Risk assessments and cybersecurity audits", "One assessment method"],
  ],
  "Shared capabilities"
)}
<p class="lg-source-note">DPDP Act and Rules; CCPA and its regulations.${cite(1, 4, 6)}</p>
${checklist([
  "Avoid building separate tools for each law where one configurable tool will do",
  "Keep jurisdiction-specific rules in configuration, not in code scattered across products",
  "Report to management on both regimes in one dashboard",
])}
`;
