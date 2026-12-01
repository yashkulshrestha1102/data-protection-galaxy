// data/insight-content/employee-data-dpdp-act-part4.ts
// Part 4: biometrics, sector notes, M&A, employee requests in practice, a worked case, manager guidance.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 CERT-In · 4 Labour Codes · 5 retention · 6 GDPR).
import { cite, callout, table, checklist, steps } from "../guide-content/html";

export const EMPLOYEE_PART_4 = `
<h2 id="biometrics">Biometric attendance and access</h2>
<p>Fingerprint and face-recognition systems are common in Indian offices and factories. They fit an employment purpose — attendance and physical security — but biometric data cannot be changed if it leaks, so it deserves the strongest safeguards under section 8(5) and Rule 6.${cite(1, 2)}</p>
${checklist([
  "Ask whether a card, PIN or app check-in would meet the need with less risk; offer an alternative where possible",
  "Store templates (mathematical representations), not raw fingerprint or face images",
  "Keep templates on the device or in an encrypted store, not in spreadsheets or exports",
  "Make the vendor a Data Processor under contract, with no right to reuse templates",
  "Delete templates promptly when an employee leaves",
  "Tell employees what is captured, why and for how long",
])}
<p>Face recognition used beyond attendance — for example to track movement around the office or measure "engagement" — is a different purpose and much harder to justify as proportionate.</p>

<h2 id="sectors">Sector notes</h2>
<h3>IT services and BPO</h3>
<p>Agents handle clients' customer data, and clients — often under the GDPR or US laws — require strict controls: clean-desk rules, no phones on the floor, screen recording and call recording. These controls protect the employer from loss and liability and fit section 7(i), but should be explained in the monitoring policy. Data about clients' customers processed in India under a contract with a foreign client is largely exempt from the DPDP Act under section 17(1)(d), but employee data is not.${cite(1)}</p>
<h3>Manufacturing and factories</h3>
<p>Expect biometric attendance, occupational health checks, accident records and contractor-workforce data. The Occupational Safety, Health and Working Conditions Code, 2020 brings its own records and medical-examination requirements, which count as legal retention.${cite(4)} Contract labour supplied through agencies raises the question of who holds which data — agree it in the contract.</p>
<h3>Hospitals and healthcare</h3>
<p>Staff vaccination records, fitness certificates and exposure incidents are health data about employees. Keep them separate from patient systems and from the general HR file, and limit access to occupational health staff.</p>
<h3>Retail and hospitality</h3>
<p>CCTV, shift rosters on shared screens, and staff WhatsApp groups are common. Keep CCTV out of rest areas, avoid posting personal details on rosters, and move rostering into a tool rather than group chats that include former staff.</p>
<h3>Banks and regulated financial firms</h3>
<p>Regulated entities often have duties to monitor staff communications and personal trading. Where a regulator requires monitoring, it is a legal obligation; record the source. Staff data is also attractive to fraudsters attempting social engineering, so HR and payroll access need strong controls.</p>

<h2 id="restructuring">Mergers, transfers and layoffs</h2>
<p>Deals move large volumes of employee data. Section 17(1)(e) partly exempts processing necessary for a scheme of compromise, arrangement, merger, amalgamation, reconstruction, demerger or transfer of an undertaking approved by a court or tribunal, but the security duty in section 8(5) still applies.${cite(1)} For deals outside that exemption:</p>
<ul>
  <li>In due diligence, share anonymised or aggregated workforce data until a late stage; use a secure data room with access logs.</li>
  <li>On transfer, tell employees which entity will hold their data and update notices.</li>
  <li>For layoffs, limit who sees selection data, keep decision records accurate (section 8(3)) and secure severance and settlement files.</li>
</ul>

<h2 id="requests">Employee requests in practice</h2>
<p>Employees sometimes send requests such as "send me every email that mentions me" during disputes. Under the DPDP Act, the access right in section 11 does not attach to data processed under section 7(i).${cite(1)} That does not mean the request can be ignored:</p>
${steps([
  { title: "Log it as a grievance", body: "Section 13 applies to employment data. Acknowledge and set a response date within your published period." },
  { title: "Work out what the employee needs", body: "Often it is a specific document — an appraisal, a disciplinary record, salary history — that can simply be shared." },
  { title: "Check for consent-based data", body: "Any consent-based items (photos, survey responses with identifiers) are within the access right." },
  { title: "Involve legal if there is a dispute", body: "Disclosure in litigation follows court rules; coordinate with legal before sending anything." },
  { title: "Reply clearly", body: "Explain what is shared, what is not and why, and how to raise a grievance or approach the Board." },
])}
<p>Staff based in the EU have a broad access right under GDPR Article 15, which does cover employment data.${cite(6)}</p>

<h2 id="worked-case">Worked case: a 600-person IT services company</h2>
<p>An Indian IT services company with 600 staff, a global HRMS hosted abroad and several vendors ran the 90-day plan above. What it found:</p>
${table(
  ["Finding", "Risk", "Fix"],
  [
    ["Joiners' identity documents kept in a shared drive since 2019", "High", "Moved to HRMS, shared drive emptied, access logs reviewed"],
    ["Salary revision sheet shared with 40 managers", "High", "Restricted to HR and business heads; managers see only their teams in HRMS"],
    ["Background-check vendor kept raw documents indefinitely", "Medium", "Contract amended for findings-only reports and 90-day deletion"],
    ["Screen-capture software on all laptops", "High", "Removed except for one client team where the contract requires it; policy updated"],
    ["Employee photos on the careers page without consent", "Medium", "Consent collected; photos of former staff removed"],
    ["No retention schedule; ex-employee files kept forever", "Medium", "Schedule agreed with legal; files beyond legal retention deleted"],
    ["HR not in the breach plan", "Medium", "Payroll-diversion phishing scenario added and tested"],
  ],
  "Illustrative findings and fixes"
)}
<p class="lg-source-note">An illustrative composite, not a specific company.</p>
<p>The company did not need consent for most HR processing, but every finding above would have been relevant in a Board inquiry after a breach — and each fix counts as mitigation under section 33(2)(e).${cite(1)}</p>

<h2 id="managers">Do's and don'ts for managers</h2>
${table(
  ["Do", "Don't"],
  [
    ["Use the HR system for team data", "Keep personal spreadsheets of salaries or medical leave"],
    ["Share only what a colleague needs to know", "Forward employee documents by email or WhatsApp"],
    ["Report a suspected data leak immediately", "Try to fix it quietly"],
    ["Talk to HR before monitoring an individual", "Check someone's mailbox or screen on your own"],
    ["Give references only with the former employee's agreement", "Share opinions about former staff informally with other companies"],
    ["Delete team chats and files that are no longer needed", "Keep former employees in team WhatsApp groups"],
  ],
  "Manager guidance"
)}
${callout("tip", "Make it part of manager onboarding", "<p>Most HR data incidents start with a well-meaning manager. A 20-minute module for new managers — covering the do's and don'ts above — prevents more incidents than any policy document.</p>")}

<h2 id="myths">Myths and facts</h2>
${table(
  ["Myth", "Fact"],
  [
    ["\"The DPDP Act does not apply to employee data.\"", "It applies in full. Section 7(i) only removes the need for consent for employment purposes; security, breach reporting, accuracy, erasure and grievances still apply."],
    ["\"We need every employee to sign a consent form.\"", "Not for employment purposes. Blanket consent forms are unnecessary for section 7(i) processing and can mislead employees into thinking they can withdraw it."],
    ["\"Employees can demand all their data under the access right.\"", "The access right in section 11 attaches to consent-based and section 7(a) data, not section 7(i) employment data. Employees can still raise grievances under section 13."],
    ["\"Monitoring is banned.\"", "Monitoring to protect the employer from loss or liability fits section 7(i). It must be proportionate, disclosed and secured."],
    ["\"Once someone leaves, we must delete everything.\"", "Erasure is required when the purpose ends unless a law requires retention. Tax, company and labour laws require many records to be kept for years."],
    ["\"Our HRMS vendor is responsible if it is hacked.\"", "The employer remains responsible for processing done on its behalf (section 8(1)) and must report the breach. The contract decides who bears the cost between the parties."],
    ["\"Small companies are exempt.\"", "There is no size exemption. A startup exemption exists only if the Government notifies one under section 17(3), and it would not switch off security or breach duties."],
    ["\"Interns are just like employees.\"", "Interns under 18 are children under the Act. Their data needs verifiable parental consent and they must not be tracked or behaviourally monitored."],
  ],
  "Employee data myths"
)}

<h2 id="hrms-questions">Questions to ask your HRMS or payroll vendor</h2>
<ol>
  <li>Where is our employees' data stored and from which countries can your staff access it?</li>
  <li>Which sub-processors do you use, and how will you tell us about changes?</li>
  <li>How do you meet each item of Rule 6 — encryption, access control, logging, backups, one-year log retention?</li>
  <li>How quickly will you tell us about a breach, and what information will you give us to meet Rule 7's 72-hour report?</li>
  <li>Can we set retention rules and delete ex-employee records automatically?</li>
  <li>Can employees view and correct their own profile data in the self-service portal?</li>
  <li>Do you use our employees' data for your own analytics, benchmarking or AI training? If so, can we switch it off?</li>
  <li>How do we export all our data, and what happens to it when the contract ends?</li>
  <li>Do you support MFA and single sign-on for all users, including admins?</li>
  <li>Which security certifications and independent audit reports can you share?</li>
</ol>
<p>Record the answers with the contract in your vendor file. They are evidence of due diligence if anything goes wrong.</p>
`;
