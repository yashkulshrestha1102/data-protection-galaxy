// data/insight-content/grievance-officer-dpo-india-part4.ts
// Part 4: one grievance day by day, languages and accessibility, vendors, group companies,
// Consent Managers, EU users and preparing for a Board hearing.
// Citation numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 IT Rules · 4 E-commerce Rules · 5 GDPR).
import { cite, callout, table, checklist } from "../guide-content/html";

export const GRIEVANCE_PART_4 = `
<h2 id="timeline">One grievance, day by day</h2>
<p>To make the process concrete, here is one grievance followed from receipt to closure at a mid-sized online retailer whose published DPDP response period is 30 days.</p>
${table(
  ["Day", "What happens", "Who"],
  [
    ["Day 0, 9:40 pm", "Customer emails privacy@: \"I unsubscribed three times and still get WhatsApp offers. Delete my data.\" Auto-acknowledgement sends ticket number and due date.", "System"],
    ["Day 1", "Handler logs categories: consent and marketing; erasure request. Verifies sender matches registered email. Suppresses the number in all marketing tools at once.", "Complaint handler"],
    ["Day 2", "Investigation: the WhatsApp provider never received opt-outs from the email platform. Erasure scope agreed: profile, marketing and support data; invoices retained under tax law.", "Grievance officer, marketing ops"],
    ["Day 5", "Deletion completed in the CRM, email platform and WhatsApp provider; provider confirms in writing. Invoices flagged for deletion at the end of the statutory period.", "Marketing ops, vendors"],
    ["Day 6", "Reply sent with what was done, what was kept and why (section 12(3)), contact details (Rule 9) and the right to approach the Board.", "Grievance officer"],
    ["Day 7", "Root cause logged: opt-out sync gap between tools. Fix assigned with a two-week deadline.", "Grievance officer"],
    ["Day 21", "Fix deployed; test opt-outs confirmed across all channels. Ticket closed.", "Engineering, grievance officer"],
  ],
  "Illustrative grievance timeline"
)}
<p>The customer had a full answer in six days — far inside the published period — and the cause was fixed for everyone else.</p>

<h2 id="languages">Languages and accessibility</h2>
<p>The DPDP Act lets a Data Principal choose to read the notice in English or any language in the Eighth Schedule to the Constitution, and requires consent requests in clear and plain language in the same choice of languages (sections 5(3) and 6(3)).${cite(1)} The Act does not spell out a language rule for grievance replies, but a grievance channel that only works in English will not be "readily available" — the words of section 13(1) — for many Indian consumers.</p>
${checklist([
  "Accept grievances in the languages your notices are offered in",
  "Reply in the language the person used, where you can",
  "Offer an assisted channel (phone or chat) for people who cannot use a form",
  "Make forms accessible to screen readers and usable on low-end phones",
  "For persons with disability who have a lawful guardian, accept requests from the guardian after verifying the appointment (Rule 11)",
])}

<h2 id="vendors">Grievances and your vendors</h2>
<p>Many complaints involve data held by processors — the SMS gateway that kept sending messages, the courier that misused a phone number, the support vendor that mishandled a call. The Data Fiduciary remains responsible for them (section 8(1)), so contracts should require vendors to support the grievance process.${cite(1)}</p>
${checklist([
  "Forward any complaint received directly from your customers within a fixed period, such as 24 hours",
  "Provide facts and logs needed to investigate within a fixed period",
  "Act on withdrawal, correction and erasure instructions within agreed times",
  "Confirm completion in writing",
  "Never reply to your customers on your behalf unless authorised",
])}
<p>See the <a href="/insight/data-processing-agreement-dpdp">data processing agreement checklist</a> for the full set of clauses.</p>

<h2 id="groups">Group companies and multiple brands</h2>
<p>Groups often run several legal entities and brands. Each entity that decides why and how personal data is processed is a separate Data Fiduciary with its own duties. A shared grievance function works well, as long as:</p>
<ul>
  <li>each brand's notice names the right entity and the contact details people should use;</li>
  <li>tickets record which entity is the Data Fiduciary;</li>
  <li>intra-group sharing is recorded, so that a section 11 access request can list group companies as recipients;</li>
  <li>refusals and decisions are taken by, or on behalf of, the right entity.</li>
</ul>

<h2 id="consent-managers">Consent Managers and grievances</h2>
<p>Consent Managers must provide their own grievance redressal (section 13), and Rule 14(3) applies to them as it does to Data Fiduciaries.${cite(1, 2)} When a person withdraws consent through a Consent Manager and still receives messages, she may complain to the Consent Manager, to you, or both. Agree with any Consent Manager you integrate with how complaints and evidence are passed between you, so neither side misses its timeline. Read <a href="/insight/consent-managers-india">Consent Managers in India</a>.</p>

<h2 id="eu">If you also have EU users</h2>
<p>For people covered by the GDPR, a controller must respond to rights requests without undue delay and within one month, extendable by two further months for complex or numerous requests, and must tell the person about the right to complain to a supervisory authority (Articles 12 and 77).${cite(5)} An Indian company serving both markets can use the same front door and taxonomy, adding the GDPR clock to the SLA matrix. One month is shorter than the DPDP maximum of 90 days, so setting a published DPDP period of 30 days lets one timetable serve both.</p>

<h2 id="board-prep">Preparing for a Board hearing</h2>
<p>If a complaint reaches the Data Protection Board, the Board works as a digital office (Rule 20) and has civil-court powers to summon people and require documents (section 28(7)).${cite(1, 2)} Prepare an evidence pack as soon as you learn of the complaint:</p>
${checklist([
  "The full grievance file: every message, date, action and reply",
  "The notice and consent records relevant to the person (section 6(10))",
  "Extracts from the data inventory showing the processing and recipients",
  "Logs showing what was done and when (kept for at least one year under Rule 6)",
  "Vendor confirmations of deletion or suppression",
  "The grievance policy and evidence of staff training",
  "Root-cause analysis and fixes, which count as mitigation under section 33(2)(e)",
  "A short chronology prepared by the grievance officer, reviewed by legal",
])}
${callout("info", "Consider mediation or an undertaking early", "<p>Where the issue is real and fixable, offering mediation (section 31) or a voluntary undertaking (section 32) can end the matter without a penalty. An undertaking is binding: breaching it is treated as a breach of the Act, so commit only to what can be delivered.</p>")}

<h2 id="by-sector">Sector notes</h2>
<h3>E-commerce and marketplaces</h3>
<p>Expect three regimes on one ticket: the DPDP Act, the e-commerce rules (acknowledge in 48 hours, redress in one month) and, for marketplaces that host third-party content or listings, the IT Rules (acknowledge in 24 hours, dispose in 15 days).${cite(3, 4)} The most common data grievances are unwanted marketing, phone numbers shared with sellers or couriers, and account deletion. Masking customer numbers for sellers and couriers removes a large share of complaints at the source. Large platforms with at least two crore registered users must also apply the three-year inactivity erasure rule in the Third Schedule, with 48 hours' warning, and should expect questions about it once it begins.</p>
<h3>Banks, NBFCs and fintech</h3>
<p>Regulated entities already run complaint systems under the RBI's rules, and the RBI's Integrated Ombudsman Scheme lets customers escalate if a complaint is rejected or not answered within 30 days. A privacy complaint — for example about sharing data with a lending partner or insurer — is both a banking complaint and a DPDP grievance. Use the banking system's shorter clock, and record the DPDP angle so that the Data Protection Board route is explained correctly. Digital lenders also need to show consent records and audit trails under the RBI's Digital Lending Directions.${cite(6)}</p>
<h3>Hospitals and health platforms</h3>
<p>Health complaints are often urgent and emotional: a leaked report, a wrong record used for treatment, or a family member seeking a patient's data. Correction requests touching clinical records need clinical sign-off; requests from relatives need careful verification, and section 14 nomination may apply after death. Suspected breaches go straight to Level 3, given how directly health data leaks can harm people.</p>
<h3>EdTech and services for children</h3>
<p>Most complaints come from parents. Verify that the complainant is the parent or lawful guardian on record (Rules 10 and 11), act quickly on any objection to a child's account, and check whether a Fourth Schedule exemption was relied on. Complaints about targeted ads or tracking of a child are high risk, because section 9(3) bans both.${cite(1, 2)}</p>
<h3>B2B SaaS</h3>
<p>When an end user of a customer's product complains to a SaaS vendor, the vendor is usually a Data Processor for that data and the customer is the Data Fiduciary. The vendor should forward the complaint to the customer promptly, not answer it on the customer's behalf, and help the customer meet its own timeline. Complaints about the vendor's own marketing or account data are the vendor's own grievances as a Data Fiduciary. Read <a href="/insight/saas-data-fiduciary-or-processor">SaaS: Data Fiduciary or Data Processor?</a></p>

<h2 id="glossary">Glossary of complaint roles in Indian law</h2>
${table(
  ["Role", "Law", "In one line"],
  [
    ["Contact person", "DPDP Act s.8(9), Rule 9", "Published person who answers questions about processing — every Data Fiduciary"],
    ["Data Protection Officer", "DPDP Act s.10(2)(a)", "India-based, board-level individual for Significant Data Fiduciaries; grievance contact"],
    ["Grievance officer", "IT Rules 2021; E-commerce Rules 2020; SPDI Rules 2011", "Receives and resolves complaints within that law's timelines"],
    ["Resident grievance officer", "IT Rules 2021", "Grievance officer resident in India for a significant social media intermediary"],
    ["Chief compliance officer", "IT Rules 2021", "Senior officer responsible for a significant social media intermediary's compliance"],
    ["Nodal contact person", "IT Rules 2021", "24×7 contact for law enforcement at a significant social media intermediary"],
    ["Nodal person / senior designated functionary", "E-commerce Rules 2020", "Ensures an e-commerce entity's compliance with the rules"],
    ["Grievance Appellate Committee", "IT Rules 2021 (2022 amendment)", "Government committee hearing appeals against intermediaries' grievance decisions"],
    ["Data Protection Board of India", "DPDP Act s.18", "Inquires into breaches and complaints and imposes penalties after a grievance is exhausted"],
  ],
  "Who is who"
)}

<h2 id="small-print">Common mistakes</h2>
${checklist([
  "Publishing a personal email address that stops working when the person leaves",
  "Using a \"no-reply\" address in replies that ask people to respond",
  "Treating a complaint about marketing as a sales issue rather than a consent issue",
  "Letting the DPDP 90-day maximum become the target",
  "Forgetting that intermediary or e-commerce timelines may apply to the same ticket",
  "Refusing erasure without saying which law requires retention",
  "Answering complaints but never fixing their cause",
])}
`;
