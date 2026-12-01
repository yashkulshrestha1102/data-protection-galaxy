// data/insight-content/dpdp-compliance-startups-smes-part3.ts
// Part 3: six business playbooks, due diligence, templates, mistakes, checklist.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 DPIIT · 4 MSME · 5 CERT-In · 6 TRAI).
import { cite, callout, table, checklist, steps } from "../guide-content/html";

export const SME_PART_3 = `
<h2 id="playbooks">Six playbooks for common small businesses</h2>

<h3 id="d2c">1. D2C brand selling online</h3>
<p><strong>Data:</strong> customer accounts, addresses, orders, payments, reviews, marketing lists, website analytics.</p>
<ul>
  <li>Order and delivery data can rely on section 7(a); marketing, reviews published with names, and analytics cookies need consent.${cite(1)}</li>
  <li>Couriers and marketplaces you sell through are recipients — list them.</li>
  <li>Block analytics and ad pixels until the cookie banner choice. See <a href="/insight/cookie-consent-dpdp-act">cookie consent</a>.</li>
  <li>Clean the marketing list: keep only customers with a recorded opt-in.</li>
  <li>Biggest risk: customer exports shared with agencies or freelancers without a contract.</li>
</ul>

<h3 id="clinic">2. Clinic or diagnostic centre</h3>
<p><strong>Data:</strong> patient registration, appointments, clinical notes, lab reports, prescriptions, billing, sometimes children's records.</p>
<ul>
  <li>Care and billing fit section 7(a), and emergencies section 7(f).${cite(1)}</li>
  <li>Health services to children are exempt from parental consent and the tracking ban only to the extent needed to protect the child's health (Fourth Schedule).${cite(2)}</li>
  <li>Never send reports over personal WhatsApp numbers; use a secure patient channel or the patient's registered contact.</li>
  <li>Restrict clinical records to clinical staff; billing staff see billing.</li>
  <li>Biggest risk: a shared front-desk login to the practice software, with no audit trail.</li>
</ul>

<h3 id="coaching">3. Coaching centre or tutor</h3>
<p><strong>Data:</strong> students (mostly under 18), parents' contacts, fees, attendance, test scores, class recordings, WhatsApp groups.</p>
<ul>
  <li>Students under 18 are children: you need verifiable parental consent under section 9(1) and Rule 10, and you must not track, behaviourally monitor or target ads at them (section 9(3)).${cite(1, 2)}</li>
  <li>The Fourth Schedule exemption covers "educational institutions" only for tracking and monitoring for educational activities or safety — check carefully whether your centre qualifies, and do not stretch it to marketing.</li>
  <li>Do not publish toppers' names and photos without parental consent.</li>
  <li>Use announcement-only groups so parents cannot see each other's numbers.</li>
  <li>Read the <a href="/insight/edtech-childrens-data-dpdp">EdTech and children's data playbook</a>.</li>
</ul>

<h3 id="agency">4. Marketing or consulting agency</h3>
<p><strong>Data:</strong> your own staff and leads, plus clients' customer lists and campaign data.</p>
<ul>
  <li>For clients' data you are usually a Data Processor: sign their data processing terms, use data only for their campaigns, and delete it when the campaign ends.${cite(1)}</li>
  <li>Never reuse one client's customer list for another client or for your own prospecting — that makes you a Data Fiduciary without a lawful ground.</li>
  <li>Keep client data out of personal drives and freelancers' laptops.</li>
  <li>Biggest risk: a client list uploaded to a new ad platform account with no record of consent.</li>
</ul>

<h3 id="saas">5. Early-stage SaaS startup</h3>
<p><strong>Data:</strong> your customers' admin accounts and billing (you are the fiduciary), and their end users' data in your product (you are usually the processor).</p>
<ul>
  <li>Publish a short data processing agreement and a sub-processor list early — enterprise customers will ask for them.</li>
  <li>Build delete, export and audit-log features into the product; they become selling points.</li>
  <li>Do not train models on customer data without a contract that allows it.</li>
  <li>Read <a href="/insight/saas-data-fiduciary-or-processor">SaaS: Data Fiduciary or Data Processor?</a></li>
</ul>

<h3 id="broker">6. Real-estate broker or local services business</h3>
<p><strong>Data:</strong> leads from portals and walk-ins, ID and address documents for agreements, payment details, site-visit records.</p>
<ul>
  <li>Leads bought from portals or lead sellers rarely come with valid consent for your marketing — check before calling or messaging, and remember TRAI's rules on telemarketing.${cite(6)}</li>
  <li>ID documents collected for agreements should be stored securely and deleted when no longer needed; never circulate them on WhatsApp groups.</li>
  <li>Biggest risk: phone-based staff keeping customer lists on personal phones after they leave.</li>
</ul>

<h2 id="due-diligence">What investors and enterprise customers will ask</h2>
<p>Data protection now appears in investor due diligence and enterprise procurement. Prepare a short "privacy pack" before you are asked.</p>
${table(
  ["Question", "Evidence from the ten-step plan"],
  [
    ["What personal data do you hold and why?", "One-page data list (step 2)"],
    ["How do you collect consent?", "Notices, consent screenshots and records (step 4)"],
    ["How do you secure data?", "Security summary against Rule 6 (step 5)"],
    ["Which vendors process data, where?", "Vendor list with hosting locations and terms (step 6)"],
    ["Have you had a breach? How would you respond?", "Breach log and breach plan (step 7)"],
    ["How do you handle requests and complaints?", "Published contact, tracker and reply period (step 8)"],
    ["Do you process children's data?", "Age gate and parental consent process, if relevant"],
    ["How long do you keep data?", "Retention schedule (step 9)"],
  ],
  "The privacy pack"
)}
${callout("tip", "Turn compliance into sales", "<p>Larger customers increasingly ask suppliers about DPDP readiness. A one-page privacy pack — your notice, DPA, security summary and breach commitment — shortens procurement for small vendors.</p>")}

<h2 id="templates">Templates you can adapt</h2>
<h3>One-page breach plan</h3>
<blockquote>
<p><strong>If you suspect a data breach:</strong> 1) Tell [owner] immediately on [phone]. 2) Do not delete anything. 3) [Owner] contains it: reset passwords, revoke access, contact the vendor. 4) [Owner] decides within hours whether personal data was affected. 5) If yes: notify affected people without delay using Template A; intimate the Data Protection Board without delay; send the detailed report within 72 hours using Template B; report to CERT-In within 6 hours if the incident is reportable. 6) Record everything in the breach log. 7) Within two weeks, fix the cause.</p>
</blockquote>
<h3 id="template-a">Template A — breach notice to affected customers</h3>
<blockquote>
<p><strong>Subject: Important — a security incident affecting your information</strong></p>
<p>Dear [Name], on [date] we found that [brief description — for example, an unauthorised person accessed one of our staff email accounts]. The information involved was [name, phone number, order history — list items]. It did not include [card details / passwords], which we do not hold.</p>
<p><strong>What this may mean for you:</strong> you may receive calls or messages that quote your order details and ask for payment or OTPs. We will never ask for your OTP or PIN.</p>
<p><strong>What we have done:</strong> we secured the account, reset access for all staff, enabled additional login protection and informed the Data Protection Board of India.</p>
<p><strong>What you can do:</strong> be cautious with unexpected calls or messages; do not share OTPs; contact us if anything looks suspicious.</p>
<p><strong>Contact:</strong> [Name/role], [privacy@company.com], [phone]. — [Company]</p>
</blockquote>
<p>This covers the five items Rule 7(1) requires: a description of the breach, likely consequences, mitigation measures, safety steps the person can take, and a contact.${cite(2)}</p>

<h3 id="template-b">Template B — outline of the Board's detailed report (within 72 hours)</h3>
<ol>
  <li>Updated and detailed information about the breach — nature, extent, timing, location, likely impact.</li>
  <li>The broad facts and circumstances, and the reasons that led to it.</li>
  <li>Mitigation measures taken or proposed.</li>
  <li>Any findings about the person who caused the breach.</li>
  <li>Remedial measures taken to prevent it happening again.</li>
  <li>A report on the intimations given to affected people — when, how and to how many.</li>
</ol>
<p>If you need more time, the Board can allow a longer period on a written request (Rule 7(2)(b)).${cite(2)}</p>

<h3 id="existing-customers">Notice to existing customers (section 5(2))</h3>
<blockquote>
<p>Dear customer, India's Digital Personal Data Protection Act, 2023 gives you new rights over your personal data. We hold your [name, contact details, order history] to [deliver your orders and support you], and, if you agreed, to send you offers. You can withdraw consent for offers at any time at [link], ask us about your data, or raise a concern with our Privacy Officer at [contact]. If you are not satisfied with our response, you may approach the Data Protection Board of India. Full details: [privacy policy link].</p>
</blockquote>
<p>Section 5(2) requires a notice to people whose consent was obtained before the Act's duties began, as soon as reasonably practicable; you can keep processing until they withdraw.${cite(1)}</p>

<h3>Short notice for an enquiry form</h3>
<blockquote>
<p>We use your name, phone number and email to reply to your enquiry. We keep enquiries for 12 months. ☐ I would also like to receive offers by email and WhatsApp (you can unsubscribe at any time). Privacy questions or requests: [privacy@company.com]. Full policy: [link].</p>
</blockquote>
<h3 id="security-policy">One-page security policy</h3>
<blockquote>
<p><strong>[Company] information security rules — applies to everyone who works with us.</strong></p>
<p>1. Use your own login for every system; never share passwords. Multi-factor authentication is on for email, cloud storage, the store admin and payment dashboards.</p>
<p>2. Laptops and phones used for work must have screen locks and encryption turned on, and must be reported immediately if lost.</p>
<p>3. Customer and staff data stays in company systems. Do not move it to personal email, personal WhatsApp or personal drives.</p>
<p>4. Share files by restricted link, not attachments. Never use "anyone with the link" for personal data.</p>
<p>5. Only collect the data a task needs, and delete downloads and exports when you are done.</p>
<p>6. Check before clicking links or opening attachments you did not expect. Report suspicious messages to [owner].</p>
<p>7. New tools that will hold customer or staff data need [owner]'s approval before use.</p>
<p>8. If you think data has been lost, sent to the wrong person or accessed by someone who should not have it, tell [owner] at once — do not try to fix it quietly.</p>
<p>9. When someone leaves, their access is removed on their last day.</p>
<p>10. These rules are reviewed every year. Questions: [privacy@company.com].</p>
</blockquote>
<p>Ten rules on one page meet the "organisational measures" item in Rule 6 far better than a 40-page policy nobody reads.${cite(2)}</p>

<h3>Request tracker columns</h3>
<p>Date received · Requester · Channel · Type (access, correction, erasure, withdrawal, complaint) · Verified? · Due date · Actions · Reply date · Outcome.</p>

<h2 id="cost">What it costs</h2>
<p>For a small business with a website, a CRM and a few vendors, the plan is mostly time: a few days of the owner's effort spread over a month, plus low-cost tools for consent notices and password management. Costs rise with children's data, health or financial data, many apps and integrations, or enterprise customers who ask detailed security questions. Compare that with the cost of a single breach: customer notices, the Board's inquiry, lost trust and the time of everyone involved.</p>

<h2 id="mistakes">Common mistakes</h2>
${checklist([
  "Waiting for a startup exemption that may never come — and would not cover security or breaches anyway",
  "Copying a large company's privacy policy that describes processing you do not do",
  "Running marketing on every customer number without recorded consent",
  "Using staff personal WhatsApp numbers for customer communication",
  "Emailing spreadsheets of customers or salaries",
  "Keeping every lead and CV forever",
  "Assuming the SaaS vendor is responsible for compliance",
  "Treating children's data like adult data in coaching, EdTech or kids' products",
])}

<h2 id="timeline">A four-week schedule</h2>
${steps([
  { title: "Week 1", body: "Steps 1–3: name the owner, write the one-page data list, cut unnecessary data." },
  { title: "Week 2", body: "Steps 4–5: fix notices and consent; switch on MFA, encryption and backups." },
  { title: "Week 3", body: "Steps 6–8: check vendors, write the breach plan, publish the contact and grievance process." },
  { title: "Week 4", body: "Steps 9–10: set retention and clean up; brief the team. Put an annual review date in the calendar." },
])}

<h2 id="checklist">Small-business checklist</h2>
${checklist([
  "Privacy owner named and contact email published",
  "One-page data list with retention periods",
  "Notices and unbundled marketing consent on every form",
  "MFA, encryption, backups and one-year logs",
  "Vendor contracts with security and breach terms",
  "Breach plan with templates",
  "Grievance process with a published reply period",
  "Age check and parental consent if serving under-18s",
  "WhatsApp and spreadsheet rules agreed with the team",
  "Privacy pack ready for investors and customers",
])}

<h2 id="takeaways">Key takeaways</h2>
<ul>
  <li>The DPDP Act has no size threshold; a sole proprietor processing customer data is covered.</li>
  <li>A startup exemption depends on a notification that had not been issued as of December 2026 — and would not switch off security, breach reporting or children's rules.</li>
  <li>Penalties are maximums; the Board must weigh proportionality and impact — evidence of reasonable steps is what protects you.</li>
  <li>Ten steps over four weeks, mostly using tools you already have, cover most of the risk.</li>
</ul>
<p>Check where you stand with our free <a href="/scorecard">DPDPA readiness assessment</a>, then generate a notice with the <a href="/generator">privacy notice generator</a>. Related: <a href="/dpdpa-act/section-17">Section 17 — exemptions</a>, <a href="/dpdpa-act/section-33">Section 33 — penalties</a> and <a href="/insight/dpdp-compliance-guide">the full DPDP compliance guide</a>.</p>
`;
