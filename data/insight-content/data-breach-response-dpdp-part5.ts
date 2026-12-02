// data/insight-content/data-breach-response-dpdp-part5.ts
// Part 5: special cases (children, cross-border, SDFs, processors' own duties), tabletop scenarios, worked examples,
// metrics, cyber insurance, myths, prevention controls under Rule 6.
// Citation numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 CERT-In · 4 GDPR · 5 DPB portal · 6 Sector cyber frameworks · 7 Cyber crime portal · 8 DPDP Rules explainer).
import { cite, table, checklist } from "../guide-content/html";

export const BR_PART_5 = `
<h2 id="prevention">Prevention: the Rule 6 safeguards</h2>
<p>Failing to take reasonable security safeguards to prevent a breach carries the Act's highest penalty, up to ₹250 crore.${cite(1)} Rule 6 sets out the minimum measures.${cite(2)}</p>
${table(
  ["Rule 6 measure", "Breach-prevention practice"],
  [
    ["Encryption, obfuscation, masking or virtual tokens", "Encrypt databases, backups and laptops; tokenise identifiers"],
    ["Access control", "Least privilege, multi-factor authentication, prompt removal of leavers' access"],
    ["Visibility through logs, monitoring and review", "Alerting on unusual access and bulk exports"],
    ["Measures for continued processing", "Tested, isolated backups and recovery plans"],
    ["Logs and personal data kept for one year", "Retention for investigation, protected from tampering"],
    ["Contract provisions with processors", "Security and breach clauses with every vendor"],
    ["Technical and organisational measures", "Policies, training, patching, vulnerability management"],
  ],
  "Rule 6 and breach prevention"
)}

<h2 id="special-cases">Special cases</h2>
<h3>Children's data</h3>
<p>Breaches involving children's data affect people the Act treats with particular care. Notices go to the affected Data Principals — for children, practically to the parent or guardian who gave consent — and safety advice should address risks such as unwanted contact.${cite(1, 2)}</p>
<h3>Breaches affecting people in several countries</h3>
<p>A single incident may require Rule 7 notices in India and, for EU residents, notification to an EU authority within 72 hours where there is a risk, with notice to individuals where the risk is high.${cite(4)} Build one fact base and adapt the outputs to each law. See <a href="/insight/global-data-protection-laws">global data protection laws</a>.</p>
<h3>Significant Data Fiduciaries</h3>
<p>SDFs face the same Rule 7 duties, plus annual DPIAs and audits and a DPO accountable to the board of directors.${cite(1, 2)} A serious breach should feed directly into the next DPIA and audit. See <a href="/insight/significant-data-fiduciary-readiness">SDF readiness</a>.</p>
<h3>Processors</h3>
<p>The Rule 7 duty sits with the Data Fiduciary. A processor's role is to tell the Fiduciary quickly and support it — but it may have its own CERT-In and sector reporting duties.${cite(2, 3)}</p>

<h2 id="tabletop">Tabletop scenarios to rehearse</h2>
${table(
  ["Scenario", "What it tests"],
  [
    ["Ransomware on a Friday night, with data theft claimed", "Out-of-hours escalation, CERT-In within 6 hours, decision-making under pressure"],
    ["A misdirected payroll file to an external email", "Recognising a breach without a cyber attack; notices to employees"],
    ["A vendor reports a breach five days late", "Contract enforcement and meeting obligations with incomplete facts"],
    ["Customer data found for sale online with no known incident", "Investigation from the outside in and deciding awareness"],
    ["A rogue employee exports customer lists to a competitor", "Insider threat, evidence, police complaint, notices"],
  ],
  "Exercise scenarios"
)}

<h2 id="br-examples">Worked examples</h2>
<h3>Credential stuffing at an e-commerce site</h3>
<p>Attackers use leaked passwords from other sites to log into 12,000 customer accounts and view addresses and order history. The company detects unusual login patterns, forces password resets and adds bot protection. It reports to CERT-In within 6 hours, sends the initial intimation to the Board, notifies the 12,000 customers through their accounts and registered emails with advice on unique passwords and two-step verification, and files the detailed report within 72 hours.${cite(2, 3)}</p>
<h3>A misdirected HR email</h3>
<p>An HR executive sends a spreadsheet with 300 employees' salaries and bank details to an external recruiter by mistake. The recruiter confirms deletion. There is no cyber attack and CERT-In reporting may not apply, but this is still a personal data breach: the company intimates the Board, notifies the 300 employees with advice on watching for fraud attempts, and changes its email controls.${cite(1, 2)}</p>
<h3>A hospital's ransomware attack</h3>
<p>Systems are encrypted and attackers claim to hold patient records. The hospital switches to downtime procedures, restores from offline backups, engages forensic experts and reports to CERT-In, the Board and patients. Our <a href="/resources/case-studies/data-breach-healthcare">healthcare breach case study</a> walks through a similar response.</p>

<h2 id="metrics">Metrics boards should see</h2>
${checklist([
  "Number of incidents assessed and breaches confirmed each quarter",
  "Median time from detection to awareness decision",
  "Percentage of Board intimations and individual notices sent within internal targets",
  "Vendor breach notices received and how quickly",
  "Open remediation actions from past breaches",
  "Date of the last tabletop exercise and findings closed",
])}

<h2 id="insurance">Cyber insurance</h2>
<p>Cyber policies often cover forensic investigation, legal advice, notification costs, call centres and business interruption, but usually require prompt notice to the insurer and use of approved vendors. Check whether regulatory penalties are insurable under the policy and applicable law, and add the insurer's notification step to the playbook.</p>

<h2 id="br-myths">Myths and corrections</h2>
${table(
  ["Myth", "Correction"],
  [
    ["\"Only hacks are breaches.\"", "Accidental disclosure, loss, alteration and loss of access all count (section 2(u))."],
    ["\"Small breaches don't need reporting.\"", "There is no threshold — every breach goes to the Board and affected people."],
    ["\"A CERT-In report is enough.\"", "Rule 7 is separate and also requires notice to individuals."],
    ["\"We have 72 hours to tell anyone.\"", "The initial Board intimation and individual notices are due without delay; 72 hours is for the detailed report."],
    ["\"The vendor's breach is the vendor's problem.\"", "The Data Fiduciary remains responsible and must notify."],
    ["\"Encrypted data loss is never a breach.\"", "It depends on whether the keys and confidentiality were compromised — document the assessment."],
  ],
  "Breach myths"
)}
<p class="lg-source-note">DPDP Act, Rule 7 and the CERT-In directions.${cite(1, 2, 3)}</p>
`;
