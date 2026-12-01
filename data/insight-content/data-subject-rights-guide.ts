// data/insight-content/data-subject-rights-guide.ts
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, checklist, steps, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 GDPR
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.gdpr];

const faqs = [
  {
    q: "What rights do Data Principals have under the DPDP Act?",
    a: "Four rights in Chapter III: the right to information about personal data (section 11), the right to correction, completion, updating and erasure (section 12), the right of grievance redressal (section 13) and the right to nominate someone to act on their behalf on death or incapacity (section 14). They can also withdraw consent at any time under section 6(4).",
  },
  {
    q: "How long does a Data Fiduciary have to answer a rights request?",
    a: "The DPDP Rules require Data Fiduciaries to publish how rights can be exercised and to respond to grievances within a reasonable period not exceeding 90 days. Answering access, correction and erasure requests well within that period is good practice.",
  },
  {
    q: "Do the rights apply to all personal data a company holds?",
    a: "The rights to information and to correction and erasure apply to personal data the person gave consent for, including data they voluntarily provided for a specified purpose under section 7(a). Data processed under other legitimate uses, such as a legal obligation, is not covered by those two rights, although grievance redressal still applies.",
  },
  {
    q: "Can a company refuse to erase personal data?",
    a: "Yes, where keeping the data is necessary for the specified purpose or for compliance with a law. Section 12(3) allows erasure to be refused in those cases, and the company should explain the reason to the requester.",
  },
  {
    q: "Is there a right to data portability under the DPDP Act?",
    a: "No. Unlike the EU GDPR, the DPDP Act does not give rights to data portability, restriction of processing, objection or protection from solely automated decisions.",
  },
];

