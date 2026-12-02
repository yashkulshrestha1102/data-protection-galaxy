// data/insight-content/saas-data-fiduciary-or-processor-part5.ts
// Part 5: integrations and app marketplaces, resellers, employee-monitoring products, privacy by design in the SDLC,
// onboarding and offboarding, governance, exposure.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 GDPR · 4 EU SCCs · 5 CERT-In).
import { cite, callout, table, checklist, steps } from "../guide-content/html";

export const SAAS_PART_5 = `
<h2 id="integrations">Integrations and app marketplaces</h2>
<p>Most SaaS products let customers connect other apps through APIs, webhooks or a marketplace. When a customer connects a third-party app and sends data to it, who is responsible?</p>
${table(
  ["Scenario", "Typical roles", "What the platform should do"],
  [
    ["Customer connects an app it chose, using its own API key", "Customer is Data Fiduciary; the app is the customer's processor (or a fiduciary in its own right); the platform transmits on the customer's instruction", "Clear consent screens showing what data the app receives; easy disconnection; logs of data shared"],
    ["Platform lists apps in its marketplace", "Same as above, but the platform's listing creates expectations", "Basic vetting of listed apps' security and privacy terms; scopes limited to what each app needs"],
    ["Platform builds a native integration with another vendor", "Platform's sub-processor if data flows to it for the platform's service", "Disclose in the sub-processor list; contract terms"],
    ["Platform shares customer data with a partner for the platform's own purposes", "Platform is a fiduciary for that sharing", "Avoid without customer agreement and a lawful basis"],
  ],
  "Responsibility for integrations"
)}
${checklist([
  "Granular permission scopes for integrations — no all-or-nothing access",
  "A screen that tells the customer admin exactly what data an app will receive",
  "Audit logs of data sent to each integration",
  "One-click revocation that stops data flowing immediately",
  "Developer terms requiring marketplace apps to protect data and delete it on disconnection",
])}

<h2 id="resellers">Resellers, channel partners and implementation partners</h2>
<p>Many Indian SaaS companies sell through resellers and rely on implementation partners who configure the product and migrate data. Partners with access to customer data are processors in the chain — either your sub-processors or the customer's direct processors, depending on who engages them.${cite(1)} Make the arrangement explicit: who signs the DPA with the customer, which partner staff get access, what security they must meet and how they report incidents. A partner's mistake during a data migration is one of the most common causes of SaaS data incidents.</p>

<h2 id="monitoring-products">Employee monitoring and productivity products</h2>
<p>Products that track employees — activity monitoring, screenshots, location tracking, productivity scoring — process personal data on behalf of employers. The employer is the Data Fiduciary and may rely on section 7(i) for employment purposes, but processing must still be lawful, proportionate in practice and disclosed in a notice.${cite(1)} Vendors of such products should:</p>
${checklist([
  "Ship privacy-protective defaults — for example, no screenshots or keystroke capture unless switched on",
  "Give employers tools to show employees a clear notice of what is monitored",
  "Avoid monitoring outside working hours or on personal devices by default",
  "Let employers set short retention periods",
  "Never use monitoring data for the vendor's own purposes",
])}
<p>See the <a href="/insight/employee-data-dpdp-act">employee data guide</a> for the employer's side.</p>

<h2 id="sdlc">Privacy by design in the development cycle</h2>
<p>The DPDP Act does not use the phrase "privacy by design", but section 8(4) requires a Data Fiduciary to implement appropriate technical and organisational measures to ensure effective observance of the Act, and customers will hold processors to the same standard by contract.${cite(1)} Building privacy checks into how features are designed is cheaper than fixing them later.</p>
${steps([
  { title: "Privacy questions in the product spec", body: "What personal data does the feature use? Whose? Why? Are we processor or fiduciary for it?" },
  { title: "Minimise", body: "Collect only the fields the feature needs; avoid new identifiers in telemetry." },
  { title: "Design controls", body: "Retention, deletion, export and access controls for any new data store." },
  { title: "Review with privacy", body: "A short review for features that introduce new data, new sub-processors, AI or cross-customer use." },
  { title: "Test", body: "Check that deletion and export cover the new data; check logs capture access." },
  { title: "Document", body: "Update the sub-processor list, trust centre and customer documentation before release." },
])}
${callout("tip", "A one-page review is enough for most features", "<p>Most features need five minutes of privacy thinking, not a formal assessment. Reserve deeper reviews for AI, new data categories, children's data, cross-customer analytics and new countries.</p>")}

<h2 id="lifecycle">Onboarding and offboarding customers</h2>
${table(
  ["Stage", "Privacy tasks"],
  [
    ["Sales", "Share role statement, DPA, sub-processor list and security summary"],
    ["Contract", "Sign DPA; choose hosting region; record any special terms"],
    ["Onboarding and migration", "Secure transfer of initial data; partner access controlled and time-limited"],
    ["Live service", "Customer configures retention, access, consent fields; you meet notice and log commitments"],
    ["Changes", "Notify sub-processor changes; update terms for new features such as AI"],
    ["Offboarding", "Export for the customer; deletion within the agreed period; certificate of deletion; backups expire on schedule"],
  ],
  "Data protection across the customer lifecycle"
)}

<h2 id="governance">Governance inside a SaaS company</h2>
${table(
  ["Responsibility", "Typical owner"],
  [
    ["Role statement, DPA and policy", "Legal or privacy lead"],
    ["Security controls mapped to Rule 6", "Security lead"],
    ["Privacy features roadmap", "Product management"],
    ["Telemetry and analytics governance", "Data or analytics lead with privacy"],
    ["Sub-processor management", "Procurement with security and privacy"],
    ["Customer questionnaires and trust centre", "Security and sales engineering"],
    ["Incident response, CERT-In and customer notices", "Security lead with legal"],
    ["Rights requests for your own data", "Privacy operations"],
  ],
  "Who owns what"
)}
<p>Smaller companies often combine these roles in one person. What matters is that each has an owner, and that the role statement and DPA describe what the company actually does.${cite(1, 2)}</p>

<h2 id="exposure">What is at stake</h2>
<p>As a Data Fiduciary for your own data, the Schedule to the Act applies to you directly: up to ₹250 crore for failing to take reasonable security safeguards, ₹200 crore for failing to notify a breach and for breaching children's obligations, and ₹50 crore for other breaches.${cite(1)} As a processor, your exposure is mainly contractual — indemnities, termination and lost customers — because the penalties fall on your customers. That is why enterprise customers scrutinise vendors so closely: their regulatory risk depends on your security.</p>
`;
