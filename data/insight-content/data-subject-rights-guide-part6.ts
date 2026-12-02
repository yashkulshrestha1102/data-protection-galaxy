// data/insight-content/data-subject-rights-guide-part6.ts
// Part 6: five requests walked through, the evidence file, a rights procedure outline, quality checks, staffing.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 GDPR · 4 DPBI portal).
import { cite, table, checklist } from "../guide-content/html";

export const RIGHTS_PART_6 = `
<h2 id="walkthroughs">Five requests, walked through</h2>

<h3 id="wt-optout">1. "Stop sending me offers on WhatsApp"</h3>
<p>A customer replies STOP to a WhatsApp offer and also writes to support. This is a withdrawal of consent for WhatsApp marketing under section 6(4).${cite(1)} The STOP reply updates the suppression list automatically; support confirms the change, checks that SMS and email preferences are as the customer wants, and records the request. No identity documents are needed — the request came from the number itself. Processors (the WhatsApp solution provider and CRM) stop on the next sync, which should be the same day.</p>

<h3 id="wt-info">2. "What do you hold about me, and who did you share it with?"</h3>
<p>A personal loan customer asks through the app. The logged-in session verifies identity. The privacy team uses the inventory to pull a summary: identity and KYC data, loan account and repayment history, contact details, app usage logs, and marketing preferences. The reply lists processors — cloud host, collection agency, SMS gateway — and other Data Fiduciaries — the credit information company the lender reports to as required by law. The KYC data is processed under a legal obligation; the reply describes it anyway for completeness while noting the basis. The response names the Rule 9 contact and the grievance route.${cite(1, 2)}</p>

<h3 id="wt-erasure">3. "Delete everything — I closed my account"</h3>
<p>A former e-commerce customer asks for erasure by email from the registered address. The team confirms by a link sent to that address. It erases the account, wishlist, reviews (or anonymises them), marketing data and support history, and instructs the CRM, email and analytics vendors to do the same. Invoices are kept for the period tax law requires, under section 12(3), and the reply explains this. Backups age out on their normal cycle.${cite(1)}</p>

<h3 id="wt-parent">4. A parent asks what a learning app holds about their child</h3>
<p>The request comes from the parent account linked to the child's profile under the Rule 10 verifiable consent record. The parent is the Data Principal for the child under section 2(j).${cite(1, 2)} The reply summarises the child's profile, lesson progress, test scores, tutor messages and the processors involved, and offers to delete optional features' data. If the child is now 18, the team instead asks the learner to confirm the request themselves.</p>

<h3 id="wt-nominee">5. A nominee after a death</h3>
<p>A daughter writes that her mother has died and asks for the mother's accounts to be closed. The mother had nominated her under section 14. The team verifies the daughter's identity and the death certificate, then acts on the request — closing the account and erasing data not needed for legal retention — while leaving any financial balances to the separate succession process.${cite(1)} Without a nomination, the team would follow its terms of service and succession law and handle the request with care.</p>

<h2 id="evidence-file">The evidence file for each request</h2>
${checklist([
  "The request as received, with date, channel and reference",
  "How identity was verified",
  "Which systems were searched, by whom",
  "Decisions taken and the legal reasoning for any refusal",
  "Actions in each system and confirmations from processors",
  "The response sent, with the date and the Rule 9 contact",
  "Any follow-up, grievance or escalation",
])}
<p>Keep the file for a defined period after closure — long enough to deal with any complaint to the Board — and then delete it like any other personal data.</p>

<h2 id="procedure">What a rights procedure should cover</h2>
${table(
  ["Section", "Content"],
  [
    ["Scope", "Rights covered, who can request, which data and processing"],
    ["Channels", "Published means and identifiers (Rule 14(1))"],
    ["Roles", "Who logs, verifies, searches, decides, approves refusals and replies"],
    ["Verification", "Methods by risk level; no default document collection"],
    ["Timelines", "Internal targets and the published grievance period"],
    ["Decisions", "How to apply sections 11(2), 12(3) and 17, and who approves"],
    ["Processors", "How instructions are sent and confirmed"],
    ["Templates", "Acknowledgement, information, correction, erasure, refusal, nomination"],
    ["Records", "The evidence file and retention"],
    ["Review", "Monthly metrics, quality checks and annual update"],
  ],
  "Rights procedure outline"
)}

<h2 id="quality">Quality checks</h2>
<p>Once a month, sample a few closed requests and check them against the evidence file: was the right recognised correctly, was verification proportionate, were all systems searched, were processors told, was any refusal properly reasoned, did the reply include the contact person and grievance route, and was it on time? Feed the findings into training and templates, and record the sample and its results so that you can show the Board the process is monitored, not just documented.</p>

<h2 id="staffing">Staffing and cost</h2>
<p>Volumes vary hugely by sector. Consumer businesses with millions of customers may receive thousands of requests a year, most of them marketing opt-outs and account deletions that self-service can absorb; B2B companies may see a handful. Start with a named owner and a backup, route simple requests to self-service, and scale the team on the basis of the first few months' metrics after May 2027. The heaviest cost is usually searching scattered systems, which is why investment in the inventory pays back quickly.</p>
`;
