// data/insight-content/grievance-officer-dpo-india-part2.ts
// Part 2: running one combined complaint function. Citation numbers follow the main file
// (1 DPDP Act · 2 DPDP Rules · 3 IT Rules summary · 4 E-commerce Rules summary · 5 GDPR).
import { cite, callout, table, checklist, steps } from "../guide-content/html";

export const GRIEVANCE_PART_2 = `
<h2 id="combine">One combined complaint function</h2>
<p>Many companies fall under two or three regimes at once — for example an e-commerce marketplace that is also an intermediary and a Data Fiduciary. Running separate inboxes for each law guarantees missed deadlines. A single function with clear rules works better:</p>
<ol>
  <li><strong>One front door</strong> — a single published complaints channel (form and email, plus phone or chat for consumer businesses) for privacy and platform complaints.</li>
  <li><strong>Triage by law</strong> — tag each ticket by every regime that applies and its timeline.</li>
  <li><strong>Work to the shortest clock</strong> — if a ticket is both a data grievance and an e-commerce complaint, the 48-hour acknowledgement and one-month resolution apply, well inside the DPDP limit.</li>
  <li><strong>One named owner</strong> — the grievance officer can also be the DPDP contact person; for a Significant Data Fiduciary, the DPO is the point of contact for DPDP grievances.</li>
</ol>

<h3 id="intake">Intake: channels and what to capture</h3>
${table(
  ["Channel", "Good for", "Watch out for"],
  [
    ["Web form", "Structured details, identifiers, attachments", "Must be easy to find and work on mobile"],
    ["Dedicated email", "People who prefer writing; B2B contacts", "Shared inbox discipline; auto-acknowledgement"],
    ["In-app option", "Logged-in users; identity already known", "Do not hide it several menus deep"],
    ["Phone or chat", "Consumers who will not write", "Log every call as a ticket; confirm in writing"],
    ["Post", "Legal notices, older customers", "Scan and log on receipt; the clock starts on receipt"],
  ],
  "Intake channels"
)}
<p>Capture, for every grievance: the date and time received, channel, the person's identifier (customer ID, mobile number, email — Rule 14(5) lists examples), what they are complaining about, what outcome they want, and whether they are acting for someone else (a parent for a child, a nominee under section 14, a lawful guardian).${cite(2)}</p>

<h3 id="taxonomy">Triage: a ticket taxonomy</h3>
${table(
  ["Category", "Examples", "Typical regimes"],
  [
    ["Rights request", "Access, correction, erasure, nomination", "DPDP sections 11–14"],
    ["Consent and marketing", "Unwanted messages, withdrawal not honoured", "DPDP section 6; TRAI rules for SMS and calls"],
    ["Breach concern", "\"My data was leaked\", suspicious calls quoting order details", "DPDP section 8(6), Rule 7; CERT-In"],
    ["Content and platform", "Removal of content, account suspension", "IT Rules"],
    ["Consumer complaint", "Refunds, delivery, seller misconduct", "E-commerce Rules; Consumer Protection Act"],
    ["Children", "Parent objecting to a child's account or data", "DPDP section 9, Rules 10–12"],
    ["Sector", "Banking, insurance or telecom service complaints", "Regulator's complaint rules"],
  ],
  "Ticket categories"
)}

<h3 id="sla">The SLA matrix: working to the shortest clock</h3>
${table(
  ["Regime", "Acknowledge", "Resolve", "Internal target we recommend"],
  [
    ["DPDP Act and Rules", "Not prescribed", "Published period, not more than 90 days", "Acknowledge in 2 working days; resolve in 15–30 days"],
    ["IT Rules (intermediaries)", "24 hours", "15 days; 72 hours for certain removal requests", "Acknowledge same day; meet the statutory clock"],
    ["E-commerce Rules", "48 hours", "One month", "Acknowledge in 24 hours; resolve in 15 days"],
    ["SPDI Rules (until May 2027)", "—", "One month", "Resolve in 15–30 days"],
  ],
  "Timelines by regime"
)}
<p>Setting your published DPDP period well inside 90 days is good practice: it reduces complaints to the Board, and it lets one process serve all regimes.</p>

<h3 id="escalation">Escalation inside the company</h3>
${steps([
  { title: "Level 1 — complaint handler", body: "Logs, acknowledges, gathers facts, resolves routine matters using templates." },
  { title: "Level 2 — grievance officer / contact person", body: "Handles disputes, refusals, anything touching a breach or a child, and any ticket near its deadline." },
  { title: "Level 3 — DPO, legal or management", body: "Complex or high-risk matters: possible breaches, regulator contact, media interest, repeated complaints about the same issue." },
])}

<h2 id="templates">Reply templates</h2>
<p>Templates save time and make replies consistent. Every DPDP reply should include the contact details required by Rule 9 and explain the right to approach the Board.${cite(2)} Three examples:</p>
<h3>Acknowledgement</h3>
<blockquote><p>Dear [Name], we have received your request dated [date] about [summary]. Your reference number is [ticket]. We will respond by [date], within our published period of [X] days. If you have questions, contact our Privacy Officer at [email / phone]. — [Company]</p></blockquote>
<h3>Partial refusal of an erasure request</h3>
<blockquote><p>Dear [Name], we have deleted your account profile, marketing preferences and support history. We are required to keep your invoices for [period] under [law], and we will delete them when that period ends. This retention is permitted under section 12(3) of the Digital Personal Data Protection Act, 2023. If you are not satisfied with this response, you may approach the Data Protection Board of India. Our Privacy Officer can be reached at [contact]. — [Company]</p></blockquote>
<h3>Final reply to a complaint about marketing</h3>
<blockquote><p>Dear [Name], we have withdrawn your consent for marketing on SMS, email and WhatsApp and instructed our service providers to stop. You may receive messages already scheduled within the next [24 hours]. Our investigation found that [cause], and we have [fix]. If you remain dissatisfied, you may approach the Data Protection Board of India. — [Company], Privacy Officer, [contact]</p></blockquote>
${callout("tip", "Plain language beats legal language", "<p>Explain what you did, what you could not do and why, and what the person can do next. A reply that a non-lawyer can understand is far less likely to become a Board complaint.</p>")}

<h2 id="board">When the Data Protection Board gets involved</h2>
<p>After exhausting your process, a Data Principal can complain to the Board. The Board decides whether there are sufficient grounds to inquire, and can close the case, inquire with civil-court powers, issue interim orders or impose a penalty under section 33 (section 28).${cite(1)} Two other routes matter:</p>
<ul>
  <li><strong>Mediation</strong> — if the Board thinks a complaint can be resolved by mediation, it may direct the parties to try it (section 31).</li>
  <li><strong>Voluntary undertaking</strong> — the company can offer a binding commitment to fix the issue, which bars proceedings on those matters unless it is breached (section 32).</li>
</ul>
<p>Under Rule 19(9), the Board aims to complete an inquiry within six months, extendable by up to three months at a time.${cite(2)} Your grievance file — what was asked, when, what you did and what you replied — is your first evidence in any inquiry.</p>
<p>False or frivolous complaints carry consequences for the complainant: the Board can warn or impose costs (section 28(12)), and a Data Principal who files one breaches her duty under section 15(d), which carries a penalty of up to ₹10,000.${cite(1)}</p>

<h2 id="metrics">Metrics to report</h2>
${table(
  ["Metric", "Why it matters"],
  [
    ["Grievances received, by category", "Shows where problems come from"],
    ["Percentage acknowledged and resolved within each regime's timeline", "Direct measure of legal compliance"],
    ["Median and longest time to resolve", "Spots bottlenecks"],
    ["Refusals, with reasons", "Checks that refusals are lawful and consistent"],
    ["Repeat complaints on the same issue", "Signals a root cause that needs fixing"],
    ["Complaints escalated to the Board or a regulator", "Leading indicator of enforcement risk"],
    ["Root causes fixed this quarter", "Shows the function improves the business, not just replies"],
  ],
  "Grievance KPIs"
)}
<p>Report these monthly to management and quarterly to the board. For a Significant Data Fiduciary, the DPO's reporting line to the board makes this a natural part of the governance calendar.</p>

<h2 id="staffing">Staffing by company size</h2>
${table(
  ["Organisation", "Typical model"],
  [
    ["Small business or early startup", "One named owner (founder, operations head or company secretary) acting as contact person; role email; templates; an external adviser on call"],
    ["Mid-sized company", "A privacy lead as contact person and grievance officer; support agents trained to log and route; legal review for refusals"],
    ["Large platform or intermediary", "A grievance team with shift cover for 24-hour acknowledgements; a resident grievance officer where the IT Rules require one; ticketing integrated with product and trust-and-safety teams"],
    ["Significant Data Fiduciary", "DPO reporting to the board as the grievance contact, with a team underneath; metrics in board reports; links to DPIA and audit findings"],
  ],
  "Who handles grievances"
)}

<h2 id="scenarios">Six worked scenarios</h2>
<h3>1. Marketplace customer: "Stop sharing my number with sellers"</h3>
<p>The marketplace is a Data Fiduciary, an intermediary and an e-commerce entity. The ticket is tagged DPDP (consent and sharing), IT Rules and e-commerce rules. The 24-hour acknowledgement under the IT Rules applies first. The team checks whether sharing is needed to deliver the order (section 7(a)) or was for sellers' own marketing (needing consent), masks the number for future orders, replies within 15 days, and lists sellers as recipients in any later access request.</p>
<h3>2. App user: "Delete everything about me"</h3>
<p>A DPDP erasure request (section 12(3)). The team deletes profile and marketing data, keeps invoices for the statutory period, tells processors to delete (section 8(7)(b)), and sends the partial-refusal template above within the published period.</p>
<h3>3. Parent: "My 15-year-old signed up without my permission"</h3>
<p>A child's data under section 9. The account is suspended, data collected without verifiable parental consent is erased unless a Fourth Schedule exemption applies, and the age gate is reviewed. This is escalated to Level 2 because children's data breaches carry penalties up to ₹200 crore.</p>
<h3>4. Customer: "Someone called me quoting my order details"</h3>
<p>A possible breach. The ticket goes straight to Level 3. The security team checks logs; if a breach is confirmed, Rule 7 intimation to affected people and the Board starts, along with any CERT-In report. The complainant gets a holding reply the same day.</p>
<h3>5. Former employee: "Correct my relieving date"</h3>
<p>Employment data processed under section 7(i) falls outside the section 12 correction right, but the accuracy duty in section 8(3) still applies where the data is used for decisions, and the grievance right in section 13 applies. HR corrects the record and replies.</p>
<h3>6. Bank customer: "You shared my data with an insurer"</h3>
<p>A DPDP grievance and a banking complaint. The ticket is tagged for both; the bank's complaint timelines and ombudsman route apply alongside the DPDP process. The team checks the consent record for insurance cross-sell, withdraws consent if requested, and informs the insurer.</p>

<h2 id="job-description">Job description: contact person and grievance officer</h2>
${checklist([
  "Owns the published contact details and the grievance channel",
  "Ensures every grievance is logged, acknowledged and resolved within the applicable timeline",
  "Decides, with legal, on refusals and partial refusals, and records reasons",
  "Coordinates with IT, product, marketing, HR and vendors to fulfil requests",
  "Escalates possible breaches and high-risk matters immediately",
  "Maintains templates, the ticket taxonomy and the SLA matrix",
  "Reports metrics monthly and recommends root-cause fixes",
  "Acts as the company's point of contact if a complaint reaches the Board",
])}
<p>Useful background: data protection law, customer operations, clear writing, and enough technical understanding to ask the right questions of IT. Certifications help but are not required by the DPDP Act.</p>

<h2 id="publish">What to publish</h2>
${checklist([
  "Name or designation, email and address of the contact person or grievance officer",
  "How to make a rights request and the identifier needed (Rule 14(1))",
  "Your grievance response period (Rule 14(3)) and any shorter sector timelines",
  "How to escalate to the Data Protection Board after using your process",
  "For intermediaries and e-commerce entities, the details their own rules require",
])}

<h2 id="plan">A 60-day set-up plan</h2>
${steps([
  { title: "Days 1–10: decide the roles", body: "Work out which regimes apply (DPDP, IT Rules, e-commerce, sector rules). Name the contact person and grievance officer; for an SDF, confirm the DPO." },
  { title: "Days 11–25: build the front door", body: "Set up the web form, role email and in-app option. Choose a ticketing tool. Write the taxonomy and SLA matrix." },
  { title: "Days 26–40: templates and training", body: "Draft acknowledgement, fulfilment, refusal and escalation templates. Train support teams to log and route. Agree legal review points." },
  { title: "Days 41–50: publish", body: "Update the privacy notice, footer, app settings and help centre with contact details, the request process and your response period." },
  { title: "Days 51–60: test and measure", body: "Run test requests through every channel, time them against the SLA matrix, fix gaps, and start monthly reporting." },
])}

`;
