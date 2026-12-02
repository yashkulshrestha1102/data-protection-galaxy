// data/insight-content/saas-data-fiduciary-or-processor-part4.ts
// Part 4: trust centre and due diligence, contract positions, consumer-facing features, B2B contact data,
// worked example, mistakes, roadmap, takeaways.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 GDPR · 4 EU SCCs · 5 CERT-In).
import { cite, callout, table, checklist, steps } from "../guide-content/html";

export const SAAS_PART_4 = `
<h2 id="trust-centre">Trust centre and customer due diligence</h2>
<p>Security questionnaires from Indian customers now ask DPDP questions. A public or gated trust centre answers most of them before they are asked and shortens sales cycles.</p>
${table(
  ["Item", "What to include"],
  [
    ["Role statement", "Which data you process as a processor and which as a fiduciary, in plain words"],
    ["Standard DPA", "India-ready terms; GDPR addendum and SCCs for EU customers"],
    ["Sub-processors", "Name, service, location, data categories; change notice process"],
    ["Hosting", "Regions available, backup locations, access locations"],
    ["Security summary", "Controls mapped to Rule 6; certifications or audit reports"],
    ["Breach commitment", "Notice deadline in hours; contact; what customers will receive"],
    ["Product privacy features", "Export, deletion, retention settings, audit logs, consent fields"],
    ["AI statement", "What AI features do with data; training policy; model providers"],
    ["Privacy policy and notice", "For your own processing as a fiduciary"],
  ],
  "What a SaaS trust centre should contain"
)}
<h3 id="questions">Questions Indian customers ask most</h3>
<ol>
  <li>Are you our Data Processor for the data we put in the product?</li>
  <li>Where is our data stored and accessed from? Is an India region available?</li>
  <li>How quickly will you tell us about a breach, and what will you tell us?</li>
  <li>Will our data be used to train AI models?</li>
  <li>Who are your sub-processors?</li>
  <li>How do we export or delete one person's data?</li>
  <li>How do we handle a withdrawal of consent in your product?</li>
  <li>How long do you keep logs, and can we see access logs for our data?</li>
  <li>What happens to our data when we leave?</li>
  <li>Are you subject to CERT-In's directions, and how do you meet them?${cite(5)}</li>
</ol>

<h2 id="contract-positions">Contract positions for a SaaS processor</h2>
<p>Customers will send their own DPAs; you will want to use yours. Know in advance where you can agree and where you need to hold a line.</p>
${table(
  ["Customer ask", "Reasonable vendor position"],
  [
    ["Breach notice within 6 or 12 hours", "Initial notice within a short fixed window (for example 24 hours) with updates; match what your incident team can actually do"],
    ["Prior written approval of every sub-processor", "General authorisation with notice and a right to object; dedicated arrangements for key regulated customers"],
    ["Unlimited audit rights", "Independent reports and certifications by default; on-site audits after a breach or for regulators"],
    ["Uncapped liability for data breaches", "A separate, higher data protection cap backed by insurance"],
    ["No data outside India", "India region for storage; disclosed support access from other locations, or India-only support for a premium"],
    ["Delete everything within 7 days of exit", "Deletion within 30 days, backups within their normal cycle, with certification"],
  ],
  "Negotiating as a processor"
)}
<p>Consistency matters more than any single clause: promises made in one customer's contract become operational commitments your teams must meet for that customer.</p>

<h2 id="consumer-features">Consumer-facing features change the role</h2>
<p>Many B2B products add consumer-facing pieces: booking pages, customer portals, community forums, review widgets, chat. When the vendor decides how those work and uses visitor data for its own purposes — for example, marketing its platform to end users, or building a cross-customer network — it becomes a Data Fiduciary for those visitors and needs its own notice and lawful ground.${cite(1)} If the feature runs purely as part of the customer's service, under the customer's branding and instructions, the vendor stays a processor. Decide deliberately and design the notices to match.</p>

<h2 id="b2b-contacts">B2B contact data in your own CRM</h2>
<p>The DPDP Act protects individuals, including employees of other companies. Names, work emails and phone numbers of prospects and customer contacts in your CRM are personal data, and you are the Data Fiduciary for your own sales and marketing.${cite(1)}</p>
${checklist([
  "Notice to contacts about how you use their details, at first contact or sign-up",
  "Consent for marketing emails and messages, with easy opt-out",
  "No purchased contact lists without evidence of a lawful basis",
  "Retention limits for stale leads",
  "Access and deletion on request",
])}
<p>See the <a href="/insight/marketing-consent-dpdp-act">marketing consent guide</a>.</p>

<h2 id="worked-example">Worked example: an Indian HR SaaS company</h2>
<p>An HR and payroll SaaS company with 900 Indian business customers and 40 foreign customers mapped its roles before May 2027.</p>
${table(
  ["Activity", "Role found", "Action"],
  [
    ["Indian customers' employee records", "Processor", "Standard DPA; India hosting; export and deletion tools improved"],
    ["Foreign customers' non-Indian employees processed in India", "Section 17(1)(d) applies — only sections 8(1) and 8(5)", "GDPR DPA and SCCs for EU customers; security unchanged"],
    ["Salary benchmarking reports built from all customers' payroll data", "Fiduciary — own purpose", "Switched to opt-in for customers; aggregated, de-identified data only"],
    ["AI assistant answering HR policy questions", "Processor; model provider as sub-processor", "No-training terms with the model provider; disclosed in the sub-processor list"],
    ["Customer admin accounts and billing", "Fiduciary", "Rule 3 notice; section 7(a) for account administration"],
    ["Marketing to HR managers at prospect companies", "Fiduciary", "Consent for email marketing; purchased list deleted"],
  ],
  "Illustrative role map"
)}
<p class="lg-source-note">An illustrative composite, not a specific company.</p>

<h2 id="mistakes">Common mistakes</h2>
<ul>
  <li>Assuming "we are just a processor" for everything, including your own marketing and analytics.</li>
  <li>Using customer data for benchmarking or AI training without agreement.</li>
  <li>Telemetry that captures form contents or message text.</li>
  <li>Breach notice commitments your incident team cannot meet.</li>
  <li>No way to export or delete one person's data.</li>
  <li>Treating section 17(1)(d) as covering Indian end users of a foreign customer.</li>
</ul>

<h2 id="roadmap">Roadmap to May 2027</h2>
${steps([
  { title: "Map roles", body: "List every data activity and decide your role for each; write a role statement." },
  { title: "Fix role creep", body: "Stop or put agreements in place for any own-purpose use of customer data, including AI training and benchmarking." },
  { title: "Paper the processor side", body: "Publish a standard DPA, sub-processor list and hosting information; add GDPR terms for EU customers." },
  { title: "Comply as a fiduciary", body: "Notices, lawful grounds, marketing consent, retention, rights handling and a contact person for your own data." },
  { title: "Build privacy features", body: "Export, deletion, retention settings, audit logs, consent fields and access controls." },
  { title: "Prepare for breaches", body: "Per-tenant scoping, customer notice templates, Rule 7 process for your own data, CERT-In reporting." },
  { title: "Launch a trust centre", body: "Answer the common questions once, publicly or behind a login." },
])}

<h2 id="takeaways">Key takeaways</h2>
<ul>
  <li>Most SaaS companies are processors for customer data and fiduciaries for their own — map roles activity by activity.</li>
  <li>Own-purpose use of customer data, including AI training, makes you a fiduciary and needs agreement and a lawful basis.</li>
  <li>Build compliance into the product: export, deletion, retention, logs and regional hosting win deals.</li>
  <li>Section 17(1)(d) reduces duties for foreign-contract processing of non-residents' data, but sections 8(1) and 8(5) remain and foreign laws apply.</li>
  <li>Prepare two breach tracks — customers' data and your own — plus CERT-In reporting.</li>
</ul>
<p>Related: <a href="/insight/data-processing-agreement-dpdp">DPA guide</a>, <a href="/dpdpa-act/section-2">Section 2 — definitions</a>, <a href="/dpdpa-act/section-17">Section 17 — exemptions</a>, <a href="/insight/cross-border-data-transfer">cross-border transfers</a> and <a href="/resources/case-studies/cross-border-compliance">our cross-border compliance case study</a>.</p>
`;
