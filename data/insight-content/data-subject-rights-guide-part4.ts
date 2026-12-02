// data/insight-content/data-subject-rights-guide-part4.ts
// Part 4: response templates, refusals, timelines, from grievance to the Board, metrics, tools, worked example,
// checklist, takeaways.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 GDPR · 4 DPBI portal).
import { cite, callout, table, checklist } from "../guide-content/html";

export const RIGHTS_PART_4 = `
<h2 id="templates">Response templates</h2>
<p><strong>Acknowledgement:</strong></p>
<blockquote><p>We received your request on [date] (reference [number]) to [access / correct / erase] your personal data. We will respond by [date]. If you have questions, contact [Rule 9 contact name and details].</p></blockquote>
<p><strong>Information request — summary:</strong></p>
<blockquote><p>Here is a summary of the personal data we process about you and how we use it. [Table of categories and purposes.] We share your data with these Data Processors, who act for us: [list with what each receives]. We have shared it with these other Data Fiduciaries: [list with what each received]. If you think anything is wrong, you can ask us to correct or erase it. Contact: [Rule 9 contact]. If you are not satisfied, you can raise a grievance at [link], and after that complain to the Data Protection Board of India.</p></blockquote>
<p><strong>Erasure — partly refused:</strong></p>
<blockquote><p>We have erased your account, marketing preferences and support history, and asked our service providers to do the same. We must keep your invoices for [period] because [tax law] requires it; we will use them only for that purpose and erase them when the period ends. Contact: [Rule 9 contact]. You can raise a grievance at [link] if you disagree.</p></blockquote>

<h2 id="contents">What a good response contains</h2>
${checklist([
  "Reference number and the date the request was received",
  "Which right was exercised and what action was taken",
  "For information requests: a summary of the data, the processing, and the Fiduciaries and Processors it was shared with",
  "For refusals: the specific legal reason, such as a retention duty under another law",
  "The DPO's or contact person's details, as Rule 9 requires",
  "How to raise a grievance and, after that, how to approach the Data Protection Board",
])}

<h2 id="refusals">Refusing a request properly</h2>
${table(
  ["Ground for refusal", "Source", "What to tell the person"],
  [
    ["Data processed under a legitimate use other than section 7(a)", "Sections 11(1), 12(1)", "Which basis applies and why the right does not cover it; offer a general description anyway where possible"],
    ["Retention necessary for the purpose or required by law", "Section 12(3)", "Which law or purpose, how long, and what you will do afterwards"],
    ["Sharing with law enforcement on written request", "Section 11(2)", "That certain recipients cannot be disclosed, without detail"],
    ["Exempt processing under section 17", "Section 17", "That the processing is exempt, in general terms"],
    ["Identity not verified", "Rule 14(1)", "What is needed to verify, and that you will act once you have it"],
  ],
  "Lawful grounds for refusal"
)}
${callout("warn", "A refusal is a decision, so record it", "<p>Every refusal is likely to become a grievance and possibly a Board complaint. Record the reasoning, the legal basis and who approved it, and apply the same reasoning to similar requests.</p>")}

<h2 id="timelines">Timelines</h2>
<p>The only fixed legal limit is for grievances: a published period that is reasonable and not more than 90 days (Rule 14(3)).${cite(2)} Withdrawal of consent must be acted on within a reasonable time (section 6(6)).${cite(1)} For other requests, set and publish your own targets.</p>
${table(
  ["Request", "Suggested target"],
  [
    ["Acknowledgement", "Within 2 working days"],
    ["Withdrawal of consent for marketing", "Same day to 2 working days"],
    ["Correction of simple details", "Within 7 days"],
    ["Information request", "Within 30 days"],
    ["Erasure", "Within 30 days, backups on their cycle"],
    ["Grievance", "Within your published period — well under 90 days"],
  ],
  "Suggested internal targets"
)}

<h2 id="board">From grievance to the Board</h2>
<p>If the grievance process does not resolve the matter, the person can complain to the Data Protection Board through its digital portal, which has been live at dpbi.gov.in since 13 November 2026, with complaints under section 27(1)(b) possible once the main provisions apply in May 2027.${cite(1, 4)}</p>
${table(
  ["Stage", "What happens"],
  [
    ["Request or grievance", "Person contacts the Data Fiduciary through its published means"],
    ["Response", "Data Fiduciary responds within its published period, up to 90 days for grievances"],
    ["Complaint to the Board", "If unresolved, the person files a complaint after exhausting the grievance route (section 13(3))"],
    ["Preliminary view", "The Board decides whether to inquire, or closes the complaint (section 28)"],
    ["Inquiry and outcome", "Directions, voluntary undertakings, mediation or penalties (sections 28, 31, 32, 33)"],
    ["Appeal", "To the Appellate Tribunal within 60 days (section 29)"],
  ],
  "The escalation path"
)}

<h2 id="metrics">Metrics worth tracking</h2>
${table(
  ["Metric", "Why it matters"],
  [
    ["Median and 95th-percentile response time", "Shows whether you stay well inside your published period"],
    ["Requests by type and channel", "Helps size the team and spot spikes after incidents"],
    ["Refusals and reasons", "Evidence that exceptions are applied consistently"],
    ["Repeat requests from the same person", "Often signals an unresolved complaint heading to the Board"],
    ["Processor confirmation time", "Tests whether vendors actually erase and correct"],
    ["Root causes of corrections", "Repeated corrections often point to a broken form or data feed"],
  ],
  "Rights request metrics"
)}

<h2 id="tools">Tools</h2>
<p>Small organisations can run requests from a shared mailbox and a spreadsheet log. As volumes grow, a ticketing system with request types, deadlines and templates, connected to a data discovery or consent tool, saves time and improves evidence. Whatever you use, the log must show dates, actions, decisions and responses.</p>

<h2 id="worked-example">Worked example: a telecom retailer</h2>
<p>A retailer selling phones and plans through 300 stores and an app expected a wave of requests after May 2027.</p>
${table(
  ["Problem", "Fix"],
  [
    ["Requests arrived by store, phone, email and social media with no log", "One request form in the app and website; stores and call centre log requests into the same ticketing tool"],
    ["Staff asked for Aadhaar copies to verify identity", "OTP to the registered mobile number by default; documents only for high-risk cases"],
    ["Erasure requests deleted the CRM record but not marketing or SMS lists", "Erasure workflow covering eight systems and three processors, with confirmations"],
    ["No list of processors to answer information requests", "Processor register built from procurement records"],
    ["Replies did not name a contact person", "Rule 9 contact added to all templates"],
  ],
  "Illustrative fixes"
)}
<p class="lg-source-note">An illustrative composite, not a specific company.</p>

<h2 id="checklist">Rights readiness checklist</h2>
${checklist([
  "Request means and identifiers published on website and app (Rule 14(1))",
  "Grievance response period published, not over 90 days (Rule 14(3))",
  "Contact person's details in every reply (Rule 9)",
  "Request log with dates, actions and decisions",
  "Proportionate verification without default document collection",
  "Search map of systems and processors",
  "Templates for acknowledgement, information, correction, erasure and refusal",
  "Nomination process",
  "Withdrawal handled in the same workflow",
  "Monthly metrics and review",
])}

<h2 id="takeaways">Key takeaways</h2>
<ul>
  <li>The DPDP Act gives four Chapter III rights — information, correction and erasure, grievance, nomination — plus withdrawal of consent.</li>
  <li>Information and correction or erasure apply to consent-based data and data voluntarily provided under section 7(a).</li>
  <li>Erasure yields to the specified purpose and to retention duties under other laws.</li>
  <li>Rules 9 and 14 require published request means, identifiers, a grievance period of up to 90 days and contact details in every reply.</li>
  <li>People must use the grievance process before complaining to the Board.</li>
</ul>
<p>See how one organisation scaled this process in our <a href="/resources/case-studies/data-subject-rights-handling">rights-handling case study</a>, check your readiness with the <a href="/scorecard">readiness assessment</a>, and read <a href="/dpdpa-act/section-11">section 11</a>, <a href="/dpdpa-act/section-12">section 12</a> and <a href="/dpdp-rules/rule-14">Rule 14</a>. Individuals can use the <a href="/grievance-redressal">grievance redressal</a> page.</p>
`;