const body = `
<p class="lg-lead">Rights requests are where privacy law meets customer service. Under India's Digital Personal Data Protection Act, 2023 (DPDP Act), people — called <strong>Data Principals</strong> — can ask a business what it holds about them, have it corrected or erased, complain, and nominate someone to act for them. This guide explains each right precisely, the limits the Act sets, and an operational playbook a Data Fiduciary can use to handle requests on time and with evidence.</p>

<h2 id="the-rights">The rights at a glance</h2>
${table(
  ["Right", "Section", "What the person can ask for"],
  [
    ["Information about personal data", "11", "A summary of their personal data and the processing; the identities of other Data Fiduciaries and Data Processors it was shared with, and a description of what was shared"],
    ["Correction, completion, updating and erasure", "12", "Correct inaccurate or misleading data, complete incomplete data, update data, and erase data no longer needed"],
    ["Grievance redressal", "13", "A readily available way to complain to the Data Fiduciary or Consent Manager about any act or omission"],
    ["Nomination", "14", "Nominate another individual to exercise their rights on death or incapacity"],
    ["Withdrawal of consent", "6(4)", "Withdraw consent at any time, as easily as it was given"],
  ],
  "Data Principal rights under the DPDP Act"
)}
<p class="lg-source-note">Chapter III and section 6 of the DPDP Act.${cite(1)} For a plain-English overview, see <a href="/rights">Rights of Data Principals</a>.</p>

<h2 id="scope">When the rights apply — and their limits</h2>
<h3>Consent-based processing</h3>
<p>The rights to information (section 11) and to correction and erasure (section 12) apply to personal data for which the person <strong>previously gave consent</strong>, including data voluntarily provided for a specified purpose under section 7(a).${cite(1)} Data processed under other "certain legitimate uses" — for example to comply with a law or for employment purposes — is outside these two rights, though the grievance right still applies.</p>
<h3>Erasure is not absolute</h3>
<p>A Data Fiduciary must erase personal data on request unless retaining it is necessary for the specified purpose or for compliance with any law in force (section 12(3)).${cite(1)} A bank, for instance, may have to keep KYC records for a legally required period even after an erasure request.</p>
<h3>Information about sharing</h3>
<p>The duty to disclose the identities of other Fiduciaries the data was shared with does not apply where the data was shared, on a written request, with another Data Fiduciary authorised by law to obtain it for preventing, detecting or investigating offences or cyber incidents, or for prosecution (section 11(2)).${cite(1)}</p>
<h3>Children and persons with disabilities</h3>
<p>For a child, rights are exercised by the parent or lawful guardian, and for a person with a disability, by their lawful guardian, because the definition of Data Principal includes them (section 2(j)).${cite(1)}</p>
<h3>What the DPDP Act does not include</h3>
<p>Unlike the EU GDPR, there is no right to data portability, restriction, objection or protection from solely automated decisions.${cite(3)} Companies running one global portal can keep those features for EU users, but should not promise them to Indian users as legal rights. See <a href="/resources/guides/gdpr-vs-dpdpa">GDPR vs DPDPA</a>.</p>

<h2 id="duties">Duties of Data Principals</h2>
<p>The DPDP Act also places duties on individuals (section 15). When exercising rights, a person must not impersonate someone else, must not suppress material information, must not register false or frivolous grievances, and must give only verifiably authentic information when asking for correction. Breach of these duties can attract a penalty of up to ₹10,000.${cite(1)}</p>

<h2 id="what-rules-require">What the DPDP Rules require</h2>
<ul>
  <li><strong>Publish the means:</strong> every Data Fiduciary must publish on its website or app how a person can make a request, and any details (such as a username or customer ID) needed to identify them.${cite(2)}</li>
  <li><strong>Grievances within 90 days:</strong> grievances must be answered within a reasonable period not exceeding 90 days.${cite(2)}</li>
  <li><strong>Contact details:</strong> the business contact information of the DPO or a person who can answer questions about processing must be published prominently and mentioned in every response to a rights request (Rule 9).${cite(2)}</li>
  <li><strong>Grievance first:</strong> a person must use the Data Fiduciary's grievance mechanism before complaining to the Data Protection Board (section 13(3)).${cite(1)}</li>
</ul>
${callout(
  "info",
  "When these duties start",
  "<p>The Rules on rights and contact details apply 18 months after the DPDP Rules were notified in November 2025, that is around May 2027. Building the process now gives you time to test it.</p>"
)}

<h2 id="playbook">An operational playbook for rights requests</h2>
${steps([
  { title: "Open clear channels", body: "Offer a web form and an email address linked from your privacy notice, app settings and footer. Make the grievance route visible on the same page." },
  { title: "Log every request", body: "Record the date received, the right exercised, the requester, the channel and a ticket number. The log is your evidence if the Board asks." },
  { title: "Verify identity proportionately", body: "Match the request to an existing account (login, registered email or phone OTP). Ask for more only where the data is sensitive; do not collect new documents you do not need." },
  { title: "Search all systems", body: "Use your data inventory to find the person's data in CRM, billing, support, marketing, analytics, backups and vendor systems." },
  { title: "Decide and apply exemptions carefully", body: "Check whether the data is consent-based, whether a law requires retention, and whether section 11(2) applies. Record the reason for any refusal." },
  { title: "Act and tell your processors", body: "Correct or erase in your systems and instruct Data Processors to do the same. For withdrawals, stop the processing that relied on consent." },
  { title: "Reply in plain language", body: "Send the summary, confirmation or reasoned refusal, include your DPO or contact person's details, and explain how to escalate to the Board." },
  { title: "Review monthly", body: "Track volumes, response times and root causes. Repeated correction requests often point to a broken form or data feed." },
])}

<h2 id="templates">What a good response contains</h2>
${checklist([
  "Reference number and the date the request was received",
  "Which right was exercised and what action was taken",
  "For information requests: a summary of the data, the processing, and the Fiduciaries and Processors it was shared with",
  "For refusals: the specific legal reason (for example a retention duty under another law)",
  "The DPO or contact person's details, as Rule 9 requires",
  "How to raise a grievance and, after that, how to approach the Data Protection Board",
])}

<h2 id="metrics">Metrics worth tracking</h2>
${table(
  ["Metric", "Why it matters"],
  [
    ["Median and 95th-percentile response time", "Shows whether you stay well inside the 90-day grievance limit"],
    ["Requests by type and channel", "Helps size the team and spot spikes after incidents"],
    ["Refusals and reasons", "Evidence that exemptions are applied consistently"],
    ["Repeat requests from the same person", "Often signals an unresolved complaint heading to the Board"],
  ]
)}
<p>See how one organisation scaled this process in our <a href="/resources/case-studies/data-subject-rights-handling">rights-handling case study</a>, and check your readiness with the <a href="/scorecard">DPDPA readiness assessment</a>. Individuals can use the <a href="/grievance-redressal">grievance redressal</a> page.</p>
`;

const content = body + faqSection(faqs) + sourcesSection(sources);

export const dataSubjectRightsGuide: InsightUpdate = {
  excerpt:
    "The four Data Principal rights under the DPDP Act (sections 11–14) and consent withdrawal, their legal limits, what the DPDP Rules require, and an eight-step playbook for handling requests on time.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
