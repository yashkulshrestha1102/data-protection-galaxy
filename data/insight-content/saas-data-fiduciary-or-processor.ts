// data/insight-content/saas-data-fiduciary-or-processor.ts
// Long-form guide: role analysis and DPDP compliance for SaaS and B2B technology companies.
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";
import { SAAS_PART_2 } from "./saas-data-fiduciary-or-processor-part2";
import { SAAS_PART_3 } from "./saas-data-fiduciary-or-processor-part3";
import { SAAS_PART_4 } from "./saas-data-fiduciary-or-processor-part4";
import { SAAS_PART_5 } from "./saas-data-fiduciary-or-processor-part5";
import { SAAS_PART_6 } from "./saas-data-fiduciary-or-processor-part6";
import { SAAS_PART_7 } from "./saas-data-fiduciary-or-processor-part7";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 GDPR · 4 EU Standard Contractual Clauses · 5 CERT-In directions
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.gdpr, SRC.euScc, SRC.certIn];

const faqs = [
  {
    q: "Is a SaaS company a Data Fiduciary or a Data Processor?",
    a: "Usually both. It is a Data Processor for the personal data its customers put into the product and control, and a Data Fiduciary for data it decides to process for its own purposes — its own customer accounts, billing, marketing, website visitors and product analytics it controls.",
  },
  {
    q: "Does the DPDP Act put obligations directly on Data Processors?",
    a: "The Act's duties fall on Data Fiduciaries. A processor's obligations come mainly through its contract with the Data Fiduciary, which must exist under section 8(2) and include security safeguards under Rule 6(1)(f). A processor that uses customer data for its own purposes becomes a Data Fiduciary for that processing.",
  },
  {
    q: "Does the DPDP Act apply to an Indian SaaS company with only foreign customers?",
    a: "Section 17(1)(d) exempts most of the Act for personal data of people outside India processed in India under a contract with a person outside India. Section 8(1) accountability and 8(5) security safeguards still apply, and the customers' own laws — such as the GDPR — usually apply too.",
  },
  {
    q: "Can a SaaS vendor use customer data to train AI models?",
    a: "Only within the role and the contract. If the customer is the Data Fiduciary and has not authorised it, training on its personal data for the vendor's own product is a new purpose, which makes the vendor a Data Fiduciary needing its own lawful ground. Many vendors limit this to aggregated or de-identified data and say so in the contract.",
  },
  {
    q: "Does a foreign SaaS company serving Indian customers fall under the DPDP Act?",
    a: "If it processes personal data outside India in connection with offering goods or services to Data Principals in India, section 3(b) brings that processing within the Act. Where it acts only as a processor for Indian business customers, those customers are the Data Fiduciaries and will push DPDP terms to it by contract.",
  },
  {
    q: "Is product telemetry personal data?",
    a: "Often yes. Events tied to a user ID, email, IP address or device identifier relate to identifiable individuals. Aggregated metrics with no identifiers may not be personal data. Decide which you collect and treat identifiable telemetry as processing for your own purposes.",
  },
  {
    q: "Do we need consent for product analytics in our SaaS product?",
    a: "For data you analyse for your own product purposes, you need a lawful ground. Some analytics may fit section 7(a) where it is needed to provide the service the user asked for, such as security or performance monitoring; analytics for growth, marketing or new product development usually needs consent or should be done on de-identified data.",
  },
  {
    q: "Can our support team access customer data?",
    a: "As a processor, only as the customer's instructions and your contract allow — typically to resolve a ticket the customer raised. Use just-in-time access, log every session, and let customers control or approve access where possible.",
  },
  {
    q: "Do Indian customers require data to be hosted in India?",
    a: "The DPDP Act does not require it generally, but regulated customers — banks, NBFCs, payment firms, insurers — often must keep certain data in India, and public sector buyers frequently ask for it. An India region is a strong commercial advantage.",
  },
  {
    q: "Could a SaaS company be notified as a Significant Data Fiduciary?",
    a: "Possibly, for the data it processes as a Data Fiduciary. Section 10 lets the government notify SDFs based on factors including volume and sensitivity of data and risks to Data Principals. Processing as a processor for customers does not make the vendor the Data Fiduciary for that data.",
  },
  {
    q: "Are startups exempt from the DPDP Act?",
    a: "Not automatically. Section 17(3) lets the Central Government notify certain Data Fiduciaries or classes, including startups, to be exempt from sections 5, 8(3), 8(7), 10 and 11. Check whether any such notification applies to you before relying on it.",
  },
  {
    q: "Who notifies the Board if a SaaS processor is breached?",
    a: "For customer data where you are the processor, your customers — as Data Fiduciaries — must intimate the Board and affected people under Rule 7. Your job is to tell each affected customer quickly, with the facts they need. For your own data, you notify directly. CERT-In reporting may apply to you as well.",
  },
  {
    q: "Do EU customers need anything special from an Indian SaaS vendor?",
    a: "Yes. India does not have an EU adequacy decision, so transfers of EU personal data to India usually rely on the EU Standard Contractual Clauses and a transfer impact assessment. Expect EU customers to ask for both, along with an Article 28 data processing agreement.",
  },
  {
    q: "What should a SaaS trust centre contain?",
    a: "A role statement, standard DPA, sub-processor list with locations, hosting regions, a security summary mapped to Rule 6, certifications or audit reports, breach-notice commitment, privacy policy, and how the product supports rights requests, retention and deletion.",
  },
  {
    q: "Is a B2C app built on SaaS infrastructure a processor?",
    a: "No. A consumer app that decides what data to collect from its own users and why is a Data Fiduciary for that data, even if it runs on someone else's cloud. The infrastructure provider is its processor.",
  },
  {
    q: "Does the DPDP Act apply to B2B contact data in our CRM?",
    a: "Yes. Names, work emails and phone numbers of individuals at customer and prospect companies are personal data. For your own sales and marketing you are the Data Fiduciary, so notices, a lawful ground and opt-outs apply.",
  },
  {
    q: "What should we do when an end user asks us, the vendor, to delete their data?",
    a: "As a processor, identify the customer the data belongs to, forward the request promptly, tell the person you have passed it on, and act only on the customer's instructions. The customer, as Data Fiduciary, decides and responds within its published grievance period.",
  },
  {
    q: "How do customers tell our product that someone withdrew consent?",
    a: "Offer an API endpoint and admin action to mark consent withdrawn for a purpose, automatic suppression from the affected processing, confirmation that the change was applied, and bulk updates for customers syncing from a consent management platform.",
  },
  {
    q: "How long should a SaaS product keep audit logs?",
    a: "At least one year, consistent with Rule 6 of the DPDP Rules, which requires logs and related data to be retained for at least a year to detect and investigate unauthorised access. CERT-In separately requires ICT logs for 180 days within India.",
  },
  {
    q: "Should we tell customers about government requests for their data?",
    a: "Yes, unless the law prohibits it. Disclose only what the request lawfully requires, log every request, and consider publishing a transparency statement on how you handle them.",
  },
  {
    q: "Are we a processor if customers self-host our software?",
    a: "If the customer runs the software on its own infrastructure and you never access the data, you are usually not processing it. Managed services, remote support with access or telemetry sent back to you are processing, and the normal role analysis applies.",
  },
  {
    q: "Can we charge extra for privacy features?",
    a: "For advanced features such as customer-managed keys or dedicated instances, many vendors do. Features customers need to meet basic legal duties — exporting or deleting a person's data, basic audit logs — are better included in every tier.",
  },
  {
    q: "Who is responsible when a customer connects a third-party app to our platform?",
    a: "Usually the customer, as Data Fiduciary, decides to send data to the app, and the app is the customer's processor or a fiduciary in its own right. The platform should show exactly what data the app will receive, limit permission scopes, log what is shared and let the customer revoke access instantly.",
  },
  {
    q: "Are implementation partners and resellers processors?",
    a: "If they access customer data — for configuration, migration or support — yes. They are either your sub-processors or the customer's direct processors, depending on who engages them. Make the arrangement explicit in contracts and control their access.",
  },
  {
    q: "Is section 17(1)(d) available if our foreign customer's end users include people in India?",
    a: "Not for the Indian end users. The exemption covers personal data of Data Principals not within India. Data about people in India processed for the same foreign customer is subject to the Act in the usual way.",
  },
  {
    q: "Does the DPDP Act require privacy by design?",
    a: "The Act does not use the phrase, but section 8(4) requires appropriate technical and organisational measures to ensure effective observance of the Act, and customers will expect processors to build privacy checks into how features are designed.",
  },
  {
    q: "What do investors check about a SaaS company's data practices?",
    a: "The role map, any own-purpose use of customer data, DPA terms with major customers, sub-processors and hosting, security against Rule 6, breach history, how marketing lists were built, and whether the company could become a Significant Data Fiduciary.",
  },
  {
    q: "Do we need a separate notice for our own product telemetry?",
    a: "It can sit in your main privacy notice, but it must be there. Rule 3 requires an itemised description of the personal data and purposes, so describe the telemetry you collect, why, how long you keep it and whether it relies on section 7(a) or consent.",
  },
  {
    q: "Can a SaaS company be both processor and fiduciary for the same data?",
    a: "Yes. If you process a customer's data to deliver the service, you are a processor for that; if you also use the same data for your own analytics or AI training, you are a fiduciary for that second purpose and need a lawful basis and the customer's agreement.",
  },
  {
    q: "Does using a cloud provider make it our Data Fiduciary or processor?",
    a: "A cloud provider hosting your product is your processor, and a sub-processor for data you process on behalf of customers. List it in your sub-processor list with its regions, and make sure its terms cover security, breach notice and deletion.",
  },
];

