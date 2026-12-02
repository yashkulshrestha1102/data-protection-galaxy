// data/insight-content/saas-data-fiduciary-or-processor-part7.ts
// Part 7: self-hosted deployments, packaging compliance features, M&A due diligence, founder questions.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 GDPR · 4 EU SCCs · 5 CERT-In).
import { cite, table, checklist } from "../guide-content/html";

export const SAAS_PART_7 = `
<h2 id="self-hosted">Self-hosted and on-premise deployments</h2>
<p>When a customer runs your software on its own infrastructure and you have no access to the data, you are usually not processing that data at all — the customer is the Data Fiduciary and does its own processing. The picture changes if you provide managed services, remote support with access, or telemetry that sends usage data back to you. In those cases you process data, and the usual role analysis applies.${cite(1)}</p>
${checklist([
  "Make telemetry from self-hosted deployments optional and documented",
  "Use support sessions the customer starts and can watch, rather than standing remote access",
  "Sign a DPA for managed services or support with data access",
  "Document what, if anything, leaves the customer's environment",
])}

<h2 id="packaging">Packaging compliance features</h2>
<p>Some vendors sell privacy and security features — India hosting, customer-managed keys, longer log retention, advanced audit logs — only in premium tiers. That is a commercial choice, but be careful: features your customers need to meet basic legal duties, such as exporting or deleting a person's data, are hard to justify as paid extras and invite friction in every deal.</p>
${table(
  ["Feature", "Common approach"],
  [
    ["Export and deletion of one person's data", "All tiers — basic compliance"],
    ["Audit logs for at least a year", "All tiers for basic logs; advanced search and streaming in higher tiers"],
    ["India hosting region", "Available to all, sometimes at a price difference"],
    ["Customer-managed encryption keys", "Enterprise tier"],
    ["Dedicated instance", "Enterprise tier"],
    ["Zero-retention AI processing", "Enterprise or regulated-sector option"],
  ],
  "Where compliance features usually sit"
)}

<h2 id="m-and-a">Due diligence when buying or investing in a SaaS company</h2>
<p>Investors and acquirers increasingly examine data practices, because a target's DPDP exposure becomes theirs.</p>
${checklist([
  "Role map: where is the target a processor and where a fiduciary?",
  "Any own-purpose use of customer data — benchmarking, AI training, data products — and the legal basis for it",
  "DPAs with major customers: breach notice times, liability caps, audit rights",
  "Sub-processors and hosting locations",
  "Security posture against Rule 6, certifications and penetration test results",
  "Breach history and how incidents were handled, including CERT-In reports",
  "Marketing lists and how they were built",
  "Whether the target could be notified as a Significant Data Fiduciary",
])}
<p>Gaps found in diligence feed into price, warranties, indemnities and the post-deal integration plan. Sellers who prepare a clean data room — role statement, DPAs, sub-processor list, security reports and incident records — move through this stage faster and with fewer price adjustments.</p>

<h2 id="founders">Ten questions for founders</h2>
<ol>
  <li>Can we state in two sentences which data we process as a processor and which as a fiduciary?</li>
  <li>Do we use customer data for anything the customer has not agreed to?</li>
  <li>Can we export and delete one person's data on request?</li>
  <li>Do our logs show who accessed which customer's data?</li>
  <li>Do we keep those logs for at least a year?${cite(2)}</li>
  <li>Can we tell an affected customer about a breach within hours?</li>
  <li>Do we have an India region, or a clear answer for customers who need one?</li>
  <li>Is our sub-processor list public and current?</li>
  <li>Do our marketing practices have consent behind them?</li>
  <li>Who owns privacy in our company?</li>
</ol>
`;
