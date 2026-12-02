// data/insight-content/saas-data-fiduciary-or-processor-part6.ts
// Part 6: role statement template, notice for your own processing, end-user requests, withdrawal via API,
// retention defaults, government requests.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 GDPR · 4 EU SCCs · 5 CERT-In).
import { cite, table, checklist } from "../guide-content/html";

export const SAAS_PART_6 = `
<h2 id="role-statement">A role statement you can adapt</h2>
<p>A short, public statement of roles answers the first question in most due-diligence reviews.</p>
<blockquote>
<p><strong>How [Company] processes personal data</strong></p>
<p><strong>As your Data Processor:</strong> when you use [Product], you decide what personal data to put into it and why. We process that data only to provide the service, on your instructions and under our Data Processing Agreement. We do not use it for our own purposes, and we do not use it to train AI models unless you opt in.</p>
<p><strong>As a Data Fiduciary:</strong> we decide how to process personal data about the people who use and buy our services — your administrators, billing contacts, website visitors and people who contact our sales team — and limited service telemetry needed to keep [Product] secure and working. Our privacy notice explains this processing.</p>
<p><strong>Where data is stored:</strong> in the region you choose, including India. Our sub-processors are listed at [link].</p>
</blockquote>

<h2 id="own-notice">Your notice as a Data Fiduciary</h2>
<p>For data you control, Rule 3 requires a notice that is understandable on its own, itemises the personal data and the specified purposes, and explains how to withdraw consent, exercise rights and complain to the Board.${cite(2)} A SaaS company's notice usually covers:</p>
${table(
  ["Group of people", "Data", "Purposes", "Ground"],
  [
    ["Customer administrators and users", "Name, work email, role, login data", "Providing accounts, authentication, support", "Section 7(a)"],
    ["Billing contacts", "Name, email, billing address, tax details", "Invoicing and payments", "Section 7(a); legal retention"],
    ["Website visitors", "Cookie IDs, pages viewed, device data", "Analytics and advertising", "Consent"],
    ["Prospects and leads", "Name, work email, company, phone", "Sales follow-up and marketing", "Consent for marketing"],
    ["All users", "Service telemetry", "Security, reliability", "Section 7(a)"],
    ["All users (if used)", "Feature usage analytics", "Product improvement", "Consent or de-identified data"],
  ],
  "What a SaaS fiduciary notice covers"
)}

<h2 id="end-user-requests">When end users contact you directly</h2>
<p>End users of your customers sometimes write to the vendor: "delete my data", "why do you have my number?". As a processor you are not the one who decides, but you must not ignore the request.</p>
${checklist([
  "Identify which customer the person's data belongs to",
  "Forward the request to that customer promptly — within the time your DPA sets",
  "Tell the person you have passed it on and that the customer will respond",
  "Do not act on the request yourself unless the customer instructs you",
  "Keep a record of the request and the forwarding",
])}
<p>Rule 14 requires the Data Fiduciary to respond to grievances within its published period of up to 90 days, so speed of forwarding matters.${cite(2)}</p>

<h2 id="withdrawal-api">Withdrawal of consent through your product</h2>
<p>Section 6(6) requires a Data Fiduciary to make its processors stop processing within a reasonable time after a person withdraws consent.${cite(1)} If your customers collect consent through other tools and you process the data, they need a way to tell you. Offer:</p>
${checklist([
  "An API endpoint and admin action to mark a person's consent for a purpose as withdrawn",
  "Automatic suppression of that person from the affected processing — campaigns, analytics, AI features",
  "A webhook or log entry confirming the change was applied",
  "Bulk updates for customers syncing from a consent management platform",
])}

<h2 id="retention-defaults">Retention defaults</h2>
${table(
  ["Data", "Sensible default"],
  [
    ["Customer content", "As long as the customer keeps it; deletion within an agreed period after the customer deletes it or leaves"],
    ["Backups", "A fixed rolling period, for example 30–90 days, documented"],
    ["Audit and access logs", "At least one year, consistent with Rule 6"],
    ["Service telemetry with identifiers", "Short — weeks to months — then aggregated"],
    ["AI prompts and outputs", "Short and configurable; zero retention option for sensitive customers"],
    ["Support tickets", "A defined period after closure"],
    ["Former customers' admin and billing data", "As tax and accounting laws require, then deleted"],
  ],
  "Retention defaults for a SaaS product"
)}
<p class="lg-source-note">Indicative defaults; set yours to your service, contracts and legal retention duties under section 8(7).${cite(1)}</p>

<h2 id="government-requests">Government and law enforcement requests</h2>
<p>SaaS vendors receive requests for customer data from Indian authorities — for example notices to produce documents under section 94 of the Bharatiya Nagarik Suraksha Sanhita, 2023, directions under the IT Act, or information requests from CERT-In.${cite(5)} Section 17(1)(c) of the DPDP Act exempts processing for prevention, detection, investigation or prosecution of offences from most of the Act, and section 36 lets the Central Government call for information.${cite(1)}</p>
${checklist([
  "A written process: who receives requests, who checks legal validity, who approves disclosure",
  "Disclose only what the request lawfully requires",
  "Tell the customer about the request unless the law prohibits it",
  "Log every request and response",
  "Publish a transparency statement on how you handle requests, where possible",
])}
`;
