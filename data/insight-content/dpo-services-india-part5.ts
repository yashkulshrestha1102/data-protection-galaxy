// data/insight-content/dpo-services-india-part5.ts
// Part 5: a DPO job description, a typical week, working with other functions, board pack, project reviews,
// the DPO's role in a breach.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 GDPR · 4 WP243).
import { cite, callout, table, checklist } from "../guide-content/html";

export const DPO_PART_5 = `
<h2 id="job-description">A DPO job description</h2>
<p><strong>Purpose of the role:</strong> lead the organisation's compliance with the DPDP Act and Rules and other data protection laws that apply to it; act as the published contact for Data Principals; and give the board an independent view of privacy risk.${cite(1, 2)}</p>
<p><strong>Key responsibilities:</strong></p>
<ul>
  <li>Maintain the record of processing and the privacy roadmap.</li>
  <li>Advise on lawful grounds, notices, consent and children's data.</li>
  <li>Review new products, projects, vendors and data sharing before launch.</li>
  <li>Oversee rights requests and grievances within published timelines.</li>
  <li>Lead breach response with security and legal, including Rule 7 intimations.</li>
  <li>Run DPIAs and support audits; for an SDF, the annual DPIA and data audit under Rule 13.</li>
  <li>Manage privacy training and awareness.</li>
  <li>Report to the board or its committee at least quarterly.</li>
  <li>Act as liaison with the Data Protection Board and, where relevant, EU authorities.</li>
</ul>
<p><strong>Skills and experience:</strong> data protection law in India (and the GDPR if relevant), information security fundamentals, risk management, sector regulation, clear writing and the confidence to challenge senior colleagues.</p>
<p><strong>Reporting line:</strong> to the board or a board committee, with day-to-day line to the CEO or another senior executive without a conflicting role.</p>

<h2 id="typical-week">A typical week</h2>
${table(
  ["Day", "Typical work"],
  [
    ["Monday", "Review open rights requests and grievances; triage new questions from teams"],
    ["Tuesday", "Product review meeting — a new feature using location data"],
    ["Wednesday", "Vendor due diligence for a new marketing tool; DPA negotiation"],
    ["Thursday", "Training session for customer service; update the inventory for a new process"],
    ["Friday", "Incident review with security; prepare the monthly metrics"],
  ],
  "A week in the life of a DPO"
)}

<h2 id="functions">Working with other functions</h2>
${table(
  ["Function", "What the DPO needs from them", "What the DPO gives them"],
  [
    ["IT and engineering", "System lists, data flows, deletion and logging capabilities", "Privacy requirements early in design"],
    ["Information security", "Incident alerts, control status, Rule 6 evidence", "Privacy risk view and breach notice decisions"],
    ["HR", "Employee data processing details, monitoring plans", "Employee notices, retention rules, training"],
    ["Marketing", "Campaign plans, tools, lead sources", "Consent designs, approved tools, review of campaigns"],
    ["Legal", "Contract templates, dispute handling", "Data protection clauses, regulatory interpretation"],
    ["Procurement", "New vendor requests", "DPA terms and risk tiering"],
    ["Product", "Roadmap and feature specs", "Privacy reviews and practical alternatives"],
    ["Customer service", "Requests and complaints as they arrive", "Scripts, templates and escalation routes"],
  ],
  "The DPO's working relationships"
)}

<h2 id="board-pack">A board pack for companies that are not SDFs</h2>
<p>Even without a statutory reporting line, a short quarterly pack keeps leadership informed and shows oversight:</p>
${checklist([
  "Roadmap status: what is done, in progress and at risk",
  "Top risks and decisions needed",
  "Incidents and any intimations to the Board or CERT-In",
  "Rights requests and grievances: volumes and timeliness",
  "Vendor programme: high-risk vendors without DPAs",
  "Regulatory developments affecting the business",
])}

<h2 id="project-reviews">The DPO's project review checklist</h2>
<p>Most privacy problems are cheapest to fix before launch. A short review for every project that uses personal data:</p>
${checklist([
  "What personal data, about whom, and why?",
  "Lawful ground — consent or a section 7 legitimate use?",
  "Notice — does the Rule 3 notice cover it, or does it need updating?",
  "Children — could under-18 users be involved?",
  "Vendors — any new processors, and are DPAs in place?",
  "Transfers — any data leaving India, and any sector rules?",
  "Security — access, encryption, logging",
  "Retention — how long, and how will it be deleted?",
  "Rights — can the data be found, corrected and erased on request?",
  "High risk — does it need a fuller assessment?",
])}

<h2 id="breach-role">The DPO's role in a breach</h2>
${table(
  ["Time", "DPO activity"],
  [
    ["Hour 0–2", "Join the incident call; help assess whether personal data is involved; start the breach record"],
    ["Hour 2–6", "Advise on CERT-In reporting where applicable; identify affected Data Principals and data types"],
    ["Hour 6–24", "Draft notices to affected people describing the breach, likely consequences, mitigation, safety steps and a contact, as Rule 7 requires"],
    ["Hour 24–72", "Prepare the detailed report to the Data Protection Board; coordinate with processors involved"],
    ["After 72 hours", "Track remediation, handle the wave of questions and rights requests, report to the board, update the runbook"],
  ],
  "Breach timeline from the DPO's side"
)}
<p class="lg-source-note">Rule 7 of the DPDP Rules sets the content and timing of intimations.${cite(2)}</p>
${callout("warn", "The DPO advises; the company decides", "<p>The DPO should lead the privacy assessment, but the decision to intimate and the content of notices are the Data Fiduciary's responsibility. Record who decided what, and when.</p>")}
<p>See the <a href="/insight/data-breach-response-dpdp">breach response guide</a>.</p>
`;
