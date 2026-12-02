// data/insight-content/data-subject-rights-guide-part3.ts
// Part 3: designing the process, identity verification, searching systems, processors, special cases.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 GDPR · 4 DPBI portal).
import { cite, callout, table, checklist, steps } from "../guide-content/html";

export const RIGHTS_PART_3 = `
<h2 id="playbook">Designing the request process</h2>
${steps([
  { title: "Open clear channels", body: "Offer a web form, an in-app option and an email address, linked from your privacy notice, app settings and footer. Publish which identifiers you need, as Rule 14(1) requires." },
  { title: "Log every request", body: "Record the date received, the right exercised, the requester, the channel and a ticket number. The log is your evidence if the Board asks." },
  { title: "Acknowledge quickly", body: "Send an acknowledgement with the reference number, the expected response time and your contact person's details." },
  { title: "Verify identity proportionately", body: "Match the request to an existing account through login, registered email or a mobile OTP. Ask for more only where the risk justifies it." },
  { title: "Search all systems", body: "Use your data inventory to find the person's data in CRM, billing, support, marketing, analytics, backups and vendor systems." },
  { title: "Decide and apply exemptions carefully", body: "Check whether the data is within section 11 or 12, whether a law requires retention, and whether section 11(2) applies. Record the reason for any refusal." },
  { title: "Act and tell your processors", body: "Correct or erase in your systems and instruct processors to do the same. For withdrawals, stop the processing that relied on consent." },
  { title: "Reply in plain language", body: "Send the summary, confirmation or reasoned refusal, include your contact person's details under Rule 9, and explain how to escalate." },
  { title: "Close and review", body: "Close the ticket with evidence attached; review volumes and root causes monthly." },
])}
<p class="lg-source-note">Process built on sections 11–14 and Rules 9 and 14.${cite(1, 2)}</p>

<h2 id="verification">Identity verification</h2>
<p>Verification protects people from impostors — disclosing data to the wrong person is itself a personal data breach under section 2(u). But excessive verification is a barrier to rights and creates new data to protect.${cite(1)}</p>
${table(
  ["Request", "Proportionate verification"],
  [
    ["Logged-in user using in-app request", "The authenticated session is usually enough"],
    ["Email from the registered address", "Reply to that address with a confirmation link"],
    ["Request by phone", "OTP to the registered mobile number"],
    ["Request from a new email or number", "Match against identifiers you hold; OTP to the registered contact"],
    ["Request involving financial or health data", "Two identifiers or an OTP plus a knowledge check"],
    ["Request by a parent for a child", "Link to the verified parent account under Rule 10"],
    ["Request by a nominee", "Nomination on record plus proof of death or incapacity"],
  ],
  "Matching verification to risk"
)}
${callout("warn", "Do not collect identity documents by default", "<p>Asking everyone for Aadhaar or PAN copies creates a store of sensitive documents and discourages requests. Use identifiers you already hold, as Rule 14(5) envisages, and keep documents only where truly necessary.</p>")}

<h2 id="search">Searching your systems</h2>
<p>A rights request is only as good as the search behind it. Your <a href="/insight/ropa-under-dpdp-act">data inventory</a> should tell the team where to look.</p>
${checklist([
  "Customer master and account databases",
  "Billing, payments and invoicing",
  "CRM, marketing automation, email and messaging tools",
  "Support tickets, call recordings and chat logs",
  "Analytics and data warehouse",
  "Logs that identify the person",
  "Files on shared drives and spreadsheets",
  "Processors' systems — ask them",
  "Backups — record their existence and cycle, even if not searched",
])}

<h2 id="processors-sharing">Processors and other recipients</h2>
<p>Section 8(1) keeps the Data Fiduciary responsible for processing by its processors, and section 8(7)(b) requires it to make processors erase data when erasure is due.${cite(1)} Your contracts should require processors to forward any requests they receive and to correct or erase on instruction within a set time. For other Data Fiduciaries you shared data with, consider telling them about corrections — section 8(3) requires accuracy where data is disclosed to another Data Fiduciary — though they handle requests about their own processing themselves.</p>

<h2 id="special-cases">Special cases</h2>
<h3 id="children">Children</h3>
<p>For a child, the Data Principal includes the parent or lawful guardian (section 2(j)).${cite(1)} The parent exercises the rights. Verify the parent against the verifiable consent record. When the child turns 18, rights pass to them; see the <a href="/insight/edtech-childrens-data-dpdp">children's data playbook</a>.</p>
<h3 id="disability">Persons with disability</h3>
<p>Where a person with disability has a lawful guardian, the guardian acts. Rule 11 sets how the guardian's appointment is verified.${cite(2)}</p>
<h3 id="deceased">Death or incapacity</h3>
<p>A nominee under section 14 exercises rights on the person's death or incapacity. Without a nominee, families often still ask for erasure of a deceased person's accounts; handle these with care, under your terms of service and succession law.</p>
<h3 id="employees">Employees and former employees</h3>
<p>Processing for employment purposes under section 7(i) is outside sections 11 and 12, but the grievance right applies. Many employers give a summary anyway, while protecting confidential material such as other people's statements in investigations. See <a href="/insight/employee-data-dpdp-act">employee data</a>.</p>
<h3 id="disputes">Requests that involve other people</h3>
<p>Data about one person often includes data about others — a call recording, an email thread, a joint account. Give the requester what relates to them, and redact or summarise information about others where disclosure would affect their privacy.</p>
<h3 id="repeat">Repeated or abusive requests</h3>
<p>The Act has no "manifestly unfounded" exception like the GDPR, but section 15(d) makes false or frivolous grievances a breach of the Data Principal's duties, and the Board can close frivolous complaints under section 28.${cite(1)} Answer genuine repeat requests by pointing to your earlier reply and any changes since.</p>
<h3 id="consent-managers">Requests through Consent Managers</h3>
<p>Where a person manages consents through a registered Consent Manager, withdrawals and reviews may arrive that way. Consent Managers must also publish how rights can be exercised under Rule 14.${cite(2)} See <a href="/insight/consent-managers-india">Consent Managers</a>.</p>
`;
