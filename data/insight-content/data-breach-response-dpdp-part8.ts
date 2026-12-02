// data/insight-content/data-breach-response-dpdp-part8.ts
// Part 8: a filled-in example of the 72-hour report, questions to expect from the Board, briefing the board of directors.
// Citation numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 CERT-In · 4 GDPR · 5 DPB portal · 6 Sector cyber frameworks · 7 Cyber crime portal · 8 DPDP Rules explainer).
import { cite, table, checklist } from "../guide-content/html";

export const BR_PART_8 = `
<h2 id="sample-report">A sample 72-hour report</h2>
<p>The example below is illustrative, for a fictional online pharmacy, and follows the six items in Rule 7(2)(b).${cite(2)}</p>
${table(
  ["Rule 7(2)(b) item", "Example content"],
  [
    ["Updated and detailed information", "Between 02:10 and 04:45 on 3 March, an attacker used a stolen administrator credential to query the order database. 18,420 customers' names, phone numbers, delivery addresses and medicine order histories were accessed. Payment card data is held by the payment aggregator and was not affected."],
    ["Broad facts about events, circumstances and reasons", "The credential belonged to a contractor and was captured through a phishing email on 1 March. Two-step verification was not enforced on the administrator console. Unusual query volume triggered an alert at 04:30; access was blocked at 04:45."],
    ["Mitigation measures implemented or proposed", "Contractor account disabled; all administrator passwords reset; two-step verification enforced for all consoles; database queries limited by role; forensic firm engaged; CERT-In report filed at 08:15 on 3 March."],
    ["Findings about the person who caused the breach", "Investigation indicates an external attacker; indicators of compromise shared with CERT-In; a police complaint has been filed."],
    ["Remedial measures to prevent recurrence", "Phishing-resistant authentication for privileged users by 31 March; quarterly access reviews for contractors; alerting thresholds tightened; contractor security training."],
    ["Report on intimations to Data Principals", "Notices sent by SMS and email to all 18,420 customers between 14:00 and 18:00 on 3 March, with a helpline. 1,120 calls received by the time of this report."],
  ],
  "Illustrative detailed report"
)}
<p>The report is factual, specific and consistent with what was told to CERT-In and to customers. Where facts are not yet known, say so and give a date for an update rather than guessing.</p>

<h2 id="board-questions-breach">Questions to expect from the Data Protection Board</h2>
${checklist([
  "When exactly did you become aware, and how?",
  "Why were the safeguards in Rule 6 not enough to prevent this?",
  "How many people were affected, and how did you identify them?",
  "When and how were the affected people told, and what did the notice say?",
  "Was a processor involved, and what does your contract require of it?",
  "Has anything similar happened before, and what was done then?",
  "What remediation is complete, and what is still pending?",
])}
<p class="lg-source-note">Drawn from Rules 6 and 7 and the penalty factors in section 33(2).${cite(1, 2)}</p>

<h2 id="briefing-directors">Briefing the board of directors</h2>
<p>A serious breach is a governance event as well as an operational one. Directors should hear early, in plain terms: what happened, who is affected, which regulators have been told, what the organisation is doing, what decisions need their input — for example on external advisers, customer support or public statements — and when they will next be updated. After closure, they should receive the post-incident review and track remediation. Penalties under the DPDP Act fall on the Data Fiduciary, and boards are increasingly asked how they oversaw data protection before an incident. See <a href="/insight/dpdp-act-director-liability">director liability under the DPDP Act</a>.${cite(1)}</p>
<h2 id="before-may-2027">What to have ready before Rule 7 applies</h2>
${checklist([
  "An incident response plan that covers Rule 7, CERT-In and sector reporting in one process",
  "Templates for the initial Board intimation, the detailed report and notices to individuals",
  "Accurate contact details for customers and employees, so direct notice is possible",
  "Breach clauses in every key processor contract",
  "Log retention that meets the DPDP Rules and CERT-In",
  "A breach register and a named owner for it",
  "At least one tabletop exercise with management",
])}
<p class="lg-source-note">Rule 7 applies about 18 months after the DPDP Rules were notified on 13 November 2025.${cite(2, 8)}</p>
`;
