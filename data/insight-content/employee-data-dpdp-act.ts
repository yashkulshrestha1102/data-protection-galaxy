// data/insight-content/employee-data-dpdp-act.ts
// Long-form guide: employee and candidate data under the DPDP Act.
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, checklist, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";
import { EMPLOYEE_PART_2 } from "./employee-data-dpdp-act-part2";
import { EMPLOYEE_PART_3 } from "./employee-data-dpdp-act-part3";
import { EMPLOYEE_PART_4 } from "./employee-data-dpdp-act-part4";
import { EMPLOYEE_PART_5 } from "./employee-data-dpdp-act-part5";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 CERT-In directions · 4 Labour Codes (EY alert) · 5 record retention · 6 GDPR
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.certIn, SRC.labourCodes, SRC.recordRetention, SRC.gdpr];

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
    a: "As long as the employment purpose needs it or a law requires it — for example tax, accounting and labour law records. Data not needed for any such reason should be erased under section 8(7).",
  },
  {
    q: "Is candidate data covered by section 7(i)?",
    a: "The Act does not say expressly. Recruitment is closely tied to employment, and candidates also voluntarily give their CVs for a specific job, which section 7(a) covers. Keeping a rejected candidate's CV for future roles is a new purpose that needs consent.",
  },
  {
    q: "Do employers need to notify the Board if HR data is breached?",
    a: "Yes. Every personal data breach must be intimated to the Data Protection Board and each affected person under section 8(6) and Rule 7, including breaches of employee data. A detailed report is due to the Board within 72 hours.",
  },
  {
    q: "Can an employer use productivity-tracking software?",
    a: "Tools that capture keystrokes, screenshots or webcam images go well beyond ordinary security monitoring. Even if an employer argues section 7(i) applies, the processing must be lawful, disclosed and secured, and highly intrusive monitoring creates employee-relations and legal risk. Use the least intrusive tool that meets a clear need, and avoid covert monitoring.",
  },
  {
    q: "Are contractors and interns covered?",
    a: "They are Data Principals like anyone else. Whether section 7(i) applies depends on whether the processing is for the purposes of employment in the ordinary sense; for contractors engaged through agencies, the contract and the agency's role matter. Where in doubt, give a notice and rely on section 7(a) for data they provide to perform the engagement.",
  },
  {
    q: "Is employee health data treated differently?",
    a: "The DPDP Act has no separate sensitive category, but health data creates higher risk. Keep medical certificates, fitness reports and insurance claims separate from general HR files, restrict access, and use them only for the purpose they were given for.",
  },
  {
    q: "Can HR data be stored on a server outside India?",
    a: "Yes, unless the destination is restricted by notification under section 16 or a sector rule applies. The employer remains responsible for the overseas HR system as its Data Processor and must ensure contracts and security safeguards.",
  },
  {
    q: "Can employers share employee data with group companies?",
    a: "Sharing for genuine employment purposes within a group — for example a global HR system or group payroll — can fall within section 7(i). The group company receiving data for its own purposes becomes another Data Fiduciary, and the sharing should be recorded in the data inventory.",
  },
  {
    q: "Is biometric attendance allowed under the DPDP Act?",
    a: "It can fit the employment purpose in section 7(i), but biometric data cannot be changed if it leaks, so it needs strong safeguards: store templates rather than images, encrypt them, keep the vendor under contract, delete templates when staff leave, and offer an alternative where practical.",
  },
  {
    q: "Can an employer read an employee's work email?",
    a: "Automated scanning for security and data-loss prevention is usually proportionate. Reading an individual's messages should be limited to approved investigations with a clear reason, documented and restricted to relevant messages and periods.",
  },
  {
    q: "Do we need a separate notice for employees if we already have a website privacy policy?",
    a: "Yes. A website policy is written for customers and visitors. Employees need to know about HR-specific processing — payroll, monitoring, background checks, benefits, retention — and which activities need their consent.",
  },
  {
    q: "Can HR use AI tools on employee data?",
    a: "Yes, with care. Use approved enterprise tools under contract as Data Processors, keep identity, salary, health and disciplinary data out of consumer chatbots, and treat AI output used in decisions as a draft that a person checks, because the accuracy duty in section 8(3) applies.",
  },
  {
    q: "Should employee data be in the company's data inventory?",
    a: "Yes. Recruitment, payroll, benefits, monitoring, investigations and exit are all processing activities. Recording each with its ground, vendors and retention period is the fastest way to answer questions in a breach or an inquiry.",
  },
  {
    q: "When do these DPDP duties start for employers?",
    a: "The main duties — sections 3 to 17, including section 7(i), security, breach reporting and erasure — apply from May 2027, 18 months after the Act's first phase began on 13 November 2025. Employers should use the time before then to map HR data, fix vendor contracts and prepare breach and grievance processes.",
  },
  {
    q: "What about the GDPR for staff in Europe?",
    a: "Staff in the EU are covered by the GDPR and national employment-privacy laws, which generally discourage reliance on employee consent and require a lawful basis such as contract or legal obligation. A global HR programme should map both regimes.",
  },
];

