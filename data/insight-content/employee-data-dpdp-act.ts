// data/insight-content/employee-data-dpdp-act.ts
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, checklist, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 CERT-In directions
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.certIn];

const faqs = [
  {
    q: "Do employers need employee consent under the DPDP Act?",
    a: "Not for employment purposes. Section 7(i) allows processing for the purposes of employment or to protect the employer from loss or liability, such as preventing corporate espionage and protecting trade secrets, and for benefits an employee asks for. Uses outside employment — for example marketing an employee's photo or sharing data with a partner for its own purposes — need consent.",
  },
  {
    q: "Do employees have the right to access their data?",
    a: "The rights to access (section 11) and to correction and erasure (section 12) apply to data processed on consent or under section 7(a). Employment data processed under section 7(i) is outside those two rights, but employees still have the right to grievance redressal (section 13), and employers should still keep data accurate and secure.",
  },
  {
    q: "Can employers monitor employees' email and devices?",
    a: "Monitoring to protect the employer from loss or liability — security monitoring, data-loss prevention, protecting confidential information — falls within section 7(i). It should still be proportionate, disclosed in an employee privacy notice or policy, and limited to work systems.",
  },
  {
    q: "How long can employers keep former employees' data?",
    a: "As long as the employment purpose needs it or a law requires it — for example tax, provident fund, gratuity and labour law records. Data not needed for any such reason should be erased under section 8(7).",
  },
];

const body = `
<p class="lg-lead">Every employer in India is a Data Fiduciary for its staff data. The DPDP Act, 2023 treats employment differently from customer data: most HR processing does not need consent, but security, accuracy, erasure and breach reporting duties still apply in full. This guide walks HR and legal teams through the employee life cycle — hiring, employment, monitoring and exit.</p>

<h2 id="ground">The legal ground: section 7(i)</h2>
<p>Section 7(i) lets a Data Fiduciary process personal data "for the purposes of employment or those related to safeguarding the employer from loss or liability", including preventing corporate espionage, maintaining confidentiality of trade secrets, intellectual property and classified information, and providing a service or benefit sought by an employee.${cite(1)}</p>
<p>So payroll, attendance, performance reviews, statutory filings, access control and IT security can all run without consent. What section 7(i) does <strong>not</strong> do is switch off the rest of the Act.</p>
${table(
  ["Still applies to employee data", "Section"],
  [
    ["Accountability for HR vendors (payroll, HRMS, background checks)", "8(1), 8(2)"],
    ["Accuracy where data is used for decisions about the employee", "8(3)"],
    ["Reasonable security safeguards, with one-year logs", "8(5), Rule 6"],
    ["Reporting every personal data breach to the Board and affected staff", "8(6), Rule 7"],
    ["Erasure when the purpose ends, unless law requires retention", "8(7)"],
    ["A published contact person and a grievance mechanism", "8(9), 8(10), Rules 9 and 14"],
  ],
  "Duties that apply even without consent"
)}

<h2 id="lifecycle">Across the employee life cycle</h2>
<h3>Hiring and candidates</h3>
<p>Candidate data — CVs, interview notes, assessment results — is collected to decide on employment. Many employers treat this as an employment purpose; others rely on the candidate's voluntary provision of a CV for a specific job under section 7(a). Two practices remove doubt:</p>
<ul>
  <li>Give candidates a short notice on the careers page or application form explaining what is collected and how long it is kept.</li>
  <li>Ask for consent before keeping a rejected candidate's CV for future openings, because that is a new purpose.</li>
</ul>
<h3>Background verification</h3>
<p>Background checks often reach education, past employers, address and court records through a vendor. The vendor is your Data Processor, so section 8(2) requires a valid contract with security and deletion terms. Tell candidates what will be checked; many employers also collect a signed authorisation, which previous employers and institutions often require before they respond.</p>
<h3>During employment</h3>
<p>Payroll, benefits, leave, performance and statutory compliance fit section 7(i). Benefits the employee asks for — insurance top-ups, wellness programmes — are expressly covered. Using employee photos in marketing, sharing contact details with a partner for its own sales, or publishing employee stories needs consent, because these are not employment purposes.</p>
<h3>Monitoring</h3>
<p>Security monitoring, data-loss prevention, access logs and device management protect the employer from loss and liability, so they fall within section 7(i). Keep them proportionate:</p>
${checklist([
  "Publish an acceptable-use and monitoring policy that says what is monitored and why",
  "Limit monitoring to company systems and accounts",
  "Restrict who can view monitoring data, and log that access",
  "Do not repurpose monitoring data for unrelated decisions without review",
])}
<p>CERT-In's 2022 directions separately require organisations to keep ICT system logs for 180 days and report specified cyber incidents within six hours; Rule 6 of the DPDP Rules requires one-year retention of logs for security purposes.${cite(2, 3)}</p>
<h3>Exit and former employees</h3>
<p>Revoke access promptly, recover devices and set a retention schedule. Keep only what a law or a live purpose needs — tax and payroll records, provident fund and gratuity records, and data for potential disputes — and erase the rest under section 8(7).</p>

<h2 id="rights">Employee rights — what applies</h2>
<p>The rights to access (section 11) and correction and erasure (section 12) attach to data given on consent or under section 7(a). Data processed under section 7(i) is outside those two rights. The right of grievance redressal (section 13) and the right to nominate (section 14) are not limited in the same way.${cite(1)}</p>
${callout("tip", "Good practice beyond the law", "<p>Even where section 11 does not apply, letting employees see and correct their HR profile reduces errors in payroll and statutory filings — and the accuracy duty in section 8(3) applies whenever HR data is used for decisions about them.</p>")}

<h2 id="vendors">HR vendors</h2>
<p>HRMS platforms, payroll bureaus, insurers' brokers, background-check firms and cloud providers all process employee data for you. For each, the contract should cover purpose limits, Rule 6 security controls, breach notice to you within a short deadline, sub-processor approval, assistance with requests, and deletion or return of data on exit. See our <a href="/insight/data-processing-agreement-dpdp">DPDP data processing agreement checklist</a>.</p>

<h2 id="breach">When employee data is breached</h2>
<p>A leaked salary sheet or a compromised HRMS account is a personal data breach. Under Rule 7 the employer must tell each affected employee without delay and send the Board a detailed report within 72 hours.${cite(2)} The maximum penalty for failing to notify is ₹200 crore.</p>

<h2 id="checklist">HR compliance checklist</h2>
${checklist([
  "Employee and candidate privacy notices issued",
  "HR processing activities listed in the data inventory with retention periods",
  "Consent collected for non-employment uses (marketing, publicity, partner sharing)",
  "Monitoring policy published and proportionate",
  "Contracts with all HR vendors updated",
  "HR data included in the breach response plan",
  "Exit process covers access revocation and data retention",
])}
<p>Related: <a href="/dpdpa-act/section-7">Section 7 — certain legitimate uses</a>, <a href="/dpdpa-act/section-8">Section 8 — general obligations</a> and <a href="/insight/ropa-under-dpdp-act">building a DPDP data inventory</a>.</p>
`;

const content = body + faqSection(faqs) + sourcesSection(sources);

export const employeeData: InsightUpdate = {
  excerpt:
    "How the DPDP Act applies to employee and candidate data: the section 7(i) employment ground, what still applies without consent, monitoring, background checks, HR vendors, rights and retention.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
