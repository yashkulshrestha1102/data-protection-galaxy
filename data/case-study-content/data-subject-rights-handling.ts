// data/case-study-content/data-subject-rights-handling.ts
import type { CaseStudyUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, table, steps, illustrativeNote } from "../guide-content/html";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 GDPR
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.gdpr];

const faqs = [
  {
    q: "How quickly should rights requests be answered?",
    a: "The DPDP Rules require grievances to be answered within a reasonable period not exceeding 90 days. For EU residents, the GDPR requires a response within one month, extendable by two months. Setting an internal target of 15–30 days meets both comfortably.",
  },
  {
    q: "Can a company ask for ID before answering a request?",
    a: "It should verify identity in proportion to the risk, ideally by matching the request to an existing account or registered contact. Asking for new documents that are not needed creates more personal data and is best avoided.",
  },
  {
    q: "What should be done when erasure is not allowed?",
    a: "Explain the reason. Under section 12(3) of the DPDP Act, data may be kept where it is necessary for the specified purpose or required by law — for example tax or employment records — and the requester should be told which applies.",
  },
];

const content = `
${illustrativeNote()}

<h2 id="overview">Overview</h2>
<p>A consulting and staffing firm handles personal data of clients' employees, job candidates, its own staff and newsletter subscribers in India and the EU. After a recruitment campaign, it began receiving more than 100 rights requests a month — candidates asking what was held about them, alumni asking for corrections, and subscribers asking for deletion. Requests arrived by email, LinkedIn messages and phone, and some went unanswered for weeks.</p>

<h2 id="challenge">The challenge</h2>
<ul>
  <li>No single intake channel, so requests were lost in personal inboxes.</li>
  <li>No log of when requests arrived or were answered.</li>
  <li>Candidate data was spread across an applicant tracking system, spreadsheets and recruiters' laptops.</li>
  <li>Staff were unsure which requests they could refuse and why.</li>
  <li>EU candidates expected GDPR rights, including portability, that do not exist under Indian law.</li>
</ul>

<h2 id="law">What the law requires</h2>
${table(
  ["Requirement", "DPDP Act / Rules", "GDPR (EU residents)"],
  [
    ["Rights available", "Information (s.11), correction and erasure (s.12), grievance (s.13), nomination (s.14), withdrawal of consent (s.6(4))", "Access, rectification, erasure, restriction, portability, objection, automated decisions (Arts 15–22)"],
    ["Publishing the process", "Publish how to make a request and what identifier is needed (Rule 14)", "Information in the privacy notice (Arts 13–14)"],
    ["Timeline", "Grievances within a period not exceeding 90 days (Rule 14)", "One month, extendable by two months (Art 12(3))"],
    ["Contact details", "DPO or contact person in every response (Rule 9)", "DPO contact where one is appointed (Art 37(7))"],
    ["Escalation", "Grievance mechanism first, then the Data Protection Board (s.13(3))", "Complaint to a supervisory authority (Art 77)"],
  ],
  "Rights obligations under both laws"
)}
<p class="lg-source-note">DPDP Act sections 6 and 11–14 and Rules 9 and 14; GDPR Articles 12–22.${cite(1, 2, 3)}</p>

<h2 id="approach">The approach</h2>
${steps([
  { title: "One front door", body: "A web form and a dedicated email address, linked from every privacy notice, job advert and email footer, with requests auto-logged as tickets." },
  { title: "Triage rules", body: "Each ticket was tagged with the right exercised, the requester type (candidate, employee, subscriber, client contact) and the applicable law." },
  { title: "Data map for search", body: "A short register listed where each category of data lived, so one person could search all systems, including the applicant tracking system and shared drives." },
  { title: "Proportionate verification", body: "Requests were matched to a known email or phone with a one-time code; documents were requested only for sensitive HR records." },
  { title: "Decision guide", body: "A one-page guide set out when to refuse, citing section 12(3) retention reasons such as tax, labour and contract records." },
  { title: "Templates", body: "Plain-language replies for access summaries, corrections, erasure confirmations, refusals and nominations — each with the DPO's contact details and escalation route." },
  { title: "Service levels", body: "Internal targets: acknowledge within 2 working days, close within 15 working days, with escalation at day 10." },
])}

<h2 id="outcome">The outcome</h2>
<ul>
  <li>100+ requests a month handled through one queue, with a full audit trail.</li>
  <li>Most requests closed within the 15-working-day internal target — far inside the legal limits.</li>
  <li>Recruiters stopped keeping candidate spreadsheets on laptops, reducing breach risk.</li>
  <li>EU candidates receive GDPR rights; Indian requesters receive DPDP rights, each explained correctly.</li>
  <li>Monthly reports to leadership show volumes, timeliness and root causes.</li>
</ul>
<p>Build your own process with our <a href="/insight/data-subject-rights-guide">rights-handling playbook</a> and the <a href="/rights">guide to Data Principal rights</a>. Individuals can use <a href="/grievance-redressal">grievance redressal</a>.</p>
`;

export const dsrHandling: CaseStudyUpdate = {
  description:
    "How an illustrative consulting and staffing firm handling 100+ rights requests a month built one intake channel, a data map, proportionate verification, templates and service levels under the DPDP Act and GDPR.",
  content,
  lessons: [
    "Use one intake channel and log every request as a ticket",
    "Keep a data map so one person can search every system",
    "Verify identity in proportion to the risk; avoid collecting new documents",
    "Write down when and why requests can be refused",
    "Set internal service levels well inside the legal limits",
  ],
  updated: "1 Dec 2026",
  faqs,
  sources,
};
