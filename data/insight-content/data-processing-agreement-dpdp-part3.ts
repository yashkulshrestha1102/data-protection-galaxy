// data/insight-content/data-processing-agreement-dpdp-part3.ts
// Part 3: annex templates, breach notice form, cloud and large vendors, sector overlays.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 GDPR · 4 CERT-In).
import { cite, callout, table, checklist } from "../guide-content/html";

export const DPA_PART_3 = `
<h2 id="annexes">Annex templates</h2>
<h3 id="annex-1">Annex 1 — Description of processing</h3>
${table(
  ["Field", "Example (payroll bureau)"],
  [
    ["Services", "Monthly payroll processing, payslips, statutory returns"],
    ["Purpose", "Paying employees and meeting statutory deductions and filings"],
    ["Categories of Data Principals", "Employees, former employees, nominees"],
    ["Categories of personal data", "Name, employee ID, PAN, bank account, salary, attendance, tax declarations, provident fund details"],
    ["Duration", "Term of the services plus the return or deletion period"],
    ["Locations of storage and access", "Data centres in India; support team in Pune"],
    ["Withdrawal and erasure timelines", "Erasure on instruction within 30 days; backups within the 90-day cycle"],
    ["Customer contact for instructions", "HR operations head and privacy contact"],
  ],
  "Annex 1 template"
)}

<h3 id="annex-2">Annex 2 — Security measures</h3>
${table(
  ["Rule 6 measure", "Provider's commitment (example)"],
  [
    ["Encryption, obfuscation, masking or virtual tokens", "Encryption at rest and in transit; masking of bank and PAN numbers in user interfaces"],
    ["Access control", "Role-based access, multi-factor authentication for administrators, quarterly access reviews"],
    ["Visibility of access", "Centralised logging of access to Customer Personal Data; alerts on unusual access"],
    ["Continued processing after compromise", "Daily backups, tested restore, business continuity plan"],
    ["Log retention", "Logs retained for at least one year"],
    ["Contractual safeguards", "Equivalent terms with sub-processors"],
    ["Organisational measures", "Security policy, training, background checks for staff with access, incident response plan"],
  ],
  "Annex 2 template — mapped to Rule 6"
)}
<p class="lg-source-note">Rule 6(1) lists the minimum measures; the right level depends on the data and risk.${cite(2)}</p>

<h3 id="annex-3">Annex 3 — Sub-processors</h3>
${table(
  ["Sub-processor", "Service", "Location", "Data"],
  [
    ["[Cloud provider]", "Hosting", "India (Mumbai region)", "All Customer Personal Data"],
    ["[Email provider]", "Sending payslips", "India and Singapore", "Name, email, payslip"],
    ["[Support tool]", "Ticketing", "United States", "Name, email, ticket content"],
  ],
  "Annex 3 template"
)}

<h2 id="breach-form">A breach notice form for processors</h2>
<p>Give your processors a form so that their notice arrives with what you need for Rule 7, which requires the Data Fiduciary to tell affected people without delay — describing the breach, its likely consequences, mitigation, safety steps they can take and a contact — and to send the Board a detailed report within 72 hours.${cite(2)}</p>
${checklist([
  "Provider name, contact person and time of this notice",
  "When the breach happened, when it was discovered, and whether it is ongoing",
  "What happened: unauthorised access, disclosure, loss, alteration, or loss of availability",
  "Systems and locations involved",
  "Categories and approximate numbers of Data Principals and records",
  "Types of personal data affected",
  "Likely consequences for Data Principals",
  "Measures taken to contain and mitigate, and further measures planned",
  "Whether other customers, CERT-In or other authorities have been notified",
  "Evidence preserved and logs available",
])}

<h2 id="cloud">Cloud providers and large vendors</h2>
<p>Large cloud and software providers rarely negotiate their data processing terms. That does not remove your responsibility under section 8(1); it changes how you manage it.${cite(1)}</p>
${table(
  ["Gap in standard terms", "How to close it"],
  [
    ["Breach notice \"without undue delay\" with no fixed hours", "Monitor the provider's incident channels; configure alerts; build your 72-hour process assuming you may hear late"],
    ["Data location chosen by you", "Select Indian regions in configuration; record the choice; restrict replication"],
    ["Shared responsibility for security", "Document which Rule 6 measures you configure (access, encryption keys, logging) and which the provider runs"],
    ["Log retention shorter than one year by default", "Export logs to your own storage and keep them for at least a year"],
    ["Broad sub-processor lists", "Subscribe to change notices; review annually"],
    ["Limited audit rights", "Rely on independent audit reports and certifications; keep them on file"],
  ],
  "Working with non-negotiable vendor terms"
)}
${callout("tip", "Configuration is part of the contract", "<p>With cloud services, many Rule 6 safeguards are settings you control — encryption keys, access policies, logging, region selection. Record how you configured them; that record is part of showing reasonable security safeguards.</p>")}

<h2 id="sector">Sector overlays</h2>
<p>Regulated businesses face outsourcing and cloud rules from their own regulators that sit on top of the DPDP Act. They often require specific contract terms, regulator access and data location.</p>
${table(
  ["Sector", "Overlay to check", "Typical contract effects"],
  [
    ["Banks, NBFCs and other RBI-regulated entities", "RBI's directions on outsourcing of IT services and on outsourcing of financial services", "Regulator access and audit rights, data location requirements for payment data, business continuity, exit planning"],
    ["Securities market entities", "SEBI's framework for adoption of cloud services", "Data location, regulator access, cloud governance responsibilities"],
    ["Insurers and intermediaries", "IRDAI's information and cyber security guidelines and outsourcing rules", "Security controls, audits, incident reporting"],
    ["Any organisation with IT systems in India", "CERT-In's directions of 28 April 2022", `Reporting of specified incidents within 6 hours; log retention for 180 days in India; cooperation clauses${cite(4)}`],
    ["Healthcare", "Clinical records rules and professional duties", "Confidentiality, retention of medical records, access by treating professionals"],
  ],
  "Sector rules to add to the DPA"
)}
<p class="lg-source-note">Summarised in general terms; check each regulator's current text before drafting.</p>
`;
