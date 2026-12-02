// data/insight-content/edtech-childrens-data-dpdp-part4.ts
// Part 4: security and breaches, retention, rights, turning 18, vendors and transfers, worked example, penalties, roadmap.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 RoD Order · 4 Dark patterns · 5 Coaching ads · 6 Coaching centres · 7 APAAR).
import { cite, callout, table, checklist, steps } from "../guide-content/html";

export const EDTECH_PART_4 = `
<h2 id="security">Security safeguards</h2>
<p>Section 8(5) requires reasonable security safeguards to prevent personal data breaches, and Rule 6 sets the minimum: encryption, obfuscation, masking or virtual tokens; access control; visibility through logs and monitoring; backups and continuity; log retention for at least one year; contractual safeguards with processors; and organisational measures.${cite(1, 2)} Children's records combined with parents' payment and contact details make EdTech platforms an attractive target.</p>
${checklist([
  "Encrypt learner data at rest and in transit; mask phone numbers and emails in internal tools",
  "Role-based access: tutors see only their own learners; support staff see only what a ticket needs",
  "No bulk export of learner lists without approval and logging",
  "Logs of access to learner records kept for at least one year",
  "Separate production data from testing; never use real children's data in demos",
  "Security clauses and breach notice in every processor contract",
  "Regular review of who can access what, especially after staff leave",
])}

<h2 id="breaches">Breaches: telling parents</h2>
<p>Section 8(6) requires intimation of a personal data breach to the Board and to each affected Data Principal. Rule 7 requires notice to affected persons without delay — describing the breach, its likely consequences, the mitigation measures, the safety steps they can take and a contact — and a detailed report to the Board within 72 hours of becoming aware, or a longer period the Board allows.${cite(1, 2)} For children, the notice goes to the parent who gave consent. Write the parent-facing notice template now, in plain language and in the languages your families use.</p>
${callout("warn", "Breaches of children's data draw attention", "<p>A leak of children's records is the kind of incident regulators, media and parents react to strongly. Failing to intimate a breach can attract up to ₹200 crore, and failing to take reasonable safeguards up to ₹250 crore — separate from the section 9 penalty.</p>")}

<h2 id="retention">Retention and erasure</h2>
<p>Section 8(7) requires erasure once the specified purpose is no longer being served or consent is withdrawn, unless retention is necessary for compliance with law; processors must erase too.${cite(1)} Rule 8's three-year inactivity timelines apply only to the large e-commerce, gaming and social media platforms listed in the Third Schedule, but the general principle applies to everyone.${cite(2)}</p>
${table(
  ["Data", "Suggested approach"],
  [
    ["Child profile and learning activity", "Delete or anonymise after the subscription ends plus a short grace period for re-enrolment"],
    ["Certificates and completion records", "Keep while they serve the learner — offer a download before deletion"],
    ["Proctoring recordings", "Delete once results are final and appeals closed"],
    ["Live class recordings", "Delete at the end of the batch or course"],
    ["Parental consent records", "Keep for as long as the consent is relied on, plus a period to answer complaints"],
    ["Payment and invoice records", "Keep as tax and accounting laws require"],
    ["Lead data for under-18s without parental consent", "Do not create; delete existing records"],
  ],
  "Retention for EdTech data"
)}

<h2 id="rights">Rights requests from parents</h2>
<p>For a child, the parent exercises the Data Principal's rights: access to a summary of the data and processing (section 11), correction and erasure (section 12), grievance redressal (section 13) and nomination (section 14).${cite(1)} Rule 14 requires the Data Fiduciary to publish how to make requests and to respond to grievances within a reasonable period not exceeding 90 days.${cite(2)}</p>
${checklist([
  "A parent dashboard showing the child's data, consents and activity summary",
  "A request form that verifies the requester is the consenting parent",
  "Erasure that covers backups on their normal cycle and all processors",
  "Clear handling when parents disagree — for example, separated parents with different wishes — with a documented policy",
  "Grievance contact published on the website and app, with a response period stated",
])}

<h2 id="turning-18">When a learner turns 18</h2>
<p>The Act does not say what happens to a parent's consent when the child becomes an adult. A careful approach:</p>
<ol>
  <li>Track learners approaching 18 and plan the transition.</li>
  <li>When they turn 18, give them the notice directly and ask them to confirm or change the consents.</li>
  <li>Move control of the account from the parent to the learner, telling both.</li>
  <li>Stop relying on parental consent for any new purpose; the adult decides.</li>
  <li>Section 9(3) no longer applies — but do not switch on targeted advertising automatically. Ask.</li>
</ol>

<h2 id="vendors">Vendors and overseas processing</h2>
<p>EdTech stacks include video platforms, cloud hosting, AI services, analytics, payment gateways and messaging tools, many hosted outside India. Each needs a Data Processor contract under section 8(2), with security, breach notice and deletion terms.${cite(1)} Section 16 allows transfers outside India except to countries restricted by notification, subject to Rule 15 and to any sector or state requirements, and contracts with schools may require data to stay in India.${cite(1, 2)} Check each vendor's terms for the right to use customer data for its own purposes — that right turns a processor into a separate Data Fiduciary handling children's data.</p>

<h2 id="worked-example">Worked example: a K-12 learning app</h2>
<p>A K-12 learning app with 8 lakh registered learners and a B2B product used by 600 schools reviewed its practices ahead of May 2027.</p>
${table(
  ["Finding", "Risk", "Fix"],
  [
    ["Sign-up let learners of any age create accounts with a phone number and OTP", "High", "Age gate added; under-18 sign-ups routed to a parent verification flow using an existing verified account or a DigiLocker-based age token"],
    ["Ad SDK and two third-party analytics SDKs ran in the child app", "High", "Removed; first-party learning analytics only"],
    ["Push notifications driven by engagement scoring (\"you haven't practised today\")", "High", "Replaced with parent-scheduled reminders"],
    ["Sales team called students directly from trial-class leads", "High", "Calls only to parents with recorded consent; student numbers deleted"],
    ["B2B contracts silent on roles; product team used school data for B2C marketing", "High", "Contracts rewritten with processor terms; school data walled off from marketing"],
    ["Topper testimonials collected at enrolment", "Medium", "Written consent collected after results, plus parental consent for minors"],
    ["Live class recordings kept indefinitely", "Medium", "Deleted at batch end; parents told in advance"],
  ],
  "Illustrative findings"
)}
<p class="lg-source-note">An illustrative composite, not a specific company.</p>
<p>The parental flow reduced completed sign-ups at first, but conversion to paid plans rose because parents — the people who pay — were involved from the start.</p>

<h2 id="penalties">What is at stake</h2>
${table(
  ["Breach", "Maximum penalty under the Schedule"],
  [
    ["Failure to take reasonable security safeguards (section 8(5))", "₹250 crore"],
    ["Failure to intimate a breach to the Board or affected persons (section 8(6))", "₹200 crore"],
    ["Breach of the additional obligations for children (section 9)", "₹200 crore"],
    ["Breach of any other provision", "₹50 crore"],
  ],
  "DPDP penalties for EdTech"
)}
<p>The Board sets the amount after an inquiry, considering the nature, gravity and duration of the breach, the type of data, repetition, gains or losses and mitigation (section 33(2)).${cite(1)} Misleading advertising and dark patterns can also be pursued by the Central Consumer Protection Authority.${cite(4, 5)}</p>

<h2 id="roadmap">Roadmap to May 2027</h2>
${steps([
  { title: "Now: map products and roles", body: "List every product, the learners' ages, and whether you are Fiduciary or Processor for each. Rewrite school contracts." },
  { title: "Months 1–3: age assurance and parental consent", body: "Build the age gate, parental verification under Rule 10, the Rule 3 notice and the parent dashboard." },
  { title: "Months 2–4: section 9 product review", body: "Review every feature against the bans; remove third-party trackers and ad SDKs from child experiences; redesign engagement features." },
  { title: "Months 3–5: sales and marketing", body: "Retrain sales to work with parents; fix lead forms; separate marketing consent; review testimonials against the coaching ad guidelines." },
  { title: "Months 4–6: security, retention and vendors", body: "Close Rule 6 gaps; set retention periods; sign processor contracts; check AI and video vendors' data use." },
  { title: "Months 5–6: breach and rights readiness", body: "Parent-facing breach notice, 72-hour Board report process, rights request handling, grievance contact." },
  { title: "Ongoing: review and train", body: "Section 9 review for every new feature; annual training for product, sales and tutors." },
])}

<h2 id="checklist">EdTech DPDP checklist</h2>
${checklist([
  "Role decided for each product and written into school contracts",
  "Age gate before any personal data beyond what age checking needs",
  "Verifiable parental consent under Rule 10 for all under-18 learners outside an exemption",
  "Guardianship check under Rule 11 where relevant",
  "No third-party trackers, ad SDKs or targeted ads in child experiences",
  "Learning analytics limited to learning purposes and explained to parents",
  "AI, proctoring and recording features reviewed and disclosed",
  "Sales and counselling directed to parents, with consent",
  "Testimonials and topper ads with post-result written consent and parental consent",
  "Security, breach, retention and rights processes in place",
])}

<h2 id="takeaways">Key takeaways</h2>
<ul>
  <li>Under the DPDP Act every learner under 18 is a child, and section 9 applies to them in full.</li>
  <li>Verifiable parental consent under Rule 10 means checking that a real adult consents — not a checkbox.</li>
  <li>Tracking, behavioural monitoring and targeted ads directed at children are banned; parental consent cannot lift the ban.</li>
  <li>The Fourth Schedule exempts schools and a few purposes, narrowly. B2C EdTech does not benefit.</li>
  <li>Coaching advertisement rules, dark patterns guidelines and the APAAR ruling add to the picture.</li>
</ul>
<p>Related: <a href="/dpdpa-act/section-9">Section 9 — children's data</a>, <a href="/dpdp-rules/rule-10">Rule 10 — verifiable consent</a>, <a href="/dpdp-rules/rule-11">Rule 11 — lawful guardians</a>, <a href="/dpdp-rules/rule-12">Rule 12 — exemptions</a>, <a href="/insight/cookie-consent-dpdp-act">cookie consent</a> and <a href="/insight/sector-specific-data-protection">other sector rules</a>.</p>
`;
