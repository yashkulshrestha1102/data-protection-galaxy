// data/insight-content/saas-data-fiduciary-or-processor-part3.ts
// Part 3: foreign customers and section 17(1)(d), EU transfers, startups and section 17(3), SDF risk, breach two tracks.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 GDPR · 4 EU SCCs · 5 CERT-In).
import { cite, callout, table, checklist, steps } from "../guide-content/html";

export const SAAS_PART_3 = `
<h2 id="foreign">Indian SaaS serving foreign customers: section 17(1)(d)</h2>
<p>Section 17(1)(d) says that the provisions of Chapter II except section 8(1) and 8(5), Chapter III and section 16 do not apply where personal data of Data Principals not within India is processed pursuant to a contract entered into with any person outside India by any person based in India.${cite(1)}</p>
${table(
  ["Condition", "What it means"],
  [
    ["Data Principals not within India", "The individuals whose data it is are outside India — for example, a US customer's US end users"],
    ["Contract with a person outside India", "Your customer is a foreign entity"],
    ["Processing by a person based in India", "You, the Indian SaaS company or service provider"],
  ],
  "When section 17(1)(d) applies"
)}
<p>Where all three conditions are met, most DPDP duties do not apply to that processing. Two remain: overall accountability under section 8(1) and reasonable security safeguards under section 8(5). The exemption does not cover:</p>
<ul>
  <li>data of people in India, even if the customer is foreign;</li>
  <li>contracts with Indian entities, even if the end users are abroad;</li>
  <li>your own processing as a Data Fiduciary — your accounts, marketing and analytics.</li>
</ul>
${callout("info", "The customer's law still applies", "<p>Section 17(1)(d) reduces DPDP duties, but your foreign customers' laws — the GDPR, UK GDPR, US state laws — usually apply to them and, through contracts, to you. Indian SaaS companies serving global customers typically meet the stricter foreign standard anyway.</p>")}

<h2 id="eu">EU customers and transfers to India</h2>
<p>The European Commission has not adopted an adequacy decision for India. When an EU customer sends personal data to an Indian processor, or lets Indian staff access it, the transfer usually relies on the EU Standard Contractual Clauses adopted in 2021, with an assessment of whether Indian law and practice affect the protection the clauses provide.${cite(3, 4)}</p>
${checklist([
  "Article 28 GDPR data processing agreement with the EU customer",
  "Standard Contractual Clauses, usually Module 2 (controller to processor) or Module 3 (processor to processor)",
  "A transfer impact assessment covering government access to data in India",
  "Supplementary measures where needed — encryption, access controls, transparency on government requests",
  "A sub-processor list that covers onward transfers",
])}
<p>Section 17(1)(d) and the GDPR are complementary: the first reduces Indian obligations for foreign-contract processing; the second sets the terms your EU customers need.</p>

<h2 id="startups">Startups and section 17(3)</h2>
<p>Section 17(3) lets the Central Government, having regard to the volume and nature of personal data processed, notify certain Data Fiduciaries or classes of Data Fiduciaries — including startups — to which section 5, section 8(3), section 8(7), section 10 and section 11 shall not apply.${cite(1)} That would remove notice, accuracy, erasure, Significant Data Fiduciary and access-right duties for those notified. Until a notification applies to you, assume the full Act does. Consent standards, security, breach intimation and children's protections would apply even to a notified startup.</p>

<h2 id="sdf">Could you become a Significant Data Fiduciary?</h2>
<p>Section 10 lets the Central Government notify any Data Fiduciary or class as a Significant Data Fiduciary based on factors including the volume and sensitivity of personal data processed, risk to Data Principals' rights, potential impact on the sovereignty and integrity of India, risk to electoral democracy, security of the State and public order.${cite(1)} SDFs must appoint a Data Protection Officer based in India, appoint an independent data auditor, and carry out periodic Data Protection Impact Assessments; Rule 13 adds annual DPIAs and audits, algorithmic due diligence and possible restrictions on transferring specified data.${cite(2)}</p>
<p>For a SaaS company, the key point is that SDF status attaches to processing as a Data Fiduciary. A B2B processor handling large volumes for customers is not the fiduciary for that data. A consumer-facing SaaS company, or one that uses customer data for its own purposes at scale, is more exposed. See <a href="/insight/significant-data-fiduciary-readiness">SDF readiness</a>.</p>

<h2 id="breach">Breach: two tracks</h2>
${table(
  ["Breach affects", "Your role", "What you do"],
  [
    ["Customer end-user data", "Processor", "Tell each affected customer fast, with the facts they need for Rule 7; they notify the Board and people"],
    ["Your own account, billing or marketing data", "Fiduciary", "Notify affected people and the Board without delay; detailed report within 72 hours"],
    ["Both", "Both", "Run both tracks; coordinate messages so customers are not surprised"],
    ["Specified cyber incident on your systems", "Any", "Report to CERT-In within 6 hours under its 2022 directions"],
  ],
  "Breach responsibilities"
)}
<p class="lg-source-note">Rule 7 for DPDP intimation; CERT-In directions under section 70B of the IT Act.${cite(2, 5)}</p>
${steps([
  { title: "Detect and contain", body: "Stop the incident; preserve logs; start the incident record." },
  { title: "Scope by tenant", body: "Identify which customers' data and which of your own datasets are affected. Multi-tenant logging makes or breaks this step." },
  { title: "CERT-In", body: "If the incident is a specified type, report within 6 hours of noticing it." },
  { title: "Notify customers", body: "Send each affected customer the facts they need for Rule 7 within your contractual deadline, and keep updating." },
  { title: "Notify your own Data Principals and the Board", body: "For data where you are the fiduciary, intimate affected people without delay and send the Board a detailed report within 72 hours." },
  { title: "Support customers' notices", body: "Provide lists of affected records, draft wording and a support channel for end users." },
  { title: "Review", body: "Root cause, fixes, contract and product changes; share a summary with customers." },
])}
${callout("tip", "Practise per tenant", "<p>The hardest question after a SaaS breach is \"which customers are affected, and which of their end users?\" Test that you can answer it within hours, using your logs, before an incident forces you to.</p>")}
`;
