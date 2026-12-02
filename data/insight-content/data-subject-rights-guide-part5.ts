// data/insight-content/data-subject-rights-guide-part5.ts
// Part 5: rights by sector, self-service portal, front-line recognition, after a breach, inventory fields,
// AI and automated decisions, languages, when you are a processor.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 GDPR · 4 DPBI portal).
import { cite, callout, table, checklist } from "../guide-content/html";

export const RIGHTS_PART_5 = `
<h2 id="sectors">Rights requests by sector</h2>
${table(
  ["Sector", "Typical requests", "Common retention conflicts"],
  [
    ["Banking and lending", "Copies of what is held; correction of address or name; erasure after closing a loan", "KYC and transaction records under anti-money-laundering rules; credit information reporting"],
    ["Insurance", "Information on data shared with intermediaries and reinsurers; correction of policy details", "Policy and claims records for regulatory periods"],
    ["Healthcare", "Access to records; correction of contact details; erasure of app accounts", "Medical records retention rules and professional duties"],
    ["E-commerce", "Stop marketing; delete account; who received my data", "Invoices and tax records; open orders and returns"],
    ["Telecom", "Call and usage records; correction of subscriber details", "Licence conditions on subscriber records"],
    ["Education", "Parents asking what a school or app holds about a child", "Academic records the institution must keep"],
    ["Employment", "Former employees asking for their records", "Labour, tax and provident fund records"],
    ["Government services", "Information about records held", "Section 17(4) relieves the State from erasure duties in sections 8(7) and 12(3)"],
  ],
  "Sector patterns"
)}
<p class="lg-source-note">Section 17(4) of the DPDP Act on processing by the State.${cite(1)}</p>

<h2 id="portal">Building a self-service privacy centre</h2>
<p>Self-service reduces cost and makes rights easier to use — which also supports the requirement that withdrawal be as easy as consent. A privacy centre in the account area typically offers:</p>
${checklist([
  "A view of personal data held, grouped by category",
  "Edit options for details people can safely correct themselves",
  "Consent and communication preferences with one-click withdrawal",
  "A download of a summary or copy of key data",
  "An erasure request that explains what will be kept and why",
  "A nomination form",
  "A grievance link with the published response period",
  "The contact person's details (Rule 9)",
])}
<p>Self-service works for logged-in users. Keep a form or email route for people without accounts, including former customers and people whose data you hold only from a partner.</p>

<h2 id="recognising">Helping front-line staff recognise requests</h2>
<p>The Act does not require requests to use legal words. Customers write "remove me from your system", "what do you have on me?" or "stop calling me". Store, call-centre and support staff need to recognise these and route them.</p>
${table(
  ["What people say", "What it usually is", "Route to"],
  [
    ["\"What details do you have about me?\"", "Information request (section 11)", "Privacy request queue"],
    ["\"My address is wrong everywhere\"", "Correction request (section 12)", "Privacy request queue, or self-service"],
    ["\"Delete my account and everything\"", "Erasure request (section 12(3)) plus withdrawal", "Privacy request queue"],
    ["\"Stop sending me offers\"", "Withdrawal of marketing consent (section 6(4))", "Suppression immediately"],
    ["\"Who gave my number to this company?\"", "Information about sharing (section 11(1)(b)) or a grievance", "Privacy request queue"],
    ["\"I complained last month and nothing happened\"", "Grievance (section 13)", "Grievance officer"],
    ["\"My father passed away; please close his accounts\"", "Possible nominee request (section 14)", "Privacy team with care"],
  ],
  "Recognising rights requests"
)}
<p>Include these examples in training and in support scripts. A request that sits unrecognised in a general queue still counts.</p>

<h2 id="after-breach">Rights after a data breach</h2>
<p>After a breach notice under Rule 7, requests rise sharply: people ask what was exposed, ask for erasure and complain.${cite(2)} Prepare in advance:</p>
${checklist([
  "Templates explaining what data of the person was affected, using the breach investigation",
  "Extra capacity in the request and grievance teams for several weeks",
  "A dedicated contact in the breach notice, as Rule 7 requires",
  "A clear position on erasure requests for data you must keep",
  "Escalation for vulnerable people and serious harm",
])}

<h2 id="inventory-fields">Inventory fields that make requests easy</h2>
<p>The work of answering a request is mostly finding data. Add these fields to your <a href="/insight/ropa-under-dpdp-act">record of processing</a>:</p>
${table(
  ["Field", "Why it helps"],
  [
    ["Identifier used in the system", "Lets the team search by customer ID, email or phone"],
    ["Lawful ground", "Decides whether sections 11 and 12 apply"],
    ["Retention period and legal basis", "Decides what can be erased"],
    ["Processors and recipients", "Answers section 11(1)(b) and drives erasure instructions"],
    ["Deletion method", "Says how erasure is done in each system"],
    ["Owner", "The person who confirms the search and the action"],
  ],
  "Inventory fields for rights handling"
)}

<h2 id="ai-decisions">AI and automated decisions</h2>
<p>The DPDP Act has no right to object to automated decisions or to human review, unlike Article 22 of the GDPR.${cite(3)} But people will ask why an algorithm refused them a loan or flagged their account. The information right covers a summary of the processing activities, and section 8(3) requires accuracy where data is used to make decisions affecting the person.${cite(1)} Good practice is to explain the main factors in plain words, offer a route to correct wrong data, and provide a human contact for disputes.</p>
${callout("info", "Explaining is cheaper than defending", "<p>A short, honest explanation of an automated decision usually ends the matter. Silence turns it into a grievance and then a complaint.</p>")}

<h2 id="languages">Requests in Indian languages</h2>
<p>Section 5(3) lets people read notices in English or any Eighth Schedule language, and section 6(3) applies the same choice to consent requests.${cite(1)} The Act does not expressly extend this to rights requests, but people will write in the languages they used to deal with you. Accept requests in those languages, reply in the same language where you can, and keep templates translated.</p>

<h2 id="processor-role">When you are the processor</h2>
<p>A Data Processor does not answer rights requests about a customer's data on its own — the customer, as Data Fiduciary, decides. Forward requests promptly, as your contract requires, tell the person you have done so, and carry out corrections and erasures on the customer's instruction. See <a href="/insight/saas-data-fiduciary-or-processor">SaaS roles</a>.${cite(1)}</p>
`;
