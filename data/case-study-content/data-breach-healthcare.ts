// data/case-study-content/data-breach-healthcare.ts
import type { CaseStudyUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, steps, illustrativeNote } from "../guide-content/html";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 CERT-In directions (PIB)
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.certIn];

const faqs = [
  {
    q: "Is a hospital responsible for a breach that happened through its vendor?",
    a: "Yes. Under section 8(1) of the DPDP Act the Data Fiduciary remains responsible for processing done on its behalf by a Data Processor, so a breach at a billing, lab or software vendor is the hospital's breach to report and manage.",
  },
  {
    q: "What must patients be told after a data breach?",
    a: "Under Rule 7 of the DPDP Rules: a description of the breach (nature, extent, timing and location), its likely consequences for them, the mitigation measures taken, safety measures they can take, and contact details of a person who can answer their questions — without delay and in plain language.",
  },
  {
    q: "Would this breach also need a CERT-In report?",
    a: "Very likely. Unauthorised access to systems and data is among the incidents CERT-In's directions of 28 April 2022 require organisations to report within 6 hours of noticing them.",
  },
];

const content = `
${illustrativeNote()}

<h2 id="overview">Overview</h2>
<p>A multi-specialty hospital group with several clinics and a patient app discovered that an attacker had used a vendor's compromised login to read records in its patient database. The access went unnoticed for 45 days and exposed more than 10,000 patient records — names, phone numbers, appointment histories and, for some patients, diagnosis notes and lab results. This case study walks through what went wrong, what the DPDP Act and Rules require once Rule 7 applies, and how the organisation rebuilt its controls.</p>

<h2 id="incident">The incident</h2>
${table(
  ["Day", "What happened"],
  [
    ["Day 0", "An attacker phished a support engineer at the hospital's appointment-software vendor and obtained a shared administrator account with no multi-factor authentication"],
    ["Days 1–45", "The account queried the patient database outside business hours; no alert fired because the vendor's access was not monitored"],
    ["Day 45", "A patient reported a suspicious call quoting her appointment details; the IT team found unusual queries in the database logs"],
    ["Day 45–46", "Access was revoked, the vendor was told to reset all credentials, and forensic review began"],
  ],
  "Incident timeline (illustrative)"
)}

<h2 id="root-causes">Root causes</h2>
<ul>
  <li><strong>Shared vendor credentials without multi-factor authentication</strong> — one stolen password opened the whole database.</li>
  <li><strong>Excessive access:</strong> the vendor needed appointment data only, but its account could read clinical notes and lab results.</li>
  <li><strong>No monitoring of third-party access</strong> and no alerts for unusual query volumes or times.</li>
  <li><strong>Weak contract terms:</strong> the vendor agreement had no security schedule and no breach-notice deadline.</li>
  <li><strong>No tested incident plan:</strong> nobody knew who decided on notifications or what they had to say.</li>
</ul>

<h2 id="legal-duties">What the law requires</h2>
<p>Under the DPDP Act, the hospital is the Data Fiduciary and stays responsible for its vendor's processing (section 8(1)). It must protect personal data with reasonable security safeguards (section 8(5)) and intimate every personal data breach to the Data Protection Board and each affected patient (section 8(6)).${cite(1)} Once Rule 7 applies, it must:${cite(2)}</p>
${steps([
  { title: "Tell each affected patient without delay", body: "Explain the breach, its likely consequences, what the hospital has done, what the patient can do (for example, be alert to calls quoting appointment details) and whom to contact." },
  { title: "Intimate the Board without delay", body: "Describe the nature, extent, timing, location and likely impact of the breach." },
  { title: "Send the detailed report within 72 hours", body: "Give updated facts, the circumstances and reasons, mitigation, findings about the person responsible, measures to prevent recurrence, and a report on the patient intimations." },
])}
<p>The hospital would also report the incident to CERT-In within 6 hours of noticing it.${cite(3)} Under the Rules, its security safeguards must include encryption or masking, access controls, logs and monitoring to detect unauthorised access, backups, and appropriate contract terms with processors.${cite(2)}</p>
${callout(
  "warn",
  "Penalty exposure",
  "<p>Failing to take reasonable security safeguards can attract up to ₹250 crore, and failing to notify the Board or patients up to ₹200 crore, under the Schedule to the DPDP Act.</p>"
)}

<h2 id="response">How the organisation responded</h2>
<ul>
  <li><strong>Contained</strong> the incident by disabling all vendor accounts, rotating secrets and blocking the attacker's IP ranges.</li>
  <li><strong>Notified</strong> patients by SMS and email with a plain-language explanation, a helpline and guidance on phishing calls.</li>
  <li><strong>Reported</strong> to the regulators and kept a full record of decisions, times and evidence.</li>
  <li><strong>Reviewed</strong> the vendor relationship, requiring a remediation plan and an independent security assessment.</li>
</ul>

<h2 id="controls">Controls put in place</h2>
${table(
  ["Area", "New control"],
  [
    ["Identity", "Named accounts for every vendor user, multi-factor authentication, and just-in-time access for administrators"],
    ["Least privilege", "Vendor access limited to appointment data; clinical notes and lab results in a separately protected store"],
    ["Monitoring", "Alerts for bulk queries, off-hours access and new locations; logs kept for at least one year"],
    ["Encryption", "Sensitive fields encrypted at rest; keys held by the hospital, not the vendor"],
    ["Contracts", "Security schedule, breach notice within 24 hours, audit rights and deletion on exit"],
    ["Preparedness", "A breach runbook covering CERT-In, the Data Protection Board and patients, tested twice a year"],
  ]
)}

<h2 id="takeaways">Why it matters</h2>
<p>Healthcare breaches harm people directly — embarrassment, discrimination and targeted fraud. The DPDP Act's rule that <em>every</em> breach is reported, combined with the Data Fiduciary's responsibility for vendors, means hospitals must manage third-party access as tightly as their own. For the full notification rules, read <a href="/insight/data-breach-response-dpdp">breach response under the DPDP Act</a>; for sector rules, see <a href="/insight/sector-specific-data-protection">sector-specific data protection</a>.</p>
`;

export const healthcareBreach: CaseStudyUpdate = {
  description:
    "An illustrative healthcare data breach through a vendor's compromised login: timeline, root causes, what the DPDP Act and Rule 7 require, and the controls that fix it.",
  content,
  lessons: [
    "Give every vendor user a named account with multi-factor authentication",
    "Limit third-party access to the data the vendor actually needs",
    "Monitor and alert on unusual access, and keep logs for at least a year",
    "Put a security schedule and a short breach-notice deadline in every vendor contract",
    "Prepare one runbook for CERT-In, the Data Protection Board and affected people",
  ],
  updated: "1 Dec 2026",
  faqs,
  sources,
};
