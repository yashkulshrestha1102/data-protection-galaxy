// data/insight-content/data-subject-rights-guide.ts
// Long-form guide: Data Principal rights under the DPDP Act and how to handle requests.
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";
import { RIGHTS_PART_2 } from "./data-subject-rights-guide-part2";
import { RIGHTS_PART_3 } from "./data-subject-rights-guide-part3";
import { RIGHTS_PART_4 } from "./data-subject-rights-guide-part4";
import { RIGHTS_PART_5 } from "./data-subject-rights-guide-part5";
import { RIGHTS_PART_6 } from "./data-subject-rights-guide-part6";
import { RIGHTS_PART_7 } from "./data-subject-rights-guide-part7";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 GDPR · 4 DPBI portal
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.gdpr, SRC.dpbiPortal];

const faqs = [
  {
    q: "What rights do Data Principals have under the DPDP Act?",
    a: "Four rights in Chapter III: the right to information about personal data (section 11), the right to correction, completion, updating and erasure (section 12), the right of grievance redressal (section 13) and the right to nominate someone to act on their behalf on death or incapacity (section 14). They can also withdraw consent at any time under section 6(4).",
  },
  {
    q: "How long does a Data Fiduciary have to answer a rights request?",
    a: "Rule 14 requires Data Fiduciaries to publish how rights can be exercised and to publish and meet a response period for grievances, which must be reasonable and not exceed 90 days. The Act does not set a separate deadline for access, correction and erasure requests, but answering them well within the grievance period is good practice and avoids escalation.",
  },
  {
    q: "Do the rights apply to all personal data a company holds?",
    a: "The rights to information and to correction and erasure apply to personal data the person gave consent for, including data they voluntarily provided for a specified purpose under section 7(a). Data processed under other legitimate uses, such as a legal obligation or employment, is not covered by those two rights, although grievance redressal still applies.",
  },
  {
    q: "Can a company refuse to erase personal data?",
    a: "Yes, where keeping the data is necessary for the specified purpose or for compliance with a law. Section 12(3) allows erasure to be refused in those cases, and the company should explain the reason to the requester.",
  },
  {
    q: "Is there a right to data portability under the DPDP Act?",
    a: "No. Unlike the EU GDPR, the DPDP Act does not give rights to data portability, restriction of processing, objection or protection from solely automated decisions.",
  },
  {
    q: "Does the right to information give a full copy of my data?",
    a: "Section 11 gives a summary of the personal data being processed and the processing activities, plus the identities of other Data Fiduciaries and Data Processors it was shared with and a description of what was shared. It is not expressly a right to a full copy, though giving a copy can be the simplest way to provide a complete summary.",
  },
  {
    q: "What identifier can a company ask for?",
    a: "Rule 14 lets the Data Fiduciary publish the particulars needed to identify the person, such as an identifier it issued — a customer ID, application reference number, enrolment ID, email address, mobile number or licence number.",
  },
  {
    q: "Can someone make a request on another person's behalf?",
    a: "For a child, the parent or lawful guardian acts, and for a person with disability, the lawful guardian, because they fall within the definition of Data Principal. A nominee can act on the person's death or incapacity. The Act does not create a general right for agents, so check authority carefully before acting for third parties.",
  },
  {
    q: "What is nomination and how does it work?",
    a: "Section 14 lets a Data Principal nominate another individual to exercise her rights in the event of her death or incapacity — inability to exercise rights due to unsoundness of mind or infirmity of body. Rule 14 allows one or more individuals to be nominated in line with the Data Fiduciary's terms of service and applicable law.",
  },
  {
    q: "Must a complaint go to the company before the Board?",
    a: "Yes. Section 13(3) requires a Data Principal to exhaust the grievance redressal opportunity of the Data Fiduciary or Consent Manager before approaching the Data Protection Board.",
  },
  {
    q: "Can a company charge a fee for a rights request?",
    a: "The Act and Rules do not provide for fees. Charging would discourage people from exercising their rights and sits uneasily with the duty to make grievance redressal readily available; most organisations should not charge.",
  },
  {
    q: "Does withdrawing consent mean the company must delete my data?",
    a: "Section 8(7) requires erasure once consent is withdrawn, unless retention is necessary for compliance with law, and the company must make its processors erase too. Data used for other lawful purposes, such as legal record-keeping, may be kept for those purposes only.",
  },
  {
    q: "Do employees have these rights against their employer?",
    a: "Employees can use grievance redressal for any processing, and the rights to information and correction or erasure for data they gave consent for or voluntarily provided for a specified purpose. Processing under section 7(i) for employment purposes falls outside sections 11 and 12, though many employers answer such requests anyway as good practice.",
  },
  {
    q: "What must every reply to a rights request include?",
    a: "Rule 9 requires the business contact information of the Data Protection Officer or the person who can answer questions about processing to be published and mentioned in every response to a communication from a Data Principal exercising her rights.",
  },
  {
    q: "Can a Data Principal exercise rights through a Consent Manager?",
    a: "Section 6(7) lets a Data Principal give, manage, review and withdraw consent through a Consent Manager, and Rule 14 requires Consent Managers to publish how rights can be exercised. The Data Fiduciary still answers requests about its own processing.",
  },
  {
    q: "What penalty applies for ignoring rights requests?",
    a: "Breaches of Chapter III duties fall under the general penalty in the Schedule — up to ₹50 crore — imposed by the Board after an inquiry, taking into account the factors in section 33(2).",
  },
  {
    q: "Does a request have to mention the DPDP Act to count?",
    a: "No. People write things like \"delete my account\" or \"what do you have on me?\". Staff should recognise these as rights requests or withdrawals and route them, whatever words are used.",
  },
  {
    q: "Is there a right to challenge automated decisions?",
    a: "Not as such. The DPDP Act has no equivalent of GDPR Article 22. But the information right covers a summary of processing activities, and section 8(3) requires accuracy where data is used for decisions affecting the person, so explaining the main factors and offering correction is good practice.",
  },
  {
    q: "Can government departments refuse erasure?",
    a: "Section 17(4) relieves the State and its instrumentalities from the erasure duties in sections 8(7) and 12(3). Other rights, including information and correction, still apply to processing by the State unless another exemption covers it.",
  },
  {
    q: "What should we do with requests that arrive after a data breach?",
    a: "Expect a spike. Prepare templates explaining what data of the person was affected, add capacity to the request and grievance teams, include a dedicated contact in the breach notice as Rule 7 requires, and set a clear position on erasure of data you must keep.",
  },
  {
    q: "Should we offer a self-service privacy centre?",
    a: "It is not required, but it lowers cost and makes rights easier to use. Typical features are a view of data held, edit options, consent preferences with one-click withdrawal, a summary download, erasure and nomination requests, and grievance and contact details.",
  },
  {
    q: "Can I use the RTI Act to get my data from a private company?",
    a: "No. The RTI Act applies to public authorities. For private companies, use your DPDP rights under sections 11 to 14. Even for public authorities, personal information is exempt from RTI disclosure under section 8(1)(j) as amended by the DPDP Act.",
  },
  {
    q: "How should a notice describe Data Principal rights?",
    a: "Briefly and practically: what people can ask for, how to ask (link, email, identifiers needed), how long grievances take, the Rule 9 contact person and the right to complain to the Data Protection Board after using the grievance process.",
  },
  {
    q: "How can we test whether our rights process works?",
    a: "Make real requests through every channel twice a year and check recognition, verification, timeliness, completeness of the reply, and whether erasures and withdrawals actually reached marketing tools and processors.",
  },
  {
    q: "What should be in the evidence file for a rights request?",
    a: "The request as received, verification method, systems searched, decisions and legal reasoning, actions taken and processor confirmations, the reply with its date and the contact person, and any follow-up or escalation.",
  },
  {
    q: "Can a company ask for Aadhaar to verify a rights request?",
    a: "It should not do so by default. Rule 14 envisages identifiers the company already issued — a customer ID, email, mobile number or similar. Collecting identity documents creates new risk; reserve stronger checks for high-risk requests.",
  },
  {
    q: "Does a company have to tell me which vendors process my data?",
    a: "Yes. Section 11(1)(b) entitles you to the identities of all other Data Fiduciaries and Data Processors with whom your data has been shared, and a description of what was shared, except sharing with law enforcement on written request under section 11(2).",
  },
  {
    q: "Can I ask a company to correct data it received from someone else?",
    a: "If the company processes the data on the basis of your consent or data you voluntarily provided, section 12 applies. Section 8(3) also requires accuracy where data is used for decisions about you or disclosed to another Data Fiduciary, so companies should correct errors whatever their source.",
  },
  {
    q: "What happens to my nomination if I change my mind?",
    a: "Rule 14(4) allows nomination in line with the Data Fiduciary's terms of service and applicable law. A well-designed process lets you change or cancel a nomination at any time through the same means you used to make it.",
  },
  {
    q: "Do the rights apply to data collected before the DPDP Act took effect?",
    a: "The rights apply from May 2027 to personal data the Data Fiduciary then processes, including data collected earlier on the basis of consent. Section 5(2) requires a notice to people whose consent was given before commencement, which should explain how to exercise rights.",
  },
  {
    q: "Can a company keep my data after erasure in anonymised form?",
    a: "Data that no longer relates to an identifiable individual is not personal data, so properly anonymised statistics can be kept. The anonymisation must be robust; pseudonymised data that can be linked back is still personal data and must be erased.",
  },
  {
    q: "Should rights requests be reported to leadership?",
    a: "Yes. Volumes, response times, refusals and escalations are useful indicators of customer trust and process health. Reporting them alongside other customer service metrics keeps the process resourced and shows oversight if the Board ever inquires.",
  },
  {
    q: "Can a company ask why I want my data?",
    a: "It may ask questions that help it understand or narrow the request, but the Act does not require you to give a reason for exercising your rights, and a company should not refuse a request because no reason was given.",
  },
];

