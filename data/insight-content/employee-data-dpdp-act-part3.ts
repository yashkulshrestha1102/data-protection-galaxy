// data/insight-content/employee-data-dpdp-act-part3.ts
// Part 3: contractors, groups and overseas systems, vendors, retention, breaches, notices, plan.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 CERT-In · 4 Labour Codes · 5 retention · 6 GDPR).
import { cite, callout, table, checklist, steps } from "../guide-content/html";

export const EMPLOYEE_PART_3 = `
<h2 id="non-employees">Contractors, interns, apprentices and gig workers</h2>
<p>Not everyone who works for you is an employee. The DPDP Act protects them all as Data Principals, but the ground for processing their data may differ.</p>
${table(
  ["Group", "Likely ground", "Points to watch"],
  [
    ["Fixed-term employees", "7(i)", "Same as permanent staff"],
    ["Interns", "7(i) or 7(a)", "Some interns are under 18 — then section 9 applies, including verifiable parental consent"],
    ["Apprentices", "7(i) or 7(a)", "Check age; statutory apprenticeship records"],
    ["Contractors engaged directly", "7(a) for data they provide to perform the contract", "Give a short notice; give access only to what the engagement needs"],
    ["Staff supplied by an agency", "The agency is often the employer; you receive data for site access and work", "Contract with the agency on data handling; record the agency as a recipient or source"],
    ["Gig and platform workers", "7(a) for data needed to provide the platform service; consent for other uses", "The Code on Social Security, 2020 brings gig and platform workers into the social-security framework — expect registration and contribution data flows"],
  ],
  "Ground by type of worker"
)}
${callout("warn", "Under-18 workers", "<p>If an intern or apprentice is under 18, they are a child under section 2(f). Processing their data needs verifiable consent of a parent under section 9(1) unless an exemption applies, and tracking or behavioural monitoring of them is prohibited under section 9(3). Keep under-18 staff out of intrusive monitoring tools.</p>")}

<h2 id="groups">Group companies and overseas HR systems</h2>
<p>Indian subsidiaries of global groups often run HR on a parent's global platform hosted abroad, with managers in other countries able to see Indian staff data. Three questions decide how this works under the DPDP Act.</p>
<ol>
  <li><strong>Who is the Data Fiduciary?</strong> The Indian employer, for its employment purposes. Group companies that use the data for their own purposes (for example global talent management) are also Data Fiduciaries for those purposes.</li>
  <li><strong>Is the transfer allowed?</strong> Yes, unless the destination is restricted by notification under section 16, and subject to any requirements under Rule 15 and sector rules.${cite(1, 2)}</li>
  <li><strong>Who is responsible for the platform?</strong> The Indian employer remains accountable under section 8(1) for processing on its behalf. An intra-group data processing agreement should cover security, breach notice, access by group staff and deletion.</li>
</ol>
<p>For Indian companies with staff in Europe, the GDPR applies to those employees, and transfers of their data to India need GDPR transfer tools.${cite(6)} Read <a href="/insight/cross-border-data-transfer">cross-border data transfer under the DPDP Act</a>.</p>

<h2 id="vendors">HR vendors and what to require</h2>
${table(
  ["Vendor", "Typical role", "Key contract terms"],
  [
    ["HRMS / HRIS platform", "Processor", "Rule 6 security, regional hosting, access logs, deletion on exit"],
    ["Payroll bureau", "Processor", "Confidentiality, short breach notice, statutory filing support"],
    ["Background verification firm", "Processor", "Purpose limits, findings-only reports, deletion certificates"],
    ["Recruitment agency", "Often a separate Data Fiduciary", "Candidate notices, data accuracy, deletion of unsuccessful candidates"],
    ["Group insurer / broker / TPA", "Separate Data Fiduciary for claims", "Data minimisation, confidentiality of health data"],
    ["Learning platform", "Processor", "No use of employee data for the vendor's own analytics without approval"],
    ["Wellness or EAP provider", "Often a separate Data Fiduciary", "Confidentiality; no individual data back to the employer without consent"],
    ["Cab and travel services", "Processor or separate fiduciary", "Location data limited to trips; retention"],
  ],
  "HR vendors and contract terms"
)}
<p>Every processor contract should require reasonable security safeguards under Rule 6(1)(f), notice of breaches fast enough for you to meet Rule 7's 72-hour report, one-year log retention, help with grievances, and deletion or return of data at the end of the contract.${cite(2)} See the <a href="/insight/data-processing-agreement-dpdp">DPDP data processing agreement checklist</a>.</p>

<h2 id="retention">A retention schedule for HR records</h2>
<p>Section 8(7) requires erasure when the purpose ends, unless retention is required by law.${cite(1)} HR records are full of legal retention requirements, so the schedule must name the law for each record type. The periods below are common reference points; confirm them for your sector and states.${cite(5)}</p>
${table(
  ["Record", "Retain", "Reason"],
  [
    ["Payroll entries in books of account", "Eight financial years", "Companies Act, 2013, s.128(5)"],
    ["Tax deduction and payroll tax records", "At least six years from the end of the relevant assessment year", "Income-tax rules — check the provision under the Income-tax Act, 2025"],
    ["Registers and returns under the labour codes", "As prescribed in the central and state rules", "Labour codes in force from 21 November 2025"],
    ["Personnel file (contract, appraisals, disciplinary records)", "Duration of employment plus a period for claims", "Employment purpose and protection from liability"],
    ["Unsuccessful candidates", "6–12 months after the role closes", "Queries and disputes"],
    ["Background verification reports", "Duration of employment plus a period for claims", "Protection from liability"],
    ["Security and access logs", "At least one year (CERT-In: 180 days for ICT logs)", "DPDP Rule 6; CERT-In directions"],
    ["CCTV footage", "Short — commonly 30–90 days unless needed for an incident", "Security purpose"],
    ["Investigation files", "Until proceedings end plus a period for claims", "Protection from liability"],
    ["Medical certificates for leave", "Short — once leave is processed, unless needed for statutory records", "Purpose ends quickly"],
  ],
  "Illustrative HR retention schedule"
)}

<h2 id="breach">When employee data is breached</h2>
<p>A leaked salary sheet or a compromised HRMS account is a personal data breach. Under Rule 7 the employer must tell each affected employee without delay — describing what happened, the likely consequences, what it is doing, what they can do and whom to contact — and send the Board a detailed report within 72 hours.${cite(2)} Many incidents must also be reported to CERT-In within six hours.${cite(3)} The maximum penalty for failing to notify is ₹200 crore, and for failing to take reasonable security safeguards ₹250 crore.${cite(1)}</p>
<h3>Three common HR breach scenarios</h3>
${table(
  ["Scenario", "Immediate steps", "What to tell employees"],
  [
    ["Salary spreadsheet emailed to the wrong distribution list", "Recall the email, ask recipients to delete and confirm, check forwarding", "What was shared, with whom, that recipients confirmed deletion, and whom to contact"],
    ["HRMS account compromised by phishing", "Reset credentials, enforce MFA, review access logs, contact the vendor", "Data exposed (for example bank details), risk of payroll-diversion fraud, steps to verify any request to change bank details"],
    ["Laptop with joiners' documents stolen", "Remote wipe, check encryption, police report", "Whether data was encrypted; watch for identity misuse; support offered"],
  ],
  "HR breach playbook"
)}

<h2 id="notice">The employee privacy notice</h2>
<p>A notice is not strictly required for section 7(i) processing, because section 5 attaches the notice to consent requests. A clear employee notice is still best practice and is needed for any consent-based HR activity. What to include:</p>
${checklist([
  "Who the employer (Data Fiduciary) is and the contact person under Rule 9",
  "The categories of data collected and their sources",
  "The purposes, grouped (recruitment, payroll, performance, security, benefits)",
  "The ground for each group — employment (section 7(i)), legal obligation, or consent",
  "Monitoring carried out and why, with a link to the monitoring policy",
  "Who receives data — vendors, insurers, group companies, authorities",
  "Countries where HR data is stored or accessed",
  "Retention periods or the principles used to set them",
  "Which rights apply, how to raise a grievance and how to approach the Board",
  "How consent-based activities (photos, alumni, diversity surveys) can be declined or withdrawn",
])}

<h2 id="raci">Who owns what</h2>
${table(
  ["Task", "HR", "IT / security", "Legal / privacy", "Managers"],
  [
    ["Employee notice and policies", "Responsible", "Consulted", "Accountable", "Informed"],
    ["HR data inventory and retention", "Responsible", "Consulted", "Accountable", "—"],
    ["HR system security and logs", "Consulted", "Responsible", "Informed", "—"],
    ["Monitoring decisions", "Consulted", "Responsible", "Accountable", "Informed"],
    ["Vendor contracts", "Responsible", "Consulted", "Accountable", "—"],
    ["Breach response for HR data", "Consulted", "Responsible", "Accountable", "Informed"],
    ["Handling day-to-day data sensibly", "Informed", "—", "—", "Responsible"],
  ],
  "HR data RACI"
)}

<h2 id="checklist">HR compliance checklist</h2>
${checklist([
  "Employee and candidate privacy notices issued",
  "HR processing activities listed in the data inventory with grounds and retention periods",
  "Consent collected for non-employment uses (marketing, publicity, alumni, references)",
  "Monitoring policy published and proportionate",
  "Health data stored separately with restricted access",
  "Onboarding documents moved out of email and shared drives",
  "Contracts with all HR vendors updated",
  "Under-18 interns and apprentices identified and handled under section 9",
  "HR data included in the breach response plan",
  "Exit process covers access revocation, data retention and references",
])}

<h2 id="plan">A 90-day plan for HR teams</h2>
${steps([
  { title: "Days 1–15: map", body: "List every HR activity, system, spreadsheet and vendor. Classify each activity using the 25-activity table." },
  { title: "Days 16–30: clean up", body: "Move documents into the HR system, delete shared-drive copies, restrict salary and health data, and set access reviews." },
  { title: "Days 31–45: paper", body: "Update vendor contracts, write the employee notice and monitoring policy, and prepare consent flows for non-employment uses." },
  { title: "Days 46–60: retention", body: "Agree the retention schedule with legal, naming the law for each record, and switch on deletion in systems." },
  { title: "Days 61–75: breach readiness", body: "Add HR scenarios to the breach plan and run a tabletop exercise on a payroll-diversion phishing attack." },
  { title: "Days 76–90: train and publish", body: "Train HR and managers, publish the notice and policy, and schedule an annual review." },
])}

<h2 id="takeaways">Key takeaways</h2>
<ul>
  <li>Section 7(i) removes the need for consent for genuine employment purposes, protection from loss or liability, and benefits employees ask for.</li>
  <li>Everything else in the Act — security, breach reporting, accuracy, erasure, vendors, grievances — still applies to HR data.</li>
  <li>Access, correction and erasure rights do not attach to section 7(i) data, but good practice and the accuracy duty still favour letting employees check their records.</li>
  <li>Monitoring is allowed but must be proportionate and disclosed; intrusive productivity tools carry real risk.</li>
  <li>Retention is driven by tax, company and labour laws — write the legal source next to every period.</li>
</ul>
<p>Related: <a href="/dpdpa-act/section-7">Section 7 — certain legitimate uses</a>, <a href="/dpdpa-act/section-8">Section 8 — general obligations</a>, <a href="/dpdp-rules/rule-7">Rule 7 — breach intimation</a> and <a href="/insight/ropa-under-dpdp-act">building a DPDP data inventory</a>.</p>
`;
