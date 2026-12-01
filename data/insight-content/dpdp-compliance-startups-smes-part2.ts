// data/insight-content/dpdp-compliance-startups-smes-part2.ts
// Part 2: the ten-step lean plan in detail, tool stack, WhatsApp and spreadsheets.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 DPIIT · 4 MSME · 5 CERT-In · 6 TRAI).
import { cite, callout, table, checklist } from "../guide-content/html";

export const SME_PART_2 = `
<h2 id="plan">The ten-step lean plan, in detail</h2>

<h3 id="step-1">Step 1 — Name an owner</h3>
<p>One person owns privacy: a founder, the operations head or the company secretary. They do not need to be a lawyer. They need authority to ask any team for information and to stop a risky practice. Create a role email such as privacy@ that reaches them and at least one backup person, so requests are not lost when someone is on leave. This person is also the contact required by section 8(9) and Rule 9.${cite(1, 2)}</p>

<h3 id="step-2">Step 2 — List your data on one page</h3>
<p>Create a sheet with one row per activity — website enquiries, orders, payments, delivery, support, marketing, hiring, payroll — and columns for: what data, from whom, why, where it is stored, who you share it with, and how long you keep it. Most small businesses have 8 to 15 rows. This list is the foundation for everything else; for a deeper version, see the <a href="/insight/ropa-under-dpdp-act">ROPA guide</a>.</p>
${table(
  ["Activity", "Data", "Why", "Stored in", "Shared with", "Keep for"],
  [
    ["Website enquiries", "Name, phone, email, message", "Answer the enquiry", "Website form → email", "Website host", "12 months"],
    ["Orders", "Name, address, phone, items", "Deliver", "Store platform", "Courier", "Linked to invoice"],
    ["Payments and invoices", "Name, amount, GSTIN for B2B", "Collect payment; tax", "Payment gateway; accounting software", "Accountant", "As tax law requires"],
    ["WhatsApp support", "Phone, chats", "Answer questions", "WhatsApp Business", "—", "6 months"],
    ["Marketing", "Phone, email", "Offers (with consent)", "Email tool; WhatsApp broadcast", "Email tool", "Until opt-out"],
    ["Hiring", "CVs", "Recruit", "Email; drive", "—", "6 months after role closes"],
    ["Payroll", "Bank, PAN, salary", "Pay staff", "Payroll sheet / software", "Accountant", "As tax and labour law requires"],
  ],
  "Example one-page data list for a small D2C business"
)}

<h3 id="step-3">Step 3 — Cut what you do not need</h3>
<p>Consent must be limited to the data necessary for the purpose (section 6(1)).${cite(1)} Go through every form and remove fields you never use: date of birth on a newsletter sign-up, full address on an enquiry form, ID copies "just in case". Delete old exports, unused tools and stale spreadsheets. Every item you stop collecting is one you never have to secure, explain or report in a breach.</p>

<h3 id="step-4">Step 4 — Fix notices and consent</h3>
<p>Put a short notice at each place you collect data, listing what you collect and why, with a link to your full privacy policy, how to withdraw consent and how to complain (section 5 and Rule 3).${cite(1, 2)} For marketing, add a separate, unticked box and an unsubscribe link in every message. A free tool such as our <a href="/generator">privacy notice generator</a> or <a href="/consent-notice">consent notice builder</a> gets you a first draft in minutes.</p>
<p>Remember what does <em>not</em> need consent: data a customer gives you to place an order or get a reply can be used for that purpose under section 7(a), and employee data for employment under section 7(i).</p>

<h3 id="step-5">Step 5 — Secure the basics</h3>
<p>Rule 6 lists minimum security safeguards.${cite(2)} For a small business, they translate into a short list of settings in tools you already use:</p>
${table(
  ["Rule 6 item", "Small-business version"],
  [
    ["Encryption, masking or tokenisation", "Encrypted laptops and phones (built into modern operating systems); HTTPS on the website; mask card and ID numbers"],
    ["Access control", "Separate logins for each person; MFA on email, cloud storage, store and payment dashboards; remove leavers on day one"],
    ["Logs and monitoring", "Turn on login alerts and audit logs in your email and cloud tools; check them monthly"],
    ["Continuity", "Automatic backups of important data; test a restore once a quarter"],
    ["One-year log retention", "Check your tools keep logs for a year or export them"],
    ["Processor contracts", "Accept the data processing terms your SaaS vendors offer; check they include security and breach notice"],
    ["Organisational measures", "A one-page security policy and a 20-minute yearly briefing for staff"],
  ],
  "Rule 6 for small businesses"
)}
<p>CERT-In's 2022 directions also apply to organisations of every size: specified cyber incidents must be reported within six hours, and ICT logs kept for 180 days.${cite(5)}</p>

<h3 id="step-6">Step 6 — Check your vendors</h3>
<p>Your website host, store platform, payment gateway, CRM, email tool, accounting software and SMS or WhatsApp provider all process data for you. You remain responsible for them (section 8(1)) and need a valid contract (section 8(2)).${cite(1)} Most established SaaS vendors publish data processing terms; save a copy, note where data is hosted, and prefer vendors that commit to notifying you of breaches quickly.</p>

<h3 id="step-7">Step 7 — Write a breach plan</h3>
<p>One page is enough: who decides, how to contain (reset passwords, revoke access, call the vendor), who tells customers, who tells the Board, and the templates. Rule 7 requires notice to each affected person and the Board without delay and a detailed report to the Board within 72 hours.${cite(2)} The most likely small-business breaches are a phished email account, a lost phone, a spreadsheet sent to the wrong person, or a misconfigured cloud folder. Rehearse one of them once a year.</p>

<h3 id="step-8">Step 8 — Publish a contact and a grievance process</h3>
<p>Put your privacy contact on the website and in the privacy policy, explain how to make a request, and publish your reply period — the Rules allow up to 90 days, but aim for 15 to 30 (Rule 14).${cite(2)} Log every request in a simple tracker with dates. See <a href="/insight/grievance-officer-dpo-india">grievance officer vs DPO vs contact person</a>.</p>

<h3 id="step-9">Step 9 — Set retention and clean up</h3>
<p>Decide how long each row in your data list is kept, with the reason. Delete old leads, CVs from closed roles, inactive accounts and exported spreadsheets. Keep what tax and company law require — invoices and books of account for the statutory periods — and nothing more.</p>

<h3 id="step-10">Step 10 — Train the team once a year</h3>
<p>Thirty minutes covering phishing, not forwarding customer data on personal WhatsApp, using shared drives with care, and what to do if something goes wrong. Most small-business incidents start with a well-meaning employee.</p>

<h2 id="stack">Your tool stack, reviewed</h2>
${table(
  ["Tool type", "Settings to check"],
  [
    ["Email and office suite", "MFA for all users; admin alerts; external sharing limits; retention for deleted mail"],
    ["Cloud storage", "No \"anyone with the link\" sharing for customer or staff files; folder permissions by role"],
    ["Website / store platform", "Staff accounts with least privilege; customer-data export controls; cookie banner before analytics"],
    ["Payment gateway", "Never store full card numbers yourself; restrict dashboard access"],
    ["Accounting software", "Separate logins for accountant and staff; backups"],
    ["CRM / email marketing", "Consent fields; suppression lists synced; unsubscribe in every email"],
    ["Messaging (SMS, WhatsApp)", "Opt-in records; template separation for marketing and service messages"],
  ],
  "A one-hour settings review"
)}

<h2 id="whatsapp">WhatsApp and spreadsheets: the two big risks</h2>
<h3>WhatsApp</h3>
<p>WhatsApp is how small businesses talk to customers — and where personal data piles up unmanaged.</p>
${checklist([
  "Use a WhatsApp Business account on a company number, not staff personal numbers",
  "Do not add customers to groups where they can see each other's numbers",
  "Send marketing broadcasts only to customers who opted in, and honour \"STOP\"",
  "Clear old chats and media periodically; set a retention habit",
  "Remove former staff from company groups the day they leave",
  "Do not ask customers to send ID documents on WhatsApp unless you have a secure process",
])}
<p>For SMS and calls, TRAI's 2025 amendments to its commercial communication regulations also apply: registered headers and templates, opt-out in promotional messages, and restrictions on using ordinary 10-digit numbers for telemarketing.${cite(6)} Read the <a href="/insight/marketing-consent-dpdp-act">marketing consent guide</a>.</p>
<h3>Spreadsheets</h3>
${checklist([
  "Keep one master copy in a shared drive with access by role — not attachments",
  "Never email full customer or salary sheets; share a link with restricted access",
  "Hide or remove columns people do not need",
  "Delete downloaded copies from laptops after use",
  "Add the spreadsheet to your data list with an owner and retention period",
])}
${callout("warn", "The single most common small-business breach", "<p>A spreadsheet of customers or employees sent to the wrong email address. Under Rule 7 it is a personal data breach that must be reported. A restricted shared link, not an attachment, removes most of this risk.</p>")}
`;
