// data/insight-content/ropa-under-dpdp-act-part3.ts
// Part 3 of the ROPA guide: SaaS and HR examples, processor registers, discovery, governance,
// using the ROPA in operations, tools, mistakes and a 90-day plan.
// Citation numbers follow ropa-under-dpdp-act.ts (1 Act · 2 Rules · 3 GDPR · 4 CERT-In · 5 retention).
import { cite, callout, table, checklist, steps } from "../guide-content/html";

export const ROPA_PART_3 = `
<h2 id="example-saas">Worked example 5: a B2B SaaS company</h2>
<p>A SaaS company is usually a Data Processor for the data its customers put into the product, and a Data Fiduciary for its own customers' account, billing and marketing data. Its ROPA therefore has two halves.</p>
${table(
  ["Activity", "Role", "Ground or basis", "Notes"],
  [
    ["Hosting customer end-user data in the product", "Processor", "Customer's instructions under the DPA", "Recorded in the processor register, not as the company's own purpose"],
    ["Customer admin accounts and support", "Fiduciary", "7(a)", "Admin names, emails, phone numbers of customer staff"],
    ["Billing", "Fiduciary", "7(a); 7(d) for tax records", "Invoices kept for statutory periods"],
    ["Product usage analytics", "Fiduciary", "Consent, or 7(a) only if strictly needed to deliver the service", "Aggregate where possible; document the decision"],
    ["Sales prospecting and webinars", "Fiduciary", "Consent", "Lead forms with notice; unsubscribe"],
    ["Security logging of the platform", "Fiduciary", "7(a) — part of securely providing the service; Rule 6 duty", "Retain one year under Rule 6(1)(e)"],
  ],
  "Illustrative ROPA — B2B SaaS"
)}
<p>The most useful output of the SaaS ROPA is a clear boundary: any proposal to use customer data for the company's own purposes — benchmarking, AI model training, upselling to end users — appears as a <em>new fiduciary row</em> that needs its own ground and usually a contract change with the customer. Read more in <a href="/insight/saas-data-fiduciary-or-processor">SaaS: Data Fiduciary or Data Processor?</a></p>

<h2 id="example-hr">Worked example 6: HR across the employee life cycle</h2>
<p>Every employer has an HR section in its ROPA. Most HR processing relies on section 7(i), which covers employment purposes and protecting the employer from loss or liability.${cite(1)}</p>
${table(
  ["Activity", "Ground", "Retention driver"],
  [
    ["Recruitment and candidate assessment", "7(a) or 7(i); consent to keep CVs for future roles", "Short — e.g. 6–12 months for unsuccessful candidates"],
    ["Background verification", "7(i), with candidate authorisation typically collected", "Duration of employment plus dispute period"],
    ["Payroll, tax and statutory contributions", "7(i); 7(d) for statutory filings", "Tax and accounting retention periods"],
    ["Attendance, leave and performance", "7(i)", "Employment plus a limitation period"],
    ["IT security monitoring and access logs", "7(i) — protecting the employer", "One year for logs (Rule 6)"],
    ["Employee photos and stories in marketing", "Consent", "Until withdrawn"],
    ["Exit and alumni records", "7(i) for statutory records; consent for alumni network", "Statutory minimums"],
  ],
  "Illustrative ROPA — HR"
)}
<p>Recording the ground tells the HR team which rights requests to expect: employment data under section 7(i) is outside the access, correction and erasure rights in sections 11 and 12, while consent-based items such as marketing photos are inside them. See the full <a href="/insight/employee-data-dpdp-act">employee data guide</a>.</p>

<h2 id="processor-register">If you are a processor: keep a processor register</h2>
<p>The DPDP Act's duties sit with the Data Fiduciary, so Indian law sets no record-keeping duty for processors.${cite(1)} But your customers will push their duties to you by contract, and if you serve EU clients, GDPR Article 30(2) requires processors to keep a record of the categories of processing carried out for each controller.${cite(3)} A processor register has fewer columns:</p>
${checklist([
  "Customer (the Data Fiduciary) and contract reference",
  "Categories of processing performed for that customer",
  "Categories of personal data and Data Principals (as far as you know them)",
  "Sub-processors used, with locations",
  "Countries where data is stored and accessed",
  "Security measures and certifications",
  "Breach-notice deadline agreed in the contract",
  "Deletion or return terms at the end of the contract",
])}
<p>This register is also what answers customer security questionnaires quickly — a real sales advantage.</p>

<h2 id="discovery">Finding the data: discovery methods that work</h2>
<p>A ROPA is only as good as the discovery behind it. Combine several methods, because each misses something.</p>
${table(
  ["Method", "Finds", "Misses"],
  [
    ["Interviews with each function", "Purposes, informal workarounds, spreadsheets", "Technical flows people do not know about"],
    ["System and vendor lists (IT asset register, accounts payable)", "Every paid tool and host", "Free tools, browser extensions, personal accounts"],
    ["Network and tag scanning on websites and apps", "Pixels, SDKs, third-party scripts", "Back-office processing"],
    ["Data discovery software", "Personal data in databases and file shares at scale", "Purpose and lawful ground"],
    ["Contract review", "Processors and other recipients", "Uses not covered by contracts"],
  ],
  "Discovery methods compared"
)}
<p>Start with interviews and the vendor list — together they usually find 80% of activities in two weeks. Add scanning for websites and apps, and automated discovery for large estates.</p>
<h3>Questions that surface hidden processing</h3>
<ol>
  <li>What do you export to Excel, and where do those files go?</li>
  <li>Which tools did your team sign up for with a credit card?</li>
  <li>What data do you send to agencies, consultants or partners?</li>
  <li>Which WhatsApp groups or shared mailboxes receive customer details?</li>
  <li>What happens to data when a project or campaign ends?</li>
</ol>

<h2 id="governance">Governance: who owns what</h2>
${table(
  ["Task", "Privacy owner (DPO or Rule 9 contact)", "Business owner", "IT / security", "Legal"],
  [
    ["Maintain the register and template", "Responsible", "Consulted", "Consulted", "Consulted"],
    ["Accuracy of each activity row", "Accountable", "Responsible", "Consulted", "—"],
    ["Lawful ground and notice decisions", "Responsible", "Consulted", "—", "Accountable"],
    ["Systems, controls and log retention", "Consulted", "Informed", "Responsible", "—"],
    ["Retention periods", "Responsible", "Consulted", "Consulted", "Accountable"],
    ["Annual review sign-off", "Responsible", "Responsible", "Consulted", "Informed"],
  ],
  "A simple RACI for the ROPA"
)}
<h3>Triggers for an update</h3>
${checklist([
  "A new product, feature or campaign that uses personal data",
  "A new vendor, or a change of sub-processor or hosting country",
  "A new purpose for existing data",
  "A change in notice text or consent flow",
  "A merger, acquisition or new group entity",
  "A breach, complaint or Board inquiry that reveals an unlisted activity",
])}
<p>Build the ROPA check into existing gates — vendor onboarding, product launch review and DPIA screening — rather than relying on memory.</p>

<h2 id="using-it">Using the ROPA in day-to-day operations</h2>
<h3>During a personal data breach</h3>
<p>Rule 7 requires the Data Fiduciary to inform each affected person without delay and to send the Board a detailed report within 72 hours.${cite(2)} The first hours are spent working out what was exposed. Consider a compromised helpdesk account:</p>
${steps([
  { title: "Find the system", body: "The ROPA's systems column shows the helpdesk supports two activities: customer support and returns processing." },
  { title: "Scope the data", body: "Those rows list name, mobile, email, order ID, chat history and, for returns, bank account details for refunds." },
  { title: "Identify people", body: "The Data Principals are customers who raised tickets in the retention window — 24 months." },
  { title: "Find copies", body: "The processors column shows the call-centre vendor also has access, so its logs are checked too." },
  { title: "Draft notices", body: "The data items give the content for Rule 7 notices, including safety steps such as watching for refund-fraud calls." },
])}
<p>Many organisations will also need to report to CERT-In within six hours under its 2022 directions.${cite(4)}</p>
<h3>Answering a rights request</h3>
<p>For an access request, the ROPA tells the rights team which systems to search for that person and which recipients to list in the section 11 summary. For an erasure request, it shows which activities have legal retention that blocks erasure and which processors must be told to delete.</p>
<h3>Screening for a DPIA</h3>
<p>Significant Data Fiduciaries must carry out a DPIA and audit every 12 months under Rule 13; other organisations do DPIAs as good practice for high-risk processing.${cite(2)} The ROPA is the starting point: its description of data, purposes, systems and recipients becomes the "description of processing" section of the DPIA, and new high-risk rows flag where a DPIA is needed. See our <a href="/resources/guides/dpia-guide">DPIA guide</a>.</p>

<h2 id="tools">Spreadsheet or software?</h2>
${table(
  ["", "Spreadsheet", "Privacy software"],
  [
    ["Cost", "Low", "Subscription"],
    ["Best for", "Up to about 50 activities, few systems", "Large estates, frequent change, many rights requests"],
    ["Strengths", "Fast to start, easy to share", "Workflows, reminders, links to discovery, consent and request tools"],
    ["Risks", "Version sprawl, no audit trail, stale rows", "Expensive to configure; can become shelfware without owners"],
    ["Make it work", "One master file, locked template, change log tab", "Clear ownership; start with the same fields as this guide"],
  ],
  "Choosing a format"
)}
<p>The test is the same either way: can you answer a section 11 request and a Board inquiry from it quickly and accurately?</p>

<h2 id="mistakes">Common mistakes</h2>
${checklist([
  "Listing systems instead of purposes — the law is organised around purposes",
  "Recording \"legitimate interest\" or \"contract\" as a ground — neither exists in the DPDP Act",
  "Leaving retention as \"as long as necessary\" — set a period, a trigger and the legal source",
  "Forgetting employee, candidate, vendor-contact and CCTV data",
  "Treating recipients that use data for their own purposes as processors",
  "Ignoring remote access from other countries when filling the countries column",
  "Building it once for a project and never updating it",
])}

<h2 id="plan">A 90-day implementation plan</h2>
${steps([
  { title: "Days 1–10: set up", body: "Name the privacy owner and business owners. Agree the template using the fields in this guide. Pull the IT asset register and the list of paid vendors." },
  { title: "Days 11–30: interviews", body: "Hold 45-minute sessions with each function. Fill purposes, data items, Data Principals, systems and processors. Mark gaps instead of guessing." },
  { title: "Days 31–45: grounds and notices", body: "Assign a lawful ground to each row with legal. List activities that need consent but have no notice or record." },
  { title: "Days 46–60: retention and transfers", body: "Agree retention periods and triggers with legal sources. Record countries and access locations. Identify activities caught by the Third Schedule." },
  { title: "Days 61–75: fix the gaps", body: "Prioritise missing contracts, consent gaps, over-retention and unprotected systems. Assign owners and dates." },
  { title: "Days 76–90: embed", body: "Sign off rows with owners. Add ROPA checks to vendor onboarding, product launch and DPIA screening. Set the annual review date." },
])}
${callout("tip", "Start with your highest-risk activities", "<p>If 90 days is too long, cover the activities with the most people, the most sensitive data or the most vendors first — typically customer accounts, payments, marketing and HR — and extend from there.</p>")}

<h2 id="takeaway">Key takeaways</h2>
<ul>
  <li>The DPDP Act does not require a ROPA by name, but its duties on consent proof, access, erasure, logs, security and processors cannot be met without one.</li>
  <li>Organise the record by purpose, record the exact section 4 or 7 ground, and never use "legitimate interest".</li>
  <li>Give every activity a retention period, a trigger and a legal source.</li>
  <li>Use the ROPA actively — in breaches, rights requests and DPIAs — so it stays accurate.</li>
</ul>
<p>Related: <a href="/dpdpa-act/section-8">Section 8 — general obligations</a>, <a href="/dpdpa-act/section-11">Section 11 — right to access</a>, <a href="/dpdp-rules/rule-8">Rule 8 — erasure periods</a>, <a href="/dpdp-rules/rule-6">Rule 6 — security safeguards</a> and our <a href="/insight/data-subject-rights-guide">rights-handling playbook</a>. Check where you stand with the free <a href="/scorecard">DPDPA readiness assessment</a>.</p>
`;
