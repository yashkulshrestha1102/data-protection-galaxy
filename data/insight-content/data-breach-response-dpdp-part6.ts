// data/insight-content/data-breach-response-dpdp-part6.ts
// Part 6: the incident response plan document, severity levels, safety advice by data type, detection sources,
// a GDPR comparison, client notifications, post-incident review, a 90-day readiness plan.
// Citation numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 CERT-In · 4 GDPR · 5 DPB portal · 6 Sector cyber frameworks · 7 Cyber crime portal · 8 DPDP Rules explainer).
import { cite, callout, table, checklist, steps } from "../guide-content/html";

export const BR_PART_6 = `
<h2 id="irp">What the incident response plan should contain</h2>
${table(
  ["Section", "Content"],
  [
    ["Scope and definitions", "Security incident, personal data breach (section 2(u)), awareness, severity levels"],
    ["Roles and contacts", "Response team, deputies, external advisers, out-of-band contacts"],
    ["Detection and escalation", "Alert sources, who can declare an incident, escalation times"],
    ["Assessment", "Questions to decide whether personal data is involved and who is affected"],
    ["Notification matrix", "DPDP Rule 7, CERT-In, sector regulators, foreign authorities, clients, insurers, police"],
    ["Containment and recovery", "Standard technical steps for common incident types"],
    ["Evidence", "Preservation, chain of custody, log sources"],
    ["Communications", "Templates, approval route, helpline, media handling"],
    ["Vendors", "How processors report and how the organisation coordinates with them"],
    ["Closure", "Root cause, remediation, lessons learned, register update, board reporting"],
  ],
  "Incident response plan contents"
)}
<p class="lg-source-note">Built around section 2(u), Rule 7 and the CERT-In directions.${cite(1, 2, 3)}</p>

<h2 id="severity">Severity levels — for resourcing, not for deciding whether to notify</h2>
<p>Many organisations use severity levels to decide how many people to mobilise. That is sensible, but under the DPDP Act severity must not decide <em>whether</em> to notify, because every personal data breach is notifiable.${cite(1)}</p>
${table(
  ["Level", "Example", "Response"],
  [
    ["Low", "One misdirected email with limited data, recipient confirms deletion", "Privacy lead handles; Rule 7 notices still sent"],
    ["Medium", "A vendor exposes a few hundred customer records", "Response team convened; vendor coordination"],
    ["High", "Thousands of records stolen, or sensitive data such as health or financial details", "Full team, executive sponsor, external forensics"],
    ["Critical", "Ransomware across core systems or a large-scale public leak", "Crisis management, board of directors involved, all regulators engaged"],
  ],
  "Severity levels"
)}

<h2 id="safety-advice">Safety advice by type of data</h2>
<p>Rule 7 requires notices to tell people what safety measures they can take.${cite(2)} Generic advice is less useful than advice matched to the data involved.</p>
${table(
  ["Data involved", "Advice to include"],
  [
    ["Passwords", "Change the password here and anywhere it was reused; turn on two-step verification"],
    ["Email and phone numbers", "Expect phishing and fake calls; the company will never ask for OTPs or passwords"],
    ["Bank account or card details", "Watch statements; contact the bank to block cards if needed; never share OTPs"],
    ["Identity documents such as Aadhaar or PAN copies", "Be alert to misuse in loan or SIM applications; use available locking features for biometric authentication where offered; review credit reports"],
    ["Health information", "Be wary of calls claiming to know medical details; contact the provider to verify"],
    ["Location or address", "Be alert to unexpected visitors or deliveries; for high-risk individuals, offer specific support"],
    ["Children's data", "Guidance for parents on unwanted contact and online safety"],
  ],
  "Matching advice to the data"
)}

<h2 id="detection">Where breaches are discovered</h2>
${checklist([
  "Security monitoring alerts on unusual logins, bulk downloads and data exfiltration",
  "Staff reporting mistakes such as misdirected emails — make reporting blame-free",
  "Vendors notifying under contract terms",
  "Customers complaining about suspicious messages that use company data",
  "Security researchers reporting vulnerabilities or exposed storage",
  "CERT-In, police or regulators informing the organisation",
  "Data appearing for sale or on leak sites",
])}
${callout("tip", "Reward early reporting", "<p>Staff who report their own mistakes quickly give the organisation time to meet its notice duties. A culture that punishes reporting produces late, partial and riskier responses.</p>")}

<h2 id="gdpr-compare">DPDP Act and GDPR breach rules side by side</h2>
${table(
  ["Point", "DPDP Act and Rules", "GDPR"],
  [
    ["Threshold for regulator notice", "None — every breach", "Not required if unlikely to result in a risk"],
    ["Timing to regulator", "Initial without delay; detailed report within 72 hours", "Without undue delay and, where feasible, within 72 hours"],
    ["Notice to individuals", "Every affected person, without delay", "Only where likely to result in a high risk"],
    ["Processor's duty", "Through contract with the Fiduciary", "Notify the controller without undue delay (Article 33(2))"],
    ["Internal record", "Breach register is good practice", "Document all breaches (Article 33(5))"],
  ],
  "Breach rules compared"
)}
<p class="lg-source-note">DPDP Act and Rule 7; GDPR Articles 33 and 34.${cite(1, 2, 4)}</p>

<h2 id="client-notice">Notifying business clients</h2>
<p>Where an organisation acts as a processor — a SaaS provider, an IT services firm, a payroll bureau — its clients are the Data Fiduciaries who must notify the Board and individuals. Contracts often require processor notice within 24 to 72 hours, sometimes shorter. Prepare a client notice template with the facts each client needs for Rule 7, and assign account owners to manage client communications during an incident. See <a href="/insight/saas-data-fiduciary-or-processor">SaaS roles</a>.</p>

<h2 id="post-incident">The post-incident review</h2>
${checklist([
  "Timeline of detection, awareness, containment and every notice sent",
  "Root cause, including process and people factors, not just technology",
  "What worked and what did not in the response",
  "Whether the incident response plan, templates and contacts were fit for purpose",
  "Actions with owners and deadlines, tracked to closure",
  "A summary for the board of directors and, where relevant, the DPIA and audit cycle",
])}

<h2 id="readiness-90">A 90-day breach readiness plan</h2>
${steps([
  { title: "Days 1–15: gap check", body: "Compare current incident plans with Rule 7, CERT-In and sector rules; list missing templates, contacts and contract clauses." },
  { title: "Days 16–35: plan and templates", body: "Update the incident response plan, notification matrix and templates for the Board, individuals, CERT-In and clients." },
  { title: "Days 36–55: vendors and logs", body: "Add breach clauses to key processor contracts; confirm log retention of one year under the DPDP Rules and 180 days in India under CERT-In." },
  { title: "Days 56–75: contact data and channels", body: "Make sure customer and employee contact details are accurate enough to notify; set up helpline arrangements." },
  { title: "Days 76–90: exercise", body: "Run a tabletop exercise with management, fix the gaps found and report readiness to the board of directors." },
])}
<p class="lg-source-note">Applying Rules 6 and 7 and the CERT-In directions.${cite(2, 3)}</p>
`;