const PART_1 = `
<p class="lg-lead">Rights requests are where privacy law meets customer service. Under India's Digital Personal Data Protection Act, 2023, people — called <strong>Data Principals</strong> — can ask a business what it holds about them, have it corrected or erased, complain, nominate someone to act for them, and withdraw consent. This guide explains each right precisely, the limits the Act sets, what the Rules require, how to design a request process, how to verify identity, how to handle hard cases, what to write in responses, and how complaints reach the Data Protection Board.</p>

<nav class="lg-source-note" aria-label="In this guide"><strong>In this guide:</strong> the rights at a glance · scope and limits · the right to information · correction, completion and updating · erasure · grievance redressal · nomination · withdrawal of consent · what the Rules require · what the Act does not include · Data Principal duties · designing the process · identity verification · searching systems · processors and sharing · special cases · rights by sector · self-service privacy centre · recognising requests · after a breach · inventory fields · AI and automated decisions · languages · when you are the processor · five requests walked through · the evidence file · procedure outline · quality checks · staffing · other routes people use · explaining rights in notices · testing like a customer · response templates · refusals · timelines · from grievance to the Board · metrics · tools · worked example · checklist · FAQs</nav>

<h2 id="the-rights">The rights at a glance</h2>
${table(
  ["Right", "Section", "What the person can ask for"],
  [
    ["Information about personal data", "11", "A summary of their personal data and the processing; the identities of other Data Fiduciaries and Data Processors it was shared with, and a description of what was shared"],
    ["Correction, completion, updating and erasure", "12", "Correct inaccurate or misleading data, complete incomplete data, update data, and erase data no longer needed"],
    ["Grievance redressal", "13", "A readily available way to complain to the Data Fiduciary or Consent Manager about any act or omission in its obligations or the person's rights"],
    ["Nomination", "14", "Nominate another individual to exercise their rights on death or incapacity"],
    ["Withdrawal of consent", "6(4)", "Withdraw consent at any time, as easily as it was given"],
  ],
  "Data Principal rights under the DPDP Act"
)}
<p class="lg-source-note">Chapter III and section 6 of the DPDP Act.${cite(1)} For a plain-English overview, see <a href="/rights">Rights of Data Principals</a>; individuals can make requests through <a href="/data-principal-rights">our request page</a>.</p>

<h2 id="scope">Scope: which data the rights cover</h2>
<p>The rights to information (section 11) and to correction and erasure (section 12) apply to personal data for which the person <strong>previously gave consent</strong>, including data voluntarily provided for a specified purpose under section 7(a).${cite(1)} Data processed under other certain legitimate uses — to comply with a law, respond to a medical emergency or for employment purposes — is outside these two rights, though the grievance right applies to any act or omission.</p>
${table(
  ["Processing basis", "Information (s.11)", "Correction and erasure (s.12)", "Grievance (s.13)"],
  [
    ["Consent (section 6)", "Yes", "Yes", "Yes"],
    ["Voluntarily provided for a specified purpose (section 7(a))", "Yes", "Yes", "Yes"],
    ["Legal obligation, court order (section 7(d), (e))", "No", "No", "Yes"],
    ["Medical emergency, epidemic, disaster (section 7(f)–(h))", "No", "No", "Yes"],
    ["Employment purposes (section 7(i))", "No", "No", "Yes"],
    ["Processing exempt under section 17(1)", "Chapter III does not apply", "Chapter III does not apply", "Chapter III does not apply"],
  ],
  "Which rights apply to which processing"
)}
${callout("tip", "Answer generously where you can", "<p>Even where a right does not strictly apply — for example an employee asking what HR records exist — a helpful reply often prevents a grievance and costs little. Reserve strict refusals for cases where disclosure or erasure would conflict with a legal duty or harm others.</p>")}
`;

const body = PART_1 + RIGHTS_PART_2 + RIGHTS_PART_3 + RIGHTS_PART_5 + RIGHTS_PART_6 + RIGHTS_PART_7 + RIGHTS_PART_4;
const content = body + faqSection(faqs) + sourcesSection(sources);

export const dataSubjectRightsGuide: InsightUpdate = {
  excerpt:
    "The complete guide to Data Principal rights under the DPDP Act: information, correction and erasure, grievance redressal, nomination and withdrawal, their limits, what Rules 9 and 14 require, and a playbook for verifying, answering and evidencing requests.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
