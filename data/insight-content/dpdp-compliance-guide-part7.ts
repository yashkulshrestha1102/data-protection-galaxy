// data/insight-content/dpdp-compliance-guide-part7.ts
// Part 7: the policy set, a training plan, and a checklist for Data Processors.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 PIB explainer · 4 RoD Order · 5 DPBI portal).
import { cite, table, checklist } from "../guide-content/html";

export const GUIDE_PART_7 = `
<h2 id="policy-set">The policy set you need</h2>
<p>The Act does not prescribe a list of policies, but a small set of documents makes the programme repeatable and provides evidence of the technical and organisational measures section 8(4) requires.${cite(1)}</p>
${table(
  ["Document", "Purpose", "Audience"],
  [
    ["Privacy policy (external)", "Explains all processing, grounds, rights, contact and complaints", "Customers, users, public"],
    ["Rule 3 notices", "Short notices with each consent request", "People asked for consent"],
    ["Employee privacy notice", "Explains HR processing and section 7(i) reliance", "Staff and candidates"],
    ["Data protection policy (internal)", "Sets rules for staff handling personal data", "All staff"],
    ["Information security policy", "Implements Rule 6 safeguards", "IT, security, all staff"],
    ["Breach response plan", "Rule 7 and CERT-In steps, roles and templates", "Incident team, leadership"],
    ["Retention schedule", "Retention and deletion per purpose", "Data owners, IT"],
    ["Rights and grievance procedure", "How requests are verified, handled and logged", "Customer service, privacy team"],
    ["Vendor management procedure", "DPA, assessment and review of processors", "Procurement, IT"],
    ["Children's data procedure", "Age gate and parental consent, where relevant", "Product, engineering"],
  ],
  "A DPDP policy set"
)}
<p>Keep them short and practical. A two-page procedure that staff follow is worth more than a forty-page policy nobody reads. The <a href="/generator">document generator</a> produces first drafts.</p>

<h2 id="training">A training plan by audience</h2>
${table(
  ["Audience", "What they need to know", "Format"],
  [
    ["All staff", "What personal data is, handling basics, spotting and reporting incidents", "Short annual module"],
    ["Customer service", "Recognising rights requests and grievances; verification; escalation", "Role-based session with scripts"],
    ["Marketing", "Consent per channel, trackers, dark patterns, lead sources", "Workshop"],
    ["Product and engineering", "Privacy reviews, consent capture, deletion, logging", "Workshop and checklists"],
    ["HR", "Employee data, monitoring, retention", "Workshop"],
    ["Procurement", "Vendor tiers, DPAs, security questionnaires", "Briefing"],
    ["Leadership and board", "Obligations, penalties, oversight duties, reporting", "Board briefing"],
    ["Incident team", "Rule 7 and CERT-In timelines, notices, evidence", "Tabletop exercise"],
  ],
  "Training by audience"
)}
<p>Record attendance and completion. Training records are part of the evidence that measures are in place. Teams can use the free <a href="/certificate-course">DPDPA certificate course</a>.</p>

<h2 id="processors">If you are a Data Processor</h2>
<p>The Act's duties fall on Data Fiduciaries, but your customers remain responsible for what you do under section 8(1) and must have a valid contract with you under section 8(2).${cite(1)} Expect them to require:</p>
${checklist([
  "Processing only on documented instructions",
  "Rule 6 security safeguards and logs kept for at least a year",
  "Breach notice within hours, with the facts they need for Rule 7",
  "Help with rights requests, withdrawals and erasure",
  "A sub-processor list and change notices",
  "Deletion or return of data at the end of the contract",
])}
<p>Read <a href="/insight/data-processing-agreement-dpdp">the DPA guide</a> and <a href="/insight/saas-data-fiduciary-or-processor">SaaS roles</a>.</p>
<h2 id="programme-risks">Programme risks and how to manage them</h2>
${table(
  ["Risk", "Warning sign", "Response"],
  [
    ["No real owner", "Meetings without decisions; tasks bounce between teams", "Name one accountable lead with authority and leadership backing"],
    ["Inventory never finished", "Teams keep finding new systems", "Time-box discovery, start with high-risk systems, refine later"],
    ["Engineering backlog", "Consent and deletion changes keep slipping", "Agree priorities with product leadership; fund dedicated capacity"],
    ["Vendor resistance", "High-risk vendors won't sign DPAs", "Escalate commercially; record accepted risks; plan replacements"],
    ["Marketing pushback", "Consent rates fall; teams look for workarounds", "Agree lawful designs early; measure quality, not just volume"],
    ["Documents without practice", "Policies approved but not followed", "Test processes end to end; audit samples"],
  ],
  "Common programme risks"
)}
<p>Most failed programmes fail on ownership and execution, not on legal interpretation. Review these risks at every steering meeting, assign an owner to each, and escalate early when a warning sign appears rather than waiting for the deadline.</p>
`;
