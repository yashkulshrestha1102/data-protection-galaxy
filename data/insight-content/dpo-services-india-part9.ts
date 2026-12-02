// data/insight-content/dpo-services-india-part9.ts
// Part 9: questions people ask the contact person, signs the function needs support, the May 2027 checklist.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 GDPR · 4 WP243).
import { cite, table, checklist } from "../guide-content/html";

export const DPO_PART_9 = `
<h2 id="common-questions">Questions people ask the contact person</h2>
<p>Rule 9 makes the contact person the public face of privacy.${cite(2)} These questions come up most often, with the shape of a good answer:</p>
${table(
  ["Question", "A good answer"],
  [
    ["\"How did you get my number?\"", "The source and date — for example, the checkout form on a given date — and what the person agreed to"],
    ["\"What do you hold about me?\"", "A summary of the data and processing, and the processors and other Data Fiduciaries it was shared with (section 11)"],
    ["\"Please delete my data.\"", "What will be erased, what must be kept under which law, and when backups expire (section 12(3))"],
    ["\"Stop messaging me.\"", "Confirmation that marketing consent is withdrawn on every channel, and when it takes effect"],
    ["\"Was my data in the breach?\"", "Which data was affected, what you are doing, what the person can do, and who to contact (Rule 7)"],
    ["\"Who do I complain to?\"", "Your grievance process and response period, then the Data Protection Board"],
  ],
  "Common questions and answers"
)}
<p>Write model answers in advance and keep them up to date as your processing changes. Each reply should also include the contact details Rule 9 requires and, where relevant, how to escalate a grievance. Review a sample of real replies every quarter for accuracy, tone and timeliness, and update the model answers when a new product, vendor or country changes what is true.</p>

<h2 id="signs">Signs your privacy function needs more support</h2>
<ul>
  <li>Rights requests or grievances regularly miss your published response period.</li>
  <li>Products launch without privacy review.</li>
  <li>Vendors are onboarded before contracts are checked.</li>
  <li>Nobody can say where a given type of data is stored.</li>
  <li>The board has not had a privacy report this year.</li>
  <li>Enterprise customers' due-diligence questionnaires take weeks to answer.</li>
  <li>An incident exposed gaps in breach handling.</li>
</ul>

<h2 id="may-2027-checklist">The DPO's checklist for May 2027</h2>
${checklist([
  "Rule 9 contact published on website and app",
  "Record of processing complete for all key activities",
  "Lawful ground recorded for every purpose",
  "Rule 3 notices live, with section 5(2) notices planned for existing users",
  "Consent and withdrawal working end to end",
  "Rule 6 safeguards in place, logs kept a year",
  "Breach runbook tested",
  "Rights and grievance process live with a published period of no more than 90 days",
  "DPAs with all high-risk processors",
  "Children's data handled under section 9 where relevant",
  "Board briefed and oversight in place",
])}
<p class="lg-source-note">Main duties under the DPDP Act and Rules apply from May 2027.${cite(1, 2)}</p>
`;
