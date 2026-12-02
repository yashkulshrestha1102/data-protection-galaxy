// data/insight-content/saas-data-fiduciary-or-processor-part2.ts
// Part 2: telemetry and analytics, AI features, support access, multi-tenancy and hosting, privacy features, sub-processors.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 GDPR · 4 EU SCCs · 5 CERT-In).
import { cite, callout, table, checklist } from "../guide-content/html";

export const SAAS_PART_2 = `
<h2 id="telemetry">Telemetry and product analytics</h2>
<p>Every SaaS product collects usage data: clicks, feature use, errors, performance. When those events carry a user ID, email, IP address or device identifier, they are personal data — and because the vendor decides to collect and analyse them for its own product, the vendor is the Data Fiduciary for them.${cite(1)}</p>
${table(
  ["Telemetry use", "Lawful ground (practical view)", "How to reduce risk"],
  [
    ["Error logs and crash reports to keep the service working", "Section 7(a) can often apply — needed to provide the service the user is using", "Strip content fields; short retention"],
    ["Security monitoring and abuse detection", "Section 7(a) for the service; also supports section 8(5) security duties", "Limit to security; restrict access"],
    ["Performance monitoring", "Section 7(a) in most cases", "Aggregate quickly"],
    ["Feature adoption analytics for product decisions", "Business purpose — consent, or use de-identified data", "Pseudonymise; aggregate; no cross-customer profiles"],
    ["In-app upsell and growth experiments", "Marketing — consent", "Separate from service telemetry; honour opt-outs"],
    ["Sharing usage data with ad platforms", "Advertising — consent", "Avoid inside B2B products"],
  ],
  "Telemetry and lawful grounds"
)}
<p class="lg-source-note">No guidance on product telemetry has been issued under the DPDP Act. This applies sections 6 and 7 to common practice.</p>
${checklist([
  "List every telemetry event and the identifiers it carries",
  "Remove content fields — form values, message bodies, file names — from telemetry",
  "Separate service-critical telemetry from analytics and marketing tracking",
  "Disclose telemetry in your own notice and in customer-facing documentation",
  "Give customers settings to limit analytics on their end users where your product allows",
])}

<h2 id="ai">AI features</h2>
<p>Generative AI features — summarisation, drafting, search, assistants — process customer data in new ways. The role analysis does not change, but the risks multiply.</p>
${table(
  ["AI activity", "Role", "What to do"],
  [
    ["Running an AI feature on a customer's data to give that customer output", "Processor", "Cover in the DPA; disclose model providers as sub-processors"],
    ["Retaining prompts and outputs for debugging", "Processor, within limits", "Short, documented retention; customer controls where possible"],
    ["Training or fine-tuning your shared models on customer data", "Fiduciary for that purpose", "Do not do it without the customer's agreement and a lawful basis; prefer opt-in"],
    ["Using de-identified, aggregated signals to improve features", "Depends on whether data is still personal", "Document the de-identification and keep it robust"],
    ["Sending customer data to a third-party model API", "Your sub-processor", "Contract for no training, retention limits and location"],
  ],
  "AI features and roles"
)}
${callout("warn", "Training is the flashpoint", "<p>Enterprise customers increasingly ask one question first: will our data train your models? Answer it clearly in the contract and the product. A vague answer loses deals and can turn you into a Data Fiduciary for processing you have no lawful basis for.</p>")}
<p>See our guide to <a href="/insight/ai-and-data-protection">AI and data protection</a> for the wider picture.</p>

<h2 id="support-access">Support and engineering access to customer data</h2>
<p>Support staff and engineers often need to see customer data to fix problems. As a processor, you may access it only to the extent your customer's instructions allow. Section 8(5) security safeguards and Rule 6 access controls apply to that access.${cite(1, 2)}</p>
${checklist([
  "Default to no access; grant time-limited access tied to a ticket",
  "Let customers approve or switch off vendor access where possible",
  "Log every access session and make logs available to the customer",
  "Mask sensitive fields in support tools",
  "Use test or synthetic data for development, never production customer data",
  "Train staff that browsing customer data out of curiosity is a breach of contract and possibly of law",
])}

<h2 id="hosting">Multi-tenancy, hosting and data location</h2>
<p>Most SaaS products are multi-tenant: many customers share infrastructure, separated logically. Customers will ask how their data is isolated and where it lives.</p>
${table(
  ["Question customers ask", "Good answer"],
  [
    ["How is our data separated from other customers?", "Tenant isolation at the application and database layer, tested regularly; optional dedicated instances"],
    ["Where is our data stored?", "A named region, with India available; backups in the same region"],
    ["Where is it accessed from?", "Named support and engineering locations; access controls and logging"],
    ["Can we choose the region?", "Yes, at sign-up, with documented limits on what leaves it (for example, global support tooling)"],
    ["Who holds the encryption keys?", "Managed keys by default; customer-managed keys as an option for regulated customers"],
  ],
  "Hosting questions and answers"
)}
<p>The DPDP Act allows transfers outside India unless a country is restricted by notification under section 16, but sector rules — for example for payment data — and customer requirements often go further.${cite(1)} An India region removes a common blocker in sales to banks, insurers and government.</p>

<h2 id="features">Privacy features to build into the product</h2>
<p>For a processor, the most persuasive compliance evidence is product capability. Features that help customers meet their own DPDP duties:</p>
${table(
  ["Customer duty", "Product feature"],
  [
    ["Notice and consent (sections 5 and 6)", "Configurable notice text and consent capture in forms; consent fields and history"],
    ["Withdrawal (section 6(6))", "API and UI to mark withdrawal and suppress processing"],
    ["Access (section 11)", "Export of all data about one person in a readable format"],
    ["Correction and erasure (section 12)", "Edit and hard-delete functions that cascade to backups on schedule"],
    ["Retention (section 8(7))", "Configurable retention policies with automatic deletion"],
    ["Security (Rule 6)", "Encryption, SSO, MFA, role-based access, audit logs kept at least a year"],
    ["Breach response (Rule 7)", "Audit trails that show which records were accessed"],
    ["Children (section 9)", "Age fields and controls to disable tracking features for minors"],
  ],
  "Features that support customers' DPDP duties"
)}
<p class="lg-source-note">Mapping based on the Act and Rules.${cite(1, 2)}</p>

<h2 id="sub-processors">Managing your own sub-processors</h2>
<p>Your cloud host, email provider, support tool, monitoring service and AI model provider are your sub-processors. Your customers remain responsible for the whole chain under section 8(1), so they will want to see and approve it.${cite(1)}</p>
${checklist([
  "Publish a sub-processor list with service, location and data categories",
  "Offer notice of changes — typically 30 days — with a right to object",
  "Flow down security, breach notice, deletion and location terms",
  "Make sure breach notice times work end to end",
  "Review sub-processors' security evidence annually",
])}
`;
