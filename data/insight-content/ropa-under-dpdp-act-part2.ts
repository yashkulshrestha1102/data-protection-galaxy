// data/insight-content/ropa-under-dpdp-act-part2.ts
// Part 2 of the ROPA guide: lawful grounds, retention, worked examples. Citation numbers follow
// the source list in ropa-under-dpdp-act.ts (1 Act · 2 Rules · 3 GDPR · 4 CERT-In · 5 retention).
import { cite, callout, table } from "../guide-content/html";

export const ROPA_PART_2 = `
<h2 id="lawful-ground">Choosing the lawful ground: a decision table</h2>
<p>Under section 4, personal data can be processed only for a lawful purpose and either with consent or for a legitimate use listed in section 7.${cite(1)} Recording the right ground is the single most important judgement in the ROPA, because the ground decides which rights apply and whether a notice and consent record are needed.</p>
${table(
  ["Question", "If yes", "ROPA entry"],
  [
    ["Is the processing required by an Indian law, court order or a legal duty to disclose to the State?", "Rely on the specific clause", "7(d) or 7(e), with the law named"],
    ["Is it for employment, or to protect the employer from loss or liability?", "Section 7(i) applies", "7(i) employment — name the sub-purpose (payroll, security monitoring)"],
    ["Did the person voluntarily give the data for this exact purpose and has not objected?", "Section 7(a) can apply", "7(a) — quote the purpose the data was given for"],
    ["Is it a medical emergency, epidemic response or disaster?", "Sections 7(f)–(h)", "The clause, with the event"],
    ["Is it a State function or a prescribed State benefit?", "Sections 7(b)–(c)", "The clause, the scheme and the Second Schedule standards"],
    ["None of the above", "Consent is needed", "Consent — notice ID, version and consent-record location"],
  ],
  "Which ground applies?"
)}
<p>Three common mistakes show up in almost every first draft:</p>
<ul>
  <li><strong>Marketing recorded as 7(a).</strong> A phone number given for delivery updates was given for delivery updates. Using it for offers is a new purpose and needs consent.</li>
  <li><strong>Analytics recorded as "necessary".</strong> Product analytics that you decide to run for your own improvement are not the service the person asked for. Unless they fit 7(a), they need consent.</li>
  <li><strong>Everything recorded as consent.</strong> Over-reliance on consent is also a problem: if the processing is legally required (tax invoices, KYC), withdrawal of "consent" cannot stop it, and telling people it can is misleading. Use the legal-obligation clause.</li>
</ul>
${callout("info", "Why the ground changes the rights", "<p>The rights to access (section 11) and to correction and erasure (section 12) attach to data processed on consent or under section 7(a). Data processed under other legitimate uses — employment, legal obligations — falls outside those two rights, although grievance redressal (section 13) still applies. The ground column therefore tells the rights team which requests to expect.</p>")}

<h2 id="retention">Retention schedules under Indian law</h2>
<p>The DPDP Act says data must be erased when the purpose ends <em>unless retention is necessary for compliance with any law</em> (section 8(7)).${cite(1)} So the retention column of the ROPA has two parts: a business retention period that ends the purpose, and any legal minimum that overrides it. Common legal minimums for Indian companies include:${cite(5)}</p>
${table(
  ["Record", "Legal minimum", "Source"],
  [
    ["Books of account and relevant vouchers", "Eight financial years immediately preceding the current financial year", "Companies Act, 2013, s.128(5)"],
    ["Income-tax books and documents", "Six years from the end of the relevant assessment year (longer if an assessment is reopened); eight years for transfer pricing documentation", "Income-tax Rules, 1962, Rules 6F and 10D — check the equivalent under the Income-tax Act, 2025"],
    ["GST accounts and records", "72 months from the due date of the annual return for the year, longer while proceedings are pending", "CGST Act, 2017, ss.35–36"],
    ["KYC and transaction records of reporting entities", "Five years after the business relationship ends or the transaction", "Prevention of Money-laundering Act, 2002, s.12, and sector KYC directions"],
    ["Processing logs and associated personal data", "At least one year", "DPDP Rules 6(1)(e) and 8(3)"],
    ["ICT system logs", "180 days", "CERT-In directions, 28 April 2022"],
  ],
  "Common Indian retention minimums (verify for your sector)"
)}
<p class="lg-source-note">Retention rules change and differ by sector — labour laws, RBI, SEBI, IRDAI, health regulators and state laws add their own periods. Record the legal source next to every period so the schedule can be checked.</p>
<h3>Writing a good retention entry</h3>
<p>A usable entry has four parts: <strong>period</strong>, <strong>start trigger</strong>, <strong>legal or business reason</strong>, and <strong>action at the end</strong> (delete, anonymise, archive with restricted access). For example: "Invoices — 8 financial years after the end of the financial year of issue — Companies Act s.128(5) — then delete from ERP and backups at next cycle." Compare that with "as long as necessary", which cannot be audited and gives the business no instruction.</p>
<h3>Large platforms: the Third Schedule</h3>
<p>E-commerce entities and social media intermediaries with at least two crore registered users in India, and online gaming intermediaries with at least fifty lakh, must erase personal data after three years of inactivity (counted from the later of the user's last contact or exercise of rights, or the commencement of the Rules), with at least 48 hours' notice to the user — except for data needed to give access to the user account or to virtual tokens usable for money, goods or services.${cite(2)} These platforms should record the Third Schedule period as a separate retention line on every affected activity.</p>

<h2 id="example-ecommerce">Worked example 1: a D2C e-commerce brand</h2>
<p>A direct-to-consumer brand sells through its own website and app, ships through courier partners, takes payment through a payment aggregator, and runs email, SMS and WhatsApp marketing. Its first-pass ROPA has eight activities.</p>
${table(
  ["Activity", "Data items", "Ground", "Processors / recipients", "Retention"],
  [
    ["Account creation and login", "Name, email, mobile, password hash", "7(a)", "Cloud host (processor)", "Life of account; Third Schedule only if 2 crore+ users"],
    ["Order fulfilment", "Name, address, mobile, order items", "7(a)", "Cloud host; courier partners (recipients for delivery)", "Order record linked to invoice retention"],
    ["Payments and invoicing", "Name, address, order value, payment status, GSTIN if B2B", "7(a) and 7(d) for tax records", "Payment aggregator; accounting software", "8 financial years (Companies Act); GST 72 months"],
    ["Customer support", "Contact details, order ID, chat and call notes", "7(a)", "Helpdesk SaaS; call-centre vendor", "24 months after ticket closure"],
    ["Marketing messages", "Email, mobile, WhatsApp ID, purchase history", "Consent (notice M-03, v2)", "Email platform; SMS gateway; WhatsApp BSP", "Until withdrawal, or 24 months of no engagement"],
    ["Product reviews", "Name or display name, review text, rating", "Consent", "Reviews SaaS", "Life of listing; on request"],
    ["Website and app analytics", "Device ID, pages viewed, events", "Consent via cookie banner", "Analytics provider", "14 months"],
    ["Fraud checks", "Device, IP, order pattern", "7(a) — part of completing the order", "Fraud-scoring vendor", "12 months, logs 1 year"],
  ],
  "Illustrative ROPA — D2C e-commerce brand"
)}
<p>What the exercise reveals is more valuable than the table itself:</p>
<ul>
  <li>The <strong>courier partners</strong> receive name, address and phone number. If they also use the data for their own purposes, they are other Data Fiduciaries and must be named in section 11 answers.</li>
  <li><strong>Marketing</strong> was running on every customer's number. Only customers with a recorded opt-in can stay on the list; the rest move to transactional-only messages.</li>
  <li><strong>Analytics</strong> loaded before the cookie banner. The fix is technical — block tags until consent — and the ROPA records the change.</li>
  <li>The <strong>support platform</strong> kept chats forever. A 24-month rule is set and the vendor's deletion setting turned on.</li>
</ul>

<h2 id="example-hospital">Worked example 2: a multi-specialty hospital</h2>
<p>Health data raises the stakes: it is valuable to attackers, its leakage can harm patients directly, and hospitals rely heavily on vendors. A hospital's ROPA typically shows these activities:</p>
${table(
  ["Activity", "Ground", "Key points for the ROPA"],
  [
    ["Registration and appointments", "7(a)", "Patient app and front desk; vendor-hosted appointment software is a processor"],
    ["Clinical care and records", "7(a); 7(f) in emergencies", "Clinical notes, lab results, imaging — highest-sensitivity systems; record access controls"],
    ["Billing and insurance claims", "7(a); 7(d) for tax records", "Insurers and TPAs are other Data Fiduciaries for the claim — list them"],
    ["Pharmacy", "7(a)", "Prescriptions; stock systems linked to patient IDs"],
    ["Care of children", "Fourth Schedule, Part A, item 1", "Parental consent and tracking ban do not apply to health services needed to protect the child's health — record the exemption and its limits"],
    ["Marketing of health packages", "Consent", "Separate from care; cannot use clinical data without specific consent"],
    ["CCTV and visitor logs", "7(i) for staff; consent or 7(a) for visitors via notice at entry", "Retention period; access by security vendor"],
  ],
  "Illustrative ROPA — hospital"
)}
<p>The ROPA also drives the hospital's breach plan: if the appointment vendor is compromised, the ROPA shows that names, phone numbers and appointment histories are exposed, but not clinical notes — provided the systems are truly separated, which the ROPA's systems column should confirm. See our <a href="/resources/case-studies/data-breach-healthcare">healthcare breach case study</a> for how this plays out.</p>
`;
