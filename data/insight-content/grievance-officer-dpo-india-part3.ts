// data/insight-content/grievance-officer-dpo-india-part3.ts
// Part 3: verification, difficult cases, root causes, policy, tools, training, reporting, audit.
// Citation numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 IT Rules · 4 E-commerce Rules · 5 GDPR).
import { cite, table, checklist, steps, callout } from "../guide-content/html";

export const GRIEVANCE_PART_3 = `
<h2 id="verification">Verifying who is complaining</h2>
<p>A grievance that leads to disclosure, correction or deletion of data must come from the right person — otherwise the complaint process itself becomes a way to steal or destroy someone's data. At the same time, demanding new documents for every complaint creates more personal data and puts people off. The answer is verification in proportion to risk, using identifiers you already hold. Rule 14(5) lists examples of identifiers a Data Fiduciary may rely on: customer identification numbers, application reference numbers, enrolment IDs, email addresses, mobile numbers and licence numbers.${cite(2)}</p>
${table(
  ["Request", "Risk if wrong person", "Proportionate check"],
  [
    ["General question about how data is used", "Low", "None beyond the channel used"],
    ["Stop marketing / withdraw consent", "Low", "Request from the registered email or number, or a one-click link in the message"],
    ["Correct a delivery address", "Medium", "Logged-in request, or OTP to the registered mobile"],
    ["Summary of data held (section 11)", "High — disclosure", "Logged-in request or OTP to registered contact; send the summary only to the registered contact"],
    ["Erase the account", "High — loss of service", "Logged-in confirmation or OTP, with a cooling-off notice"],
    ["Request by a nominee after death or incapacity", "High", "Proof of nomination plus a death or medical certificate"],
    ["Request by a parent or lawful guardian", "High", "Match to the verified parent on record (Rule 10) or guardian appointment proof (Rule 11)"],
  ],
  "Risk-based identity checks"
)}
${callout("warn", "Do not over-collect", "<p>Asking for a copy of an Aadhaar card or passport to unsubscribe someone from emails is disproportionate and creates new security risk. Use the identifiers you already have.</p>")}

<h2 id="difficult">Handling difficult cases</h2>
<h3>Complaints through lawyers and legal notices</h3>
<p>A legal notice is still a grievance. Log it the same day, check whether it is also a DPDP rights request, and involve legal before replying. The published timeline applies regardless of the format; a lawyer's letter does not pause the clock.</p>
<h3>Repeat and vexatious complainants</h3>
<p>Some people complain about the same issue many times, or use complaints to harass staff. Answer each new point, refer back to earlier replies for repeated ones, and keep records. The DPDP Act gives the Board power to warn or impose costs where a complaint is false or frivolous (section 28(12)), and section 15(d) makes filing one a breach of the Data Principal's duty.${cite(1)} That is for the Board to decide; internally, stay courteous and factual.</p>
<h3>Requests from third-party "privacy agents"</h3>
<p>Services that send bulk requests on behalf of individuals are becoming common. Ask for evidence that the agent is authorised by each person, and verify identity as you would for a direct request. Once Consent Managers are registered and in use, consent withdrawals that arrive through them must also be acted on (section 6(7)).</p>
<h3>Requests after a death</h3>
<p>Section 14 lets a Data Principal nominate someone to exercise her rights after death or incapacity.${cite(1)} If a nominee is on record, verify the nomination and the death certificate. If there is no nominee, treat requests from family members carefully: they may have rights under succession law, but they are not automatically entitled to the person's data.</p>
<h3>Children and their parents</h3>
<p>For users under 18, the parent or lawful guardian is the Data Principal's representative under section 2(j). A complaint from a parent about a child's account should be handled by Level 2, because children's data carries some of the highest penalties under the Act.</p>
<h3>Complaints from journalists or on social media</h3>
<p>Public complaints often reach the company before a formal grievance. Move the conversation to the official channel, log it as a grievance, and coordinate with communications. Do not confirm or discuss personal details in public.</p>
<h3>Complaints that reveal a breach</h3>
<p>When a complaint suggests a breach — a customer receives someone else's invoice, or a caller quotes private details — treat it as a possible incident immediately. The Rule 7 clock runs from when the Data Fiduciary becomes aware of the breach, and a complaint can be the moment of awareness.${cite(2)}</p>

<h2 id="root-cause">From complaint to root cause</h2>
<p>A grievance function that only answers complaints will answer the same complaint forever. A simple root-cause method fixes the source:</p>
${steps([
  { title: "Group", body: "Each month, group tickets by category and by product or process." },
  { title: "Pick the top three", body: "Choose the three issues with the most tickets or the highest risk." },
  { title: "Ask why five times", body: "Example: customers still get SMS after opting out → the SMS tool did not get the opt-out → the sync runs weekly → nobody set it to real time → no owner for marketing integrations. Fix: daily sync and a named owner." },
  { title: "Fix and verify", body: "Assign the fix, set a date, and check next month that the tickets have stopped." },
])}
<p>Root-cause fixes are also strong evidence of mitigation under section 33(2)(e) if a matter ever reaches a penalty decision.${cite(1)}</p>

<h2 id="policy">A grievance policy: what it should contain</h2>
${checklist([
  "Purpose and scope — which laws, entities, products and Data Principals it covers",
  "Roles — contact person, grievance officer, DPO (if any), escalation levels",
  "Channels — how to complain, in which languages, and the identifiers needed",
  "Timelines — the SLA matrix by regime, and your published DPDP period",
  "Verification — the risk-based checks",
  "Handling — triage, investigation, decision, reply, closure",
  "Refusals — permitted reasons, legal review and how reasons are explained",
  "Special cases — children, nominees, agents, legal notices, possible breaches",
  "Escalation to the Board — what the person is told and how the company prepares",
  "Records — what is kept, for how long, and who can see it",
  "Reporting — metrics, frequency and audience",
  "Review — at least annually and after any significant complaint",
])}

<h2 id="records">Grievance records and confidentiality</h2>
<p>Grievance files contain personal data, often sensitive, and sometimes about third parties. Restrict access to the grievance team and those who need to act, log access, and set a retention period long enough to respond to any escalation — many organisations keep closed files for three years. Processing logs must be kept for at least one year under Rules 6(1)(e) and 8(3).${cite(2)} When a file is closed, delete copies kept in personal inboxes and chat threads.</p>

<h2 id="tools">Choosing a ticketing tool</h2>
${checklist([
  "Configurable categories and multiple SLA clocks per ticket",
  "Automatic acknowledgement with ticket number and due date",
  "Alerts before deadlines, with escalation to the next level",
  "Templates with merge fields for names, dates and contact details",
  "Restricted access to sensitive tickets and an audit log",
  "Reporting by category, timeliness and outcome",
  "Data stored in a location and under a contract that meets Rule 6 security requirements",
])}
<p>A general helpdesk tool configured well is usually enough. Specialist privacy request tools add identity verification and data-discovery integrations, which help at high volume.</p>

<h2 id="training">Training by role</h2>
${table(
  ["Who", "What they need to know", "Format"],
  [
    ["All customer-facing staff", "How to recognise a grievance or rights request in any wording, and where to log it", "20-minute module, yearly"],
    ["Complaint handlers", "Taxonomy, timelines, templates, verification, when to escalate", "Half-day workshop plus quarterly refreshers"],
    ["Grievance officer / contact person", "DPDP Act and Rules, sector rules, refusals, Board procedure", "Formal training and ongoing updates"],
    ["Product and engineering", "How their systems support access, correction, erasure and withdrawal", "Design reviews and checklists"],
    ["Senior management and board", "Metrics, risk, and what a Board inquiry involves", "Quarterly briefing"],
  ],
  "Grievance training plan"
)}

<h2 id="report">A sample monthly report</h2>
${table(
  ["Measure", "This month", "Last month", "Comment"],
  [
    ["Grievances received", "142", "118", "Rise after new app release"],
    ["Acknowledged on time", "99%", "97%", "Two late during holiday weekend"],
    ["Resolved within regime timeline", "96%", "94%", "All DPDP grievances inside published 30 days"],
    ["Median days to resolve", "6", "8", "Faster after template update"],
    ["Erasure requests refused in part", "11", "9", "All for statutory invoice retention"],
    ["Escalated to Board or regulator", "0", "1", "—"],
    ["Root causes fixed", "2", "1", "Opt-out sync; address-change OTP"],
  ],
  "Illustrative monthly grievance report"
)}
<p class="lg-source-note">Figures are illustrative, to show the format.</p>

<h2 id="audit">Annual review: questions an auditor will ask</h2>
${checklist([
  "Are the contact details on the website, app and every reply template current and consistent?",
  "Does the published DPDP response period exist, and is it met?",
  "Are intermediary and e-commerce timelines met where they apply?",
  "Is every channel — including phone and social media — feeding the ticketing system?",
  "Are refusals reasoned, reviewed and explained to the person?",
  "Are possible breaches found in complaints escalated and assessed under Rule 7?",
  "Are root causes being fixed, or are the same complaints recurring?",
  "Is grievance data secured and kept for a defined period?",
])}
<p>For an independent data auditor of a Significant Data Fiduciary under section 10(2)(b), the grievance function is one of the easiest places to test whether the organisation's compliance programme works in practice.${cite(1)}</p>
<h2 id="first-week">The first week in the role: a checklist for a new grievance officer</h2>
<p>Whether you have just been appointed as contact person, grievance officer or DPO, the first week sets the pattern. Spend it finding out what exists before changing anything.</p>
${checklist([
  "Find every place customers can complain today — forms, emails, phone lines, chat, social media, app stores — and who reads each one",
  "Pull the last three months of complaints that mention data, privacy, marketing, deletion or accounts",
  "Check what contact details are published on the website, app, notices and reply templates, and whether they work",
  "Read the privacy notice and consent flows as a customer would, in each language offered",
  "Meet the heads of support, marketing, product, IT security, HR and legal; agree who will help you and how fast",
  "List the vendors that hold customer data and find their contracts",
  "Check whether the company is an intermediary or e-commerce entity, and whether sector rules apply",
  "Agree the escalation route for possible breaches with the security team",
  "Draft the first version of the SLA matrix and the ticket taxonomy",
  "Set a date for the first monthly report",
])}

<h2 id="business-case">Making the case to management</h2>
<p>A grievance function needs time, tools and other teams' cooperation, so it needs management support. Four arguments usually work:</p>
<ul>
  <li><strong>It is the first line of defence against the Board.</strong> Section 13(3) requires people to come to you first. Every grievance resolved well is a complaint that never reaches the regulator.</li>
  <li><strong>It is cheap evidence.</strong> A well-run grievance file, policy and metrics show the "appropriate technical and organisational measures" required by section 8(4), and show mitigation if a penalty is ever considered under section 33(2).${cite(1)}</li>
  <li><strong>It finds problems early.</strong> Complaints surface broken opt-outs, over-sharing with partners and security issues long before an audit or breach does.</li>
  <li><strong>It protects revenue and reputation.</strong> Consumers who feel ignored complain publicly; consumers who get a clear answer usually stay.</li>
</ul>
<p>The penalty ceilings in the Schedule — up to ₹250 crore for security failures and ₹200 crore for failing to report a breach or for breaching children's data rules — make the cost of a small, well-run team easy to justify.</p>

<h2 id="takeaways">Key takeaways</h2>
<ul>
  <li>Under the DPDP Act every Data Fiduciary needs a published contact person and a grievance mechanism; only Significant Data Fiduciaries need a DPO.</li>
  <li>The DPDP outer limit is 90 days, but intermediaries (24 hours / 15 days) and e-commerce entities (48 hours / one month) have much shorter clocks.</li>
  <li>Run one front door, tag every ticket with every regime, and work to the shortest clock.</li>
  <li>A good grievance file is your first evidence if a complaint reaches the Board.</li>
</ul>
<p>Related: <a href="/dpdpa-act/section-13">Section 13 — right of grievance redressal</a>, <a href="/dpdp-rules/rule-9">Rule 9 — contact person</a>, <a href="/dpdp-rules/rule-14">Rule 14 — rights of Data Principals</a>, <a href="/insight/data-subject-rights-guide">the rights-handling playbook</a> and our <a href="/grievance-redressal">grievance redressal page</a>.</p>
`;
