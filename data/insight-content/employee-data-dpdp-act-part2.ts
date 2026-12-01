// data/insight-content/employee-data-dpdp-act-part2.ts
// Part 2: the employee life cycle and monitoring.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 CERT-In · 4 Labour Codes · 5 retention · 6 GDPR).
import { cite, callout, table, checklist } from "../guide-content/html";

export const EMPLOYEE_PART_2 = `
<h2 id="recruitment">Recruitment and candidates</h2>
<p>Candidate data — CVs, interview notes, assessment results, salary expectations — is collected to decide on employment. Many employers treat this as an employment purpose; others rely on the candidate's voluntary provision of a CV for a specific job under section 7(a).${cite(1)} Either way, a few practices remove doubt and risk.</p>
<h3>Sources of candidate data</h3>
${table(
  ["Source", "Who is the Data Fiduciary", "What to check"],
  [
    ["Your careers page", "You", "Short notice on the form; retention period stated"],
    ["Job portals", "The portal for its own users; you for CVs you download", "Download only what you need; delete when the role closes"],
    ["Recruitment agencies", "Usually the agency for its candidate database; you for candidates it sends you", "Contract terms on data quality, notices and deletion"],
    ["Employee referrals", "You", "The referrer shares someone else's data — ask referrers to tell the candidate"],
    ["Professional networking sites", "You, for data you copy into your systems", "Public profiles are not automatically outside the Act — only data the person made public herself is (section 3(c)(ii))"],
  ],
  "Where candidate data comes from"
)}
<h3>AI and automated screening</h3>
<p>Screening tools that rank CVs or score video interviews make decisions that affect people, so section 8(3) requires the data used to be complete, accurate and consistent.${cite(1)} Before using such tools, check what data they use, test for obviously irrelevant factors, keep a human decision-maker for rejections, and record how a candidate can raise an error. For a broader view, read <a href="/insight/ai-and-data-protection">AI and data protection</a>.</p>
<h3>Rejected candidates</h3>
<p>Set a retention period — commonly six to twelve months after the role closes, to deal with queries and disputes — and delete afterwards. Keeping CVs for future openings is a new purpose: ask for consent with a clear, unticked choice.</p>

<h2 id="background">Background verification</h2>
<p>Background checks often reach education, previous employers, address, identity and court records through a specialist vendor. The vendor is your Data Processor, so section 8(2) requires a valid contract with security, confidentiality and deletion terms.${cite(1)}</p>
${checklist([
  "Tell candidates what will be checked, by whom, and when in the process",
  "Collect a signed authorisation — previous employers and institutions usually require one before responding",
  "Check only what is relevant to the role; a criminal-records search for every junior role is hard to justify",
  "Limit what the vendor returns to findings, not raw documents, where possible",
  "Agree how long the vendor keeps data and require deletion certificates",
  "Give candidates a chance to explain adverse findings before a decision — this also supports the accuracy duty",
])}
<p>Social-media screening deserves particular care. Looking at a candidate's public professional profile is common; trawling personal accounts for unrelated information is intrusive, rarely necessary and likely to capture data about other people too.</p>

<h2 id="onboarding">Onboarding documents</h2>
<p>New joiners hand over identity documents, address proofs, bank details, tax identifiers, educational certificates, emergency contacts and sometimes family details for insurance. Each item should have a reason.</p>
${table(
  ["Item", "Purpose", "Handling tip"],
  [
    ["Identity and address proof", "Verification, statutory registers", "Keep copies only where a law or real need requires; restrict access"],
    ["Aadhaar", "Often requested for identity or benefits enrolment", "The Aadhaar framework restricts how Aadhaar numbers are used and stored — prefer a masked copy and avoid storing the full number unless a law requires it"],
    ["PAN and bank account", "Payroll and tax", "Store in the payroll system, not in email or shared drives"],
    ["Educational and experience certificates", "Verification", "Delete scanned copies once verified unless retention is required"],
    ["Emergency contacts", "Safety", "These are other people's data — use only in emergencies"],
    ["Family details for insurance", "Benefit sought", "Collect only what the insurer needs; family members are Data Principals too"],
  ],
  "Onboarding data checklist"
)}
${callout("warn", "The shared-drive problem", "<p>The most common HR data leak in Indian companies is not a hack — it is a spreadsheet of joiners' documents in a shared folder or an email thread. Move documents into the HR system on day one and delete local copies.</p>")}

<h2 id="payroll">Payroll, benefits and statutory filings</h2>
<p>Payroll is the clearest employment purpose under section 7(i), and statutory filings to tax and social-security authorities are legal disclosures that fit section 7(d).${cite(1)} Points to watch:</p>
<ul>
  <li><strong>Payroll vendors</strong> are Data Processors and must be under contract with Rule 6 security terms and a short breach-notice deadline.${cite(2)}</li>
  <li><strong>Insurers, brokers and third-party administrators</strong> often use employee data for their own purposes — underwriting, claims — and are then other Data Fiduciaries. Record them as recipients.</li>
  <li><strong>Salary data</strong> is among the most sensitive internal data. Limit access, especially in spreadsheets used for budgeting and appraisals.</li>
  <li><strong>Loans and advances against salary</strong> offered through a partner lender are benefits sought by the employee; share data only for employees who apply.</li>
</ul>

<h2 id="performance">Performance management and HR analytics</h2>
<p>Appraisals, ratings, promotion decisions and calibration notes are employment purposes. Because they lead to decisions about the employee, the accuracy duty in section 8(3) applies.${cite(1)} People analytics — attrition prediction, engagement scoring, productivity dashboards — is more sensitive.</p>
${table(
  ["Analytics use", "Risk", "Safeguard"],
  [
    ["Aggregate headcount, attrition and diversity reports", "Low", "Aggregate; suppress small groups that could identify individuals"],
    ["Engagement survey results", "Medium", "Promise and deliver anonymity thresholds; separate identifiers from answers"],
    ["Attrition-risk scores for individuals", "High", "Limit who sees scores; never use alone for decisions; check data accuracy"],
    ["Productivity scoring from activity data", "High", "Explain clearly; avoid automated decisions; test for unfair outcomes"],
  ],
  "People analytics by risk"
)}

<h2 id="ai-tools">Generative AI tools in HR</h2>
<p>HR teams increasingly use AI assistants to draft job descriptions, summarise interviews, write appraisal comments and answer employee queries. Each use can move employee or candidate data to a new processor, sometimes outside India, and sometimes into a tool that keeps the data to train its models.</p>
${checklist([
  "Approve specific AI tools for HR use; block consumer chatbots for HR data",
  "Use enterprise versions with contracts that exclude training on your data and set retention",
  "Do not paste identity documents, salary data, medical information or disciplinary details into AI tools",
  "Treat AI-generated summaries of interviews and appraisals as drafts that a person checks — the accuracy duty in section 8(3) applies to decisions",
  "Record each approved AI tool as a Data Processor in the HR data inventory",
  "Tell employees and candidates where AI is used in decisions that affect them",
])}
<p>A chatbot that answers employee policy questions is low risk if it reads policy documents. One that reads individual HR records needs the same access controls as the HR system itself.</p>

<h2 id="health">Health data at work</h2>
<p>Employers handle medical certificates for leave, fitness-for-work reports, disability accommodations, workplace injury records, group insurance claims and wellness programmes. The DPDP Act does not create a special category, but health information is the kind of data whose leak harms people most, and the Board must weigh "the type and nature of the personal data affected" when fixing a penalty (section 33(2)(b)).${cite(1)}</p>
${checklist([
  "Keep medical documents in a separate, restricted store — not in the general HR file",
  "Share only the conclusion managers need (\"fit to return on Monday\"), not the diagnosis",
  "Use wellness-programme data only for the programme; do not feed it into performance decisions",
  "Make wellness programmes voluntary and tell employees what the provider receives",
  "Record occupational health and safety records required under the labour codes as legal retention",
])}

<h2 id="monitoring">Monitoring employees</h2>
<p>Monitoring that protects the employer from loss and liability fits section 7(i).${cite(1)} The question is not whether monitoring is allowed, but how much is proportionate. The table sets out common tools from least to most intrusive.</p>
${table(
  ["Tool", "Typical purpose", "Proportionality points"],
  [
    ["Access and authentication logs", "Security, investigations", "Standard; keep for at least one year under Rule 6"],
    ["Email and web filtering", "Malware, phishing, data-loss prevention", "Automated scanning is usually proportionate; human review only on alerts"],
    ["Data-loss prevention (DLP)", "Protect trade secrets and customer data", "Explain what is monitored; route alerts to a small team"],
    ["CCTV in offices", "Physical security", "Not in toilets, changing or rest areas; signs at entrances; defined retention"],
    ["GPS for field staff and vehicles", "Safety, logistics", "Track during working hours only; allow privacy outside work"],
    ["Call recording", "Quality, compliance, disputes", "Tell staff and callers; define retention"],
    ["Screen capture, keystroke logging, webcam monitoring", "Productivity", "Highly intrusive; hard to justify broadly; consider only for specific, explained needs"],
  ],
  "Monitoring tools from least to most intrusive"
)}
<p>CERT-In's 2022 directions require organisations to keep ICT system logs for 180 days and to report specified cyber incidents within six hours; Rule 6 of the DPDP Rules requires one-year retention of logs for security purposes.${cite(2, 3)} Security monitoring therefore supports compliance rather than conflicting with it.</p>
${callout("key", "Write a monitoring policy", "<p>Publish an acceptable-use and monitoring policy that says what is monitored, why, who can see the results, how long they are kept and how employees can raise concerns. Covert monitoring should be reserved for specific investigations approved at a senior level.</p>")}

<h2 id="remote">Remote work and personal devices</h2>
<p>Remote work blurs the line between work and home. Device-management tools can see personal apps and locations; home networks are less secure; family members may see screens. Practical rules:</p>
<ul>
  <li>On personal devices, use containerised work profiles so the employer manages work data, not the whole phone.</li>
  <li>Enforce encryption, screen locks and remote wipe of the work profile only.</li>
  <li>Avoid location tracking for desk-based remote staff unless there is a specific reason.</li>
  <li>Train staff on handling customer data at home — no printing, no shared family laptops.</li>
</ul>

<h2 id="investigations">Internal investigations and whistleblowing</h2>
<p>Investigations into fraud, harassment, leaks or misconduct protect the employer from loss or liability and fit section 7(i); where an offence is involved, section 17(1)(c) partly exempts processing for preventing, detecting or investigating offences.${cite(1)} Good practice:</p>
${checklist([
  "Limit the investigation team and document access to evidence",
  "Search only the systems and periods relevant to the allegation",
  "Protect the identity of whistleblowers and witnesses",
  "Keep investigation files separate from the general HR file",
  "Set a retention period linked to the outcome and any proceedings",
])}
<p>Complaints under the Sexual Harassment of Women at Workplace Act, 2013 have their own confidentiality requirements; Internal Committee records should be held under tight access controls.</p>

<h2 id="exit">Exit, references and alumni</h2>
<p>When an employee leaves, revoke access the same day, recover devices and data, and move the file to a restricted archive. Keep only what a law or a live purpose requires — payroll and tax records, labour-code registers, and data needed for potential disputes — and erase the rest under section 8(7).${cite(1)}</p>
<ul>
  <li><strong>Employment verification requests</strong> from new employers or verification firms: confirm dates and designation, and share more only with the former employee's authorisation.</li>
  <li><strong>References:</strong> sharing an opinion with another company is disclosure to another Data Fiduciary for its purpose; get the former employee's consent.</li>
  <li><strong>Alumni networks</strong> are a new relationship — invite people to join, do not enrol them automatically.</li>
</ul>
`;