const PART_1 = `
<p class="lg-lead">For a SaaS or B2B technology company, the first DPDP question is not "what do we have to do?" but "in which role?" The DPDP Act, 2023 gives almost every duty to the Data Fiduciary — the party that decides the purpose and means. A Data Processor acts on someone else's instructions. Most SaaS companies are both, for different data. This guide maps the roles across common SaaS models, explains what each role requires, covers telemetry, AI features, support access, hosting, foreign customers, breach handling and sales due diligence, and gives a roadmap to May 2027.</p>

<nav class="lg-source-note" aria-label="In this guide"><strong>In this guide:</strong> the test · a typical role map · roles across SaaS models · territorial scope · when you are a processor · when you are a fiduciary · role creep · telemetry and product analytics · AI features · support access · multi-tenancy and hosting · privacy features to build · sub-processors · foreign customers and section 17(1)(d) · EU transfers · startups and section 17(3) · Significant Data Fiduciary risk · breach: two tracks · integrations and marketplaces · resellers and partners · employee monitoring products · privacy by design · customer lifecycle · governance · what is at stake · role statement template · your own notice · end-user requests · withdrawal through the product · retention defaults · government requests · self-hosted deployments · packaging compliance features · M&A due diligence · questions for founders · trust centre and due diligence · contract positions · worked example · roadmap · FAQs</nav>

<h2 id="test">The test</h2>
<p>A Data Fiduciary is any person who alone or with others determines the purpose and means of processing personal data (section 2(i)). A Data Processor is any person who processes personal data on behalf of a Data Fiduciary (section 2(k)).${cite(1)} The test is the same as controller and processor under the GDPR, so existing GDPR role analysis carries over.${cite(3)}</p>
<p>Three questions decide most cases:</p>
<ol>
  <li><strong>Who decides why the data is processed?</strong> If your customer chose to collect it for their business, and you process it to deliver the service they bought, you are a processor for it.</li>
  <li><strong>Do you use it for anything of your own?</strong> Any use you decide on — analytics for your product, benchmarking, training, marketing — makes you a fiduciary for that use.</li>
  <li><strong>Who has the relationship with the individual?</strong> Not decisive, but a strong signal. End users of your customer's service usually deal with your customer, not you.</li>
</ol>
${callout("key", "Roles attach to processing, not to companies", "<p>The same company can be a processor for one dataset and a fiduciary for another, or even for the same data used for two purposes. Map roles activity by activity.</p>")}

<h2 id="map">A typical SaaS role map</h2>
${table(
  ["Data", "Who decides purpose and means?", "Your role"],
  [
    ["End-user data your customers upload or collect through your product", "Your customer", "Data Processor"],
    ["Your customers' admin users and contacts (account, billing, support)", "You", "Data Fiduciary"],
    ["Website visitors, leads and marketing lists", "You", "Data Fiduciary"],
    ["Product usage telemetry you analyse to improve your product", "You (if you decide to use it)", "Data Fiduciary — needs consent or a section 7 ground"],
    ["Security logs about your platform", "You", "Data Fiduciary"],
    ["Customer data you reuse for your own analytics or AI training", "You", "Data Fiduciary for that new purpose"],
    ["Job applicants and employees", "You", "Data Fiduciary"],
  ],
  "Roles in a typical B2B SaaS business"
)}

<h2 id="models">Roles across SaaS models</h2>
${table(
  ["SaaS model", "Usually a processor for", "Usually a fiduciary for", "Watch-outs"],
  [
    ["CRM and marketing automation", "Customers' contact and lead databases", "Own customers, website visitors", "Data enrichment features that add data from your own sources make you a fiduciary for that enrichment"],
    ["HR and payroll software", "Customers' employee data", "Customer admins", "Benchmarking salaries across customers is your own purpose"],
    ["Communications platforms (SMS, email, voice APIs)", "Messages and recipient data sent by customers", "Own customers; fraud and abuse monitoring", "Using message content for anything beyond delivery and abuse prevention"],
    ["Payments infrastructure", "Merchant-directed processing", "Regulatory, fraud and KYC duties of your own", "Often a fiduciary in its own right for regulated functions"],
    ["Analytics and product data tools", "Customers' end-user events", "Own customers", "Cross-customer insights and identity graphs are your own purpose"],
    ["AI and LLM APIs", "Prompts and outputs processed for customers", "Abuse monitoring, own model improvement if done", "Training on customer inputs; retention of prompts"],
    ["Cloud infrastructure (IaaS/PaaS)", "Everything customers host", "Own accounts and billing", "Limited visibility of content; security duties under contract"],
    ["Vertical SaaS (clinics, schools, shops)", "The business's patient, student or customer records", "The business owners who sign up", "Consumer-facing features such as booking pages may make you a fiduciary for those visitors"],
  ],
  "Role patterns by SaaS model"
)}

<h2 id="scope">Territorial scope</h2>
<p>The DPDP Act applies to processing of digital personal data within India, and to processing outside India if it is in connection with any activity related to offering goods or services to Data Principals within India (section 3).${cite(1)} For SaaS that means:</p>
<ul>
  <li>an Indian SaaS company processing data in India is within the Act, subject to the section 17(1)(d) exemption for foreign-contract processing of non-residents' data;</li>
  <li>a foreign SaaS company offering services to people in India — for example a consumer app — is within the Act for that processing;</li>
  <li>a foreign SaaS company acting only as a processor for Indian businesses will feel the Act through its customers' contracts, since the customers are the Data Fiduciaries.</li>
</ul>

<h2 id="processor">When you are a processor</h2>
<p>The Act's duties sit with your customer, but section 8(1) makes your customer responsible for what you do, so customers will push their duties down to you by contract.${cite(1)} Expect requests to:</p>
<ul>
  <li>sign a DPA with Rule 6 security controls and a breach-notice deadline in hours;</li>
  <li>keep processing logs for at least one year (Rules 6(1)(e) and 8(3));${cite(2)}</li>
  <li>support access, correction and erasure requests through admin tools or APIs;</li>
  <li>stop processing when a customer passes on a withdrawal of consent (section 6(6));</li>
  <li>delete or return data at the end of the contract and certify it (section 8(7)(b));</li>
  <li>disclose sub-processors and hosting locations.</li>
</ul>
<p>The <a href="/insight/data-processing-agreement-dpdp">DPA guide</a> covers these clauses from the customer's side. Build them as product features — export, deletion, audit logs, regional hosting — and they become a sales advantage.</p>

<h2 id="fiduciary">When you are a fiduciary</h2>
<p>For your own customer accounts, marketing and analytics, the full Act applies: notice under section 5 and Rule 3, consent or a section 7 ground, security, breach reporting under Rule 7, erasure, a published contact person (Rule 9) and grievance handling within a published period of up to 90 days (Rule 14).${cite(1, 2)} Section 7(a) often covers account and billing data that customers give you to run the service; marketing and new uses need consent.</p>
${callout("warn", "The role creep trap", "<p>A processor that uses customer data for its own purposes — benchmarking, AI training, upselling to end users — becomes a Data Fiduciary for that processing and needs its own lawful ground. It may also be in breach of its contract with the customer.</p>")}
`;

const body = PART_1 + SAAS_PART_2 + SAAS_PART_3 + SAAS_PART_5 + SAAS_PART_6 + SAAS_PART_7 + SAAS_PART_4;
const content = body + faqSection(faqs) + sourcesSection(sources);

export const saasRoles: InsightUpdate = {
  excerpt:
    "A complete DPDP guide for SaaS and B2B tech companies: Data Fiduciary or Data Processor by SaaS model, telemetry and AI features, support access, hosting, section 17(1)(d) for foreign clients, EU transfers, breach duties, trust centres and a roadmap to May 2027.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
