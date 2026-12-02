// data/insight-content/data-processing-agreement-dpdp-part4.ts
// Part 4: sub-processing chains, mixed roles, when you are the processor, liability and insurance, vendor risk lifecycle,
// worked example, mistakes, 60-day plan, takeaways.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 GDPR · 4 CERT-In).
import { cite, callout, table, checklist, steps } from "../guide-content/html";

export const DPA_PART_4 = `
<h2 id="chains">Sub-processing chains</h2>
<p>A typical SaaS vendor relies on a cloud host, an email service, a support tool, a monitoring service and sometimes an AI provider. Each touches your data. Because the Data Fiduciary is responsible for all processing carried out on its behalf, the chain is your responsibility however long it gets.${cite(1)}</p>
${checklist([
  "Ask for the full sub-processor list before signing, with locations and data",
  "Require flow-down of security, breach notice, erasure and location terms",
  "Get notice of changes with a right to object, and an exit if the objection is not resolved",
  "Check that breach notice times work end to end: a sub-processor's notice to your vendor plus your vendor's notice to you must still leave time for your 72-hour report",
  "Ask how the vendor audits its own sub-processors",
])}

<h2 id="mixed">Mixed roles in one contract</h2>
<p>Many vendors act as your processor for the core service and as a Data Fiduciary for some data — account and billing data about your staff, usage analytics, security telemetry, or AI training. The contract should say so, rather than leave it implied.</p>
${table(
  ["Vendor activity", "Likely role", "Contract treatment"],
  [
    ["Hosting and processing your customer data for the service", "Processor", "DPA terms apply"],
    ["Managing your administrators' accounts and billing", "Fiduciary for its own account administration", "Covered by the vendor's privacy notice"],
    ["Aggregated, non-identifying usage statistics", "Often outside the Act if truly non-personal", "Define what \"aggregated\" means"],
    ["Using your customer data to train its general models", "Fiduciary for that purpose", "Prohibit unless you have agreed and have a lawful basis"],
    ["Security monitoring across all customers", "Arguably its own purpose", "Limit to security; no other reuse"],
  ],
  "Separating processor and fiduciary activities"
)}

<h2 id="you-are-processor">When you are the processor</h2>
<p>Indian IT services, BPO, SaaS and fintech infrastructure companies are processors for many clients. A clear standard DPA saves weeks of negotiation and reduces the risk of promising what you cannot deliver.</p>
${checklist([
  "Publish a standard DPA that covers the checklist in this guide",
  "Keep a current sub-processor list and a change-notice process",
  "Commit only to breach notice times your incident team can meet",
  "Describe your Rule 6 security measures accurately in an annex",
  "Be explicit about any own-purpose use of customer data, and offer an opt-out or prohibition",
  "Build processes to forward Data Principal requests and to act on withdrawals and erasure instructions",
  "Set liability caps you can insure, and explain them",
])}
${callout("info", "Clients will audit you", "<p>As clients prepare for May 2027, expect more security questionnaires and audit requests. A ready evidence pack — certifications, policies, test reports, sub-processor list, standard DPA — turns each request into an hour's work instead of a week's.</p>")}

<h2 id="liability">Liability, caps and insurance</h2>
<p>The Schedule to the DPDP Act sets maximum penalties of up to ₹250 crore for failure to take reasonable security safeguards, ₹200 crore for failure to notify a breach and ₹50 crore for other breaches, all imposed on the Data Fiduciary.${cite(1)} That exposure shapes negotiations:</p>
${table(
  ["Position", "Data Fiduciary's view", "Processor's view"],
  [
    ["Uncapped liability for data breaches", "Matches the risk it carries", "Uninsurable; prices the risk into fees"],
    ["Separate higher cap for data protection", "A workable middle ground", "Acceptable if insurable"],
    ["General contract cap (for example 12 months' fees)", "Too low for a serious breach", "Standard and predictable"],
    ["Indemnity for penalties", "Seeks recovery of penalties caused by the processor", "Resists; enforceability depends on the facts and law"],
  ],
  "Common liability positions"
)}
<p>Cyber insurance on both sides helps bridge the gap. Check that policies cover regulatory investigation costs, notification costs and, where insurable, penalties, and that the processor's policy names relevant clients or contracts where required.</p>

<h2 id="lifecycle">A vendor risk lifecycle</h2>
${steps([
  { title: "Identify", body: "Find every vendor that processes personal data, from the data inventory, procurement and accounts payable." },
  { title: "Tier", body: "Rank by data volume and sensitivity, access level, location and how critical the service is." },
  { title: "Assess", body: "Send a security and privacy questionnaire proportionate to the tier; collect evidence for high-risk vendors." },
  { title: "Contract", body: "Sign a DPA meeting the checklist, with sector overlays where needed." },
  { title: "Monitor", body: "Review high-risk vendors annually; track incidents, sub-processor changes and certification renewals." },
  { title: "Offboard", body: "Revoke access, obtain return or deletion with certification, and update records." },
])}
${table(
  ["Tier", "Examples", "Assessment depth"],
  [
    ["High", "Cloud hosting, core SaaS with customer data, payroll, call centres", "Full questionnaire, evidence, annual review, audit rights"],
    ["Medium", "Marketing tools, support desks, logistics partners", "Short questionnaire, certifications, review every two years"],
    ["Low", "Tools with minimal personal data, such as a scheduling app for a few staff", "Standard terms check"],
  ],
  "Vendor tiers"
)}

<h2 id="worked-example">Worked example: a hospital chain</h2>
<p>A hospital chain with 12 hospitals and 140 vendors reviewed its processors ahead of May 2027.</p>
${table(
  ["Finding", "Risk", "Fix"],
  [
    ["Only 31 of 140 vendors had any data protection terms", "High", "Tiered all vendors; DPAs signed with all 38 high-risk vendors in 60 days"],
    ["Lab information system vendor could take \"reasonable time\" to report breaches", "High", "Amended to 12 hours with Rule 7 fields"],
    ["Transcription service used patient recordings to improve its models", "High", "Prohibited by amendment; deletion of retained recordings certified"],
    ["Former billing vendor still held five years of patient invoices", "Medium", "Deletion demanded and certified"],
    ["Support tool hosted ticket data in the United States without the chain's knowledge", "Medium", "Recorded and approved after review; sub-processor notice process added"],
    ["No log retention terms", "Medium", "One-year retention added; logs exported to the chain's own storage"],
  ],
  "Illustrative findings"
)}
<p class="lg-source-note">An illustrative composite, not a specific company.</p>

<h2 id="mistakes">Common mistakes</h2>
<ul>
  <li>Assuming the vendor's standard terms are adequate without checking them against the checklist.</li>
  <li>Breach notice in "reasonable time" or "promptly" rather than fixed hours.</li>
  <li>No list of sub-processors or locations.</li>
  <li>Silence on the vendor using data for its own purposes, including AI training.</li>
  <li>No exit terms, leaving data with former vendors indefinitely.</li>
  <li>DPAs signed but never monitored.</li>
  <li>Forgetting intra-group service companies and individual consultants.</li>
</ul>

<h2 id="plan">A 60-day plan</h2>
${steps([
  { title: "Days 1–10: inventory", body: "List vendors processing personal data; record data, location and access for each." },
  { title: "Days 11–20: tier and template", body: "Tier vendors; finalise your standard DPA and India schedule for GDPR-based agreements." },
  { title: "Days 21–45: paper high-risk vendors", body: "Send DPAs or review vendors' terms; negotiate breach notice, sub-processors, location and liability." },
  { title: "Days 46–55: assess security", body: "Collect questionnaires and evidence from high-risk vendors; record configuration choices for cloud services." },
  { title: "Days 56–60: monitor", body: "Set review dates, sub-processor change tracking and offboarding steps; brief procurement." },
])}

<h2 id="takeaways">Key takeaways</h2>
<ul>
  <li>Section 8(2) requires a valid contract with every Data Processor, and Rule 6(1)(f) requires security provisions in it.</li>
  <li>The Data Fiduciary remains responsible for processors' processing, whatever the contract says.</li>
  <li>Set breach notice in hours, keep logs for a year, flow terms down to sub-processors and require deletion at exit.</li>
  <li>Prohibit own-purpose use, including AI training, unless you agree to it and have a lawful basis.</li>
  <li>Add sector overlays for RBI, SEBI, IRDAI and CERT-In requirements where they apply.</li>
</ul>
<p>Related: <a href="/dpdpa-act/section-8">Section 8 — general obligations</a>, <a href="/dpdp-rules/rule-6">Rule 6 — security safeguards</a>, <a href="/dpdp-rules/rule-7">Rule 7 — breach intimation</a>, <a href="/insight/saas-data-fiduciary-or-processor">is your SaaS company a fiduciary or a processor?</a> and our <a href="/resources/case-studies/data-breach-healthcare">vendor breach case study</a>.</p>
`;
