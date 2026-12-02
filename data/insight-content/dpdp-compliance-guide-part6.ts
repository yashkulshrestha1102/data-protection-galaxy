// data/insight-content/dpdp-compliance-guide-part6.ts
// Part 6: section 7 legitimate uses with business examples, a Rule 3 notice skeleton, a security baseline,
// Significant Data Fiduciary indicators, transfers in brief.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 PIB explainer · 4 RoD Order · 5 DPBI portal).
import { cite, callout, table, checklist } from "../guide-content/html";

export const GUIDE_PART_6 = `
<h2 id="legitimate-uses">Consent or a legitimate use? Section 7 explained</h2>
<p>Section 4 allows processing only for a lawful purpose, either with consent or for certain legitimate uses. Section 7 lists those uses exhaustively.${cite(1)}</p>
${table(
  ["Clause", "Legitimate use", "Business example"],
  [
    ["7(a)", "The specified purpose for which the Data Principal voluntarily provided her data, where she has not indicated that she does not consent", "Using a delivery address to ship an order; using a phone number to send the OTP the customer requested"],
    ["7(b)", "The State providing a subsidy, benefit, service, certificate, licence or permit, under conditions", "A government scheme portal using data already in its records, under Rule 5"],
    ["7(c)", "The State performing a function under law or in the interest of sovereignty, integrity or security", "Government functions only"],
    ["7(d)", "Fulfilling a legal obligation to disclose information to the State", "Filing statutory returns that include personal data"],
    ["7(e)", "Complying with a judgment, decree or order", "Producing records under a court order"],
    ["7(f)", "Responding to a medical emergency threatening life or health", "A hospital treating an unconscious patient"],
    ["7(g)", "Measures for medical treatment or health services during an epidemic or threat to public health", "Contact tracing during an outbreak"],
    ["7(h)", "Ensuring safety of, or providing assistance or services to, any individual during a disaster or breakdown of public order", "Locating employees during a flood"],
    ["7(i)", "Employment purposes, or safeguarding the employer from loss or liability, such as preventing corporate espionage, maintaining confidentiality of trade secrets or providing benefits", "Payroll, attendance, background checks, IT security monitoring"],
  ],
  "The certain legitimate uses in section 7"
)}
${callout("key", "Everything else needs consent", "<p>Marketing, analytics, personalisation, sharing with partners for their own purposes, and new uses of existing data generally fall outside section 7 and need consent. There is no catch-all \"legitimate interests\" ground.</p>")}
<p>Read more on the <a href="/lawful-processing">lawful processing</a> page and <a href="/dpdpa-act/section-7">section 7</a>.</p>

<h2 id="notice-skeleton">A Rule 3 notice skeleton</h2>
<p>Rule 3 requires a notice that can be understood independently of any other information, gives a fair account of the details needed for specific and informed consent, and includes at least an itemised description of the personal data and the specified purposes, and the communication link and means to withdraw consent, exercise rights and complain to the Board.${cite(2)}</p>
<blockquote>
<p><strong>[Company] — [what this consent is for]</strong></p>
<p><strong>What we collect:</strong> [itemised list of personal data].</p>
<p><strong>Why:</strong> [each specified purpose, one line each, with the goods or services it enables].</p>
<p><strong>Your choice:</strong> [what happens if you agree; what happens if you don't].</p>
<p><strong>Change your mind:</strong> withdraw at any time at [link or method] — as easily as you agreed.</p>
<p><strong>Your rights:</strong> ask for information, correction, completion, updating or erasure, nominate someone, or raise a grievance at [link]. Contact: [Rule 9 contact].</p>
<p><strong>Complaints:</strong> if we don't resolve your grievance, you can complain to the Data Protection Board of India.</p>
</blockquote>

<h2 id="security-baseline">A security baseline for small teams</h2>
<p>Rule 6 applies to every Data Fiduciary, whatever its size.${cite(2)} A small business can meet the core of it with:</p>
${checklist([
  "Multi-factor authentication on email, cloud storage, CRM and admin accounts",
  "Customer data in business systems, not personal devices or personal email",
  "Encryption on laptops and phones; encrypted backups",
  "Access only for staff who need it, removed the day someone leaves",
  "Logging switched on in cloud services and kept for at least a year",
  "Software and plugins kept updated",
  "Vendor contracts with security and breach-notice terms",
  "A one-page breach plan with phone numbers",
])}

<h2 id="sdf-indicators">Are you likely to be a Significant Data Fiduciary?</h2>
<p>The Government notifies Significant Data Fiduciaries under section 10 based on factors including the volume and sensitivity of personal data processed, risk to Data Principals' rights, potential impact on the sovereignty and integrity of India, risk to electoral democracy, security of the State and public order.${cite(1)} Indicators worth tracking:</p>
<ul>
  <li>processing data of a very large number of people in India;</li>
  <li>processing health, financial, biometric or children's data at scale;</li>
  <li>large platforms that influence public discourse or elections;</li>
  <li>critical services where data misuse could affect public order or security.</li>
</ul>
<p>If several apply, prepare for a DPO based in India, an independent data auditor and annual DPIAs and audits under Rule 13.${cite(2)} See <a href="/insight/significant-data-fiduciary-readiness">SDF readiness</a>.</p>

<h2 id="transfers">Transfers outside India in brief</h2>
<p>Section 16 lets the Government restrict transfers to countries it notifies; otherwise transfers are allowed. Laws that provide a higher degree of protection or restriction — such as RBI's payment data storage rule — continue to apply, and Rule 15 makes transfers subject to any requirements the Government sets about making data available to foreign States.${cite(1, 2)} Keep a register of where data goes and check it whenever a notification is issued. See <a href="/insight/cross-border-data-transfer">cross-border transfers</a>.</p>
`;