const PART_1 = `
<p class="lg-lead">Every employer in India is a Data Fiduciary for its staff data. The Digital Personal Data Protection Act, 2023 treats employment differently from customer data: most HR processing does not need consent, but security, accuracy, erasure and breach reporting duties apply in full. This guide is a complete handbook for HR, legal and IT teams — the legal ground, its limits, every stage of the employee life cycle, monitoring, health data, contractors, group companies, vendors, retention, breaches, notices and a 90-day plan.</p>

<nav class="lg-source-note" aria-label="In this guide"><strong>In this guide:</strong> section 7(i) explained limb by limb · the 25-activity boundary table · duties that still apply · employee rights · the labour codes · recruitment · background checks · onboarding documents · payroll and benefits · performance and HR analytics · generative AI in HR · health data · monitoring (email, DLP, CCTV, GPS, productivity tools) · biometric attendance · sector notes · mergers and layoffs · employee requests in practice · a worked case · manager do's and don'ts · myths and facts · questions for your HRMS vendor · remote work and BYOD · investigations and whistleblowing · exit, references and alumni · contractors, interns and gig workers · group companies and overseas HR systems · HR vendors · retention · breaches · the employee privacy notice · a sample notice, monitoring-policy clauses and candidate notice · 90-day plan · FAQs</nav>

<h2 id="ground">The legal ground: section 7(i), limb by limb</h2>
<p>Section 4 allows processing only with consent or for a "certain legitimate use" listed in section 7.${cite(1)} Clause (i) of section 7 covers processing "for the purposes of employment or those related to safeguarding the employer from loss or liability, such as prevention of corporate espionage, maintenance of confidentiality of trade secrets, intellectual property, classified information or provision of any service or benefit sought by a Data Principal who is an employee". It has four limbs.</p>
${table(
  ["Limb", "Covers", "Typical activities"],
  [
    ["Purposes of employment", "Running the employment relationship", "Contracts, payroll, attendance, leave, performance, promotions, statutory filings"],
    ["Safeguarding the employer from loss or liability", "Protecting the business", "Security monitoring, fraud prevention, investigations, insurance, legal claims"],
    ["Examples given in the clause", "Corporate espionage; trade secrets, IP and classified information", "Data-loss prevention, access controls, confidentiality enforcement"],
    ["Service or benefit sought by the employee", "Things the employee asks for", "Health-insurance top-ups, loans against salary, wellness programmes, transport"],
  ],
  "The four limbs of section 7(i)"
)}
<p>Two features of the drafting matter. First, the examples are introduced by "such as", so the list is illustrative rather than closed. Second, the benefit limb is tied to what the employee <em>seeks</em>: an employer cannot enrol everyone in a partner's programme and call it a benefit sought.</p>
<p>Unlike the GDPR, which generally discourages employers from relying on employee consent because of the imbalance of power, India gives employers a dedicated legitimate use.${cite(6)} That removes the awkward question of whether an employee can freely refuse — but it also means the employer must be able to show that each activity really is for an employment purpose.</p>

<h2 id="boundary">Where the boundary lies: 25 HR activities</h2>
<p>The table below classifies common HR activities. "7(i)" means the activity can rely on the employment ground; "Consent" means it should not.</p>
${table(
  ["Activity", "Ground", "Why"],
  [
    ["Employment contract and offer letter", "7(i)", "Core employment purpose"],
    ["Payroll, tax deduction, statutory contributions", "7(i); 7(d) for statutory filings", "Employment and legal duty to disclose"],
    ["Attendance and leave", "7(i)", "Running the relationship"],
    ["Performance reviews", "7(i)", "Running the relationship"],
    ["Promotions and compensation decisions", "7(i)", "Running the relationship; accuracy duty applies"],
    ["Disciplinary proceedings", "7(i)", "Employment and protection from liability"],
    ["IT access control and accounts", "7(i)", "Security of the employer's systems"],
    ["Security monitoring and data-loss prevention", "7(i)", "Loss, liability and trade secrets"],
    ["CCTV in offices", "7(i) for staff", "Security; visitors need a notice"],
    ["Travel and expense claims", "7(i)", "Employment purpose"],
    ["Group health insurance", "7(i)", "Employment benefit and protection; insurer becomes a recipient"],
    ["Optional insurance top-up for family", "7(i) benefit sought", "Employee asks for it"],
    ["Employee assistance or wellness programme", "7(i) benefit sought, if voluntary", "Employee chooses to use it"],
    ["Internal directory and org chart", "7(i)", "Running the organisation"],
    ["Training records and certifications", "7(i)", "Employment purpose"],
    ["Diversity monitoring", "Consent recommended", "Not needed to run employment; voluntary disclosure"],
    ["Employee photos on the website or social media", "Consent", "Marketing, not employment"],
    ["Employee stories in recruitment campaigns", "Consent", "Marketing"],
    ["Sharing contact details with a partner for its own sales", "Consent", "Partner's purpose"],
    ["Birthday wishes on internal channels", "7(i) or consent", "Low risk; let employees opt out"],
    ["Keeping a rejected candidate's CV for future roles", "Consent", "New purpose"],
    ["Alumni network", "Consent", "Relationship has ended"],
    ["References to future employers", "Consent of the former employee is good practice", "Sharing with another Data Fiduciary for its purpose"],
    ["Sharing data with a buyer in a merger", "Section 17(1)(e) for approved schemes; otherwise careful analysis", "Court- or tribunal-approved schemes are partly exempt"],
    ["Responding to a police or regulator request", "7(d) or section 17(1)(c)", "Legal obligation or investigation exemption"],
  ],
  "Common HR activities and their ground"
)}

<h2 id="still-applies">Duties that still apply without consent</h2>
<p>Section 7(i) answers only the question "do we need consent?". The rest of the Act applies to employee data in full.${cite(1, 2)}</p>
${table(
  ["Still applies to employee data", "Section"],
  [
    ["Accountability for HR vendors (payroll, HRMS, background checks)", "8(1), 8(2)"],
    ["Accuracy where data is used for decisions about the employee", "8(3)"],
    ["Appropriate technical and organisational measures", "8(4)"],
    ["Reasonable security safeguards, with one-year logs", "8(5), Rule 6"],
    ["Reporting every personal data breach to the Board and affected staff", "8(6), Rule 7"],
    ["Erasure when the purpose ends, unless law requires retention", "8(7)"],
    ["A published contact person and a grievance mechanism", "8(9), 8(10), Rules 9 and 14"],
    ["Children's data rules — for apprentices or interns under 18", "Section 9, Rules 10–12"],
  ],
  "Duties that apply even without consent"
)}
<p>Note that section 5's notice requirement is tied to consent requests, so the Act does not strictly require a notice for section 7(i) processing. A clear employee privacy notice is still best practice: it reduces disputes, supports monitoring policies, and is expected by employees and auditors.</p>

<h2 id="rights">Employee rights — what applies</h2>
<p>The rights to access (section 11) and correction and erasure (section 12) attach to data given on consent or under section 7(a). Data processed under section 7(i) is outside those two rights. The right of grievance redressal (section 13) and the right to nominate (section 14) are not limited in the same way.${cite(1)}</p>
${table(
  ["Right", "Applies to section 7(i) HR data?", "Applies to consent-based HR data?"],
  [
    ["Access (s.11)", "No", "Yes"],
    ["Correction, completion, updating (s.12(2))", "No", "Yes"],
    ["Erasure (s.12(3))", "No", "Yes, subject to legal retention"],
    ["Grievance redressal (s.13)", "Yes", "Yes"],
    ["Nomination (s.14)", "Yes", "Yes"],
    ["Withdrawal of consent (s.6(4))", "Not applicable", "Yes"],
  ],
  "Employee rights by ground"
)}
${callout("tip", "Good practice beyond the law", "<p>Even where section 11 does not apply, letting employees see and correct their HR profile reduces errors in payroll and statutory filings — and the accuracy duty in section 8(3) applies whenever HR data is used for decisions about them.</p>")}

<h2 id="labour-codes">The labour codes and HR data</h2>
<p>The four labour codes — the Code on Wages, 2019, the Code on Social Security, 2020, the Occupational Safety, Health and Working Conditions Code, 2020 and the Industrial Relations Code, 2020 — came into force on 21 November 2025, replacing 29 central labour laws.${cite(4)} Supporting central and state rules were still being finalised at that time. For data protection, the codes matter in two ways:</p>
<ul>
  <li><strong>They require records.</strong> Registers of employees, wages, attendance and contributions must be kept as the codes and rules prescribe. That retention is "required by law" for the purposes of section 8(7), so it overrides the DPDP erasure duty for those records.</li>
  <li><strong>They require disclosures.</strong> Filings to labour authorities and social-security bodies are legal obligations that fit section 7(d).</li>
</ul>
<p>Check the final central and state rules for your establishments and record each retention period, with its legal source, in your data inventory.</p>
`;

const body = PART_1 + EMPLOYEE_PART_2 + EMPLOYEE_PART_4 + EMPLOYEE_PART_5 + EMPLOYEE_PART_3;
const content = body + faqSection(faqs) + sourcesSection(sources);

export const employeeData: InsightUpdate = {
  excerpt:
    "A complete handbook on employee and candidate data under the DPDP Act: section 7(i) limb by limb, 25 HR activities classified, rights, the labour codes, monitoring, health data, contractors, vendors, retention, breaches and a 90-day plan.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
